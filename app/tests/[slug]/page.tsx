import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { ArrowRight, Clock, FileText, Shield, Sparkles } from 'lucide-react';
import { getSRIQuizConfig } from '@/lib/quizzes';

interface TestPageProps {
  params: {
    slug: string;
  };
}

export default function TestPage({ params }: TestPageProps) {
  const quiz = getSRIQuizConfig(params.slug);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center pb-24">
        <Card className="p-8 text-center max-w-md mx-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">测试不存在</h1>
          <Link href="/">
            <Button variant="gradient">返回首页</Button>
          </Link>
        </Card>
        <BottomNavigation />
      </div>
    );
  }

  const isQuick = params.slug === 'sri-quick';

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 rounded-full">
            <p className="text-sm font-medium">
              {quiz.tier === 'free' ? '免费测评' : '完整版测评'}
            </p>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{quiz.title}</h1>
          <p className="text-pink-100 text-lg mb-8">{quiz.description}</p>
          <Link href={`/tests/${params.slug}/quiz`}>
            <Button variant="outline" size="xl" className="bg-white text-pink-600 hover:bg-pink-50 border-0">
              开始测评
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* 测评信息 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: FileText,
              label: '题目数量',
              value: `${quiz.totalQuestions} 题`,
            },
            {
              icon: Clock,
              label: '完成时间',
              value: isQuick ? '8-12 分钟' : '20-30 分钟',
            },
            {
              icon: Sparkles,
              label: '评估维度',
              value: '4 个维度',
            },
            {
              icon: Shield,
              label: '隐私保护',
              value: '本地存储',
            },
          ].map((item, index) => (
            <Card key={index} className="p-6 text-center">
              <item.icon className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className="font-semibold text-gray-900">{item.value}</p>
            </Card>
          ))}
        </div>

        {/* 测评特点 */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">测评特点</h2>
          <div className="space-y-4">
            {(isQuick
              ? [
                  {
                    title: '快速评估',
                    description: '39 道精选题目，快速了解你的性健康状态',
                  },
                  {
                    title: '四大维度',
                    description: '覆盖羞耻感、内疚冲突、自我抑制、活力接纳',
                  },
                  {
                    title: '即时反馈',
                    description: '完成后立即获得详细的分析报告',
                  },
                  {
                    title: '完全免费',
                    description: '无需注册，保护隐私，完全免费使用',
                  },
                ]
              : [
                  {
                    title: '深度分析',
                    description: '117 道题目，提供更全面、细致的评估',
                  },
                  {
                    title: '详细解读',
                    description: '每个维度深入分析，提供个性化改善建议',
                  },
                  {
                    title: '专业报告',
                    description: '生成完整的测评报告，可供长期参考',
                  },
                  {
                    title: '持续跟踪',
                    description: '支持多次测评对比，追踪改善进展',
                  },
                ]
            ).map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* 注意事项 */}
        <Card className="p-8 bg-amber-50 border-amber-200">
          <h2 className="text-xl font-semibold text-amber-900 mb-4">测评须知</h2>
          <ul className="space-y-2 text-sm text-amber-800">
            <li className="flex gap-2">
              <span>•</span>
              <span>请在安静、放松的环境中完成测评</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>诚实作答，根据真实感受选择，而非"应该"的答案</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>测评过程可随时暂停，答案会自动保存</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>结果仅供参考，不作为临床诊断依据</span>
            </li>
          </ul>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Link href={`/tests/${params.slug}/quiz`}>
            <Button variant="gradient" size="xl" className="w-full sm:w-auto">
              开始测评
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
