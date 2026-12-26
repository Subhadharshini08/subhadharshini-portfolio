// All numerical values in this file are strictly sourced from Subhadharshini S's uploaded resume.
// Charts whose underlying granular CSV/JSON outputs are not yet connected render clearly-labelled placeholders.

export interface Consumer360RevenueDatum {
  segment: string;
  sharePercent: number;
  revenueLabel: string;
  fill: string;
}

export const CONSUMER360_REVENUE_SHARE: Consumer360RevenueDatum[] = [
  {
    segment: 'Champions Segment',
    sharePercent: 66,
    revenueLabel: '£5.9M (66% of total revenue)',
    fill: '#7C3AED',
  },
  {
    segment: 'Other 5 RFM Segments',
    sharePercent: 34,
    revenueLabel: '34% combined (per-segment split pending)',
    fill: '#60A5FA',
  },
];

export interface Consumer360CohortMetric {
  metric: string;
  count: number;
  detail: string;
  fill: string;
}

export const CONSUMER360_VERIFIED_COUNTS: Consumer360CohortMetric[] = [
  {
    metric: 'Total Customers',
    count: 4338,
    detail: 'Across 541,909 retail transactions',
    fill: '#0F1E3D',
  },
  {
    metric: 'CLV Scores Generated',
    count: 2790,
    detail: 'BG/NBD & Gamma-Gamma model outputs',
    fill: '#7C3AED',
  },
  {
    metric: 'Churn-Risk Flagged',
    count: 1065,
    detail: 'Identified for targeted retention',
    fill: '#3B82F6',
  },
];

export interface ChurnSegmentDatum {
  id: string;
  segment: string;
  dimension: 'Contract' | 'Internet Service' | 'Payment Method' | 'Demographic';
  churnRate: number;
  riskLevel: 'High Risk' | 'Low Risk Benchmark';
  fill: string;
}

export const CHURN_VERIFIED_SEGMENTS: ChurnSegmentDatum[] = [
  {
    id: 'electronic-check',
    segment: 'Electronic Check',
    dimension: 'Payment Method',
    churnRate: 45.3,
    riskLevel: 'High Risk',
    fill: '#7C3AED',
  },
  {
    id: 'month-to-month',
    segment: 'Month-to-Month',
    dimension: 'Contract',
    churnRate: 42.71,
    riskLevel: 'High Risk',
    fill: '#EF4444',
  },
  {
    id: 'fiber-optic',
    segment: 'Fiber Optic',
    dimension: 'Internet Service',
    churnRate: 41.9,
    riskLevel: 'High Risk',
    fill: '#3B82F6',
  },
  {
    id: 'senior-citizen',
    segment: 'Senior Citizens',
    dimension: 'Demographic',
    churnRate: 41.7,
    riskLevel: 'High Risk',
    fill: '#8B5CF6',
  },
  {
    id: 'two-year',
    segment: 'Two-Year Contract',
    dimension: 'Contract',
    churnRate: 2.85,
    riskLevel: 'Low Risk Benchmark',
    fill: '#10B981',
  },
];

export interface StockReturnDatum {
  ticker: string;
  company: string;
  returnPct: number | null;
  status: string;
  fill: string;
}

export const STOCK_2024_VERIFIED_RETURNS: StockReturnDatum[] = [
  {
    ticker: 'INFY',
    company: 'Infosys',
    returnPct: 28,
    status: 'Best performer (+28% verified)',
    fill: '#10B981',
  },
  {
    ticker: 'RELIANCE',
    company: 'Reliance',
    returnPct: -8,
    status: 'Only loss-making stock (-8% verified)',
    fill: '#EF4444',
  },
  {
    ticker: 'TCS',
    company: 'TCS',
    returnPct: null,
    status: 'Positive 2024 return (exact % pending yfinance CSV)',
    fill: '#94A3B8',
  },
  {
    ticker: 'WIPRO',
    company: 'Wipro',
    returnPct: null,
    status: 'Positive 2024 return (exact % pending yfinance CSV)',
    fill: '#94A3B8',
  },
  {
    ticker: 'HDFCBANK',
    company: 'HDFC Bank',
    returnPct: null,
    status: 'Positive 2024 return (exact % pending yfinance CSV)',
    fill: '#94A3B8',
  },
];
