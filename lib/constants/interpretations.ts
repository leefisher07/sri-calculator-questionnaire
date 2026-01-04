/**
 * SRI 结果解读文案库
 * 基于 Sexual Repression Index (SRI) v3.1.5 模型
 */

import { SRILevel } from '../types/sri';

/**
 * 总体压抑等级解读
 */
export const SRI_LEVEL_INTERPRETATIONS: Record<
  SRILevel,
  {
    title: string;
    description: string;
    insights: string[];
    color: string;
  }
> = {
  low: {
    title: '低压抑 (0-35 分)',
    description:
      '你在性健康方面展现出较为健康和开放的态度。能够以自然、坦然的方式看待性相关话题，较少受到羞耻感或内疚感的困扰。在亲密关系中能够相对自如地表达真实感受和需求，并能够接纳和享受亲密体验带来的愉悦。',
    insights: [
      '对性话题和亲密关系持开放、自然的态度',
      '能够在关系中真实表达自己的感受和需求',
      '较少因性相关想法或行为感到羞耻或内疚',
      '能够享受和欣赏亲密关系带来的正面体验',
    ],
    color: '#10B981', // green-500
  },
  medium: {
    title: '中等压抑 (36-55 分)',
    description:
      '你在性健康方面存在一定程度的压抑或冲突。可能在某些情境下感到羞耻、内疚或不自在，或者在表达和接纳亲密需求时遇到一些障碍。这些感受可能来自早期教育、文化背景或个人经历。适度的自我觉察和开放沟通可能有助于改善这一状态。',
    insights: [
      '在特定情境下会感到羞耻、尴尬或内疚',
      '对亲密关系的表达和接纳存在一定限制',
      '可能在个人需求与内化标准之间存在冲突',
      '建议通过学习和沟通逐步调整认知',
    ],
    color: '#F59E0B', // amber-500
  },
  high: {
    title: '高压抑 (56-75 分)',
    description:
      '你在性健康方面表现出较高程度的压抑。可能频繁体验到强烈的羞耻感、内疚感或自我抑制，这些感受可能对你的亲密关系质量和个人幸福感产生明显影响。建议寻求专业的心理咨询或性健康教育，以帮助你理解和调整这些模式。',
    insights: [
      '对性相关话题和行为存在强烈的负面情绪',
      '在亲密关系中难以自由表达和享受',
      '个人需求与内化的道德标准之间存在严重冲突',
      '建议寻求专业支持以改善心理健康',
    ],
    color: '#F97316', // orange-500
  },
  'very-high': {
    title: '极高压抑 (76-100 分)',
    description:
      '你在性健康方面表现出极高程度的压抑，这可能对你的身心健康、亲密关系和整体生活质量造成显著负面影响。强烈建议寻求专业心理咨询师或性治疗师的帮助，以系统性地处理这些深层次的心理困扰，并逐步建立更健康的自我认知和关系模式。',
    insights: [
      '性健康方面的压抑已达到可能影响日常生活的程度',
      '对亲密关系和身体感受存在严重的回避或抗拒',
      '深层次的心理冲突需要专业介入和系统性处理',
      '强烈建议寻求性治疗师或心理咨询师的专业支持',
    ],
    color: '#EF4444', // red-500
  },
};

/**
 * 维度得分区间解读
 */
interface DimensionInterpretation {
  range: string;
  description: string;
  suggestions: string[];
}

export const DIMENSION_INTERPRETATIONS: Record<
  string,
  {
    low: DimensionInterpretation;
    medium: DimensionInterpretation;
    high: DimensionInterpretation;
  }
> = {
  shame: {
    low: {
      range: '0-35 分',
      description:
        '你对性话题和亲密关系持开放、自然的态度，较少因此感到羞耻或尴尬。能够坦然接受自己作为性存在的个体身份。',
      suggestions: [
        '保持这种健康开放的态度',
        '可以适当分享你的观点，帮助他人减少羞耻感',
      ],
    },
    medium: {
      range: '36-65 分',
      description:
        '你在某些情境下会感到羞耻或尴尬，这可能与文化背景、早期教育或社会期待有关。',
      suggestions: [
        '尝试理性分析羞耻感的来源',
        '阅读科学的性健康知识，建立正确认知',
        '在安全的环境中逐步练习谈论相关话题',
      ],
    },
    high: {
      range: '66-100 分',
      description:
        '你对性相关话题和行为存在强烈的羞耻感，这可能严重影响你的自我认同和亲密关系质量。',
      suggestions: [
        '寻求专业心理咨询，探索羞耻感的深层根源',
        '参加性教育或成长小组，在支持性环境中逐步调整',
        '练习自我关怀和接纳，挑战内化的负面标签',
      ],
    },
  },
  guilt: {
    low: {
      range: '0-35 分',
      description:
        '你能够接纳自己的正常生理和情感需求，较少因性想法或行为感到内疚。个人需求与价值观之间保持良好平衡。',
      suggestions: [
        '继续维持这种健康的价值观平衡',
        '在关系中保持尊重和沟通',
      ],
    },
    medium: {
      range: '36-65 分',
      description:
        '你在性相关决定时可能体验到一定的内疚感或道德冲突,个人欲望与内化的道德标准之间存在张力。',
      suggestions: [
        '反思哪些道德标准是真正属于你的，哪些是外界强加的',
        '学习区分健康的自律与过度的自我惩罚',
        '在安全的关系中尝试表达真实需求',
      ],
    },
    high: {
      range: '66-100 分',
      description:
        '你对性想法或行为持续感到强烈的内疚和自责，这种道德冲突可能对你的心理健康和关系质量造成严重影响。',
      suggestions: [
        '寻求专业心理咨询，处理深层次的价值观冲突',
        '了解健康的性态度与道德并不冲突',
        '逐步建立属于自己的、平衡的价值体系',
      ],
    },
  },
  inhibition: {
    low: {
      range: '0-35 分',
      description:
        '你在亲密关系中能够相对自如地表达真实感受和需求，行为较少受到过度的自我限制。能够在关系中保持真实和自然。',
      suggestions: [
        '继续保持这种真实和开放的沟通方式',
        '帮助伴侣也能够自如表达',
      ],
    },
    medium: {
      range: '36-65 分',
      description:
        '你在亲密关系中存在一定程度的自我抑制，可能在表达感受、展现需求或放松享受时遇到障碍。',
      suggestions: [
        '练习在安全的环境中表达真实感受',
        '识别并挑战"应该"的思维模式',
        '逐步尝试在关系中展现脆弱和真实',
      ],
    },
    high: {
      range: '66-100 分',
      description:
        '你在亲密关系中存在严重的自我抑制，难以表达真实感受和需求，这可能显著影响你的关系质量和亲密满足度。',
      suggestions: [
        '寻求心理咨询，探索抑制行为的根源',
        '学习健康的沟通和表达技巧',
        '在治疗中逐步建立安全感和信任',
      ],
    },
  },
  excitation: {
    low: {
      range: '0-35 分',
      description:
        '注：此维度分数越低表示活力接纳度越低。你对亲密体验和身体愉悦缺乏开放态度，难以享受或接纳这些正常的感受。',
      suggestions: [
        '探索对身体感受的负面信念来源',
        '学习正念和身体感知练习',
        '寻求性治疗师帮助重建与身体的正面连接',
      ],
    },
    medium: {
      range: '36-65 分',
      description:
        '你在接纳和享受亲密体验方面存在一定障碍，可能时而能够享受，时而感到抗拒或麻木。',
      suggestions: [
        '增强身体觉察能力，练习专注当下',
        '探索并处理可能影响体验的心理因素',
        '在安全的关系中逐步放松和信任',
      ],
    },
    high: {
      range: '66-100 分',
      description:
        '注：此维度高分表示活力接纳度高。你能够开放地接纳和享受亲密体验带来的愉悦，对身体感受保持积极健康的态度。',
      suggestions: [
        '继续保持这种健康积极的态度',
        '在关系中保持开放沟通和相互尊重',
      ],
    },
  },
};

/**
 * 改善建议生成器
 */
export function generateRecommendations(
  level: SRILevel,
  dimensionScores: Record<string, number>
): string[] {
  const recommendations: string[] = [];

  // 基于总体等级的建议
  if (level === 'high' || level === 'very-high') {
    recommendations.push('寻求专业心理咨询或性治疗师的支持');
    recommendations.push('阅读权威的性健康教育资料，建立科学认知');
  }

  if (level === 'medium' || level === 'high') {
    recommendations.push('尝试与信任的朋友或伴侣开放沟通你的感受');
    recommendations.push('练习自我关怀和接纳，减少自我批判');
  }

  // 基于维度得分的建议
  const highDimensions = Object.entries(dimensionScores)
    .filter(([, score]) => score > 65)
    .map(([dim]) => dim);

  if (highDimensions.includes('shame')) {
    recommendations.push('识别并挑战与羞耻感相关的负面信念');
  }

  if (highDimensions.includes('guilt')) {
    recommendations.push('探索价值观的真实来源，区分自主选择与外界强加');
  }

  if (highDimensions.includes('inhibition')) {
    recommendations.push('学习并练习健康的情感表达和沟通技巧');
  }

  if (dimensionScores.excitation < 35) {
    recommendations.push('尝试正念练习，增强身体觉察和当下体验能力');
  }

  // 通用建议
  recommendations.push('保持定期的自我反思，记录情绪和想法');
  recommendations.push('在安全的环境中逐步探索和调整认知模式');

  return recommendations;
}
