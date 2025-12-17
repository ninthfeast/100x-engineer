import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * 《100x工程师》文档侧边栏配置
 * 自动从转换脚本生成，保持文档编号顺序
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: '总览与导航',
      label: '📚 总览与导航',
    },
    {
      type: 'category',
      label: '🧠 思维升维',
      collapsible: true,
      collapsed: false,
      items: [
        '升维思考框架',
        '核心能力模型',
      ],
    },
    {
      type: 'category',
      label: '🚀 价值杠杆',
      collapsible: true,
      collapsed: false,
      items: [
        '效率杠杆系统',
        '认知与决策杠杆',
        '时间复利与资产构建',
        '网络效应与影响力杠杆',
        '自动化与系统杠杆',
      ],
    },
    {
      type: 'category',
      label: '💪 能力构建',
      collapsible: true,
      collapsed: true,
      items: [
        '技术深度与广度',
        '产品与业务思维',
        '团队与领导力',
        '系统设计与架构',
      ],
    },
    {
      type: 'category',
      label: '🛤️ 实践路径',
      collapsible: true,
      collapsed: true,
      items: [
        '实践路径图',
        '典型案例研究',
        '反模式与陷阱',
      ],
    },
    {
      type: 'category',
      label: '🤖 AI时代实践',
      collapsible: true,
      collapsed: true,
      items: [
        'ai时代的100x工程师',
        '个人操作系统',
        '推荐资源',
      ],
    },
    {
      type: 'category',
      label: '🎯 多维视角',
      collapsible: true,
      collapsed: true,
      items: [
        '阶段差异化策略',
        '组织规模适配',
        '度量与评估体系',
        '可持续性与心理健康',
        '团队100x化',
      ],
    },
    {
      type: 'category',
      label: '🌟 深层维度',
      collapsible: true,
      collapsed: true,
      items: [
        '商业与资本维度',
        '技术周期与时机判断',
        'ai时代组织形态',
        '中国市场特殊性',
        '技术哲学与存在思考',
        '生态系统与资源网络',
      ],
    },
  ],
};

export default sidebars;
