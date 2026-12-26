import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CHURN_VERIFIED_SEGMENTS,
  CONSUMER360_REVENUE_SHARE,
  CONSUMER360_VERIFIED_COUNTS,
  STOCK_2024_VERIFIED_RETURNS,
} from '../data/chartData';
import { useTheme } from '../context/ThemeContext';
import { PlaceholderChartCard } from './PlaceholderChartCard';

function useChartColors() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return {
    grid: isDark ? '#1E293B' : '#E2E8F0',
    axis: isDark ? '#94A3B8' : '#475569',
    tooltipBg: isDark ? '#0F172A' : '#FFFFFF',
    tooltipBorder: isDark ? '#334155' : '#E2E8F0',
    tooltipText: isDark ? '#F8FAFC' : '#0F1E3D',
  };
}

export function Consumer360Charts({ compact = false }: { compact?: boolean }) {
  const colors = useChartColors();

  return (
    <div className={`grid grid-cols-1 gap-6 ${compact ? 'lg:grid-cols-2' : 'lg:grid-cols-2'}`}>
      {/* 1. Verified Revenue Contribution */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11192C]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
              Verified Resume Data
            </span>
            <h4 className="font-display mt-1.5 text-base font-bold text-[#0F1E3D] dark:text-white">
              Revenue Contribution by Customer Segment
            </h4>
          </div>
          <span className="font-mono-num text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            £5.9M Champions
          </span>
        </div>
        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          Champions generated £5.9M (66% of total revenue) across 541,909 transactions.
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CONSUMER360_REVENUE_SHARE}
              layout="vertical"
              margin={{ top: 8, right: 32, left: 12, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
              />
              <YAxis
                type="category"
                dataKey="segment"
                width={138}
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  borderRadius: '12px',
                  color: colors.tooltipText,
                  fontSize: '12px',
                }}
                formatter={(value: number, _name, item) => [
                  `${value}% — ${item.payload.revenueLabel}`,
                  'Revenue Share',
                ]}
              />
              <Bar dataKey="sharePercent" radius={[0, 8, 8, 0]} barSize={30}>
                {CONSUMER360_REVENUE_SHARE.map((entry) => (
                  <Cell key={entry.segment} fill={entry.fill} />
                ))}
                <LabelList
                  dataKey="sharePercent"
                  position="right"
                  formatter={(v: number) => `${v}%`}
                  style={{ fill: colors.axis, fontSize: 12, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Verified Customer Coverage & Risk Counts */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11192C]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
              Verified Resume Data
            </span>
            <h4 className="font-display mt-1.5 text-base font-bold text-[#0F1E3D] dark:text-white">
              Customer Universe, CLV Scored &amp; Risk Flagged
            </h4>
          </div>
          <span className="font-mono-num text-xs font-semibold text-[#3B82F6]">
            4,338 Total
          </span>
        </div>
        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          2,790 BG/NBD + Gamma-Gamma CLV scores generated; 1,065 churn-risk customers flagged.
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CONSUMER360_VERIFIED_COUNTS}
              margin={{ top: 16, right: 20, left: 4, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
              <XAxis
                dataKey="metric"
                tick={{ fill: colors.axis, fontSize: 11 }}
                axisLine={{ stroke: colors.grid }}
              />
              <YAxis
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  borderRadius: '12px',
                  color: colors.tooltipText,
                  fontSize: '12px',
                }}
                formatter={(value: number, _name, item) => [
                  `${value.toLocaleString()} customers (${item.payload.detail})`,
                  'Count',
                ]}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={44}>
                {CONSUMER360_VERIFIED_COUNTS.map((entry) => (
                  <Cell key={entry.metric} fill={entry.fill} />
                ))}
                <LabelList
                  dataKey="count"
                  position="top"
                  formatter={(v: number) => v.toLocaleString()}
                  style={{ fill: colors.axis, fontSize: 12, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Placeholders for granular outputs not present in resume */}
      {!compact && (
        <>
          <PlaceholderChartCard
            title="Customer Segment Distribution (6 RFM Segments)"
            chartType="Donut Chart"
            description="RFM scoring assigned customers into 6 segments, but exact per-segment customer counts and names beyond Champions are not listed in the resume."
            verifiedContext="4,338 total customers across 6 RFM segments"
            expectedSchema="rfm_segments.csv (segment_name, customer_count)"
          />
          <PlaceholderChartCard
            title="CLV Distribution (BG/NBD & Gamma-Gamma)"
            chartType="Histogram"
            description="Probabilistic CLV modeling generated 2,790 customer lifetime value scores. Histogram bins await raw model export."
            verifiedContext="2,790 CLV scores generated"
            expectedSchema="clv_predictions.csv (clv_bucket, customer_count)"
          />
          <PlaceholderChartCard
            title="Cohort Retention Matrix"
            chartType="Heatmap"
            description="Interactive Power BI cohort retention heatmap was built in the project; monthly retention percentages are withheld until dataset export is added."
            verifiedContext="541,909 transactions across 4,338 customers"
            expectedSchema="cohort_retention.csv (cohort_month, period_index, retention_pct)"
          />
          <PlaceholderChartCard
            title="Product Association Rules (Market Basket)"
            chartType="Bar Chart"
            description="Market Basket Analysis derived 76 association rules with a top product affinity of 24x lift. Product pair names await CSV export."
            verifiedContext="76 association rules · Top affinity: 24x lift"
            expectedSchema="market_basket_rules.csv (antecedent, consequent, lift, confidence)"
          />
        </>
      )}
    </div>
  );
}

export function ChurnCharts({ compact = false }: { compact?: boolean }) {
  const colors = useChartColors();
  const [dimensionFilter, setDimensionFilter] = useState<string>('All');

  const filteredData =
    dimensionFilter === 'All'
      ? CHURN_VERIFIED_SEGMENTS
      : CHURN_VERIFIED_SEGMENTS.filter((item) => item.dimension === dimensionFilter);

  const contractOnly = CHURN_VERIFIED_SEGMENTS.filter(
    (item) => item.dimension === 'Contract'
  );

  return (
    <div className="space-y-6">
      {/* Interactive Risk Analysis Chart */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11192C]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
              Verified Resume Data · 7,032 Telecom Customers
            </span>
            <h4 className="font-display mt-1.5 text-base font-bold text-[#0F1E3D] dark:text-white">
              Customer Risk Analysis — Verified Segment Churn Rates (%)
            </h4>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter churn segments">
            {['All', 'Contract', 'Payment Method', 'Internet Service', 'Demographic'].map(
              (dim) => (
                <button
                  key={dim}
                  type="button"
                  onClick={() => setDimensionFilter(dim)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    dimensionFilter === dim
                      ? 'bg-[#0F1E3D] text-white dark:bg-[#7C3AED]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {dim}
                </button>
              )
            )}
          </div>
        </div>

        <p className="mt-2 mb-4 text-xs text-slate-500 dark:text-slate-400">
          Compares all verified high-risk segments (41.7% – 45.3% churn) against the Two-Year
          Contract retention benchmark (2.85%).
        </p>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={filteredData}
              margin={{ top: 18, right: 24, left: 4, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
              <XAxis
                dataKey="segment"
                tick={{ fill: colors.axis, fontSize: 11 }}
                axisLine={{ stroke: colors.grid }}
              />
              <YAxis
                domain={[0, 55]}
                unit="%"
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  borderRadius: '12px',
                  color: colors.tooltipText,
                  fontSize: '12px',
                }}
                formatter={(value: number, _name, item) => [
                  `${value}% (${item.payload.dimension} · ${item.payload.riskLevel})`,
                  'Churn Rate',
                ]}
              />
              <Bar dataKey="churnRate" radius={[8, 8, 0, 0]} barSize={46}>
                {filteredData.map((entry) => (
                  <Cell key={entry.id} fill={entry.fill} />
                ))}
                <LabelList
                  dataKey="churnRate"
                  position="top"
                  formatter={(v: number) => `${v}%`}
                  style={{ fill: colors.axis, fontSize: 12, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Contract Comparison */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11192C]">
            <span className="inline-block rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
              Verified Contract Comparison
            </span>
            <h4 className="font-display mt-1.5 text-base font-bold text-[#0F1E3D] dark:text-white">
              Contract Type vs Churn Rate
            </h4>
            <p className="mt-1 mb-4 text-xs text-slate-500 dark:text-slate-400">
              Month-to-Month churn (42.71%) is nearly 15x higher than Two-Year contracts (2.85%).
              One-Year contract % awaits CSV export.
            </p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={contractOnly} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
                  <XAxis dataKey="segment" tick={{ fill: colors.axis, fontSize: 12 }} />
                  <YAxis domain={[0, 50]} unit="%" tick={{ fill: colors.axis, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: colors.tooltipBg,
                      borderColor: colors.tooltipBorder,
                      borderRadius: '12px',
                      color: colors.tooltipText,
                      fontSize: '12px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Churn Rate']}
                  />
                  <Bar dataKey="churnRate" radius={[8, 8, 0, 0]} barSize={56}>
                    {contractOnly.map((entry) => (
                      <Cell key={entry.id} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="churnRate"
                      position="top"
                      formatter={(v: number) => `${v}%`}
                      style={{ fill: colors.axis, fontSize: 12, fontWeight: 600 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Placeholder for overall churn split */}
          <PlaceholderChartCard
            title="Customer Churn Distribution (Overall Retained vs Churned)"
            chartType="Donut Chart"
            description="Overall telecom churn vs retention counts across the 7,032 customer dataset are not specified in the resume summary."
            verifiedContext="7,032 total telecom customer records analyzed"
            expectedSchema="churn_summary.csv (churn_status, customer_count)"
          />

          <PlaceholderChartCard
            title="Internet Service vs Churn (Full Breakdown)"
            chartType="Bar Chart"
            description="Fiber Optic churn is verified at 41.9%. Exact DSL and No-Internet churn percentages await dataset export."
            verifiedContext="Fiber Optic users: 41.9% churn"
            expectedSchema="internet_service_churn.csv (service_type, churn_rate)"
          />

          <PlaceholderChartCard
            title="Payment Method vs Churn (Full Breakdown)"
            chartType="Bar Chart"
            description="Electronic Check churn is verified at 45.3%. Exact rates for Mailed Check, Bank Transfer, and Credit Card await export."
            verifiedContext="Electronic Check payers: 45.3% churn"
            expectedSchema="payment_method_churn.csv (payment_method, churn_rate)"
          />
        </div>
      )}
    </div>
  );
}

export function StockCharts({ compact = false }: { compact?: boolean }) {
  const colors = useChartColors();
  const verifiedOnly = STOCK_2024_VERIFIED_RETURNS.filter(
    (s): s is typeof s & { returnPct: number } => s.returnPct !== null
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Verified 2024 Returns Chart */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-[#11192C]">
          <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
            Verified 2024 Returns
          </span>
          <h4 className="font-display mt-1.5 text-base font-bold text-[#0F1E3D] dark:text-white">
            Stock Performance Comparison — Top Gainer vs Only Loss-Making Stock
          </h4>
          <p className="mt-1 mb-4 text-xs text-slate-500 dark:text-slate-400">
            Infosys led the 5-stock cohort at +28%, while Reliance was the sole loss-making stock
            at -8%.
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={verifiedOnly}
                margin={{ top: 18, right: 24, left: 4, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
                <XAxis dataKey="company" tick={{ fill: colors.axis, fontSize: 12 }} />
                <YAxis
                  domain={[-15, 35]}
                  unit="%"
                  tick={{ fill: colors.axis, fontSize: 12 }}
                />
                <ReferenceLine y={0} stroke={colors.axis} strokeDasharray="3 3" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.tooltipBg,
                    borderColor: colors.tooltipBorder,
                    borderRadius: '12px',
                    color: colors.tooltipText,
                    fontSize: '12px',
                  }}
                  formatter={(value: number, _name, item) => [
                    `${value > 0 ? `+${value}%` : `${value}%`} — ${item.payload.status}`,
                    '2024 Return',
                  ]}
                />
                <Bar dataKey="returnPct" radius={[8, 8, 8, 8]} barSize={64}>
                  {verifiedOnly.map((entry) => (
                    <Cell key={entry.ticker} fill={entry.fill} />
                  ))}
                  <LabelList
                    dataKey="returnPct"
                    position="top"
                    formatter={(v: number) => (v > 0 ? `+${v}%` : `${v}%`)}
                    style={{ fill: colors.axis, fontSize: 12, fontWeight: 600 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5-Stock Cohort Status Table */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-[#11192C]">
          <h4 className="font-display text-base font-bold text-[#0F1E3D] dark:text-white">
            2024 Indian Equity Cohort Coverage
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            5 NSE equities ingested via yfinance &amp; queried in MySQL.
          </p>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {STOCK_2024_VERIFIED_RETURNS.map((stock) => (
              <div key={stock.ticker} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-sm font-semibold text-[#0F1E3D] dark:text-white">
                    {stock.company}
                  </p>
                  <p className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                    {stock.ticker}
                  </p>
                </div>
                {stock.returnPct !== null ? (
                  <span
                    className={`font-mono-num rounded-lg px-2.5 py-1 text-xs font-bold ${
                      stock.returnPct >= 0
                        ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                        : 'bg-red-500/10 text-red-700 dark:bg-red-400/15 dark:text-red-300'
                    }`}
                  >
                    {stock.returnPct >= 0 ? `+${stock.returnPct}%` : `${stock.returnPct}%`}
                  </span>
                ) : (
                  <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                    Positive · % Pending CSV
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PlaceholderChartCard
            title="Closing Price Trend (2024)"
            chartType="Line Chart"
            description="Daily closing prices for TCS, Infosys, Reliance, Wipro, and HDFC Bank were extracted via yfinance. Historical daily curves are not fabricated without the CSV export."
            verifiedContext="5 stocks ingested via yfinance API"
            expectedSchema="stocks_daily_2024.csv (date, ticker, close_price)"
          />
          <PlaceholderChartCard
            title="Cumulative Returns (2024)"
            chartType="Line Chart"
            description="Daily cumulative return trajectories from Python EDA await the yfinance time-series export."
            verifiedContext="Infosys +28% | Reliance -8%"
            expectedSchema="cumulative_returns_2024.csv (date, ticker, cum_return_pct)"
          />
          <PlaceholderChartCard
            title="Moving Average (Golden Cross) Analysis"
            chartType="Line Chart"
            description="Moving average crossover indicators (50-day / 200-day SMA) calculated in Pandas/Matplotlib await exported series."
            verifiedContext="Golden Cross & MySQL avg-price querying completed"
            expectedSchema="moving_averages_2024.csv (date, ticker, sma_50, sma_200)"
          />
          <PlaceholderChartCard
            title="Stock Volatility Comparison"
            chartType="Bar Chart"
            description="Annualized standard deviation / daily return volatility metrics await Python/MySQL export."
            verifiedContext="Volatility comparison performed across 5 NSE stocks"
            expectedSchema="stock_volatility_2024.csv (ticker, annualized_volatility_pct)"
          />
        </div>
      )}
    </div>
  );
}

// Unused PieChart import prevention if needed for compact Customer Coverage visual
export function Consumer360MiniDonut() {
  const colors = useChartColors();
  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={CONSUMER360_REVENUE_SHARE}
            dataKey="sharePercent"
            nameKey="segment"
            cx="50%"
            cy="50%"
            innerRadius={42}
            outerRadius={64}
            paddingAngle={3}
          >
            {CONSUMER360_REVENUE_SHARE.map((entry) => (
              <Cell key={entry.segment} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: colors.tooltipBg,
              borderColor: colors.tooltipBorder,
              borderRadius: '10px',
              color: colors.tooltipText,
              fontSize: '12px',
            }}
            formatter={(value: number, _name, item) => [
              `${value}% (${item.payload.revenueLabel})`,
              'Revenue',
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
