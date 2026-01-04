/**
 * SRI 计分算法
 * 基于 Sexual Repression Index (SRI) v3.1.5 模型
 */

import {
  AnswerMap,
  SRIQuizConfig,
  SRIResult,
  SRIDimensionScore,
  SRILevel,
  SRIDimensionKey,
} from '../types/sri';
import { SRI_DIMENSIONS, SRI_VERSION } from '../constants/dimensions';
import {
  SRI_LEVEL_INTERPRETATIONS,
  DIMENSION_INTERPRETATIONS,
  generateRecommendations,
} from '../constants/interpretations';

/**
 * 反向计分函数
 * 将 1-5 转换为 5-1
 */
function reverseScore(value: number, min: number = 1, max: number = 5): number {
  return max + min - value;
}

/**
 * 标准化分数（1-5 转换为 0-100）
 */
function normalizeScore(rawScore: number, min: number = 1, max: number = 5): number {
  const normalized = ((rawScore - min) / (max - min)) * 100;
  return Math.round(Math.max(0, Math.min(100, normalized)));
}

/**
 * 判定 SRI 等级
 */
function determineSRILevel(totalScore: number): SRILevel {
  if (totalScore <= 35) return 'low';
  if (totalScore <= 55) return 'medium';
  if (totalScore <= 75) return 'high';
  return 'very-high';
}

/**
 * 计算单个维度得分
 */
function calculateDimensionScore(
  dimensionKey: SRIDimensionKey,
  quiz: SRIQuizConfig,
  answers: AnswerMap
): SRIDimensionScore {
  const dimensionQuestions = quiz.questions.filter(
    (q) => q.dimensionKey === dimensionKey
  );

  let totalScore = 0;
  let answeredCount = 0;

  dimensionQuestions.forEach((question) => {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) return;

    const option = quiz.options.find((opt) => opt.id === selectedOptionId);
    if (!option) return;

    let score = option.value;

    // 反向计分处理
    if (question.reverse) {
      score = reverseScore(score);
    }

    // 特殊处理：excitation 维度是反向维度
    // 高分 = 高接纳 = 低压抑，所以需要反向
    if (dimensionKey === 'excitation') {
      score = reverseScore(score);
    }

    totalScore += score;
    answeredCount++;
  });

  // 计算平均分（原始分数 1-5）
  const rawScore = answeredCount > 0 ? totalScore / answeredCount : 0;

  // 标准化为 0-100
  const normalizedScore = normalizeScore(rawScore);

  return {
    key: dimensionKey,
    label: SRI_DIMENSIONS[dimensionKey].label,
    rawScore: Math.round(rawScore * 10) / 10, // 保留一位小数
    normalizedScore,
    percentage: normalizedScore,
    itemCount: answeredCount,
  };
}

/**
 * 计算总分
 * 四个维度的加权平均
 */
function calculateTotalScore(dimensionScores: Record<string, SRIDimensionScore>): number {
  const weights = {
    shame: 0.25,
    guilt: 0.25,
    inhibition: 0.25,
    excitation: 0.25,
  };

  let weightedSum = 0;
  let totalWeight = 0;

  Object.entries(weights).forEach(([dim, weight]) => {
    const score = dimensionScores[dim];
    if (score && score.itemCount > 0) {
      weightedSum += score.normalizedScore * weight;
      totalWeight += weight;
    }
  });

  return totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
}

/**
 * 计算百分位（简化版本，基于正态分布估算）
 */
function calculatePercentile(totalScore: number): number {
  // 假设总分呈正态分布，均值 50，标准差 15
  const mean = 50;
  const stdDev = 15;
  const zScore = (totalScore - mean) / stdDev;

  // 使用近似公式计算累积分布函数
  const t = 1 / (1 + 0.2316419 * Math.abs(zScore));
  const d = 0.3989423 * Math.exp((-zScore * zScore) / 2);
  const probability =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));

  let percentile = zScore >= 0 ? 1 - probability : probability;
  percentile = Math.round(percentile * 100);

  return Math.max(0, Math.min(100, percentile));
}

/**
 * 生成维度解读文本
 */
function getDimensionInterpretation(
  dimensionKey: SRIDimensionKey,
  score: number
): string {
  const interpretations = DIMENSION_INTERPRETATIONS[dimensionKey];
  if (!interpretations) return '';

  if (score <= 35) return interpretations.low.description;
  if (score <= 65) return interpretations.medium.description;
  return interpretations.high.description;
}

/**
 * 生成整体解读
 */
function generateInterpretation(
  level: SRILevel,
  dimensionScores: Record<string, SRIDimensionScore>
): {
  overall: string;
  primary: string;
  secondary: string;
} {
  const levelInfo = SRI_LEVEL_INTERPRETATIONS[level];

  // 找出得分最高的维度（主要特征）
  const sortedDimensions = Object.values(dimensionScores).sort(
    (a, b) => b.normalizedScore - a.normalizedScore
  );

  const primaryDimension = sortedDimensions[0];
  const secondaryDimension = sortedDimensions[1];

  return {
    overall: levelInfo.description,
    primary: `你在 ${primaryDimension.label} 方面表现最为突出（${primaryDimension.normalizedScore}分）。${getDimensionInterpretation(primaryDimension.key, primaryDimension.normalizedScore)}`,
    secondary: `其次是 ${secondaryDimension.label}（${secondaryDimension.normalizedScore}分）。${getDimensionInterpretation(secondaryDimension.key, secondaryDimension.normalizedScore)}`,
  };
}

/**
 * SRI 主计分函数
 */
export function scoreSRI(
  quiz: SRIQuizConfig,
  answers: AnswerMap
): SRIResult {
  // 1. 计算各维度得分
  const dimensionScores: Record<string, SRIDimensionScore> = {
    shame: calculateDimensionScore('shame', quiz, answers),
    guilt: calculateDimensionScore('guilt', quiz, answers),
    inhibition: calculateDimensionScore('inhibition', quiz, answers),
    excitation: calculateDimensionScore('excitation', quiz, answers),
  };

  // 2. 计算总分
  const totalScore = calculateTotalScore(dimensionScores);

  // 3. 判定等级
  const level = determineSRILevel(totalScore);

  // 4. 计算百分位
  const percentile = calculatePercentile(totalScore);

  // 5. 生成解读
  const interpretation = generateInterpretation(level, dimensionScores);

  // 6. 生成建议
  const dimensionScoreValues = Object.entries(dimensionScores).reduce(
    (acc, [key, score]) => {
      acc[key] = score.normalizedScore;
      return acc;
    },
    {} as Record<string, number>
  );
  const recommendations = generateRecommendations(level, dimensionScoreValues);

  // 7. 统计元数据
  const answeredCount = Object.values(dimensionScores).reduce(
    (sum, dim) => sum + dim.itemCount,
    0
  );

  return {
    totalScore,
    percentile,
    level,
    dimensions: dimensionScores,
    interpretation,
    recommendations,
    meta: {
      version: SRI_VERSION,
      tier: quiz.tier,
      timestamp: new Date().toISOString(),
      answered: answeredCount,
      total: quiz.totalQuestions,
    },
  };
}

/**
 * 验证答案完整性
 */
export function validateAnswers(
  quiz: SRIQuizConfig,
  answers: AnswerMap
): {
  valid: boolean;
  missingCount: number;
  missingQuestions: string[];
} {
  const missingQuestions: string[] = [];

  quiz.questions.forEach((q) => {
    if (!answers[q.id]) {
      missingQuestions.push(q.id);
    }
  });

  return {
    valid: missingQuestions.length === 0,
    missingCount: missingQuestions.length,
    missingQuestions,
  };
}
