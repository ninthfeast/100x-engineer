# 📚 文档发布 SOP (标准操作流程)

## 目标
将 Markdown 文档批量转换并发布到 Docusaurus 网站

## 适用场景
- 新建文档项目
- 批量更新现有文档
- 迁移文档到 Docusaurus

---

## 前置条件

### 必需工具
- [x] Node.js (>= 18.x)
- [x] pnpm (>= 8.x)
- [x] Git (可选，用于版本控制)

### 文档格式要求
文档文件名必须遵循以下格式：
```
{编号}-{标题}.md

示例：
✓ 01-升维思考框架.md
✓ 03a-认知与决策杠杆.md
✓ 12-个人操作系统.md

✗ 升维思考.md (缺少编号)
✗ 01_升维思考.md (使用了下划线)
```

---

## 标准流程

### 步骤 1: 准备源文档

#### 1.1 组织文档结构
```bash
your-project/
├── 文档文件夹/
│   ├── 00-总览与导航.md
│   ├── 01-第一章.md
│   ├── 02-第二章.md
│   └── ...
└── docusaurus-site/
```

#### 1.2 检查文档内容
- [ ] 确保所有文档使用统一的编号格式
- [ ] 检查内部链接格式：`[链接文字](./01-文件名.md)`
- [ ] 确保图片路径正确
- [ ] 移除敏感信息

---

### 步骤 2: 初始化 Docusaurus 项目

#### 2.1 创建新项目（首次）
```bash
# 在目标目录下执行
pnpm create docusaurus@latest my-site classic --typescript
cd my-site
```

#### 2.2 安装额外依赖
```bash
pnpm add -D ts-node @types/node
```

---

### 步骤 3: 配置转换脚本

#### 3.1 创建脚本目录
```bash
mkdir -p scripts
```

#### 3.2 复制转换脚本
将 `convert-docs.ts` 复制到 `scripts/` 目录

#### 3.3 修改脚本配置
编辑 `scripts/convert-docs.ts`，更新源文档路径：
```typescript
const sourceDir = path.resolve(__dirname, '../../你的文档文件夹');
const targetDir = path.resolve(__dirname, '../docs');
```

---

### 步骤 4: 执行文档转换

#### 4.1 运行转换脚本
```bash
# 在项目根目录执行
pnpm ts-node scripts/convert-docs.ts
```

#### 4.2 验证转换结果
```bash
# 检查生成的文档
ls -la docs/

# 检查生成的侧边栏配置
cat sidebars-generated.ts
```

预期输出：
```
✓ Converted: 00-总览与导航.md -> 总览与导航.md
✓ Converted: 01-升维思考框架.md -> 升维思考框架.md
...
✓ Generated sidebar config: sidebars-generated.ts
✅ Conversion complete! Processed 25 documents.
```

---

### 步骤 5: 配置网站

#### 5.1 更新 docusaurus.config.ts
```typescript
const config: Config = {
  title: '100x工程师',
  tagline: '升维思考与系统实践',
  favicon: 'img/favicon.ico',

  url: 'https://your-domain.com',
  baseUrl: '/',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // ... 其他配置
};
```

#### 5.2 更新侧边栏配置
编辑 `sidebars.ts`，使用生成的配置：
```typescript
import generatedSidebars from './sidebars-generated';
export default generatedSidebars;
```

#### 5.3 自定义主题样式
编辑 `src/css/custom.css`（详见样式配置部分）

---

### 步骤 6: 本地测试

#### 6.1 启动开发服务器
```bash
pnpm start
```

#### 6.2 验证内容
浏览器打开 http://localhost:3000，检查：
- [ ] 所有文档正确显示
- [ ] 侧边栏顺序正确
- [ ] 内部链接可以正常跳转
- [ ] 代码高亮正常
- [ ] 图片正常显示

#### 6.3 测试构建
```bash
pnpm build
```

确保没有错误或警告

---

### 步骤 7: 部署发布

#### 7.1 静态文件部署
```bash
# 构建生产版本
pnpm build

# 生成的文件在 build/ 目录
# 可以部署到任何静态托管服务：
# - Vercel
# - Netlify
# - GitHub Pages
# - Cloudflare Pages
```

#### 7.2 Vercel 部署（推荐）
```bash
# 安装 Vercel CLI
pnpm add -g vercel

# 部署
vercel
```

#### 7.3 GitHub Pages 部署
```bash
# 配置 docusaurus.config.ts
organizationName: 'your-github-username',
projectName: 'your-repo-name',

# 部署
GIT_USER=<your-username> pnpm deploy
```

---

## 高级配置

### 自定义样式
编辑 `src/css/custom.css`：
```css
:root {
  --ifm-color-primary: #2e8555;
  --ifm-font-family-base: 'Inter', system-ui, -apple-system;
}
```

### 添加搜索功能
使用 Algolia DocSearch：
```typescript
// docusaurus.config.ts
themeConfig: {
  algolia: {
    appId: 'YOUR_APP_ID',
    apiKey: 'YOUR_SEARCH_API_KEY',
    indexName: 'YOUR_INDEX_NAME',
  },
}
```

### 启用分析
```typescript
// docusaurus.config.ts
themeConfig: {
  gtag: {
    trackingID: 'G-XXXXXXXXXX',
  },
}
```

---

## 批量更新流程

### 场景：文档内容更新
```bash
# 1. 更新源文档
# 2. 重新运行转换脚本
pnpm ts-node scripts/convert-docs.ts

# 3. 验证更改
pnpm start

# 4. 提交并部署
git add .
git commit -m "docs: 更新文档内容"
git push
```

### 场景：添加新文档
```bash
# 1. 在源目录添加新文档（遵循命名规范）
# 2. 重新运行转换脚本
pnpm ts-node scripts/convert-docs.ts

# 3. 侧边栏会自动更新
# 4. 验证并部署
```

---

## 故障排查

### 问题：转换脚本报错
```bash
# 检查文件名格式
ls 源文档目录/*.md

# 查看详细错误信息
pnpm ts-node scripts/convert-docs.ts --verbose
```

### 问题：链接跳转失败
- 检查链接格式是否正确
- 确保目标文档已转换
- 查看浏览器控制台错误

### 问题：构建失败
```bash
# 清理缓存
pnpm clear

# 重新安装依赖
rm -rf node_modules pnpm-lock.yaml
pnpm install

# 重新构建
pnpm build
```

---

## 性能优化

### 图片优化
```bash
# 使用 WebP 格式
# 压缩图片文件
# 使用 CDN 托管大文件
```

### 代码分割
```typescript
// docusaurus.config.ts
future: {
  experimental_faster: true,
}
```

---

## 维护清单

### 每月检查
- [ ] 更新依赖包：`pnpm update`
- [ ] 检查死链接
- [ ] 审查文档准确性
- [ ] 查看访问统计

### 每季度检查
- [ ] Docusaurus 版本更新
- [ ] 主题样式优化
- [ ] SEO 优化检查
- [ ] 性能指标分析

---

## 参考资源

### 官方文档
- [Docusaurus 官网](https://docusaurus.io/)
- [Markdown 特性](https://docusaurus.io/docs/markdown-features)
- [部署指南](https://docusaurus.io/docs/deployment)

### 工具
- [Markdown 格式检查](https://github.com/DavidAnson/markdownlint)
- [图片压缩](https://tinypng.com/)
- [SVG 优化](https://jakearchibald.github.io/svgomg/)

---

## 附录：快速命令参考

```bash
# 开发
pnpm start              # 启动开发服务器
pnpm build              # 构建生产版本
pnpm serve              # 预览构建结果

# 转换
pnpm ts-node scripts/convert-docs.ts  # 转换文档

# 部署
pnpm deploy             # 部署到 GitHub Pages
vercel                  # 部署到 Vercel

# 维护
pnpm update             # 更新依赖
pnpm clear              # 清理缓存
```

---

**更新记录**
- 2025-12-11: 初始版本
