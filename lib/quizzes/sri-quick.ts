/**
 * SRI 快速版题库（基础免费层级）
 * 共 39 题，8-12 分钟完成
 *
 * 维度分配：
 * - Shame（羞耻感）: 10 题
 * - Guilt（内疚冲突）: 10 题
 * - Inhibition（自我抑制）: 10 题
 * - Excitation（活力接纳）: 9 题
 */

import { SRIQuestion } from '../types/sri';
import { SRI_LIKERT_OPTIONS } from '../constants/dimensions';

/**
 * 快速版题库 - 羞耻感维度 (10 题)
 */
const shameQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '我觉得谈论与性相关的话题会让我感到尴尬。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
  {
    text: '在公共场合看到情侣亲密举动时，我会感到不自在。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我认为性是生活中自然的一部分，不需要感到羞耻。',
    dimensionKey: 'shame',
    reverse: true,
  },
  {
    text: '购买私密用品时，我会担心被他人看到或评判。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够坦然地与医生讨论性健康相关的问题。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'free',
  },
  {
    text: '当朋友讨论性话题时，我会希望尽快结束这个话题。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我对自己的身体感到自在，不会因为裸露而过度羞耻。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'free',
  },
  {
    text: '在亲密关系中，我会因为某些身体特征而感到羞愧。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够自然地表达自己对亲密关系的想法和需求。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我担心他人会因为我的性态度而对我产生负面看法。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'free',
  },
];

/**
 * 快速版题库 - 内疚冲突维度 (10 题)
 */
const guiltQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '我经常对自己的性想法或欲望感到内疚。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我认为某些性行为是道德上不可接受的。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够接纳自己作为成年人的正常生理需求。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'free',
  },
  {
    text: '即使是在合理的情境下，我也会对性相关行为感到自责。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我的价值观允许我在适当的关系中享受亲密体验。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我会因为过去的某些亲密经历而持续感到愧疚。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我认为性欲是人类正常的情感需求，不应感到罪恶。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'free',
  },
  {
    text: '在亲密关系中采取主动会让我感到不道德。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够平衡个人需求与道德标准，不会过度自责。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我常常担心自己的性态度与社会期待不符。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'free',
  },
];

/**
 * 快速版题库 - 自我抑制维度 (10 题)
 */
const inhibitionQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '在亲密关系中，我很难表达自己的真实感受和需求。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我倾向于压抑自己的情感，避免在关系中显得过于热情。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够自如地向伴侣表达我的喜好和界限。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'free',
  },
  {
    text: '即使有需求，我也很少主动在关系中提出。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
  {
    text: '在亲密互动中，我能够放松并享受当下的感受。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我总是过度担心自己在亲密关系中的表现。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够自然地回应伴侣的亲密表达，不会过度拘谨。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'free',
  },
  {
    text: '在关系中，我经常限制自己的行为以符合"应该"的标准。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够在适当的时候展现脆弱和真实的自己。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我发现自己在亲密情境中会不自觉地保持距离感。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'free',
  },
];

/**
 * 快速版题库 - 活力接纳维度 (9 题)
 * 注：此维度为反向维度，高分表示低压抑
 */
const excitationQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '我能够自在地享受亲密关系带来的愉悦感受。',
    dimensionKey: 'excitation',
    reverse: true, // 反向维度：高分=开放=低压抑
    tier: 'free',
  },
  {
    text: '我很难从亲密互动中体验到真正的快乐。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我对身体接触和亲密表达持开放和积极的态度。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'free',
  },
  {
    text: '在亲密时刻，我常常无法集中注意力享受当下。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够欣赏和接纳自己的身体感受。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我觉得亲密体验是生活中重要的积极部分。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我对亲密关系中的身体接触感到抗拒或麻木。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'free',
  },
  {
    text: '我能够自然地回应和享受伴侣的爱意表达。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'free',
  },
  {
    text: '我认为过度关注身体感受是不健康的。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'free',
  },
];

/**
 * 组装快速版完整题库
 */
const allQuickQuestions = [
  ...shameQuestions,
  ...guiltQuestions,
  ...inhibitionQuestions,
  ...excitationQuestions,
];

/**
 * 生成带 ID 和 order 的完整题目列表
 */
export const sriQuickQuestions: SRIQuestion[] = allQuickQuestions.map(
  (q, index) => ({
    ...q,
    id: `sri-quick-q${index + 1}`,
    order: index + 1,
  })
);

/**
 * 快速版题库配置
 */
export const sriQuickQuizConfig = {
  slug: 'sri-quick',
  version: 'quick' as const,
  title: '性压抑指数快速测评',
  description: '39 道题，8-12 分钟，快速了解你的性健康状态',
  tier: 'free' as const,
  totalQuestions: 39,
  options: SRI_LIKERT_OPTIONS,
  questions: sriQuickQuestions,
};
