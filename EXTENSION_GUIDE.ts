/**
 * SRI 题库扩展指南
 * 如何基于现有题库添加新题目或新维度
 */

// ============ 扩展方式 1: 添加新题目到现有维度 ============

/**
 * 步骤 1: 在对应的题库文件中添加题目
 * 例如：在 sri-quick.ts 中添加羞耻感维度的新题目
 */

const newShameQuestion = {
  text: '新的羞耻感相关题目',
  dimensionKey: 'shame' as const,
  reverse: false,
  tier: 'free' as const,
};

// 然后将其添加到 shameQuestions 数组中

// ============ 扩展方式 2: 添加新的维度 ============

/**
 * 步骤 1: 更新类型定义
 * 在 lib/types/sri.ts 中添加新的维度类型
 */

// export type SRIDimensionKey = 'shame' | 'guilt' | 'inhibition' | 'excitation' | 'newDimension';

/**
 * 步骤 2: 在 dimensions.ts 中添加维度元数据
 */

/*
export const SRI_DIMENSIONS: Record<string, SRIDimensionMeta> = {
  // ... 现有维度
  newDimension: {
    key: 'newDimension',
    label: '新维度名称',
    shortLabel: '新维度',
    description: '新维度的详细描述',
    highDescription: '高分时的解读',
    lowDescription: '低分时的解读',
    icon: 'icon-name',
    color: '#hexcolor',
  },
};
*/

/**
 * 步骤 3: 添加题目
 * 在 sri-quick.ts 或 sri-premium.ts 中创建新维度的题目数组
 */

/*
const newDimensionQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '题目文本 1',
    dimensionKey: 'newDimension',
    reverse: false,
    tier: 'free',
  },
  // ... 更多题目
];
*/

/**
 * 步骤 4: 更新计分算法
 * 在 sri-scorer.ts 中的权重配置中添加新维度
 */

/*
const weights = {
  shame: 0.25,
  guilt: 0.25,
  inhibition: 0.25,
  excitation: 0.25,
  newDimension: 0.0, // 新维度的权重
};
*/

/**
 * 步骤 5: 添加解读文案
 * 在 interpretations.ts 中添加新维度的解读
 */

/*
export const DIMENSION_INTERPRETATIONS: Record<string, {...}> = {
  // ... 现有维度
  newDimension: {
    low: { range: '0-35 分', description: '...', suggestions: [...] },
    medium: { range: '36-65 分', description: '...', suggestions: [...] },
    high: { range: '66-100 分', description: '...', suggestions: [...] },
  },
};
*/

// ============ 扩展方式 3: 创建变体题库 ============

/**
 * 例如：创建针对特定人群的题库变体
 * - 青少年版本
 * - 老年版本
 * - 特定文化背景版本
 */

/*
// lib/quizzes/sri-quick-teen.ts
export const sriQuickTeenQuizConfig: SRIQuizConfig = {
  slug: 'sri-quick-teen',
  version: 'quick',
  title: '性压抑指数快速测评（青少年版）',
  description: '适合 13-18 岁青少年的版本',
  tier: 'free',
  totalQuestions: 30, // 减少题目数量
  options: SRI_LIKERT_OPTIONS,
  questions: teenAdjustedQuestions, // 调整后的题目
};
*/

// ============ 扩展方式 4: 添加子维度 ============

/**
 * 将现有维度细分为子维度
 * 例如：将"羞耻感"细分为"身体羞耻"和"社会羞耻"
 */

/*
interface ExtendedSRIQuestion extends SRIQuestion {
  subDimension?: string; // 可选的子维度标识
}

const bodyShameQuestions: ExtendedSRIQuestion[] = [
  {
    id: 'sri-q1',
    order: 1,
    text: '我对自己的身体形象感到羞愧',
    dimensionKey: 'shame',
    subDimension: 'body-shame', // 子维度标识
    reverse: false,
    tier: 'free',
  },
  // ...
];
*/

// ============ 扩展方式 5: 动态题库 ============

/**
 * 根据用户的前几题答案动态调整后续题目
 * 实现自适应测评 (CAT - Computerized Adaptive Testing)
 */

/*
export function getAdaptiveQuestions(
  baseQuestions: SRIQuestion[],
  previousAnswers: AnswerMap
): SRIQuestion[] {
  // 计算中期得分
  const interimScore = calculateInterimScore(previousAnswers);

  // 根据得分选择合适难度的题目
  if (interimScore > 70) {
    // 高压抑，选择更细致的探索性题目
    return [...baseQuestions, ...deepExplorationQuestions];
  } else if (interimScore < 30) {
    // 低压抑，减少题目数量
    return baseQuestions.slice(0, 30);
  }

  return baseQuestions;
}
*/

// ============ 扩展方式 6: 多语言支持 ============

/**
 * 为题库添加国际化支持
 */

/*
interface LocalizedSRIQuestion extends SRIQuestion {
  translations: {
    'zh-CN': string; // 简体中文
    'en-US': string; // 英语
    'ja-JP': string; // 日语
    // ... 其他语言
  };
}

export function getLocalizedQuiz(
  quiz: SRIQuizConfig,
  locale: string
): SRIQuizConfig {
  return {
    ...quiz,
    questions: quiz.questions.map(q => ({
      ...q,
      text: q.translations?.[locale] || q.text,
    })),
  };
}
*/

// ============ 扩展方式 7: 添加权重系统 ============

/**
 * 为不同题目设置不同权重
 */

/*
const weightedQuestion: SRIQuestion = {
  id: 'sri-q1',
  order: 1,
  text: '核心题目，权重更高',
  dimensionKey: 'shame',
  reverse: false,
  tier: 'free',
  weight: 1.5, // 该题权重为普通题的 1.5 倍
};

// 在计分时考虑权重
function calculateWeightedDimensionScore(
  dimensionQuestions: SRIQuestion[],
  answers: AnswerMap
): number {
  let weightedSum = 0;
  let totalWeight = 0;

  dimensionQuestions.forEach(q => {
    const answer = answers[q.id];
    const weight = q.weight || 1.0;

    if (answer) {
      weightedSum += answer * weight;
      totalWeight += weight;
    }
  });

  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}
*/

// ============ 扩展方式 8: 添加验证规则 ============

/**
 * 为题目添加自定义验证规则
 */

/*
interface ValidatedSRIQuestion extends SRIQuestion {
  validators?: Array<{
    type: 'required' | 'consistency' | 'time-limit';
    message: string;
    check: (answer: string, context: any) => boolean;
  }>;
}

const validatedQuestion: ValidatedSRIQuestion = {
  id: 'sri-q1',
  order: 1,
  text: '题目文本',
  dimensionKey: 'shame',
  reverse: false,
  tier: 'free',
  validators: [
    {
      type: 'consistency',
      message: '该答案与您之前的答案存在矛盾',
      check: (answer, context) => {
        // 检查答案一致性
        return true;
      },
    },
  ],
};
*/

export const EXTENSION_GUIDE = {
  addQuestions: '添加新题目到现有维度',
  addDimensions: '添加新的评估维度',
  createVariants: '创建针对特定人群的变体',
  addSubDimensions: '细分现有维度',
  adaptiveTesting: '实现自适应测评',
  i18n: '添加多语言支持',
  weightedScoring: '实现加权计分',
  validation: '添加答案验证规则',
};

console.log('📚 SRI 题库扩展指南');
console.log('详细说明请查看本文件的注释内容');
console.log('');
console.log('支持的扩展方式:');
Object.entries(EXTENSION_GUIDE).forEach(([key, desc]) => {
  console.log(`  - ${desc}`);
});
