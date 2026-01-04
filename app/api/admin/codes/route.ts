import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/client';
import { generatePlainCode, hashCode, deriveCodeStatus, formatDisplayCode, CODE_CONSTANTS } from '@/lib/utils/codes';
import type { AccessCode, CreateCodeInput, CreateCodeResult, CodeListResponse, UiCode } from '@/lib/types/codes';

/**
 * 生成模拟数据（用于演示）
 */
function generateMockData(page: number, pageSize: number): CodeListResponse {
  const mockCodes: UiCode[] = [
    {
      id: '1',
      displayCode: 'DEMO-2025-ABCD',
      status: 'active',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      usage: '15/100',
      description: '演示验证码 - 普通套餐',
    },
    {
      id: '2',
      displayCode: 'TEST-2025-EFGH',
      status: 'active',
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      usage: '5/50',
      description: '测试验证码 - VIP套餐',
    },
    {
      id: '3',
      displayCode: 'BETA-2025-IJKL',
      status: 'inactive',
      expiresAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      usage: '50/50',
      description: '已过期验证码',
    },
    {
      id: '4',
      displayCode: 'PROD-2025-MNOP',
      status: 'active',
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      usage: '0/∞',
      description: '无限使用验证码',
    },
    {
      id: '5',
      displayCode: 'CORP-2025-QRST',
      status: 'active',
      expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
      usage: '120/200',
      description: '企业版验证码',
    },
  ];

  return {
    items: mockCodes.slice((page - 1) * pageSize, page * pageSize),
    total: mockCodes.length,
  };
}

/**
 * GET /api/admin/codes - 获取验证码列表
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const supabase = createServerClient();

    let query = supabase
      .from('access_codes')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });

    // 搜索过滤
    if (search) {
      query = query.ilike('description', `%${search}%`);
    }

    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.warn('[admin/codes][GET] 数据库连接失败，使用模拟数据', error);
      return NextResponse.json(generateMockData(page, pageSize));
    }

    const codes = (data as AccessCode[]) || [];

    // 过滤状态
    let filteredCodes = codes.map((code): UiCode => {
      const codeStatus = deriveCodeStatus(code);
      const usageMaxLabel = code.max_uses >= CODE_CONSTANTS.UNLIMITED_MAX_USES ? '∞' : String(code.max_uses);

      return {
        id: code.id,
        displayCode: formatDisplayCode(code),
        status: codeStatus,
        expiresAt: code.expires_at,
        usage: `${code.used_count}/${usageMaxLabel}`,
        description: code.description,
      };
    });

    if (status !== 'all') {
      filteredCodes = filteredCodes.filter((code) => code.status === status);
    }

    const response: CodeListResponse = {
      items: filteredCodes,
      total: count || 0,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('[admin/codes][GET]', error);
    // 降级到模拟数据
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    return NextResponse.json(generateMockData(page, pageSize));
  }
}

/**
 * POST /api/admin/codes - 创建验证码
 */
export async function POST(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const body = (await request.json()) as CreateCodeInput;
    const supabase = createServerClient();

    const expiresAtISO = new Date(body.expiresAt).toISOString();
    const description = body.description?.trim() || null;
    const maxUses = Number.isFinite(body.maxUses) && body.maxUses > 0 ? body.maxUses : CODE_CONSTANTS.UNLIMITED_MAX_USES;

    if (body.mode === 'custom') {
      // 自定义验证码
      const plain = body.plainCode?.trim().toUpperCase();
      if (!plain) {
        return NextResponse.json({ message: '自定义验证码不能为空' }, { status: 400 });
      }
      if (plain.length < CODE_CONSTANTS.MIN_CODE_LENGTH) {
        return NextResponse.json({ message: `验证码至少 ${CODE_CONSTANTS.MIN_CODE_LENGTH} 位` }, { status: 400 });
      }

      const codeHash = await hashCode(plain);
      const { data, error } = await supabase
        .from('access_codes')
        .insert({
          code_hash: codeHash,
          plain_code: plain,
          expires_at: expiresAtISO,
          max_uses: maxUses,
          description,
        })
        .select('id, created_at')
        .single();

      if (error) {
        if (error.code === '23505') {
          return NextResponse.json({ message: '验证码已存在' }, { status: 400 });
        }
        throw error;
      }

      const result: CreateCodeResult = {
        ids: [data.id],
        plainCodes: [plain],
        batchCreatedAt: data.created_at,
      };

      return NextResponse.json(result, { status: 201 });
    }

    // 随机生成验证码
    const quantity = Math.min(CODE_CONSTANTS.BULK_GENERATION_LIMIT, Math.max(1, body.quantity || 1));
    const plainCodes = Array.from({ length: quantity }, () => generatePlainCode());

    const rows = await Promise.all(
      plainCodes.map(async (plain) => ({
        code_hash: await hashCode(plain),
        plain_code: plain,
        expires_at: expiresAtISO,
        max_uses: maxUses,
        description,
      }))
    );

    const { data, error } = await supabase.from('access_codes').insert(rows).select('id, created_at');

    if (error) throw error;

    const inserted = (data as AccessCode[]) || [];
    const result: CreateCodeResult = {
      ids: inserted.map((row) => row.id),
      plainCodes,
      batchCreatedAt: inserted[0]?.created_at || new Date().toISOString(),
    };

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('[admin/codes][POST]', error);
    return NextResponse.json({ message: '创建验证码失败', details: String(error) }, { status: 400 });
  }
}
