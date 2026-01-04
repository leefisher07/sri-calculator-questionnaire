# SRI Calculator 题库系统

Sexual Repression Index (SRI) v3.1.5 专业心理测评题库

## 📋 概述

本题库系统基于 **Sexual Repression Index (SRI) v3.1.5** 模型，提供科学、专业的性压抑指数评估工具。

### 核心特性

- ✅ **分层题库设计**：快速版（39题免费）+ 完整版（117题收费）
- ✅ **四大核心维度**：羞耻感、内疚冲突、自我抑制、活力接纳
- ✅ **专业计分算法**：标准化分数 + 百分位 + 等级判定
- ✅ **个性化解读**：基于得分的多维度解释和改善建议
- ✅ **类型安全**：完整的 TypeScript 类型定义

---

## 📊 题库结构

### 快速版（免费层级）
- **题目数量**：39 题
- **完成时间**：8-12 分钟
- **维度分配**：
  - 羞耻感 (Shame): 10 题
  - 内疚冲突 (Guilt): 10 题
  - 自我抑制 (Inhibition): 10 题
  - 活力接纳 (Excitation): 9 题

### 完整版（收费层级）
- **题目数量**：117 题（快速版 39 题 + 额外 78 题）
- **完成时间**：20-30 分钟
- **维度分配**：
  - 羞耻感 (Shame): 30 题
  - 内疚冲突 (Guilt): 30 题
  - 自我抑制 (Inhibition): 30 题
  - 活力接纳 (Excitation): 27 题

---

## 🗂️ 文件结构

```
lib/
├── types/
│   └── sri.ts                    # TypeScript 类型定义
├── constants/
│   ├── dimensions.ts             # 维度定义和常量
│   └── interpretations.ts        # 结果解读文案
├── quizzes/
│   ├── sri-quick.ts              # 快速版题库 (39 题)
│   ├── sri-premium.ts            # 收费额外题库 (78 题)
│   ├── sri-full.ts               # 完整版题库 (117 题)
│   └── index.ts                  # 统一导出入口
└── results/
    └── sri-scorer.ts             # 计分算法
```

---

## 🚀 使用方法

### 1. 获取题库配置

```typescript
import { getSRIQuizConfig } from './lib/quizzes';

// 获取快速版题库
const quickQuiz = getSRIQuizConfig('sri-quick');

// 获取完整版题库
const fullQuiz = getSRIQuizConfig('sri-full');
```

### 2. 渲染题目

```typescript
import { SRIQuizConfig } from './lib/types/sri';

function renderQuiz(quiz: SRIQuizConfig) {
  return quiz.questions.map((question) => (
    <div key={question.id}>
      <h3>Q{question.order}. {question.text}</h3>
      {question.options.map((option) => (
        <label key={option.id}>
          <input
            type="radio"
            name={question.id}
            value={option.id}
          />
          {option.label}
        </label>
      ))}
    </div>
  ));
}
```

### 3. 收集答案

```typescript
import { AnswerMap } from './lib/types/sri';

const answers: AnswerMap = {
  'sri-quick-q1': '4', // 选择了 "较符合"
  'sri-quick-q2': '2', // 选择了 "较不符合"
  // ... 其他答案
};
```

### 4. 计算结果

```typescript
import { scoreSRI } from './lib/results/sri-scorer';

const result = scoreSRI(quickQuiz, answers);

console.log('总分:', result.totalScore); // 0-100
console.log('等级:', result.level); // 'low' | 'medium' | 'high' | 'very-high'
console.log('百分位:', result.percentile); // 超过 X% 的用户
console.log('维度分数:', result.dimensions);
console.log('解读:', result.interpretation);
console.log('建议:', result.recommendations);
```

### 5. 验证答案完整性

```typescript
import { validateAnswers } from './lib/results/sri-scorer';

const validation = validateAnswers(quickQuiz, answers);

if (!validation.valid) {
  console.log(`还有 ${validation.missingCount} 题未作答`);
  console.log('未作答题目:', validation.missingQuestions);
}
```

---

## 📐 计分算法说明

### 1. 原始分数计算

每道题目使用李克特五点量表（1-5分）：
- 1 = 完全不符合
- 2 = 较不符合
- 3 = 不确定
- 4 = 较符合
- 5 = 完全符合

### 2. 反向计分

部分题目标记为 `reverse: true`，需要反向计分：
```typescript
reverseScore(value) = 5 + 1 - value
// 例如：原始选择 5 分 → 反向后 1 分
```

### 3. 维度特殊处理

**活力接纳 (Excitation)** 是反向维度：
- 高分 = 高接纳 = 低压抑
- 在计算时需要整体反向

### 4. 标准化

将 1-5 的原始分数转换为 0-100 的标准化分数：
```typescript
normalizedScore = ((rawScore - 1) / (5 - 1)) * 100
```

### 5. 总分计算

四个维度的加权平均（当前版本权重相等）：
```typescript
totalScore = (shame + guilt + inhibition + excitation) / 4
```

### 6. 等级判定

根据总分划分压抑等级：
- **低压抑**: 0-35 分
- **中等压抑**: 36-55 分
- **高压抑**: 56-75 分
- **极高压抑**: 76-100 分

---

## 🔍 题库验证

运行验证脚本检查题库完整性：

```typescript
import { validateAllQuizzes } from './lib/quizzes';

const validation = validateAllQuizzes();

if (validation.allValid) {
  console.log('✅ 题库验证通过');
} else {
  console.log('❌ 题库存在问题');
}
```

---

## 📝 最佳实践

### 1. 数据持久化

```typescript
// 保存答案到 localStorage
localStorage.setItem(
  'sri-answers:sri-quick',
  JSON.stringify({
    answers: answers,
    timestamp: new Date().toISOString(),
  })
);

// 保存结果
localStorage.setItem(
  'sri-result:sri-quick',
  JSON.stringify(result)
);
```

### 2. 渐进式评估

```typescript
// 用户可以先完成快速版
const quickResult = scoreSRI(quickQuiz, quickAnswers);

// 然后升级到完整版
// 完整版会自动包含快速版的题目
const fullResult = scoreSRI(fullQuiz, fullAnswers);
```

### 3. 权限控制

```typescript
function canAccessQuiz(quiz: SRIQuizConfig, user: User): boolean {
  if (quiz.tier === 'free') return true;
  if (quiz.tier === 'premium') return user.isPremium;
  return false;
}
```

---

## 🎨 UI 集成建议

### 1. 进度条

```typescript
const progress = (currentQuestionIndex / quiz.totalQuestions) * 100;
```

### 2. 动态反馈

```typescript
// 完成部分题目后，可以提供中期反馈
const partialResult = scoreSRI(quiz, partialAnswers);
```

### 3. 结果可视化

建议使用雷达图展示四大维度：
```typescript
const radarData = [
  { dimension: '羞耻感', value: result.dimensions.shame.normalizedScore },
  { dimension: '内疚冲突', value: result.dimensions.guilt.normalizedScore },
  { dimension: '自我抑制', value: result.dimensions.inhibition.normalizedScore },
  { dimension: '活力接纳', value: 100 - result.dimensions.excitation.normalizedScore },
];
```

---

## ⚠️ 重要声明

1. **仅供参考**：测试结果仅用于自我认知和参考，不作为临床诊断依据
2. **隐私保护**：所有数据应在本地存储，不应未经授权上传至服务器
3. **专业支持**：如结果显示高压抑，建议寻求专业心理咨询
4. **知识产权**：本题库基于 SRI v3.1.5 模型，请尊重相关学术成果

---

## 📚 参考文献

- Sexual Repression Index (SRI) v3.1.5 模型
- 李克特量表 (Likert Scale) 测评方法
- 现代性学和心理学研究成果

---

## 🔄 版本历史

- **v1.0.0** (2025-12-18)
  - 初始版本
  - 快速版 39 题
  - 完整版 117 题
  - 完整计分算法和解读系统

---

## 📧 技术支持

如有问题或建议，请通过以下方式联系：
- GitHub Issues
- 邮件咨询

---

**注意**：本题库系统仅供学习和研究使用，请勿用于商业用途。
