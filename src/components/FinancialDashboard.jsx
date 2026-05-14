import KPICard from './charts/KPICard.jsx'
import BarChart from './charts/BarChart.jsx'
import DonutChart from './charts/DonutChart.jsx'
import LineChart from './charts/LineChart.jsx'
import DataTable from './charts/DataTable.jsx'
import ProgressRing from './charts/ProgressRing.jsx'
import './DashboardLayout.css'

function FinancialDashboard({ dashboard }) {
  const kpis = [
    {
      title: 'Net Revenue',
      value: '$4.82M',
      change: '+11.4%',
      changeType: 'positive',
      icon: '💵',
      subtitle: 'vs last year: $4.33M',
    },
    {
      title: 'Gross Profit',
      value: '$2.14M',
      change: '+9.8%',
      changeType: 'positive',
      icon: '📈',
      subtitle: 'Margin: 44.4%',
    },
    {
      title: 'Operating Expenses',
      value: '$1.56M',
      change: '+4.2%',
      changeType: 'negative',
      icon: '💸',
      subtitle: 'Budget: $1.65M',
    },
    {
      title: 'Net Income',
      value: '$580K',
      change: '+18.6%',
      changeType: 'positive',
      icon: '🏦',
      subtitle: 'Net margin: 12%',
    },
    {
      title: 'Cash Flow',
      value: '$890K',
      change: '+6.3%',
      changeType: 'positive',
      icon: '💳',
      subtitle: 'Operating cash flow',
    },
    {
      title: 'Debt Ratio',
      value: '0.32',
      change: '-0.04',
      changeType: 'positive',
      icon: '⚖️',
      subtitle: 'Target: <0.40',
    },
  ]

  const profitTrend = [
    { label: 'Jan', value: 380000 },
    { label: 'Feb', value: 420000 },
    { label: 'Mar', value: 395000 },
    { label: 'Apr', value: 460000 },
    { label: 'May', value: 485000 },
    { label: 'Jun', value: 440000 },
    { label: 'Jul', value: 510000 },
    { label: 'Aug', value: 530000 },
    { label: 'Sep', value: 495000 },
    { label: 'Oct', value: 560000 },
    { label: 'Nov', value: 545000 },
    { label: 'Dec', value: 580000 },
  ]

  const expenseBreakdown = [
    { label: 'Salaries & Wages', value: 620000, displayValue: '$620K', color: 'linear-gradient(90deg, #6366f1, #818cf8)' },
    { label: 'Marketing', value: 280000, displayValue: '$280K', color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
    { label: 'Operations', value: 240000, displayValue: '$240K', color: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
    { label: 'Technology', value: 195000, displayValue: '$195K', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
    { label: 'Rent & Utilities', value: 145000, displayValue: '$145K', color: 'linear-gradient(90deg, #f59e0b, #fbbf24)' },
    { label: 'Others', value: 80000, displayValue: '$80K', color: 'linear-gradient(90deg, #f43f5e, #fb7185)' },
  ]

  const revenueSource = [
    { label: 'Product Sales', value: 52, color: '#6366f1' },
    { label: 'Services', value: 24, color: '#8b5cf6' },
    { label: 'Subscriptions', value: 16, color: '#06b6d4' },
    { label: 'Licensing', value: 8, color: '#22c55e' },
  ]

  const balanceColumns = [
    { key: 'item', label: 'Item' },
    { key: 'category', label: 'Category' },
    { key: 'current', label: 'Current Period', align: 'right' },
    { key: 'previous', label: 'Previous Period', align: 'right' },
    { key: 'change', label: 'Change', align: 'center',
      render: (val) => (
        <span className={`table-badge ${val >= 0 ? 'success' : 'danger'}`}>
          {val >= 0 ? '↑' : '↓'} {Math.abs(val)}%
        </span>
      ),
    },
    { key: 'status', label: 'Status', align: 'center',
      render: (val) => {
        const map = { 'On Track': 'success', 'At Risk': 'warning', 'Over Budget': 'danger' }
        return <span className={`table-badge ${map[val]}`}>{val}</span>
      },
    },
  ]

  const balanceRows = [
    { item: 'Total Revenue', category: 'Income', current: '$4.82M', previous: '$4.33M', change: 11.4, status: 'On Track' },
    { item: 'Cost of Goods Sold', category: 'Expense', current: '$2.68M', previous: '$2.52M', change: 6.3, status: 'On Track' },
    { item: 'Gross Profit', category: 'Profit', current: '$2.14M', previous: '$1.81M', change: 18.2, status: 'On Track' },
    { item: 'Marketing Spend', category: 'Expense', current: '$280K', previous: '$245K', change: 14.3, status: 'At Risk' },
    { item: 'R&D Investment', category: 'Expense', current: '$195K', previous: '$160K', change: 21.9, status: 'Over Budget' },
    { item: 'Net Income', category: 'Profit', current: '$580K', previous: '$489K', change: 18.6, status: 'On Track' },
    { item: 'Operating Cash Flow', category: 'Cash', current: '$890K', previous: '$837K', change: 6.3, status: 'On Track' },
    { item: 'Total Assets', category: 'Balance', current: '$8.4M', previous: '$7.8M', change: 7.7, status: 'On Track' },
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-header-left">
          <div className="dashboard-page-breadcrumb">
            <span>Dashboards</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>{dashboard.title}</span>
          </div>
          <h1 className="dashboard-page-title">
            <span className="page-icon">{dashboard.icon}</span>
            {dashboard.title}
          </h1>
          <p className="dashboard-page-description">{dashboard.description}</p>
        </div>
        <div className="dashboard-page-meta">
          <div className="meta-item">
            <span className="meta-dot" />
            <span>Live data</span>
          </div>
          <span>Last updated: 1 min ago</span>
        </div>
      </div>

      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </div>

      <div className="charts-grid">
        <LineChart
          title="Net Profit Trend"
          subtitle="Monthly net profit over 12 months"
          data={profitTrend}
        />
        <DonutChart
          title="Revenue Sources"
          data={revenueSource}
          centerValue="$4.82M"
          centerLabel="Revenue"
        />
      </div>

      <div className="charts-grid">
        <BarChart title="Expense Breakdown" data={expenseBreakdown} />
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Financial Health Indicators</h3>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '24px', padding: '16px 0' }}>
            <ProgressRing value={92} label="Revenue Target" color="#6366f1" />
            <ProgressRing value={85} label="Profit Margin" color="#22c55e" />
            <ProgressRing value={78} label="Cost Efficiency" color="#8b5cf6" />
            <ProgressRing value={94} label="Cash Reserve" color="#06b6d4" />
          </div>
        </div>
      </div>

      <DataTable
        title="Financial Summary"
        subtitle="Profit & Loss statement comparison"
        columns={balanceColumns}
        rows={balanceRows}
      />
    </div>
  )
}

export default FinancialDashboard
