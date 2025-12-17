#!/usr/bin/env ts-node

/**
 * 批量转换 Markdown 文档到 Docusaurus 格式
 *
 * 功能：
 * 1. 自动添加 frontmatter（元数据）
 * 2. 修复内部链接为 Docusaurus 格式
 * 3. 自动生成侧边栏配置
 * 4. 保持原有的文档结构和内容
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface DocMetadata {
  id: string;
  title: string;
  sidebar_label: string;
  sidebar_position: number;
  description?: string;
}

interface SidebarItem {
  type: string;
  id?: string;
  label?: string;
  items?: SidebarItem[];
}

class DocConverter {
  private sourceDir: string;
  private targetDir: string;
  private docs: Map<string, DocMetadata> = new Map();

  constructor(sourceDir: string, targetDir: string) {
    this.sourceDir = sourceDir;
    this.targetDir = targetDir;
  }

  /**
   * 从文件名提取元数据
   */
  private extractMetadata(filename: string): DocMetadata {
    const match = filename.match(/^(\d+[a-z]?)-(.+)\.md$/);
    if (!match) {
      throw new Error(`Invalid filename format: ${filename}`);
    }

    const [, order, titlePart] = match;
    const id = titlePart.toLowerCase().replace(/\s+/g, '-');
    const position = this.parsePosition(order);

    return {
      id,
      title: titlePart,
      sidebar_label: titlePart,
      sidebar_position: position,
    };
  }

  /**
   * 解析位置编号（支持 03a, 03b 等格式）
   */
  private parsePosition(order: string): number {
    const numMatch = order.match(/^(\d+)([a-z]?)$/);
    if (!numMatch) return parseInt(order);

    const [, num, letter] = numMatch;
    const base = parseInt(num) * 10;
    const offset = letter ? letter.charCodeAt(0) - 'a'.charCodeAt(0) + 1 : 0;

    return base + offset;
  }

  /**
   * 提取文档描述（从第一个段落）
   */
  private extractDescription(content: string): string | undefined {
    const lines = content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('**')) {
        return trimmed.substring(0, 150);
      }
    }
    return undefined;
  }

  /**
   * 转义 MDX 特殊字符
   * 避免 < > 被误认为 JSX 标签
   */
  private escapeMDXChars(content: string): string {
    // 转义孤立的 < 和 > 符号（不在代码块中的）
    // 保护代码块不被转义
    const parts: string[] = [];
    let inCodeBlock = false;
    let inInlineCode = false;
    let buffer = '';

    for (let i = 0; i < content.length; i++) {
      const char = content[i];
      const prevChar = i > 0 ? content[i - 1] : '';
      const nextChar = i < content.length - 1 ? content[i + 1] : '';

      // 检测代码块
      if (char === '`') {
        if (nextChar === '`' && content[i + 2] === '`') {
          inCodeBlock = !inCodeBlock;
          buffer += '```';
          i += 2;
          continue;
        } else if (!inCodeBlock) {
          inInlineCode = !inInlineCode;
        }
      }

      // 在代码块或行内代码中，不转义
      if (inCodeBlock || inInlineCode) {
        buffer += char;
        continue;
      }

      // 转义 < 和 > 如果它们可能被误认为 JSX
      if (char === '<' || char === '>') {
        // 检查是否是 HTML 实体
        if (char === '<' && content.substring(i, i + 4) === '&lt;') {
          buffer += char;
          continue;
        }
        if (char === '>' && prevChar === ';' && buffer.match(/&[a-z]+$/)) {
          buffer += char;
          continue;
        }

        // 转义单独的 < 和 >
        buffer += char === '<' ? '&lt;' : '&gt;';
      } else {
        buffer += char;
      }
    }

    return buffer;
  }

  /**
   * 修复 Markdown 内部链接
   * 将 ./01-升维思考框架.md 转换为 /docs/升维思考框架
   */
  private fixInternalLinks(content: string): string {
    // 修复相对路径链接
    content = content.replace(
      /\[([^\]]+)\]\(\.\/(\d+[a-z]?)-([^)]+)\.md\)/g,
      (match, text, order, title) => {
        const id = title.toLowerCase().replace(/\s+/g, '-');
        return `[${text}](${id})`;
      }
    );

    // 修复绝对路径链接
    content = content.replace(
      /\[([^\]]+)\]\(([^)]+)\.md\)/g,
      (match, text, pathStr) => {
        const parts = pathStr.split('/');
        const filename = parts[parts.length - 1];
        const titleMatch = filename.match(/^\d+[a-z]?-(.+)$/);
        if (titleMatch) {
          const id = titleMatch[1].toLowerCase().replace(/\s+/g, '-');
          return `[${text}](${id})`;
        }
        return match;
      }
    );

    return content;
  }

  /**
   * 转义 YAML 特殊字符
   */
  private escapeYamlString(str: string): string {
    // 如果包含特殊字符，使用双引号包裹
    if (/[:\-\[\]{}#&*!|>'"%@`]/.test(str) || str.includes('```')) {
      return `"${str.replace(/"/g, '\\"')}"`;
    }
    return str;
  }

  /**
   * 添加 frontmatter 到文档
   */
  private addFrontmatter(content: string, metadata: DocMetadata): string {
    const frontmatter = [
      '---',
      `id: ${this.escapeYamlString(metadata.id)}`,
      `title: ${this.escapeYamlString(metadata.title)}`,
      `sidebar_label: ${this.escapeYamlString(metadata.sidebar_label)}`,
      `sidebar_position: ${metadata.sidebar_position}`,
    ];

    if (metadata.description) {
      frontmatter.push(`description: ${this.escapeYamlString(metadata.description)}`);
    }

    frontmatter.push('---', '');

    // 如果已有 frontmatter，先移除
    if (content.startsWith('---')) {
      const endIndex = content.indexOf('---', 3);
      if (endIndex !== -1) {
        content = content.substring(endIndex + 3).trim();
      }
    }

    return frontmatter.join('\n') + '\n' + content;
  }

  /**
   * 处理单个文档
   */
  private async processDocument(filename: string): Promise<void> {
    const sourcePath = path.join(this.sourceDir, filename);
    const content = fs.readFileSync(sourcePath, 'utf-8');

    // 提取元数据
    const metadata = this.extractMetadata(filename);
    metadata.description = this.extractDescription(content);

    // 处理内容
    let processedContent = this.fixInternalLinks(content);
    processedContent = this.escapeMDXChars(processedContent);
    processedContent = this.addFrontmatter(processedContent, metadata);

    // 保存处理后的文档
    const targetPath = path.join(this.targetDir, `${metadata.id}.md`);
    fs.writeFileSync(targetPath, processedContent, 'utf-8');

    // 记录元数据
    this.docs.set(metadata.id, metadata);

    console.log(`✓ Converted: ${filename} -> ${metadata.id}.md`);
  }

  /**
   * 生成侧边栏配置
   */
  private generateSidebar(): void {
    const sortedDocs = Array.from(this.docs.values()).sort(
      (a, b) => a.sidebar_position - b.sidebar_position
    );

    const sidebarConfig = {
      tutorialSidebar: sortedDocs.map(doc => ({
        type: 'doc',
        id: doc.id,
        label: doc.sidebar_label,
      })),
    };

    const sidebarPath = path.join(
      path.dirname(this.targetDir),
      'sidebars-generated.ts'
    );

    const sidebarContent = `
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * 自动生成的侧边栏配置
 * 基于文档编号自动排序
 */
const sidebars: SidebarsConfig = ${JSON.stringify(sidebarConfig, null, 2)};

export default sidebars;
`;

    fs.writeFileSync(sidebarPath, sidebarContent, 'utf-8');
    console.log(`\n✓ Generated sidebar config: sidebars-generated.ts`);
  }

  /**
   * 执行批量转换
   */
  public async convert(): Promise<void> {
    console.log('🚀 Starting document conversion...\n');

    // 确保目标目录存在
    if (!fs.existsSync(this.targetDir)) {
      fs.mkdirSync(this.targetDir, { recursive: true });
    }

    // 读取源目录中的所有 markdown 文件
    const files = fs
      .readdirSync(this.sourceDir)
      .filter(file => file.endsWith('.md'))
      .sort();

    console.log(`Found ${files.length} markdown files\n`);

    // 处理每个文档
    for (const file of files) {
      try {
        await this.processDocument(file);
      } catch (error) {
        console.error(`✗ Failed to convert ${file}:`, error);
      }
    }

    // 生成侧边栏配置
    this.generateSidebar();

    console.log(`\n✅ Conversion complete! Processed ${this.docs.size} documents.`);
  }
}

// 主函数
async function main() {
  const sourceDir = path.resolve(__dirname, '../../《100x工程师》升维思考与系统实践');
  const targetDir = path.resolve(__dirname, '../docs');

  const converter = new DocConverter(sourceDir, targetDir);
  await converter.convert();

  console.log('\n📚 Next steps:');
  console.log('1. Review the converted documents in docs/');
  console.log('2. Update sidebars.ts to use the generated config');
  console.log('3. Run: pnpm start');
}

main().catch(console.error);
