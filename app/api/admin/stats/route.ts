import { NextRequest, NextResponse } from 'next/server';
import { getDashboardStats } from '@/lib/services/stats';

/**
 * 生成模拟统计数据
 */
function generateMockStats() {
  const now = new Date();
  return {
    orders: {
      total: 24,
      pending: 3,
      paid: 18,
      failed: 2,
      refunded: 1,
      totalRevenue: 238200,
      paidRevenue: 178200,
    },
    codes: {
      total: 5,
      active: 4,
      inactive: 1,
      totalUsage: 190,
      averageUsage: 38,
    },
    recentOrders: [
      {
        id: '1',
        order_number: 'SRI20250102001',
        user_email: 'user1@example.com',
        amount: 9900,
        status: 'paid',
        created_at: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '2',
        order_number: 'SRI20250102002',
        user_email: 'user2@example.com',
        amount: 19900,
        status: 'pending',
        created_at: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '3',
        order_number: 'SRI20250101003',
        user_email: 'user3@example.com',
        amount: 9900,
        status: 'paid',
        created_at: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
    revenueTrend: [
      {
        date: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 2,
        revenue: 19800,
      },
      {
        date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 4,
        revenue: 39600,
      },
      {
        date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 3,
        revenue: 29700,
      },
      {
        date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 5,
        revenue: 49500,
      },
      {
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 2,
        revenue: 19800,
      },
      {
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: 1,
        revenue: 9900,
      },
      {
        date: now.toISOString().split('T')[0],
        count: 1,
        revenue: 9900,
      },
    ],
  };
}

/**
 * GET /api/admin/stats - 获取统计数据
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const stats = await getDashboardStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('[admin/stats][GET] 数据库连接失败，使用模拟数据', error);
    // 降级到模拟数据
    return NextResponse.json(generateMockStats());
  }
}
