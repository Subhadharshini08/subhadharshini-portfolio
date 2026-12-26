export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'bar-chart' | 'pie-chart' | 'table' | 'database' | 'target';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectKPI {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectChartSlot {
  id: string;
  title: string;
  chartType: string;
  status: 'verified' | 'partial' | 'placeholder';
  description: string;
}

export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  overview: string;
  technologies: string[];
  githubUrl: string;
  kpis: ProjectKPI[];
  methodology: string[];
  findings: string[];
  chartSlots: ProjectChartSlot[];
  screenshotNote: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  imagePath: string;
}

export const PERSONAL_INFO = {
  name: 'Subhadharshini S',
  shortName: 'Subhadharshini',
  title: 'Aspiring Data Analyst | AI & Data Science Student',
  resumeTagline: 'Data Analyst | SQL • Python • Power BI • Excel | B.Tech AI & DS',
  heroHeadline: "Hi, I'm Subhadharshini S.",
  heroRole: 'Aspiring Data Analyst',
  heroTagline: 'Turning Data Into Meaningful Insights.',
  heroDescription:
    'I enjoy exploring datasets, discovering hidden patterns, building interactive dashboards and converting complex data into actionable business insights.',
  objective:
    'Final-year B.Tech Artificial Intelligence & Data Science student with a CGPA of 9.23 and hands-on experience in Data Analytics and Business Analysis internships. Proficient in SQL, Python, Pandas, Excel, Power BI, and Tableau, with experience in data cleaning, EDA, data visualization, dashboard development, and business insights. Built end-to-end analytics projects involving 500K+ records using SQL and Python, including customer segmentation, churn analysis, and KPI reporting. Seeking an entry-level Data Analyst opportunity to apply analytical and problem-solving skills to real-world business data.',
  email: 'sathappansubha@gmail.com',
  phone: '+91 6379947206',
  location: 'Tiruppur, Tamil Nadu, India',
  college: 'Erode Sengunthar Engineering College, Perundurai',
  degree: 'B.Tech Artificial Intelligence & Data Science',
  cgpa: '9.23',
  graduationYear: '2027',
  profileImagePath: '/images/profile.jpg',
  resumePdfPath: '/documents/resume.pdf',
  resumeDownloadFilename: 'Subhadharshini_Resume.pdf',
  socials: {
    github: 'https://github.com/Subhadharshini08',
    linkedin: 'https://www.linkedin.com/in/subhadharshini-s-2186722a3/',
    email: 'mailto:sathappansubha@gmail.com',
  },
} as const;

export const ABOUT_HIGHLIGHTS = [
  {
    value: '9.23 CGPA',
    label: 'B.Tech AI & Data Science',
    detail: 'Erode Sengunthar Engineering College (2023 – 2027)',
  },
  {
    value: '2 Internships',
    label: 'Industry Experience',
    detail: 'Data Analytics & Business Analysis roles',
  },
  {
    value: '3 Major Projects',
    label: 'End-to-End Analytics',
    detail: 'Retail CLV, Telecom Churn & Indian Equities',
  },
  {
    value: '548K+ Records',
    label: 'Data Analyzed',
    detail: '541,909 retail transactions + 7,032 telecom records + 2024 stock data',
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core scripting and relational querying',
    iconName: 'code',
    skills: ['Python', 'SQL'],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    subtitle: 'Wrangling, statistical exploration & preparation',
    iconName: 'bar-chart',
    skills: [
      'Pandas',
      'NumPy',
      'Exploratory Data Analysis',
      'Statistics',
      'Data Cleaning',
      'Data Transformation',
    ],
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    subtitle: 'Executive reporting and interactive BI',
    iconName: 'pie-chart',
    skills: [
      'Power BI',
      'Tableau',
      'Microsoft Excel',
      'Dashboard Development',
    ],
  },
  {
    id: 'excel',
    title: 'Excel',
    subtitle: 'Spreadsheet modeling and lookup workflows',
    iconName: 'table',
    skills: ['Pivot Tables', 'VLOOKUP', 'XLOOKUP', 'Data Analysis'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured storage and analytical querying',
    iconName: 'database',
    skills: ['MySQL', 'SQLite'],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    subtitle: 'Decision-focused business intelligence',
    iconName: 'target',
    skills: [
      'KPI Reporting',
      'Customer Segmentation',
      'Churn Analysis',
      'Business Insights',
    ],
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    id: 'cybernaut',
    role: 'Data Analytics Intern',
    company: 'Cybernaut Ed Tech Pvt. Ltd.',
    location: 'India',
    period: 'March 2026 – June 2026',
    duration: '02 Mar 2026 – 02 Jun 2026 (3 Months)',
    responsibilities: [
      'Performed data collection, cleaning, transformation, EDA, and analysis using Python and Pandas.',
      'Developed interactive dashboards and visualizations to communicate analytical findings and business insights.',
      'Worked with structured datasets to identify trends, patterns, and actionable insights for business projects.',
      'Supported end-to-end data analysis workflows from raw data preparation to reporting and visualization.',
    ],
    tags: ['Python', 'Pandas', 'EDA', 'Data Cleaning', 'Dashboards'],
  },
  {
    id: 'saiket',
    role: 'Business Analysis Intern',
    company: 'Saiket Systems',
    location: 'India',
    period: 'January 2026 – February 2026',
    duration: 'Jan 2026 – Feb 2026 (1 Month)',
    responsibilities: [
      'Analyzed business processes and requirements, translating them into actionable insights for stakeholders.',
      'Recognized for exceptional Business Analysis skills, effective communication, and strong attention to detail.',
      'Worked on assignments with a strong willingness to learn and commitment to professional growth.',
    ],
    tags: ['Business Analysis', 'Process Mapping', 'Stakeholder Insights', 'Communication'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'consumer360',
    id: 'consumer360',
    title: 'Consumer360 – Customer Segmentation & CLV Engine',
    subtitle: 'Retail Analytics Pipeline, Probabilistic CLV & Market Basket Analysis',
    shortDescription:
      'Built an end-to-end retail analytics pipeline using 541,909 transactions across 4,338 customers — combining RFM segmentation, BG/NBD + Gamma-Gamma CLV scoring, and market basket rules.',
    overview:
      'Built an end-to-end ETL pipeline on a production-grade retail dataset of 541,909 transactions across 4,338 customers — extracting raw transaction records, transforming via RFM scoring (6 segments), loading into SQLite for structured querying, predicting CLV with BG/NBD and Gamma-Gamma models, and delivering an interactive Power BI dashboard.',
    technologies: ['Python', 'SQL', 'Power BI', 'SQLite'],
    githubUrl: '[ADD_CONSUMER360_GITHUB_URL]',
    kpis: [
      { label: 'Transactions Analyzed', value: '541,909' },
      { label: 'Unique Customers', value: '4,338' },
      { label: 'CLV Scores Generated', value: '2,790', note: 'BG/NBD & Gamma-Gamma' },
      { label: 'Churn-Risk Flagged', value: '1,065' },
      { label: 'Champions Revenue', value: '£5.9M', note: '66% of total revenue' },
      { label: 'Top Product Affinity', value: '24x Lift', note: '76 association rules' },
    ],
    methodology: [
      'End-to-end ETL pipeline for raw transaction extraction and cleaning',
      'Data extraction and transformation into customer-level behavioral features',
      'RFM (Recency, Frequency, Monetary) scoring across 6 customer segments',
      'BG/NBD and Gamma-Gamma probabilistic modeling for Customer Lifetime Value prediction',
      'Market Basket Analysis deriving 76 product association rules',
      'SQLite structured querying for analytical validation',
      'Interactive Power BI dashboard with cohort retention heatmaps, CLV distributions, and bundling insights',
    ],
    findings: [
      '541,909 retail transactions analyzed across 4,338 unique customers across 6 RFM segments.',
      'Generated 2,790 CLV scores using BG/NBD and Gamma-Gamma models and flagged 1,065 churn-risk customers.',
      'Champions segment generated £5.9M, representing 66% of total revenue.',
      'Derived 76 market basket association rules with a top product affinity of 24x lift.',
    ],
    chartSlots: [
      {
        id: 'c360-revenue-share',
        title: 'Revenue Contribution by Segment',
        chartType: 'Bar Chart',
        status: 'verified',
        description:
          'Verified Champions contribution (66% | £5.9M) compared against the remaining 5 RFM segments combined (34%).',
      },
      {
        id: 'c360-customer-coverage',
        title: 'Customer Coverage & Risk Split',
        chartType: 'Donut Chart',
        status: 'partial',
        description:
          'Displays verified counts out of 4,338 customers (2,790 CLV scored, 1,065 churn-risk flagged); full 6-segment breakdown awaits CSV export.',
      },
      {
        id: 'c360-clv-dist',
        title: 'CLV Distribution',
        chartType: 'Histogram',
        status: 'placeholder',
        description:
          '2,790 CLV scores generated via BG/NBD & Gamma-Gamma. Awaiting binned CSV output to plot exact histogram buckets.',
      },
      {
        id: 'c360-cohort',
        title: 'Cohort Retention',
        chartType: 'Heatmap',
        status: 'placeholder',
        description:
          'Power BI cohort retention matrix built in project; awaiting exported retention percentage matrix.',
      },
      {
        id: 'c360-basket',
        title: 'Product Association (Top Affinity: 24x Lift)',
        chartType: 'Bar Chart',
        status: 'placeholder',
        description:
          '76 market basket rules derived (peak 24x lift); awaiting exported rule pairs and product names.',
      },
    ],
    screenshotNote: 'Power BI dashboard screenshots pending upload — interactive verified metrics rendered below.',
  },
  {
    slug: 'customer-churn',
    id: 'customer-churn',
    title: 'Customer Churn Analysis',
    subtitle: 'Telecom Customer Retention & Risk Segmentation Pipeline',
    shortDescription:
      'Developed an end-to-end telecom customer churn analytics pipeline across 7,032 customer records using MySQL, Python (Pandas, Matplotlib), Excel, and Power BI.',
    overview:
      'Built a data pipeline for 7,032 telecom customer records — from MySQL-based extraction and deep-dive SQL querying, through Python (Pandas, Matplotlib) transformation and EDA, to an interactive Power BI churn dashboard surfacing high-risk customer cohorts.',
    technologies: ['Python', 'SQL', 'Power BI', 'Excel', 'Pandas', 'Matplotlib'],
    githubUrl: '[ADD_CUSTOMER_CHURN_GITHUB_URL]',
    kpis: [
      { label: 'Records Analyzed', value: '7,032' },
      { label: 'Month-to-Month Churn', value: '42.71%', note: 'vs 2.85% Two-Year' },
      { label: 'Electronic Check Churn', value: '45.3%' },
      { label: 'Fiber Optic Churn', value: '41.9%' },
      { label: 'Senior Citizen Churn', value: '41.7%' },
    ],
    methodology: [
      'MySQL database extraction and deep-dive analytical SQL querying',
      'Data cleaning and missing-value handling across 7,032 telecom records',
      'Exploratory Data Analysis and feature transformation in Python (Pandas, Matplotlib)',
      'Segment-level customer churn rate calculation across contract, service, payment, and demographic dimensions',
      'Power BI interactive dashboard development for targeted retention strategies',
    ],
    findings: [
      'Analyzed 7,032 telecom customer records end-to-end.',
      'Month-to-month contract holders churned at 42.71% compared to only 2.85% for two-year contracts.',
      'Electronic check payers recorded the highest verified payment-segment churn at 45.3%.',
      'Fiber optic internet users churned at 41.9% and senior citizens churned at 41.7%.',
    ],
    chartSlots: [
      {
        id: 'churn-risk-dashboard',
        title: 'Customer Risk Analysis — Verified Segment Churn Rates',
        chartType: 'Interactive Bar Chart',
        status: 'verified',
        description:
          'Compares all verified high-risk churn segments (45.3% Electronic Check, 42.71% Month-to-Month, 41.9% Fiber Optic, 41.7% Senior Citizens) against the Two-Year Contract benchmark (2.85%).',
      },
      {
        id: 'churn-contract',
        title: 'Contract Type vs Churn Rate',
        chartType: 'Bar Chart',
        status: 'partial',
        description:
          'Shows verified Month-to-Month (42.71%) and Two-Year (2.85%) churn rates; One-Year contract rate awaits CSV export.',
      },
      {
        id: 'churn-internet',
        title: 'Internet Service vs Churn',
        chartType: 'Bar Chart',
        status: 'partial',
        description:
          'Shows verified Fiber Optic churn (41.9%); DSL and No Internet service rates await dataset export.',
      },
      {
        id: 'churn-payment',
        title: 'Payment Method vs Churn',
        chartType: 'Bar Chart',
        status: 'partial',
        description:
          'Shows verified Electronic Check churn (45.3%); other payment methods await dataset export.',
      },
      {
        id: 'churn-overall',
        title: 'Customer Churn Distribution',
        chartType: 'Donut Chart',
        status: 'placeholder',
        description:
          'Total dataset is 7,032 customers; exact overall Churned vs Retained count awaits CSV export.',
      },
    ],
    screenshotNote: 'Power BI churn dashboard screenshots pending upload — verified segment metrics rendered below.',
  },
  {
    slug: 'stock-market-2024',
    id: 'stock-market-2024',
    title: 'Stock Market Analysis – 2024',
    subtitle: 'Indian Large-Cap Equity Performance, Technical Signals & MySQL Analytics',
    shortDescription:
      'Analyzed five major Indian stocks (TCS, Infosys, Reliance, Wipro, HDFC Bank) using yfinance, Python, MySQL, and Power BI — evaluating returns, Golden Cross signals, and volatility.',
    overview:
      'Analyzed top 5 Indian stocks (TCS, Infosys, Reliance, Wipro, HDFC Bank) using 2024 historical data ingested via the yfinance API, stored and queried in MySQL (average prices, best/worst days, volume analysis), analyzed in Python (Pandas, Matplotlib), and visualized in Power BI.',
    technologies: ['Python', 'SQL', 'Power BI', 'yfinance', 'Pandas', 'Matplotlib'],
    githubUrl: '[ADD_STOCK_ANALYSIS_GITHUB_URL]',
    kpis: [
      { label: 'Stocks Analyzed', value: '5 Stocks', note: 'TCS, Infosys, Reliance, Wipro, HDFC Bank' },
      { label: 'Best Performer', value: '+28%', note: 'Infosys' },
      { label: 'Only Loss-Making', value: '-8%', note: 'Reliance' },
      { label: 'Analysis Period', value: '2024' },
    ],
    methodology: [
      'Financial data extraction via yfinance API for 5 Indian equities',
      'Data cleaning and validation across trading sessions',
      'Exploratory Data Analysis: closing price comparison and cumulative return analysis',
      'Moving average and Golden Cross technical trend analysis',
      'Volatility comparison across the 5 equities using Pandas and Matplotlib',
      'MySQL structured storage and querying for average prices, best/worst days, and trading volume',
      'Power BI dashboard development for visual financial storytelling',
    ],
    findings: [
      'Analyzed 5 leading Indian equities: TCS, Infosys, Reliance, Wipro, and HDFC Bank.',
      'Infosys was the top-performing stock in 2024 with a +28% return.',
      'Reliance was the only loss-making stock in the cohort with a -8% return.',
      'TCS, Wipro, and HDFC Bank recorded positive returns; exact % series await yfinance CSV export.',
    ],
    chartSlots: [
      {
        id: 'stock-perf',
        title: 'Stock Performance Comparison (2024)',
        chartType: 'Bar Chart',
        status: 'partial',
        description:
          'Verified 2024 returns for Infosys (+28%) and Reliance (-8%); TCS, Wipro, and HDFC Bank await exact yfinance percentage export.',
      },
      {
        id: 'stock-closing',
        title: 'Closing Price Trend',
        chartType: 'Line Chart',
        status: 'placeholder',
        description:
          'Awaiting daily yfinance closing price CSV export to avoid fabricating historical price movements.',
      },
      {
        id: 'stock-cumulative',
        title: 'Cumulative Returns',
        chartType: 'Line Chart',
        status: 'placeholder',
        description:
          'Awaiting daily cumulative return series from Python output.',
      },
      {
        id: 'stock-ma',
        title: 'Moving Average (Golden Cross) Analysis',
        chartType: 'Line Chart',
        status: 'placeholder',
        description:
          'Awaiting 50-day / 200-day SMA series export from yfinance notebook.',
      },
      {
        id: 'stock-volatility',
        title: 'Stock Volatility Comparison',
        chartType: 'Bar Chart',
        status: 'placeholder',
        description:
          'Awaiting annualized volatility metrics export from MySQL / Python analysis.',
      },
    ],
    screenshotNote: 'Power BI & Matplotlib export screenshots pending upload — verified stock returns rendered below.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech – Artificial Intelligence & Data Science',
    institution: 'Erode Sengunthar Engineering College, Perundurai',
    period: '2023 – 2027 (Present)',
    scoreLabel: 'CGPA',
    scoreValue: '9.23',
    details:
      'Final-year undergraduate specializing in Artificial Intelligence, Data Science, SQL, Python, statistical analysis, and business intelligence.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Raja National Matric Higher Secondary School',
    period: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '86%',
    details: 'Completed Higher Secondary education with strong quantitative and analytical foundations.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia (Forage)',
    date: 'Completed',
    description:
      'Practical simulation covering data analysis, forensic technology concepts, and structured client insight delivery.',
    imagePath: '/images/certificates/deloitte-certificate.png',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE / HP Foundation',
    date: 'February 2026',
    description:
      'Foundational certification in data science workflows, analytical decision-making, and data-driven business practices.',
    imagePath: '/images/certificates/hp-certificate.png',
  },
];
