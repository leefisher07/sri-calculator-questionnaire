import { NextRequest, NextResponse } from 'next/server';
import { listOrders, createOrder } from '@/lib/services/orders';
import type { OrderFilters, CreateOrderInput } from '@/lib/types/admin';

/**
 * 生成模拟订单数据
 */
function generateMockOrders(page: number, pageSize: number) {
  const mockOrders = [
    {
      id: '1',
      order_number: 'SRI20250102001',
      user_email: 'user1@example.com',
      user_phone: '13800138001',
      amount: 9900,
      status: 'paid',
      payment_method: 'alipay',
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      paid_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      order_number: 'SRI20250102002',
      user_email: 'user2@example.com',
      user_phone: '13800138002',
      amount: 19900,
      status: 'pending',
      payment_method: 'wechat',
      created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      paid_at: null,
    },
    {
      id: '3',
      order_number: 'SRI20250101003',
      user_email: 'user3@example.com',
      user_phone: null,
      amount: 9900,
      status: 'paid',
      payment_method: 'alipay',
      created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      paid_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      order_number: 'SRI20250101004',
      user_email: null,
      user_phone: '13800138004',
      amount: 29900,
      status: 'failed',
      payment_method: 'bank',
      created_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      paid_at: null,
    },
  ];

  return {
    items: mockOrders.slice((page - 1) * pageSize, page * pageSize),
    total: mockOrders.length,
  };
}

/**
 * GET /api/admin/orders - 获取订单列表
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const { searchParams } = new URL(request.url);

    const statusParam = searchParams.get('status') || 'all';

    const filters: OrderFilters = {
      page: parseInt(searchParams.get('page') || '1'),
      pageSize: parseInt(searchParams.get('pageSize') || '20'),
      status: statusParam as OrderFilters['status'],
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
    };

    const response = await listOrders(filters);
    return NextResponse.json(response);
  } catch (error) {
    console.error('[admin/orders][GET] 数据库连接失败，使用模拟数据', error);
    // 降级到模拟数据
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    return NextResponse.json(generateMockOrders(page, pageSize));
  }
}

/**
 * POST /api/admin/orders - 创建订单
 */
export async function POST(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const body = (await request.json()) as CreateOrderInput;

    // 验证必填字段
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json(
        { message: '订单金额必须大于0' },
        { status: 400 }
      );
    }

    if (!body.paymentMethod) {
      return NextResponse.json(
        { message: '请选择支付方式' },
        { status: 400 }
      );
    }

    // 验证联系方式至少提供一个
    if (!body.userEmail && !body.userPhone) {
      return NextResponse.json(
        { message: '请至少提供邮箱或手机号' },
        { status: 400 }
      );
    }

    const order = await createOrder(body);
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('[admin/orders][POST]', error);
    return NextResponse.json(
      { message: '创建订单失败', details: String(error) },
      { status: 400 }
    );
  }
}
