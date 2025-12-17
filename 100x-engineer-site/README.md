# 100x工程师

> 升维思考与系统实践 - 从执行者到系统构建者的进化之路

这是一个基于 [Docusaurus](https://docusaurus.io/) 构建的知识库网站，旨在帮助工程师在AI时代实现效率的指数级提升。

## 项目简介

本项目探讨如何通过升维思考和系统实践，从传统的执行者成长为系统构建者。内容涵盖：

- **思维升维框架** - 从执行层到战略层的思维提升
- **效率杠杆系统** - 如何找到并放大个人价值
- **AI时代实践** - 在AI时代如何保持竞争力
- **个人操作系统** - 构建自己的知识管理和成长系统
- **实践路径图** - 可落地的成长路径和方法论

## 技术栈

- **框架**: Docusaurus 3.9.2
- **UI**: React 19.0
- **语言**: TypeScript
- **包管理**: pnpm
- **部署**: 静态站点部署

## 快速开始

### 环境要求

- Node.js >= 20.0
- pnpm (推荐) / yarn / npm

### 安装依赖

```bash
pnpm install
# 或
yarn install
# 或
npm install
```

### 本地开发

```bash
pnpm start
# 或
yarn start
```

此命令会启动本地开发服务器并自动打开浏览器窗口。大多数更改会实时反映，无需重启服务器。

默认访问地址: http://localhost:3000

### 构建生产版本

```bash
pnpm build
# 或
yarn build
```

此命令会将静态内容生成到 `build` 目录，可以使用任何静态内容托管服务进行部署。

### 本地预览构建

```bash
pnpm serve
# 或
yarn serve
```

预览生产构建的效果。

## 项目结构

```
100x-engineer-site/
├── docs/              # 文档内容 (Markdown 文件)
├── src/               # 源代码
│   ├── components/    # React 组件
│   ├── css/          # 样式文件
│   └── pages/        # 自定义页面
├── static/           # 静态资源 (图片、字体等)
├── scripts/          # 构建脚本
├── docusaurus.config.ts  # Docusaurus 配置文件
├── sidebars.ts       # 侧边栏配置
└── package.json      # 项目依赖配置
```

## 可用脚本

- `pnpm start` - 启动开发服务器
- `pnpm build` - 构建生产版本
- `pnpm serve` - 本地预览构建结果
- `pnpm clear` - 清除缓存
- `pnpm typecheck` - TypeScript 类型检查
- `pnpm convert` - 文档格式转换工具

## 部署

### 使用 SSH

```bash
USE_SSH=true pnpm deploy
```

### 不使用 SSH

```bash
GIT_USER=<Your GitHub username> pnpm deploy
```

如果使用 GitHub Pages 托管，此命令会自动构建网站并推送到 `gh-pages` 分支。

## 网站访问

- 线上地址: https://docs.100x.ninthfeast.com

## 联系方式

- **作者**: lhqs
- **邮箱**: lhqs1314@gmail.com

## 许可证

Copyright © 2024 100x工程师 by lhqs.

---

使用 [Docusaurus](https://docusaurus.io/) 构建，基于 React 和 TypeScript 开发。
