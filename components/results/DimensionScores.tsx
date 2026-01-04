'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SRIDimensionScore } from '@/lib/types/sri';
import { SRI_DIMENSIONS } from '@/lib/constants/dimensions';
import { cn } from '@/lib/utils';

interface DimensionScoresProps {
  dimensions: Record<string, SRIDimensionScore>;
}

export function DimensionScores({ dimensions }: DimensionScoresProps) {
  return (
    <div className="space-y-4">
      {Object.values(dimensions).map((dimension, index) => {
        const meta = SRI_DIMENSIONS[dimension.key];
        const percentage = dimension.percentage;

        // 根据分数确定颜色
        let colorClass = '';
        let bgClass = '';
        if (percentage >= 66) {
          colorClass = 'text-red-600';
          bgClass = 'bg-red-500';
        } else if (percentage >= 34) {
          colorClass = 'text-amber-600';
          bgClass = 'bg-amber-500';
        } else {
          colorClass = 'text-green-600';
          bgClass = 'bg-green-500';
        }

        return (
          <Card
            key={dimension.key}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{meta.label}</span>
                <span className={cn('text-2xl font-bold', colorClass)}>
                  {dimension.normalizedScore}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* 进度条 */}
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={cn('h-full transition-all duration-500', bgClass)}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                {/* 描述 */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {meta.description}
                </p>

                {/* 答题统计 */}
                <p className="text-xs text-gray-500">
                  已回答 {dimension.itemCount} 题 · 原始分数 {dimension.rawScore.toFixed(1)}/5
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
