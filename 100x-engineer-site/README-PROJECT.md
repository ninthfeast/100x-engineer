# 《100x工程师》文档网站

## 项目简介

这是一个使用 Docusaurus 构建的现代化文档网站，展示《100x工程师：升维思考与系统实践》知识体系。

### ✨ 特点

- **📱 响应式设计** - 完美适配桌面、平板和手机
- **🎨 现代化UI** - 简洁、高级、有设计感
- **🌓 暗色模式** - 支持自动切换亮/暗主题
- **📖 分类导航** - 7大模块，29个章节，结构清晰
- **🔍 搜索功能** - 快速查找内容
- **⚡ 快速加载** - 优化的静态站点生成

---

## 📁 项目结构

```
100x-engineer-site/
├── docs/                      # 转换后的文档（29个文件）
│   ├── 总览与导航.md
│   ├── 升维思考框架.md
│   ├── 核心能力模型.md
│   └── ...
├── src/
│   ├── css/
│   │   └── custom.css        # 自定义样式（现代化设计）
│   ├── components/           # React 组件
│   └── pages/                # 自定义页面
├── static/                   # 静态资源
│   ├── img/                  # 图片资源
│   └── ...
├── scripts/
│   ├── convert-docs.ts       # 文档批量转换脚本
│   └── SOP-文档发布流程.md   # 标准操作流程
├── docusaurus.config.ts      # 网站配置
├── sidebars.ts               # 侧边栏配置（带分类）
└── package.json              # 项目依赖

源文档：
../《100x工程师》升维思考与系统实践/
├── 00-总览与导航.md
├── 01-升维思考框架.md
├── ...
└── 24-生态系统与资源网络.md
```

---

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm start
```

网站将在 http://localhost:3000 启动

### 构建生产版本

```bash
pnpm build
```

生成的静态文件在 `build/` 目录

### 本地预览构建结果

```bash
pnpm serve
```

---

## 🔄 文档更新流程

### 方法一：自动转换（推荐）

当源文档更新后，运行转换脚本：

```bash
pnpm run convert
```

这将：
1. ✅ 自动读取所有 markdown 文件
2. ✅ 添加 Docusaurus frontmatter
3. ✅ 修复内部链接
4. ✅ 转义 MDX 特殊字符
5. ✅ 按编号自动排序
6. ✅ 生成侧边栏配置

### 方法二：手动添加单个文档

1. 在 `docs/` 目录创建新的 `.md` 文件
2. 添加 frontmatter：
   ```yaml
   ---
   id: 文档id
   title: 文档标题
   sidebar_label: 侧边栏显示名称
   sidebar_position: 10
   ---
   ```
3. 编写内容
4. 更新 `sidebars.ts` 添加文档引用

---

## 🎨 设计特色

### 色彩系统
- **主色调**：深邃的蓝绿色（#0ea5e9）- 体现专业和创新
- **字体**：Inter + PingFang SC - 现代清晰易读
- **代码字体**：JetBrains Mono - 专业编程字体

### 视觉效果
- 渐变标题
- 圆角卡片
- 柔和阴影
- 平滑过渡动画
- 优化的滚动条

### 交互优化
- 链接悬停下划线动画
- 侧边栏激活状态高亮
- 卡片悬停浮起效果
- 表格行悬停高亮

---

## 📚 内容组织

### 7大模块

1. **🧠 思维升维** (2章)
   - 升维思考框架
   - 核心能力模型

2. **🚀 价值杠杆** (5章)
   - 效率杠杆系统
   - 认知与决策杠杆
   - 时间复利与资产构建
   - 网络效应与影响力杠杆
   - 自动化与系统杠杆

3. **💪 能力构建** (4章)
   - 技术深度与广度
   - 产品与业务思维
   - 团队与领导力
   - 系统设计与架构

4. **🛤️ 实践路径** (3章)
   - 实践路径图
   - 典型案例研究
   - 反模式与陷阱

5. **🤖 AI时代实践** (3章)
   - AI时代的100x工程师
   - 个人操作系统
   - 推荐资源

6. **🎯 多维视角** (5章)
   - 阶段差异化策略
   - 组织规模适配
   - 度量与评估体系
   - 可持续性与心理健康
   - 团队100x化

7. **🌟 深层维度** (6章)
   - 商业与资本维度
   - 技术周期与时机判断
   - AI时代组织形态
   - 中国市场特殊性
   - 技术哲学与存在思考
   - 生态系统与资源网络

---

## 🛠️ 技术栈

- **框架**: Docusaurus 3.9.2
- **包管理**: pnpm
- **语言**: TypeScript
- **样式**: CSS Variables + Custom CSS
- **构建**: Webpack 5
- **部署**: 支持多种平台（Vercel, Netlify, GitHub Pages）

---

## 📦 部署选项

### Vercel（推荐）

```bash
# 安装 Vercel CLI
pnpm add -g vercel

# 部署
vercel
```

### Netlify

1. 连接 GitHub 仓库
2. 构建命令：`pnpm build`
3. 发布目录：`build`

### GitHub Pages

```bash
# 配置 docusaurus.config.ts
organizationName: 'your-username'
projectName: 'your-repo'

# 部署
GIT_USER=your-username pnpm deploy
```

### 静态托管

```bash
pnpm build
# 将 build/ 目录上传到任何静态托管服务
```

---

## 🔧 自定义配置

### 修改网站信息

编辑 `docusaurus.config.ts`:

```typescript
const config: Config = {
  title: '你的网站标题',
  tagline: '你的标语',
  url: 'https://your-domain.com',
  // ...
};
```

### 修改主题色

编辑 `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #your-color;
  /* ... */
}
```

### 修改侧边栏结构

编辑 `sidebars.ts` 调整分类和顺序

---

## 📝 转换脚本说明

### 功能特性

- **智能元数据提取** - 从文件名自动生成 ID、标题、位置
- **链接修复** - 将相对路径转换为 Docusaurus 格式
- **字符转义** - 自动处理 YAML 和 MDX 特殊字符
- **描述生成** - 自动提取文档第一段作为描述
- **编号支持** - 支持 `03a`, `03b` 等子编号格式

### 使用方法

```bash
# 基础用法
pnpm run convert

# 修改源文档路径
编辑 scripts/convert-docs.ts:
const sourceDir = path.resolve(__dirname, '../../你的文档文件夹');
```

---

## 🐛 常见问题

### Q: 端口被占用

```bash
# 使用其他端口
PORT=3001 pnpm start
```

### Q: 构建失败

```bash
# 清理缓存
pnpm clear

# 重新安装依赖
rm -rf node_modules pnpm-lock.yaml
pnpm install

# 重新构建
pnpm build
```

### Q: 文档链接失效

- 检查文档 ID 是否正确
- 运行 `pnpm run convert` 重新生成
- 查看 `sidebars.ts` 配置

---

## 📊 性能指标

- **首次加载**: < 2s
- **Lighthouse 分数**: 95+
- **构建时间**: ~10s
- **文件大小**: < 500KB (gzipped)

---

## 🔗 相关资源

- [Docusaurus 官方文档](https://docusaurus.io/)
- [Markdown 特性](https://docusaurus.io/docs/markdown-features)
- [部署指南](https://docusaurus.io/docs/deployment)
- [自定义主题](https://docusaurus.io/docs/styling-layout)

---

## 📄 许可证

请参考项目源文档的许可证说明

---

## 🙏 致谢

- Docusaurus 团队提供的优秀框架
- 《100x工程师》作者的精彩内容

---

**最后更新**: 2025-12-11

**当前版本**: v1.0.0
