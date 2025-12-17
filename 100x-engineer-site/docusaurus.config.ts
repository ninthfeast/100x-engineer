import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '100x工程师',
  tagline: '升维思考与系统实践 - 从执行者到系统构建者的进化之路',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.100x.ninthfeast.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'lhqs', // Usually your GitHub org/user name.
  projectName: '100x-engineer', // Usually your repo name.

  onBrokenLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: undefined,
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        blog: false, // 禁用 blog 功能
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
        gtag: {
          trackingID: 'G-XXXXXXXXXX', // 请替换为你的 Google Analytics ID
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // SEO 元数据配置
    metadata: [
      {name: 'keywords', content: '100x工程师, 软件工程, 系统思维, 技术管理, 工程效率, AI时代, 个人成长, 技术领导力'},
      {name: 'description', content: '《100x工程师》- 升维思考与系统实践，从执行者到系统构建者的进化之路。深入探讨如何在AI时代成为真正的100倍效率工程师。'},
      {name: 'author', content: 'lhqs'},
      {name: 'contact', content: 'lhqs1314@gmail.com'},
      {name: 'robots', content: 'index, follow'},
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: '100x工程师'},
      {property: 'og:locale', content: 'zh_CN'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:creator', content: '@lhqs'},
    ],
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '100x工程师',
      logo: {
        alt: '100x Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'search',
          position: 'right',
        },
      ],
      hideOnScroll: true,
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '知识体系',
          items: [
            {
              label: '开始阅读',
              to: '/docs/总览与导航',
            },
            {
              label: '思维升维',
              to: '/docs/升维思考框架',
            },
            {
              label: '实践路径',
              to: '/docs/实践路径图',
            },
          ],
        },
        {
          title: '核心内容',
          items: [
            {
              label: '价值杠杆',
              to: '/docs/效率杠杆系统',
            },
            {
              label: 'AI时代实践',
              to: '/docs/ai时代的100x工程师',
            },
            {
              label: '个人操作系统',
              to: '/docs/个人操作系统',
            },
          ],
        },
        {
          title: '更多资源',
          items: [
            {
              label: '推荐资源',
              to: '/docs/推荐资源',
            },
          ],
        },
        {
          title: '联系方式',
          items: [
            {
              label: '邮箱: lhqs1314@gmail.com',
              href: 'mailto:lhqs1314@gmail.com',
            },
            {
              label: '作者: lhqs',
              href: 'https://docs.100x.ninthfeast.com',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 100x工程师 by lhqs. `,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
