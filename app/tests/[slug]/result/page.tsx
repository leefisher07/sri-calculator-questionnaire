'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { DimensionScores } from '@/components/results/DimensionScores';
import { RadarChartComponent } from '@/components/results/RadarChart';
import { getSRIQuizConfig } from '@/lib/quizzes';
import { scoreSRI } from '@/lib/results/sri-scorer';
import { SRIResult } from '@/lib/types/sri';
import { SRI_LEVEL_INTERPRETATIONS } from '@/lib/constants/interpretations';
import { Loader2, AlertCircle, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResultPageProps {
  params: {
    slug: string;
  };
}

export default function ResultPage({ params }: ResultPageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SRIResult | null>(null);

  const quiz = getSRIQuizConfig(params.slug);

  useEffect(() => {
    const loadResult = async () => {
      try {
        if (!quiz) {
          setError('测试不存在');
          setLoading(false);
          return;
        }

        // 从 localStorage 读取答案
        const storedData = localStorage.getItem(`sri-answers:${params.slug}`);
        if (!storedData) {
          setError('未找到答题数据，请重新测试');
          setLoading(false);
          return;
        }

        const { answers } = JSON.parse(storedData);

        // 计算结果
        const calculatedResult = scoreSRI(quiz, answers);

        // 保存结果
        localStorage.setItem(
          `sri-result:${params.slug}`,
          JSON.stringify(calculatedResult)
        );

        setResult(calculatedResult);
        setLoading(false);
      } catch (err) {
        console.error('Result calculation error:', err);
        setError('结果计算失败，请重试');
        setLoading(false);
      }
    };

    loadResult();
  }, [params.slug, quiz]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="w-12 h-12 text-pink-500 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            正在生成测试结果...
          </h2>
          <p className="text-gray-600">AI正在分析你的答案，请稍候</p>
        </Card>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center pb-20">
        <Card className="p-8 text-center max-w-md mx-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{error || '测试不存在'}</h1>
          <div className="space-y-3">
            <Button
              onClick={() => router.push(`/tests/${params.slug}/quiz`)}
              variant="gradient"
              className="w-full"
            >
              重新测试
            </Button>
            <Button
              onClick={() => router.push('/')}
              variant="outline"
              className="w-full"
            >
              返回首页
            </Button>
          </div>
        </Card>
        <BottomNavigation />
      </div>
    );
  }

  const levelInfo = SRI_LEVEL_INTERPRETATIONS[result.level];

  // 等级图标
  const LevelIcon = {
    low: CheckCircle2,
    medium: AlertTriangle,
    high: AlertCircle,
    'very-high': XCircle,
  }[result.level];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-20">
      {/* 顶部提示 */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-center py-4 px-4 shadow-md">
        <p className="text-sm font-medium">注：测试结果仅供参考，不作诊断使用</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 主要结果卡片 */}
        <Card className="p-8 text-center mb-8 animate-fade-in">
          <div className="mb-6">
            <div
              className={cn(
                'inline-flex items-center justify-center w-20 h-20 rounded-full mb-4',
                result.level === 'low' && 'bg-green-100',
                result.level === 'medium' && 'bg-amber-100',
                result.level === 'high' && 'bg-orange-100',
                result.level === 'very-high' && 'bg-red-100'
              )}
            >
              <LevelIcon
                className={cn(
                  'w-10 h-10',
                  result.level === 'low' && 'text-green-600',
                  result.level === 'medium' && 'text-amber-600',
                  result.level === 'high' && 'text-orange-600',
                  result.level === 'very-high' && 'text-red-600'
                )}
              />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {result.totalScore}
              <span className="text-2xl text-gray-500">/100</span>
            </h1>
            <p
              className={cn(
                'text-xl font-semibold mb-2',
                result.level === 'low' && 'text-green-600',
                result.level === 'medium' && 'text-amber-600',
                result.level === 'high' && 'text-orange-600',
                result.level === 'very-high' && 'text-red-600'
              )}
            >
              {levelInfo.title}
            </p>
            <p className="text-gray-600">
              超过 <span className="font-semibold">{result.percentile}%</span> 的用户
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed">{levelInfo.description}</p>
        </Card>

        {/* 雷达图 */}
        <RadarChartComponent dimensions={result.dimensions} />

        {/* 维度详细分数 */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">维度详细分析</h2>
          <DimensionScores dimensions={result.dimensions} />
        </div>

        {/* 整体解读 */}
        <Card className="mt-8 animate-fade-in animate-delay-300">
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">整体解读</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">总体评估</h4>
                <p className="text-gray-700 leading-relaxed">
                  {result.interpretation.overall}
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">主要特征</h4>
                <p className="text-gray-700 leading-relaxed">
                  {result.interpretation.primary}
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">次要特征</h4>
                <p className="text-gray-700 leading-relaxed">
                  {result.interpretation.secondary}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* 改善建议 */}
        <Card className="mt-8 animate-fade-in animate-delay-400">
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">改善建议</h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* 操作按钮 */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => router.push(`/tests/${params.slug}/quiz`)}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            重新测试
          </Button>
          <Button onClick={() => router.push('/')} variant="gradient" size="lg" className="flex-1">
            返回首页
          </Button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
