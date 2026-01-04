/**
 * SRI (Sexual Repression Index) v3.1.5 类型定义
 */

// ============ 维度定义 ============

/**
 * SRI 四大核心维度
 * - shame: 羞耻感 - 对性话题、性行为的羞耻和尴尬程度
 * - guilt: 内疚冲突 - 性相关的内疚感和道德冲突
 * - inhibition: 自我抑制 - 在性表达和亲密关系中的抑制程度
 * - excitation: 活力接纳 - 对性愉悦和亲密体验的开放接纳度（反向维度）
 */
export type SRIDimensionKey = 'shame' | 'guilt' | 'inhibition' | 'excitation';

// ============ 题目类型 ============

/**
 * 题目访问层级
 */
export type QuestionTier = 'free' | 'premium';

/**
 * 单个选项
 */
export interface SRIOption {
  id: string;
  label: string;
  value: number; // 1-5 李克特量表
}

/**
 * 单个题目
 */
export interface SRIQuestion {
  id: string;
  order: number;
  text: string;
  dimensionKey: SRIDimensionKey;
  reverse?: boolean; // 是否反向计分
  tier: QuestionTier; // 题目访问层级
  weight?: number; // 权重（默认1.0）
}

/**
 * 题库配置
 */
export interface SRIQuizConfig {
  slug: string;
  version: 'quick' | 'full';
  title: string;
  description: string;
  tier: QuestionTier;
  totalQuestions: number;
  options: SRIOption[];
  questions: SRIQuestion[];
}

// ============ 结果类型 ============

/**
 * 维度分数
 */
export interface SRIDimensionScore {
  key: SRIDimensionKey;
  label: string;
  rawScore: number; // 原始分数（1-5）
  normalizedScore: number; // 标准化分数（0-100）
  percentage: number; // 百分比表示
  itemCount: number; // 该维度题目数
}

/**
 * SRI 等级
 */
export type SRILevel = 'low' | 'medium' | 'high' | 'very-high';

/**
 * SRI 评估结果
 */
export interface SRIResult {
  // 总体指标
  totalScore: number; // 总分（0-100）
  percentile: number; // 百分位（与常模比较）
  level: SRILevel; // 压抑等级

  // 维度分数
  dimensions: {
    shame: SRIDimensionScore;
    guilt: SRIDimensionScore;
    inhibition: SRIDimensionScore;
    excitation: SRIDimensionScore;
  };

  // 解读文本
  interpretation: {
    overall: string; // 总体解读
    primary: string; // 主要特征
    secondary: string; // 次要特征
  };

  // 建议
  recommendations: string[];

  // 元数据
  meta: {
    version: string; // SRI 模型版本
    tier: QuestionTier; // 测试层级
    timestamp: string;
    answered: number;
    total: number;
  };
}

// ============ 维度元数据 ============

export interface SRIDimensionMeta {
  key: SRIDimensionKey;
  label: string;
  shortLabel: string;
  description: string;
  highDescription: string; // 高分解读
  lowDescription: string; // 低分解读
  icon: string;
  color: string;
}

// ============ 答题数据 ============

export type AnswerMap = Record<string, string>; // questionId -> optionId

export interface SRIAnswerData {
  slug: string;
  answers: AnswerMap;
  timestamp: string;
  tier: QuestionTier;
}
