'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { SRIDimensionScore } from '@/lib/types/sri';

interface RadarChartComponentProps {
  dimensions: Record<string, SRIDimensionScore>;
}

export function RadarChartComponent({ dimensions }: RadarChartComponentProps) {
  const data = Object.values(dimensions).map((dim) => ({
    dimension: dim.label,
    value: dim.normalizedScore,
    fullMark: 100,
  }));

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>四大维度分析</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data}>
            <PolarGrid stroke="#FDA4AF" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fill: '#6B7280', fontSize: 14 }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9CA3AF' }} />
            <Radar
              dataKey="value"
              stroke="#EC4899"
              fill="#EC4899"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
