/**
 * SRI 完整版额外题库（收费扩展层级）
 * 额外 78 题，配合快速版共 117 题
 *
 * 维度分配（额外部分）：
 * - Shame（羞耻感）: +20 题 (总 30 题)
 * - Guilt（内疚冲突）: +20 题 (总 30 题)
 * - Inhibition（自我抑制）: +20 题 (总 30 题)
 * - Excitation（活力接纳）: +18 题 (总 27 题)
 */

import { SRIQuestion } from '../types/sri';

/**
 * 完整版额外题库 - 羞耻感维度 (+20 题)
 * 更深入探讨社会化羞耻、身体形象羞耻、性教育缺失导致的羞耻等
 */
const shamePremiumQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '在儿童或青少年时期，我接受的性教育让我感到性是羞耻的。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在社交场合自然地参与有关亲密关系的讨论。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我担心他人会通过我的外表或行为推测我的私人生活。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在观看包含亲密场景的影视作品时，我会感到非常不适。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我对自己的身体形象感到自信，不会在亲密时刻感到羞愧。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我会避免在医疗检查中讨论可能涉及隐私的身体问题。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为公开讨论性健康知识是有益且必要的。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在成长过程中，性话题在我家中是被严格禁止的。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够坦然接受自己作为性存在的个体身份。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '当需要购买避孕用品时，我会特意选择自助结账以避免尴尬。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够自然地向伴侣展示自己的身体，不会感到羞耻。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我会因为自己对亲密关系的好奇而感到羞愧。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在群体中，我能够自信地表达对性健康话题的看法。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我担心亲密行为会让我在道德上"不纯洁"。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为探索和了解自己的身体是健康且正常的。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在约会或恋爱初期，我会刻意隐藏自己对亲密关系的态度。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在需要时寻求性健康方面的专业咨询，不会感到羞耻。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得表达对身体接触的渴望是令人羞耻的。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够以科学和健康的视角看待人类的性本能。',
    dimensionKey: 'shame',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密关系中，我会因为某些身体反应而感到强烈的羞愧。',
    dimensionKey: 'shame',
    reverse: false,
    tier: 'premium',
  },
];

/**
 * 完整版额外题库 - 内疚冲突维度 (+20 题)
 * 探讨宗教/文化道德冲突、双重标准内化、性别角色期待等
 */
const guiltPremiumQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '我的宗教或文化背景让我对性相关话题持谨慎态度。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够区分传统观念与现代性健康知识，不会盲目自责。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '即使在承诺关系中，我也会对亲密行为感到道德上的不安。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为成年人在尊重彼此的前提下享受亲密关系是合理的。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我经常担心自己的行为违背了家庭或社会的期待。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在做出与亲密关系相关的决定时，我会陷入长时间的道德纠结。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够接受自己的价值观可能与他人不同，不会因此自责。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得对异性或同性产生好感是需要被约束的。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为性欲和爱情可以健康共存，不必相互对立。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我会因为拒绝了传统的性别角色期待而感到愧疚。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在亲密关系中寻求平等和尊重不会让我感到内疚。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我常常因为自己的想法"不够纯洁"而自我批评。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够理性看待人类的生理需求，不会过度道德化。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我担心享受亲密关系会让我在精神层面"堕落"。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为个人的亲密选择应该基于自主意愿，而非外界压力。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在经历亲密关系后，我会长时间陷入自我怀疑和自责。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在尊重自己和他人的前提下，自由做出亲密决定。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得主动表达亲密需求是不符合道德规范的。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够接纳自己的情感和生理需求，不会因此感到罪恶。',
    dimensionKey: 'guilt',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我常常在享受愉悦时刻后感到强烈的负罪感。',
    dimensionKey: 'guilt',
    reverse: false,
    tier: 'premium',
  },
];

/**
 * 完整版额外题库 - 自我抑制维度 (+20 题)
 * 探讨沟通障碍、身体僵硬、情感表达困难、控制欲等
 */
const inhibitionPremiumQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '在亲密时刻，我的身体会不自觉地紧张或僵硬。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够放松地享受身体接触，不会过度控制自己。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我很少主动发起亲密互动，总是等待对方开口。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在关系中，我能够清晰表达自己的喜好和不喜好。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '即使感到不适，我也很难在亲密过程中说"不"。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我倾向于过度思考和分析，难以沉浸在当下的感受中。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在适当的时候让自己"放下防备"并信任伴侣。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密关系中，我会刻意维持一种"得体"的形象。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够自然地表达爱意和情感，不会觉得"太过"。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我担心如果展现真实的自己，会被伴侣拒绝或嫌弃。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在亲密互动中，我能够顺应自然的节奏，不会过度规划。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我发现自己在关系中总是扮演"被动"的角色。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够舒适地与伴侣沟通彼此的期待和界限。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密时刻，我的大脑会不停地评判和监控自己的行为。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在关系中展现脆弱，不会觉得这是弱点。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我会刻意压抑自己的情绪反应，以免显得"失控"。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够坦诚地与伴侣讨论彼此的需求和困扰。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在关系中，我经常感觉自己无法"全然投入"。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在亲密关系中保持真实和自然的状态。',
    dimensionKey: 'inhibition',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得表达需求会让我显得"太有欲望"，因此选择沉默。',
    dimensionKey: 'inhibition',
    reverse: false,
    tier: 'premium',
  },
];

/**
 * 完整版额外题库 - 活力接纳维度 (+18 题)
 * 探讨身体感知能力、愉悦接纳度、性活力、身心连接等
 */
const excitationPremiumQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  {
    text: '我能够敏锐地感知和欣赏自己的身体感受。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得关注身体的愉悦感是浅薄或不必要的。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '在亲密时刻，我能够完全沉浸在感官体验中。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我很少从身体接触中获得真正的愉悦或满足感。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为亲密关系中的愉悦体验对身心健康很重要。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密互动中，我的思绪常常游离，无法集中。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够感受到身体与情感的深层连接。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我对亲密接触感到麻木或缺乏兴趣。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够欣赏亲密关系为生活带来的活力和能量。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我认为过度享受身体感受会让人变得"放纵"。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够自然地表达和回应身体的正常需求。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密关系中，我很少体验到真正的兴奋或期待。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够庆祝和享受身体带来的正面感受。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我觉得身体的愉悦反应是需要被压抑的。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我认为培养健康的性活力是自我关爱的一部分。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '在亲密时刻，我会主动切断自己的感受以保持"理性"。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
  {
    text: '我能够在安全的关系中自由探索和享受亲密体验。',
    dimensionKey: 'excitation',
    reverse: true,
    tier: 'premium',
  },
  {
    text: '我认为对亲密关系的渴望是需要被克制的弱点。',
    dimensionKey: 'excitation',
    reverse: false,
    tier: 'premium',
  },
];

/**
 * 组装完整版额外题库
 */
export const sriPremiumQuestions: Omit<SRIQuestion, 'id' | 'order'>[] = [
  ...shamePremiumQuestions,
  ...guiltPremiumQuestions,
  ...inhibitionPremiumQuestions,
  ...excitationPremiumQuestions,
];

/**
 * 导出题目数量验证
 */
export const SRI_PREMIUM_COUNTS = {
  shame: shamePremiumQuestions.length, // 应为 20
  guilt: guiltPremiumQuestions.length, // 应为 20
  inhibition: inhibitionPremiumQuestions.length, // 应为 20
  excitation: excitationPremiumQuestions.length, // 应为 18
  total: sriPremiumQuestions.length, // 应为 78
};
