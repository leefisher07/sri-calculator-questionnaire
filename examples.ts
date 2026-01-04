/**
 * SRI 题库使用示例
 * 演示如何集成和使用 SRI 题库系统
 */

import { getSRIQuizConfig, validateAllQuizzes } from './lib/quizzes';
import { scoreSRI, validateAnswers } from './lib/results/sri-scorer';
import { AnswerMap } from './lib/types/sri';

// ============ 示例 1: 题库验证 ============
console.log('=== 示例 1: 验证题库完整性 ===\n');
const validation = validateAllQuizzes();
console.log('');

// ============ 示例 2: 获取快速版题库 ============
console.log('=== 示例 2: 获取快速版题库 ===\n');
const quickQuiz = getSRIQuizConfig('sri-quick');

if (quickQuiz) {
  console.log(`标题: ${quickQuiz.title}`);
  console.log(`描述: ${quickQuiz.description}`);
  console.log(`题目数: ${quickQuiz.totalQuestions}`);
  console.log(`访问层级: ${quickQuiz.tier}`);
  console.log(`选项: ${quickQuiz.options.map((o) => o.label).join(', ')}`);
  console.log('\n前 3 道题目:');
  quickQuiz.questions.slice(0, 3).forEach((q) => {
    console.log(`  Q${q.order}. ${q.text}`);
    console.log(`     维度: ${q.dimensionKey}, 反向: ${q.reverse || false}`);
  });
}
console.log('\n');

// ============ 示例 3: 模拟答题和计分 ============
console.log('=== 示例 3: 模拟答题和计分 ===\n');

// 模拟一个中等压抑的答题模式
const mockAnswers: AnswerMap = {};
quickQuiz?.questions.forEach((q, index) => {
  // 模拟不同的答案分布
  let optionId: string;
  if (index % 5 === 0) {
    optionId = '5'; // 完全符合
  } else if (index % 5 === 1) {
    optionId = '4'; // 较符合
  } else if (index % 5 === 2) {
    optionId = '3'; // 不确定
  } else if (index % 5 === 3) {
    optionId = '2'; // 较不符合
  } else {
    optionId = '1'; // 完全不符合
  }
  mockAnswers[q.id] = optionId;
});

// 验证答案完整性
if (quickQuiz) {
  const answerValidation = validateAnswers(quickQuiz, mockAnswers);
  console.log(`答案完整性: ${answerValidation.valid ? '✅ 完整' : '❌ 不完整'}`);
  console.log(`已答题数: ${quickQuiz.totalQuestions - answerValidation.missingCount}/${quickQuiz.totalQuestions}`);

  // 计算结果
  const result = scoreSRI(quickQuiz, mockAnswers);

  console.log('\n📊 测评结果:');
  console.log(`总分: ${result.totalScore}/100`);
  console.log(`等级: ${result.level}`);
  console.log(`百分位: ${result.percentile}% (超过该比例的用户)`);

  console.log('\n📈 维度得分:');
  Object.values(result.dimensions).forEach((dim) => {
    console.log(`  ${dim.label}: ${dim.normalizedScore}/100 (原始: ${dim.rawScore}/5)`);
  });

  console.log('\n📝 整体解读:');
  console.log(`  ${result.interpretation.overall.substring(0, 100)}...`);

  console.log('\n💡 改善建议:');
  result.recommendations.slice(0, 3).forEach((rec, i) => {
    console.log(`  ${i + 1}. ${rec}`);
  });

  console.log('\n🔍 元数据:');
  console.log(`  模型版本: ${result.meta.version}`);
  console.log(`  测试层级: ${result.meta.tier}`);
  console.log(`  完成时间: ${result.meta.timestamp}`);
  console.log(`  答题情况: ${result.meta.answered}/${result.meta.total}`);
}
console.log('\n');

// ============ 示例 4: 完整版题库 ============
console.log('=== 示例 4: 完整版题库信息 ===\n');
const fullQuiz = getSRIQuizConfig('sri-full');

if (fullQuiz) {
  console.log(`标题: ${fullQuiz.title}`);
  console.log(`题目数: ${fullQuiz.totalQuestions}`);
  console.log(`访问层级: ${fullQuiz.tier}`);

  // 统计各维度题数
  const dimensionCounts: Record<string, number> = {};
  fullQuiz.questions.forEach((q) => {
    dimensionCounts[q.dimensionKey] = (dimensionCounts[q.dimensionKey] || 0) + 1;
  });

  console.log('\n维度分布:');
  Object.entries(dimensionCounts).forEach(([dim, count]) => {
    console.log(`  ${dim}: ${count} 题`);
  });

  // 统计免费和收费题数
  const tierCounts = fullQuiz.questions.reduce(
    (acc, q) => {
      acc[q.tier]++;
      return acc;
    },
    { free: 0, premium: 0 }
  );

  console.log('\n层级分布:');
  console.log(`  免费题: ${tierCounts.free} 题`);
  console.log(`  收费题: ${tierCounts.premium} 题`);
}
console.log('\n');

// ============ 示例 5: 数据持久化 ============
console.log('=== 示例 5: 数据持久化示例 ===\n');
console.log('// 保存答案到 localStorage');
console.log(`localStorage.setItem('sri-answers:sri-quick', JSON.stringify({
  answers: mockAnswers,
  timestamp: new Date().toISOString(),
}));`);

console.log('\n// 读取答案');
console.log(`const savedData = localStorage.getItem('sri-answers:sri-quick');
const { answers, timestamp } = JSON.parse(savedData);`);

console.log('\n// 保存结果');
console.log(`localStorage.setItem('sri-result:sri-quick', JSON.stringify(result));`);

console.log('\n===================\n');
console.log('✅ 示例运行完成！');
console.log('📚 详细文档请查看 README.md');
console.log('');
