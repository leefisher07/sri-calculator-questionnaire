'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { SRIQuizConfig, AnswerMap } from '@/lib/types/sri';
import { cn } from '@/lib/utils';

interface QuizRunnerProps {
  quiz: SRIQuizConfig;
  testSlug: string;
}

export function QuizRunner({ quiz, testSlug }: QuizRunnerProps) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});

  const currentQuestion = quiz.questions[currentIndex];
  const progress = Math.round(((currentIndex + 1) / quiz.totalQuestions) * 100);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === quiz.totalQuestions - 1;
  const currentAnswer = answers[currentQuestion?.id];

  // 安全检查
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600">加载题目中...</p>
        </Card>
      </div>
    );
  }

  const handleSelectOption = useCallback(
    (optionId: string) => {
      const updatedAnswers = {
        ...answers,
        [currentQuestion.id]: optionId,
      };

      setAnswers(updatedAnswers);

      // 自动跳转到下一题
      setTimeout(() => {
        if (isLast) {
          // 最后一题，保存答案到 localStorage
          try {
            localStorage.setItem(
              `sri-answers:${testSlug}`,
              JSON.stringify({
                answers: updatedAnswers,
                timestamp: new Date().toISOString(),
              })
            );
          } catch (error) {
            console.error('Failed to save answers:', error);
          }

          // 跳转到结果页
          router.push(`/tests/${testSlug}/result`);
        } else {
          setCurrentIndex((prev) => prev + 1);
        }
      }, 300);
    },
    [answers, currentQuestion.id, isLast, router, testSlug]
  );

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!currentAnswer) {
      toast.error('请先选择一个选项');
      return;
    }
    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // 保存并跳转
      try {
        localStorage.setItem(
          `sri-answers:${testSlug}`,
          JSON.stringify({
            answers,
            timestamp: new Date().toISOString(),
          })
        );
      } catch (error) {
        console.error('Failed to save answers:', error);
      }
      router.push(`/tests/${testSlug}/result`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-20">
      {/* 进度条 */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              题目 {currentIndex + 1} / {quiz.totalQuestions}
            </span>
            <span className="text-sm font-medium text-pink-600">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* 题目内容 */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card className="p-6 sm:p-8 mb-6">
          <div className="mb-6">
            <div className="inline-block bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium mb-4">
              第 {currentQuestion.order} 题
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 leading-relaxed">
              {currentQuestion.text}
            </h2>
          </div>

          {/* 选项列表 */}
          <div className="space-y-3">
            {quiz.options.map((option) => {
              const isSelected = currentAnswer === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(option.id)}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border-2 transition-all',
                    isSelected
                      ? 'border-pink-500 bg-pink-50 shadow-md'
                      : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                        isSelected ? 'border-pink-500 bg-pink-500' : 'border-gray-300'
                      )}
                    >
                      {isSelected && <div className="w-3 h-3 rounded-full bg-white" />}
                    </div>
                    <span
                      className={cn(
                        'text-base sm:text-lg',
                        isSelected ? 'text-pink-600 font-medium' : 'text-gray-700'
                      )}
                    >
                      {option.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* 导航按钮 */}
        <div className="flex items-center justify-between gap-4">
          <Button
            onClick={handlePrev}
            disabled={isFirst}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            上一题
          </Button>
          <Button
            onClick={handleNext}
            disabled={!currentAnswer}
            size="lg"
            variant="gradient"
            className="flex-1"
          >
            {isLast ? '完成测试' : '下一题'}
            {!isLast && <ChevronRight className="w-5 h-5 ml-1" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
