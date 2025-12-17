import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Head from '@docusaurus/Head';

import styles from './index.module.css';

// 核心模块数据
const modules = [
  {
    number: '01',
    title: '思维升维',
    subtitle: 'Mental Upgrade',
    description: '从线性到系统，建立高维认知框架',
    link: '/docs/升维思考框架',
  },
  {
    number: '02',
    title: '价值杠杆',
    subtitle: 'Value Leverage',
    description: '构建可复利的技术资产体系',
    link: '/docs/效率杠杆系统',
  },
  {
    number: '03',
    title: 'AI时代实践',
    subtitle: 'AI Era Practice',
    description: '把握时代窗口，重构个人系统',
    link: '/docs/ai时代的100x工程师',
  },
];

// 关键数据
const metrics = [
  { value: '29', label: '深度章节', unit: 'Chapters' },
  { value: '100x', label: '价值倍增', unit: 'Value' },
  { value: '7', label: '核心模块', unit: 'Modules' },
];

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroGlow2}></div>
        <div className={styles.heroGrid}></div>
      </div>

      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.heroDot}></span>
            <span>升维思考 · 系统实践</span>
          </div>

          <Heading as="h1" className={styles.heroTitle}>
            100x
            <br />
            <span className={styles.heroTitleGradient}>工程师</span>
          </Heading>

          <p className={styles.heroSubtitle}>
            不是做100倍的工作
            <br />
            而是创造100倍的价值
          </p>

          <div className={styles.heroActions}>
            <Link
              className={styles.heroPrimaryButton}
              to="/docs/总览与导航">
              开始探索
              <svg className={styles.buttonArrow} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link
              className={styles.heroSecondaryButton}
              to="/docs/实践路径图">
              实践路径
            </Link>
          </div>
        </div>

        <div className={styles.heroMetrics}>
          {metrics.map((metric, idx) => (
            <div key={idx} className={styles.metricItem}>
              <div className={styles.metricValue}>{metric.value}</div>
              <div className={styles.metricLabel}>{metric.label}</div>
              <div className={styles.metricUnit}>{metric.unit}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function ModulesSection() {
  return (
    <section className={styles.modules}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>核心模块</div>
          <Heading as="h2" className={styles.sectionTitle}>
            系统化知识体系
          </Heading>
          <p className={styles.sectionDescription}>
            从思维到实践，构建完整的成长路径
          </p>
        </div>

        <div className={styles.moduleGrid}>
          {modules.map((module, idx) => (
            <Link
              key={idx}
              to={module.link}
              className={styles.moduleCard}>
              <div className={styles.moduleNumber}>{module.number}</div>
              <div className={styles.moduleContent}>
                <Heading as="h3" className={styles.moduleTitle}>
                  {module.title}
                </Heading>
                <div className={styles.moduleSubtitle}>{module.subtitle}</div>
                <p className={styles.moduleDescription}>
                  {module.description}
                </p>
              </div>
              <div className={styles.moduleArrow}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className={styles.finalCta}>
      <div className="container">
        <div className={styles.ctaCard}>
          <div className={styles.ctaGlow}></div>
          <Heading as="h2" className={styles.ctaTitle}>
            开始你的 100x 之旅
          </Heading>
          <p className={styles.ctaDescription}>
            建立系统思维，构建复利资产，实现价值跃迁
          </p>
          <Link
            className={styles.ctaButton}
            to="/docs/总览与导航">
            立即开始
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  // 结构化数据 - Schema.org JSON-LD
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "100x工程师",
    "description": "升维思考与系统实践，从执行者到系统构建者的进化之路",
    "url": "https://docs.100x.ninthfeast.com",
    "author": {
      "@type": "Person",
      "name": "lhqs",
      "email": "lhqs1314@gmail.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "100x工程师",
      "logo": {
        "@type": "ImageObject",
        "url": "https://docs.100x.ninthfeast.com/img/logo.svg"
      }
    },
    "mainEntity": {
      "@type": "Course",
      "name": "100x工程师知识体系",
      "description": "系统化的工程师成长路径，涵盖思维升维、技术深度、产品思维、团队领导力等多个维度",
      "provider": {
        "@type": "Person",
        "name": "lhqs"
      }
    },
    "potentialAction": {
      "@type": "ReadAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://docs.100x.ninthfeast.com/docs/总览与导航"
      }
    }
  };

  return (
    <Layout
      title="首页"
      description="100x工程师 - 升维思考与系统实践，从执行者到系统构建者的进化之路">
      <Head>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <meta property="og:title" content="100x工程师 - 升维思考与系统实践" />
        <meta property="og:description" content="从执行者到系统构建者的进化之路。深入探讨如何在AI时代成为真正的100倍效率工程师。" />
        <meta property="og:url" content="https://docs.100x.ninthfeast.com" />
        <meta property="og:image" content="https://docs.100x.ninthfeast.com/img/docusaurus-social-card.jpg" />
        <link rel="canonical" href="https://docs.100x.ninthfeast.com" />
      </Head>
      <HomepageHeader />
      <main>
        <ModulesSection />
        <FinalCTA />
      </main>
    </Layout>
  );
}
