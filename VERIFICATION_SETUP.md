# SRI Calculator 验证码系统设置指南

## 📋 概述

验证码系统已经集成到 SRI Calculator 项目中，用于控制完整版测评的访问权限。

**功能特点：**
- ✅ 快速版测评（39题）- 免费，无需验证码
- ✅ 完整版测评（117题）- 需要验证码才能访问
- ✅ 验证码管理（生成、验证、使用记录）
- ✅ 基于 Supabase 的安全存储

---

## 🚀 快速开始

### 第一步：创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com/)
2. 创建免费账号并登录
3. 点击 "New Project"
4. 填写项目信息：
   - Name: `sri-calculator`
   - Database Password: 设置一个强密码
   - Region: 选择离你最近的区域

### 第二步：创建数据库表

1. 在 Supabase 项目中，点击左侧菜单 "SQL Editor"
2. 点击 "New Query"
3. 复制粘贴 `supabase/access_codes_setup.sql` 文件的内容
4. 点击 "Run" 执行 SQL

这将创建 `access_codes` 表和所有必要的索引。

### 第三步：配置环境变量

1. 在 Supabase 项目中，点击左侧菜单 "Settings" → "API"
2. 找到以下信息：
   - `Project URL`
   - `anon public` key
   - `service_role` key（点击 "Reveal" 显示）

3. 复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

4. 编辑 `.env.local`，填入你的 Supabase 信息：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

⚠️ **重要：** `.env.local` 文件包含敏感信息，不要提交到 Git！

### 第四步：测试验证码功能

1. 启动开发服务器：

```bash
npm run dev
```

2. 访问 http://localhost:3000
3. 点击"完整版测评"
4. 你会看到验证码输入页面

---

## 🔑 创建测试验证码

### 方法 1：使用 Supabase Dashboard（推荐用于测试）

1. 在 Supabase 项目中，点击 "Table Editor"
2. 选择 `access_codes` 表
3. 点击 "Insert row"
4. 填入以下信息：

```
code_hash: TESTCODE123  (可以直接用明文，验证时会自动处理)
plain_code: TESTCODE123
expires_at: 2025-12-31T23:59:59+00:00  (任意未来日期)
max_uses: 100
used_count: 0
description: 测试验证码
```

5. 点击 "Save"

现在你可以使用 `TESTCODE123` 来测试完整版测评了！

### 方法 2：使用代码生成（推荐用于生产）

创建一个简单的脚本来生成验证码：

```typescript
// scripts/generate-code.ts
import { createServerClient } from '@/lib/supabase/client';
import { hashCode, generatePlainCode } from '@/lib/utils/codes';

async function generateTestCode() {
  const supabase = createServerClient();
  const plainCode = generatePlainCode(); // 生成随机12位验证码
  const codeHash = await hashCode(plainCode);

  const { data, error } = await supabase
    .from('access_codes')
    .insert({
      code_hash: codeHash,
      plain_code: plainCode,
      expires_at: new Date('2025-12-31').toISOString(),
      max_uses: 100,
      used_count: 0,
      description: '测试验证码',
    })
    .select()
    .single();

  if (error) {
    console.error('创建失败:', error);
  } else {
    console.log('验证码创建成功！');
    console.log('验证码:', plainCode);
    console.log('过期时间:', data.expires_at);
    console.log('最大使用次数:', data.max_uses);
  }
}

generateTestCode();
```

---

## 📱 用户使用流程

1. **访问首页** → 点击"完整版测评"
2. **输入验证码** → 填入验证码（如 TESTCODE123）
3. **验证成功** → 自动跳转到测评页面
4. **完成测评** → 查看详细报告

**验证码特性：**
- ✅ 验证状态保存24小时
- ✅ 一个验证码可多次使用（直到达到 max_uses 限制）
- ✅ 过期后自动失效

---

## 🔧 后续开发计划

由于时间有限，以下功能需要后续开发：

### 1. 后台管理系统

参考 `xhs-evalution-admin` 项目，创建验证码管理后台：

- [ ] 管理员登录页面
- [ ] 验证码列表页面（支持筛选、分页）
- [ ] 验证码生成页面（随机/自定义/批量）
- [ ] 验证码编辑/删除功能
- [ ] 验证码导出功能
- [ ] 使用统计报表

### 2. 付费集成

- [ ] 接入支付平台（如微信支付/支付宝）
- [ ] 自动发放验证码
- [ ] 购买历史记录
- [ ] 发票功能

### 3. 高级功能

- [ ] 验证码批次管理
- [ ] 验证码使用详情（谁用了、什么时候用的）
- [ ] 防刷机制
- [ ] 邮件/短信发送验证码

---

## 📂 项目文件结构

```
sri-calculator-questionnaire/
├── supabase/
│   └── access_codes_setup.sql          # 数据库表结构
├── lib/
│   ├── types/
│   │   └── codes.ts                     # 验证码类型定义
│   ├── utils/
│   │   ├── codes.ts                     # 验证码工具函数
│   │   └── verification.ts              # 验证状态管理
│   └── supabase/
│       └── client.ts                    # Supabase客户端配置
├── app/
│   └── api/
│       └── verify-code/
│           └── route.ts                 # 验证码验证API
├── components/
│   └── codes/
│       └── CodeVerification.tsx         # 验证码输入组件
└── app/tests/[slug]/quiz/page.tsx      # 测评页面（含验证逻辑）
```

---

## 🐛 故障排除

### 问题 1：验证码验证失败

**可能原因：**
- Supabase 配置不正确
- 环境变量未设置
- 数据库表未创建

**解决方案：**
1. 检查 `.env.local` 文件是否存在且配置正确
2. 在 Supabase Dashboard 确认 `access_codes` 表已创建
3. 检查浏览器控制台和终端的错误信息

### 问题 2：无法连接到 Supabase

**解决方案：**
1. 确认 Supabase 项目状态正常（未暂停）
2. 检查网络连接
3. 验证 API keys 是否正确

### 问题 3：验证码过期

**解决方案：**
- 在 Supabase Table Editor 中更新 `expires_at` 字段为未来时间

---

## 💡 最佳实践

1. **安全性**
   - 永远不要将 `service_role_key` 暴露给前端
   - 使用 HTTPS 部署生产环境
   - 定期更新 Supabase API keys

2. **性能优化**
   - 使用索引加速查询（已在 SQL 中配置）
   - 考虑添加缓存机制

3. **用户体验**
   - 提供清晰的错误提示
   - 验证码格式化（自动大写、去空格）
   - 支持键盘回车提交

---

## 📞 需要帮助？

- 查看 Supabase 官方文档：https://supabase.com/docs
- 参考 xhs-evalution-admin 项目的完整实现
- 检查代码注释获取更多信息

---

**恭喜！** 🎉 验证码系统已经成功集成到你的项目中了！
