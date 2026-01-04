'use client';

import { useEffect, useState } from 'react';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileText, Clock, ChevronRight, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { SRIResult } from '@/lib/types/sri';
import { cn } from '@/lib/utils';

interface TestRecord {
  slug: string;
  title: string;
  result: SRIResult;
  timestamp: string;
}

export default function TestsPage() {
  const [records, setRecords] = useState<TestRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTestRecords();
  }, []);

  const loadTestRecords = () => {
    const testRecords: TestRecord[] = [];

    // 检查 localStorage 中所有的测试结果
    const quizzes = [
      { slug: 'sri-quick', title: '性压抑指数快速测评' },
      { slug: 'sri-full', title: '性压抑指数完整测评' },
    ];

    quizzes.forEach(({ slug, title }) => {
      const resultData = localStorage.getItem(`sri-result:${slug}`);
      if (resultData) {
        try {
          const result = JSON.parse(resultData) as SRIResult;
          testRecords.push({
            slug,
            title,
            result,
            timestamp: result.meta.timestamp,
          });
        } catch (error) {
          console.error(`Failed to parse result for ${slug}:`, error);
        }
      }
    });

    // 按时间倒序排列
    testRecords.sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    setRecords(testRecords);
    setLoading(false);
  };

  const handleDelete = (slug: string) => {
    if (confirm('确定要删除这条测试记录吗？')) {
      localStorage.removeItem(`sri-result:${slug}`);
      localStorage.removeItem(`sri-answers:${slug}`);
      loadTestRecords();
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-600 bg-green-50';
      case 'medium':
        return 'text-amber-600 bg-amber-50';
      case 'high':
        return 'text-orange-600 bg-orange-50';
      case 'very-high':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'low':
        return '低压抑';
      case 'medium':
        return '轻度压抑';
      case 'high':
        return '中度压抑';
      case 'very-high':
        return '高度压抑';
      default:
        return '未知';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">我的测试</h1>
          <p className="text-pink-100 text-lg">查看历史测评记录</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <Card className="p-8 text-center">
            <p className="text-gray-600">加载中...</p>
          </Card>
        ) : records.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">暂无测试记录</h2>
            <p className="text-gray-600 mb-6">开始你的第一次测评吧</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg hover:from-pink-600 hover:to-pink-700 transition-colors"
            >
              <Clock className="w-5 h-5" />
              开始测评
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {records.map((record) => (
              <Card key={record.slug} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {record.title}
                      </h3>
                      <span
                        className={cn(
                          'px-3 py-1 rounded-full text-sm font-medium',
                          getLevelColor(record.result.level)
                        )}
                      >
                        {getLevelText(record.result.level)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">总分</p>
                        <p className="text-xl font-bold text-gray-900">
                          {record.result.totalScore}
                          <span className="text-sm text-gray-500">/100</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">百分位</p>
                        <p className="text-xl font-bold text-gray-900">
                          {record.result.percentile}
                          <span className="text-sm text-gray-500">%</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">答题数</p>
                        <p className="text-xl font-bold text-gray-900">
                          {record.result.meta.answered}
                          <span className="text-sm text-gray-500">/{record.result.meta.total}</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">测试时间</p>
                        <p className="text-sm font-medium text-gray-700">
                          {format(new Date(record.timestamp), 'MM月dd日 HH:mm', { locale: zhCN })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link href={`/tests/${record.slug}/result`} className="flex-1">
                        <Button variant="gradient" className="w-full">
                          查看详细报告
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(record.slug)}
                        className="flex-shrink-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <div className="text-center pt-4">
              <Link href="/">
                <Button variant="outline" size="lg">
                  开始新的测评
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
}
