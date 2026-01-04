/**
 * SRI 题库统一导出入口
 */

import { SRIQuizConfig } from '../types/sri';
import { sriQuickQuizConfig } from './sri-quick';
import { sriFullQuizConfig, validateFullQuiz } from './sri-full';

/**
 * 根据 slug 获取题库配置
 */
export function getSRIQuizConfig(slug: string): SRIQuizConfig | null {
  switch (slug) {
    case 'sri-quick':
      return sriQuickQuizConfig;
    case 'sri-full':
      return sriFullQuizConfig;
    default:
      return null;
  }
}

/**
 * 获取所有可用题库
 */
export function getAllSRIQuizzes(): SRIQuizConfig[] {
  return [sriQuickQuizConfig, sriFullQuizConfig];
}

/**
 * 验证题库完整性（开发调试用）
 */
export function validateAllQuizzes() {
  console.log('=== SRI 题库验证 ===\n');

  // 验证快速版
  console.log('📝 快速版 (sri-quick):');
  console.log(`   题目总数: ${sriQuickQuizConfig.totalQuestions}`);
  console.log(`   访问层级: ${sriQuickQuizConfig.tier}`);
  console.log(`   实际题数: ${sriQuickQuizConfig.questions.length}`);

  const quickValid =
    sriQuickQuizConfig.totalQuestions === sriQuickQuizConfig.questions.length;
  console.log(`   ✅ 验证: ${quickValid ? '通过' : '失败'}\n`);

  // 验证完整版
  console.log('📚 完整版 (sri-full):');
  const fullValidation = validateFullQuiz();
  console.log(`   题目总数: ${sriFullQuizConfig.totalQuestions}`);
  console.log(`   访问层级: ${sriFullQuizConfig.tier}`);
  console.log(`   实际题数: ${sriFullQuizConfig.questions.length}`);
  console.log('\n   维度分布:');
  Object.entries(fullValidation.stats.byDimension).forEach(([dim, counts]) => {
    console.log(`   - ${dim}: ${counts.total} 题 (免费: ${counts.free}, 收费: ${counts.premium})`);
  });
  console.log(`\n   ${fullValidation.valid ? '✅' : '❌'} 验证: ${fullValidation.valid ? '通过' : '失败'}`);

  if (!fullValidation.valid) {
    console.log('\n   错误列表:');
    fullValidation.errors.forEach((err) => console.log(`   - ${err}`));
  }

  console.log('\n===================\n');

  return {
    quick: quickValid,
    full: fullValidation.valid,
    allValid: quickValid && fullValidation.valid,
  };
}

// 导出题库配置
export { sriQuickQuizConfig, sriFullQuizConfig };

// 导出题目列表（用于高级场景）
export { sriQuickQuestions } from './sri-quick';
export { sriFullQuestions } from './sri-full';
export { sriPremiumQuestions } from './sri-premium';
