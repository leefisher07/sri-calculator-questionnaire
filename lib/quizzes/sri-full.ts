/**
 * SRI 完整版题库配置
 * 整合快速版 (39 题) + 收费扩展 (78 题) = 117 题
 */

import { SRIQuizConfig, SRIQuestion } from '../types/sri';
import { SRI_LIKERT_OPTIONS } from '../constants/dimensions';
import { sriQuickQuestions } from './sri-quick';
import { sriPremiumQuestions } from './sri-premium';

/**
 * 生成完整版题目列表
 * 包含：快速版 39 题 + 收费版 78 题
 */
const generateFullQuestions = (): SRIQuestion[] => {
  // 1. 快速版题目 (已有 ID 和 order)
  const quickQuestions = [...sriQuickQuestions];

  // 2. 收费版额外题目 (需要添加 ID 和 order)
  const premiumQuestionsWithMeta = sriPremiumQuestions.map((q, index) => ({
    ...q,
    id: `sri-full-q${40 + index}`, // 从 40 开始编号
    order: 40 + index,
  }));

  // 3. 合并两个题库
  return [...quickQuestions, ...premiumQuestionsWithMeta];
};

/**
 * 完整版题库（117 题）
 */
export const sriFullQuestions: SRIQuestion[] = generateFullQuestions();

/**
 * 完整版题库配置
 */
export const sriFullQuizConfig: SRIQuizConfig = {
  slug: 'sri-full',
  version: 'full',
  title: '性压抑指数完整测评',
  description: '117 道题，20-30 分钟，深度剖析你的性健康全貌',
  tier: 'premium',
  totalQuestions: 117,
  options: SRI_LIKERT_OPTIONS,
  questions: sriFullQuestions,
};

/**
 * 验证题库完整性
 */
export const validateFullQuiz = (): {
  valid: boolean;
  errors: string[];
  stats: {
    total: number;
    byTier: { free: number; premium: number };
    byDimension: Record<string, { free: number; premium: number; total: number }>;
  };
} => {
  const errors: string[] = [];
  const stats = {
    total: sriFullQuestions.length,
    byTier: { free: 0, premium: 0 },
    byDimension: {
      shame: { free: 0, premium: 0, total: 0 },
      guilt: { free: 0, premium: 0, total: 0 },
      inhibition: { free: 0, premium: 0, total: 0 },
      excitation: { free: 0, premium: 0, total: 0 },
    },
  };

  // 统计题目分布
  sriFullQuestions.forEach((q) => {
    stats.byTier[q.tier]++;
    stats.byDimension[q.dimensionKey][q.tier]++;
    stats.byDimension[q.dimensionKey].total++;
  });

  // 验证总题数
  if (stats.total !== 117) {
    errors.push(`总题数错误: 期望 117，实际 ${stats.total}`);
  }

  // 验证快速版题数
  if (stats.byTier.free !== 39) {
    errors.push(`快速版题数错误: 期望 39，实际 ${stats.byTier.free}`);
  }

  // 验证收费版题数
  if (stats.byTier.premium !== 78) {
    errors.push(`收费版题数错误: 期望 78，实际 ${stats.byTier.premium}`);
  }

  // 验证各维度题数
  const expectedDimensions = {
    shame: 30,
    guilt: 30,
    inhibition: 30,
    excitation: 27,
  };

  Object.entries(expectedDimensions).forEach(([dim, expected]) => {
    const actual = stats.byDimension[dim as keyof typeof stats.byDimension].total;
    if (actual !== expected) {
      errors.push(`${dim} 维度题数错误: 期望 ${expected}，实际 ${actual}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    stats,
  };
};
