# simple-todo-mvp

AI生成的simple-todo-mvp项目

## 技术栈

- nextjs
- typescript
- mui
- zustand

## 功能模块

### module
- 类型: frontend
- 任务: 创建Todo页面组件，使用MUI布局, 实现任务列表展示，显示标题和完成状态, 添加任务输入框和提交按钮，集成Zod校验, 实现删除按钮功能，调用API删除任务, 添加复选框用于标记任务完成状态，更新UI样式, 集成Zustand进行状态管理，同步本地和远程状态

### module
- 类型: backend
- 任务: 创建API路由处理GET请求，从Supabase获取任务列表, 实现POST路由，处理新任务添加，写入Supabase, 创建DELETE路由，根据ID删除Supabase中的任务, 实现PATCH路由，更新任务的完成状态, 集成Zod进行请求数据校验

### module
- 类型: db
- 任务: 在Supabase中创建todos表，包含id(uuid), title(text), completed(boolean), created_at(timestamptz), 设置行级安全策略（RLS），确保数据访问控制, 创建索引优化查询性能

## 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build
```

## 部署

项目已配置GitHub Actions自动部署到Vercel。

---
🤖 此项目由AI自动生成
