'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { CodeVerification } from '@/components/codes/CodeVerification';
import { getSRIQuizConfig } from '@/lib/quizzes';
import { isVerified } from '@/lib/utils/verification';

interface QuizPageProps {
  params: {
    slug: string;
  };
}

export default function QuizPage({ params }: QuizPageProps) {
  const router = useRouter();
  const quiz = getSRIQuizConfig(params.slug);
  const [verified, setVerified] = useState(false);
  const [checking, setChecking] = useState(true);

  // 检查是否需要验证码
  const needsVerification = params.slug === 'sri-full';

  useEffect(() => {
    // 如果不需要验证，直接允许访问
    if (!needsVerification) {
      setVerified(true);
      setChecking(false);
      return;
    }

    // 检查验证状态
    const isUserVerified = isVerified();
    setVerified(isUserVerified);
    setChecking(false);
  }, [needsVerification]);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center">
        <Card className="p-8 text-center max-w-md mx-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">测试不存在</h1>
          <Button onClick={() => router.push('/')} variant="gradient">
            返回首页
          </Button>
        </Card>
      </div>
    );
  }

  // 正在检查验证状态
  if (checking) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600">正在检查访问权限...</p>
        </Card>
      </div>
    );
  }

  // 需要验证但未验证
  if (needsVerification && !verified) {
    return (
      <CodeVerification
        onVerified={() => setVerified(true)}
        onSkip={() => router.push('/tests/sri-quick/quiz')}
      />
    );
  }

  // 验证通过或不需要验证，显示测评
  return <QuizRunner quiz={quiz} testSlug={params.slug} />;
}
