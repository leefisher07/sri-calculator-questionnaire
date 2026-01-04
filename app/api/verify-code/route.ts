import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/client';
import { verifyCodeHash } from '@/lib/utils/codes';
import { CODE_CONSTANTS } from '@/lib/utils/codes';
import type { AccessCode, VerifyCodeResponse } from '@/lib/types/codes';

/**
 * 验证码验证 API
 * POST /api/verify-code
 *
 * 功能：
 * 1. 验证验证码是否存在且有效
 * 2. 检查过期时间
 * 3. 检查使用次数限制
 * 4. 验证成功后增加使用次数
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code || typeof code !== 'string') {
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '验证码不能为空' },
        { status: 400 }
      );
    }

    const plainCode = code.trim().toUpperCase();
    const supabase = createServerClient();

    // 查询所有验证码
    const { data: codes, error: fetchError } = await supabase
      .from('access_codes')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.error('Database error:', fetchError);
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '数据库查询失败' },
        { status: 500 }
      );
    }

    if (!codes || codes.length === 0) {
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '验证码错误' },
        { status: 401 }
      );
    }

    // 查找匹配的验证码
    let matchedCode: AccessCode | null = null;

    for (const dbCode of codes as AccessCode[]) {
      // 先尝试明文匹配（如果保存了明文）
      if (dbCode.plain_code && dbCode.plain_code === plainCode) {
        matchedCode = dbCode;
        break;
      }

      // 尝试哈希匹配
      const isMatch = await verifyCodeHash(plainCode, dbCode.code_hash);
      if (isMatch) {
        matchedCode = dbCode;
        break;
      }
    }

    if (!matchedCode) {
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '验证码错误' },
        { status: 401 }
      );
    }

    // 检查验证码是否过期
    const now = Date.now();
    const expiresAt = new Date(matchedCode.expires_at).getTime();

    if (Number.isNaN(expiresAt) || expiresAt <= now) {
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '验证码已过期' },
        { status: 401 }
      );
    }

    // 检查使用次数是否已达上限
    if (matchedCode.used_count >= matchedCode.max_uses) {
      return NextResponse.json<VerifyCodeResponse>(
        { success: false, error: '验证码已达使用上限' },
        { status: 401 }
      );
    }

    // 验证成功，增加使用次数
    const { error: updateError } = await supabase
      .from('access_codes')
      .update({
        used_count: matchedCode.used_count + 1,
      })
      .eq('id', matchedCode.id);

    if (updateError) {
      console.error('Failed to update usage count:', updateError);
      // 即使更新失败，也允许用户继续（避免用户体验问题）
    }

    // 返回验证成功，包含过期时间戳
    const verifiedUntil = Date.now() + CODE_CONSTANTS.VERIFICATION_DURATION;

    return NextResponse.json<VerifyCodeResponse>({
      success: true,
      verifiedUntil,
      codeId: matchedCode.id,
      remainingUses: matchedCode.max_uses - matchedCode.used_count - 1,
    });
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json<VerifyCodeResponse>(
      { success: false, error: '服务器错误' },
      { status: 500 }
    );
  }
}
