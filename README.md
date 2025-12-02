# 🚀 Vue3 SaaS Admin Starter

[![Vue 3](https://img.shields.io/badge/Vue-3.3+-4FC08D.svg?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Element Plus](https://img.shields.io/badge/Element_Plus-2.4+-409EFF.svg?logo=element&logoColor=white)](https://element-plus.org/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1+-FFE03F.svg?logo=pinia&logoColor=black)](https://pinia.vuejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **开箱即用的企业级 SaaS 前端解决方案。**

这是一个基于 **Vue 3 + TypeScript + Vite + Element Plus** 构建的现代化后台管理系统基础框架。它不局限于特定业务，剥离了冗余功能，专注于解决 SaaS 系统开发中通用的核心问题（鉴权、路由、布局、网络封装），助你快速搭建任何类型的 SaaS 产品。

---

## ✨ 核心特性

- **⚡️ 极速构建**: 采用下一代构建工具 **Vite 5**，毫秒级热更新。
- **📐 类型安全**: 全局 **TypeScript** 深度整合，提供极致的开发体验。
- **🎨 优雅 UI**: 集成 **Element Plus**，内置暗黑模式与自定义主题配置。
- **🔐 完备鉴权**:
  - 完整的 JWT 登录/注销流程。
  - 路由级权限守卫 (Guard)。
  - 按钮级权限控制指令 (Directive)。
- **🧩 状态管理**: 使用 **Pinia** 替代 Vuex，支持数据持久化。
- **🌐 网络封装**: 基于 **Axios** 的二次封装，支持 Token 自动注入、全局错误拦截、重复请求取消。
- **🛠 最佳实践**:
  - **ESLint + Prettier**: 统一代码规范。
  - **Husky + Commitlint**: Git 提交规范。
  - **UnoCSS**: (可选) 原子化 CSS 引擎。

---

## 📂 目录结构

```text
src/
├── api/                  # API 接口统一管理
│   ├── auth.ts           # 认证相关
│   └── user.ts           # 用户相关
├── assets/               # 静态资源 (图片/图标/字体)
├── components/           # 全局公共组件
├── hooks/                # 组合式 API (useRequest, useTheme)
├── layout/               # 系统布局 (Sidebar, Navbar, AppMain)
├── router/               # 路由配置
│   ├── modules/          # 路由模块
│   └── guard.ts          # 路由权限守卫
├── stores/               # Pinia 状态管理
│   ├── user.ts           # 用户状态
│   └── app.ts            # 全局设置
├── styles/               # 全局样式 (SCSS)
├── types/                # TS 类型定义 (*.d.ts)
├── utils/                # 工具库 (Axios, Storage, Validate)
├── views/                # 页面视图 (Page)
│   ├── dashboard/        # 仪表盘
│   ├── system/           # 系统管理
│   └── login/            # 登录页
├── App.vue               # 根组件
├── main.ts               # 入口文件
└── env.d.ts              # 环境变量类型申明
```
