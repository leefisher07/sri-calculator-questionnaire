/**
 * SRI 维度定义和常量配置
 * 基于 Sexual Repression Index (SRI) v3.1.5 模型
 */

import { SRIDimensionMeta, SRIOption } from '../types/sri';

/**
 * SRI 模型版本
 */
export const SRI_VERSION = 'v3.1.5';

/**
 * 李克特五点量表选项
 */
export const SRI_LIKERT_OPTIONS: SRIOption[] = [
  { id: '1', label: '完全不符合', value: 1 },
  { id: '2', label: '较不符合', value: 2 },
  { id: '3', label: '不确定', value: 3 },
  { id: '4', label: '较符合', value: 4 },
  { id: '5', label: '完全符合', value: 5 },
];

/**
 * SRI 四大维度元数据
 */
export const SRI_DIMENSIONS: Record<string, SRIDimensionMeta> = {
  shame: {
    key: 'shame',
    label: '羞耻感',
    shortLabel: '羞耻',
    description: '对性话题、性行为及相关内容的羞耻和尴尬程度',
    highDescription:
      '在性话题、身体暴露或亲密情境中容易感到强烈的羞耻和尴尬，可能源于早期教育、文化背景或负面经历。',
    lowDescription:
      '对性相关话题和行为较为坦然，能够以自然、开放的态度看待性，较少体验到羞耻感。',
    icon: 'eye-off',
    color: '#EC4899', // pink-500
  },
  guilt: {
    key: 'guilt',
    label: '内疚冲突',
    shortLabel: '内疚',
    description: '性相关想法、欲望或行为带来的内疚感和道德冲突',
    highDescription:
      '对性想法或行为常伴随强烈的内疚感和道德自责，个人欲望与内化的道德标准之间存在冲突。',
    lowDescription:
      '较少因性想法或行为感到内疚，能够平衡个人需求与价值观，接纳自己的正常欲望。',
    icon: 'scale',
    color: '#A855F7', // purple-500
  },
  inhibition: {
    key: 'inhibition',
    label: '自我抑制',
    shortLabel: '抑制',
    description: '在性表达、情感交流和亲密关系中的自我限制程度',
    highDescription:
      '在亲密关系中难以自由表达感受和需求，存在较强的自我限制和行为抑制，可能影响关系质量。',
    lowDescription:
      '能够在亲密关系中较自如地表达真实感受和需求，行为较少受到过度的自我限制。',
    icon: 'lock',
    color: '#F472B6', // pink-400
  },
  excitation: {
    key: 'excitation',
    label: '活力接纳',
    shortLabel: '接纳',
    description: '对性愉悦、亲密体验和身体感受的开放接纳度（反向维度）',
    highDescription:
      '能够开放地接纳和享受亲密体验带来的愉悦，对身体感受保持积极态度，生活活力较高。',
    lowDescription:
      '对亲密体验和身体愉悦缺乏开放态度，难以自在享受，可能压抑正常的生理和情感需求。',
    icon: 'heart',
    color: '#FB7185', // rose-400
  },
};

/**
 * SRI 等级划分标准
 */
export const SRI_LEVEL_THRESHOLDS = {
  low: { min: 0, max: 35, label: '低压抑', color: '#10B981' }, // green-500
  medium: { min: 36, max: 55, label: '中等压抑', color: '#F59E0B' }, // amber-500
  high: { min: 56, max: 75, label: '高压抑', color: '#F97316' }, // orange-500
  veryHigh: { min: 76, max: 100, label: '极高压抑', color: '#EF4444' }, // red-500
};

/**
 * 题目配置常量
 */
export const SRI_QUIZ_CONFIG = {
  quick: {
    totalQuestions: 39,
    dimensionDistribution: {
      shame: 10,
      guilt: 10,
      inhibition: 10,
      excitation: 9,
    },
  },
  full: {
    totalQuestions: 117,
    dimensionDistribution: {
      shame: 30,
      guilt: 30,
      inhibition: 30,
      excitation: 27,
    },
  },
};
