export interface SkillGroup {
  /** terminal-style code, e.g. LANG, BE, FE */
  code: string
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    code: 'LANG',
    title: 'Languages',
    items: ['Java 21', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    code: 'BE',
    title: 'Backend',
    items: [
      'Spring Boot 4',
      'Reactor Netty',
      'FastAPI',
      'REST API design',
      'WebSocket',
      'JWT auth',
      'BCrypt',
      'Microservices',
      'Reactive programming',
    ],
  },
  {
    code: 'FE',
    title: 'Frontend',
    items: [
      'React 19',
      'TypeScript (strict)',
      'Vite',
      'Zustand',
      'Zod',
      'React Router',
      'Tailwind CSS',
      'AG Grid',
      'Monaco Editor',
      'Web Workers',
      'react-grid-layout',
      'Lightweight Charts',
      'TradingView Library',
    ],
  },
  {
    code: 'DB',
    title: 'Databases',
    items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'MongoDB', 'ClickHouse'],
  },
  {
    code: 'QUANT',
    title: 'Quant & Options',
    items: [
      'VectorBT',
      'Nautilus Trader',
      'TA-Lib',
      'MetaTrader 5',
      'TradingView',
      'DXFeed',
      'Greeks — delta/theta/vega · gamma/vanna/charm/vomma',
      'Dealer gamma / GEX',
      'Vol surface — SVI/SABR/Heston',
      'Risk-neutral density',
      'Variance risk premium',
      'IV skew & IV-vs-RV',
      'Order-flow & volume profile',
      '0DTE charm/vanna',
      'Implied correlation',
      'HMM regime',
      'Backtesting & forward testing',
      'Basket-strategy construction',
      'Strategy optimisation',
    ],
  },
  {
    code: 'DATA',
    title: 'Python Data',
    items: ['pandas', 'NumPy', 'Matplotlib'],
  },
  {
    code: 'STREAM',
    title: 'Streaming & Messaging',
    items: ['Apache Kafka', 'Redis', 'WebSocket'],
  },
  {
    code: 'OPS',
    title: 'DevOps & Observability',
    items: [
      'Docker',
      'Docker Compose',
      'Jenkins CI/CD',
      'Prometheus',
      'Micrometer',
      'Grafana',
      'Linux / Unix',
      'AWS EC2',
      'Apache Airflow',
    ],
  },
  {
    code: 'TEST',
    title: 'Testing',
    items: ['JUnit', 'pytest', 'Vitest', 'Playwright'],
  },
]
