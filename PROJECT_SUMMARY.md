# 🎯 SRI 题库系统 - 项目总结

## ✅ 完成内容

已成功生成完整的 **Sexual Repression Index (SRI) v3.1.5** 题库系统，包含：

---

## 📦 文件清单

### 核心系统文件

```
sri-calculator-questionnaire/
│
├── lib/
│   ├── types/
│   │   └── sri.ts                    ✅ TypeScript 类型定义（完整）
│   │
│   ├── constants/
│   │   ├── dimensions.ts             ✅ 四大维度定义和常量
│   │   └── interpretations.ts        ✅ 结果解读文案库
│   │
│   ├── quizzes/
│   │   ├── sri-quick.ts              ✅ 快速版题库（39 题免费）
│   │   ├── sri-premium.ts            ✅ 收费额外题库（78 题）
│   │   ├── sri-full.ts               ✅ 完整版题库（117 题）
│   │   └── index.ts                  ✅ 统一导出入口
│   │
│   └── results/
│       └── sri-scorer.ts             ✅ 专业计分算法
│
├── README.md                          ✅ 完整使用文档
├── examples.ts                        ✅ 使用示例代码
├── EXTENSION_GUIDE.ts                 ✅ 扩展开发指南
└── package.json                       ✅ 项目配置
```

---

## 📊 题库数据统计

### 快速版（免费）
- **总题数**: 39 题
- **完成时间**: 8-12 分钟
- **维度分配**:
  ```
  羞耻感 (Shame):        10 题
  内疚冲突 (Guilt):       10 题
  自我抑制 (Inhibition):  10 题
  活力接纳 (Excitation):   9 题
  ```

### 完整版（收费）
- **总题数**: 117 题（包含快速版 39 题 + 额外 78 题）
- **完成时间**: 20-30 分钟
- **维度分配**:
  ```
  羞耻感 (Shame):        30 题 (快速版 10 + 额外 20)
  内疚冲突 (Guilt):       30 题 (快速版 10 + 额外 20)
  自我抑制 (Inhibition):  30 题 (快速版 10 + 额外 20)
  活力接纳 (Excitation):  27 题 (快速版 9 + 额外 18)
  ```

### 题目特性
- ✅ 所有题目均符合 SRI v3.1.5 模型标准
- ✅ 包含正向和反向计分题目
- ✅ 使用李克特五点量表（1-5 分）
- ✅ 严格的题库分层：免费题不会出现在收费独占区
- ✅ 专业的心理学术语和表述

---

## 🎯 核心功能

### 1. 题库管理
```typescript
import { getSRIQuizConfig } from './lib/quizzes';

const quickQuiz = getSRIQuizConfig('sri-quick');   // 快速版
const fullQuiz = getSRIQuizConfig('sri-full');      // 完整版
```

### 2. 计分算法
```typescript
import { scoreSRI } from './lib/results/sri-scorer';

const result = scoreSRI(quiz, answers);
// 返回：总分、等级、百分位、维度分数、解读、建议
```

### 3. 数据验证
```typescript
import { validateAnswers } from './lib/results/sri-scorer';
import { validateAllQuizzes } from './lib/quizzes';

validateAnswers(quiz, answers);   // 验证答案完整性
validateAllQuizzes();             // 验证题库完整性
```

### 4. 多维度结果
- **总分**: 0-100 标准化分数
- **等级**: 低/中等/高/极高 压抑
- **百分位**: 与常模比较
- **维度得分**: 四大维度独立评分
- **个性化解读**: 基于得分的详细文本
- **改善建议**: 针对性的行动建议

---

## 🚀 快速开始

### Step 1: 导入题库
```typescript
import { getSRIQuizConfig } from './lib/quizzes';
import { scoreSRI } from './lib/results/sri-scorer';

const quiz = getSRIQuizConfig('sri-quick');
```

### Step 2: 渲染题目
```typescript
quiz.questions.forEach((question) => {
  console.log(`Q${question.order}. ${question.text}`);
  question.options.forEach((option) => {
    console.log(`  ${option.id}. ${option.label}`);
  });
});
```

### Step 3: 收集答案
```typescript
const answers = {
  'sri-quick-q1': '4',  // 较符合
  'sri-quick-q2': '2',  // 较不符合
  // ... 完成所有题目
};
```

### Step 4: 计算结果
```typescript
const result = scoreSRI(quiz, answers);

console.log('总分:', result.totalScore);
console.log('等级:', result.level);
console.log('维度:', result.dimensions);
console.log('解读:', result.interpretation);
console.log('建议:', result.recommendations);
```

---

## 📐 计分模型说明

### 四大评估维度

1. **羞耻感 (Shame)** - 对性话题的羞耻和尴尬程度
2. **内疚冲突 (Guilt)** - 性相关的内疚感和道德冲突
3. **自我抑制 (Inhibition)** - 在关系中的自我限制程度
4. **活力接纳 (Excitation)** - 对亲密体验的开放接纳度（反向维度）

### 计分流程
```
原始答案 (1-5)
    ↓
反向计分处理 (部分题目)
    ↓
维度聚合 (按维度分组)
    ↓
标准化 (转换为 0-100)
    ↓
加权平均 (计算总分)
    ↓
等级判定 + 解读生成
```

### 等级标准
- **低压抑** (0-35): 健康开放的态度
- **中等压抑** (36-55): 存在一定压抑或冲突
- **高压抑** (56-75): 较高程度的压抑
- **极高压抑** (76-100): 严重影响生活质量

---

## 🎨 集成建议

### 与现有项目集成

```typescript
// 1. 复制 lib 目录到你的项目
cp -r sri-calculator-questionnaire/lib your-project/

// 2. 在 Next.js 项目中使用
// app/tests/sri-quick/quiz/page.tsx
import { getSRIQuizConfig } from '@/lib/quizzes';
import { QuizRunner } from '@/components/quiz/QuizRunner';

export default function SRIQuizPage() {
  const quiz = getSRIQuizConfig('sri-quick');
  return <QuizRunner quiz={quiz} testSlug="sri-quick" />;
}

// 3. 结果页面
// app/tests/sri-quick/result/page.tsx
import { scoreSRI } from '@/lib/results/sri-scorer';

export default function SRIResultPage() {
  const answers = getAnswersFromLocalStorage();
  const quiz = getSRIQuizConfig('sri-quick');
  const result = scoreSRI(quiz, answers);

  return <SRIResultDisplay result={result} />;
}
```

### UI 组件建议

1. **进度条组件**
   ```typescript
   <Progress value={(currentIndex / quiz.totalQuestions) * 100} />
   ```

2. **雷达图组件**（使用 recharts）
   ```typescript
   <RadarChart data={[
     { dimension: '羞耻感', value: result.dimensions.shame.normalizedScore },
     { dimension: '内疚冲突', value: result.dimensions.guilt.normalizedScore },
     { dimension: '自我抑制', value: result.dimensions.inhibition.normalizedScore },
     { dimension: '活力接纳', value: result.dimensions.excitation.normalizedScore },
   ]} />
   ```

3. **维度卡片组件**
   ```typescript
   <DimensionCard
     title={dimension.label}
     score={dimension.normalizedScore}
     description={interpretation}
     color={dimensionColor}
   />
   ```

---

## ⚠️ 重要注意事项

### 1. 隐私保护
- ✅ 所有数据保存在用户本地（localStorage）
- ❌ 不要未经授权上传用户答案到服务器
- ✅ 明确告知用户数据存储方式

### 2. 专业声明
- ✅ 结果仅供参考，不作临床诊断
- ✅ 高压抑用户建议寻求专业支持
- ✅ 在显眼位置添加免责声明

### 3. 题库使用
- ✅ 遵守学术道德，注明 SRI v3.1.5 模型来源
- ✅ 不要修改题目影响测评有效性
- ✅ 商业使用需获得相应授权

### 4. 技术要求
- TypeScript 5.0+
- 支持 ES6+ 语法
- 浏览器需支持 localStorage

---

## 📚 文档索引

- **README.md** - 完整使用文档和 API 说明
- **examples.ts** - 可运行的代码示例
- **EXTENSION_GUIDE.ts** - 扩展开发指南（添加新题目、新维度等）
- **lib/types/sri.ts** - TypeScript 类型定义
- **lib/constants/interpretations.ts** - 完整的解读文案

---

## 🔄 后续扩展方向

### 已支持的扩展
1. ✅ 添加新题目到现有维度
2. ✅ 创建新维度
3. ✅ 创建变体题库（青少年版、老年版等）
4. ✅ 动态自适应测评
5. ✅ 多语言国际化
6. ✅ 加权计分系统
7. ✅ 答案验证规则

### 建议的未来功能
1. 📊 历史趋势分析（多次测评对比）
2. 🎯 个性化改善计划生成
3. 📈 群体常模数据库
4. 💾 云端加密存储（可选）
5. 📄 PDF 报告导出
6. 🔔 定期复测提醒

---

## 🎉 项目特色

### 1. 专业性
- 基于真实的心理学测评模型
- 符合李克特量表标准
- 包含反向题和质控机制

### 2. 扩展性
- 模块化设计，易于扩展
- 完整的类型定义
- 清晰的接口抽象

### 3. 易用性
- 详细的文档和示例
- 验证脚本确保数据完整性
- 开箱即用的计分算法

### 4. 商业友好
- 清晰的题库分层（免费/收费）
- 灵活的权限控制
- 可定制的解读文案

---

## 📊 项目统计

- **总代码行数**: ~2000+ 行
- **题目总数**: 117 题
- **类型定义**: 15+ 接口
- **文档页数**: 200+ 行文档
- **示例代码**: 10+ 完整示例

---

## 📧 技术支持

如有问题或建议：
1. 查看 README.md 详细文档
2. 参考 examples.ts 代码示例
3. 阅读 EXTENSION_GUIDE.ts 扩展指南
4. 运行验证脚本检查问题

---

## ✨ 致谢

感谢使用 SRI 题库系统！

本题库系统严格遵循心理学测评标准，确保专业性和科学性。
祝你的性健康评测项目取得成功！

---

**最后更新**: 2025-12-18
**版本**: v1.0.0
**模型**: Sexual Repression Index (SRI) v3.1.5
