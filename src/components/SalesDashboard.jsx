import KPICard from './charts/KPICard.jsx'
import BarChart from './charts/BarChart.jsx'
import DonutChart from './charts/DonutChart.jsx'
import LineChart from './charts/LineChart.jsx'
import DataTable from './charts/DataTable.jsx'
import ProgressRing from './charts/ProgressRing.jsx'
import './DashboardLayout.css'

function SalesDashboard({ dashboard }) {
  const kpis = [
    {
      title: 'Total Revenue',
      value: '$1.28M',
      change: '+14.2%',
      changeType: 'positive',
      icon: '💰',
      subtitle: 'vs last quarter: $1.12M',
    },
    {
      title: 'Total Orders',
      value: '12,847',
      change: '+8.6%',
      changeType: 'positive',
      icon: '🛒',
      subtitle: 'Avg order: $99.60',
    },
    {
      title: 'Avg Order Value',
      value: '$99.60',
      change: '+5.2%',
      changeType: 'positive',
      icon: '📦',
      subtitle: 'Target: $95',
    },
    {
      title: 'Conversion Rate',
      value: '3.8%',
      change: '+0.5%',
      changeType: 'positive',
      icon: '🎯',
      subtitle: 'Industry avg: 2.9%',
    },
    {
      title: 'Customer Retention',
      value: '72.4%',
      change: '-1.3%',
      changeType: 'negative',
      icon: '🔁',
      subtitle: 'Target: 75%',
    },
    {
      title: 'New Customers',
      value: '2,340',
      change: '+22.1%',
      changeType: 'positive',
      icon: '👥',
      subtitle: 'This month',
    },
  ]

  const revenueTrend = [
    { label: 'Jan', value: 85000 },
    { label: 'Feb', value: 92000 },
    { label: 'Mar', value: 88000 },
    { label: 'Apr', value: 105000 },
    { label: 'May', value: 112000 },
    { label: 'Jun', value: 98000 },
    { label: 'Jul', value: 115000 },
    { label: 'Aug', value: 125000 },
    { label: 'Sep', value: 118000 },
    { label: 'Oct', value: 132000 },
    { label: 'Nov', value: 128000 },
    { label: 'Dec', value: 145000 },
  ]

  const productSales = [
    { label: 'Electronics', value: 420000, displayValue: '$420K', color: 'linear-gradient(90deg, #6366f1, #818cf8)' },
    { label: 'Clothing', value: 310000, displayValue: '$310K', color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
    { label: 'Home & Garden', value: 245000, displayValue: '$245K', color: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
    { label: 'Sports', value: 180000, displayValue: '$180K', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
    { label: 'Books', value: 95000, displayValue: '$95K', color: 'linear-gradient(90deg, #f59e0b, #fbbf24)' },
    { label: 'Food & Beverage', value: 78000, displayValue: '$78K', color: 'linear-gradient(90deg, #f43f5e, #fb7185)' },
  ]

  const salesByRegion = [
    { label: 'Jakarta', value: 35, color: '#6366f1' },
    { label: 'Surabaya', value: 22, color: '#8b5cf6' },
    { label: 'Bandung', value: 18, color: '#06b6d4' },
    { label: 'Medan', value: 14, color: '#22c55e' },
    { label: 'Others', value: 11, color: '#f59e0b' },
  ]

  const salesColumns = [
    { key: 'product', label: 'Product' },
    { key: 'category', label: 'Category' },
    { key: 'sold', label: 'Units Sold', align: 'right' },
    { key: 'revenue', label: 'Revenue', align: 'right' },
    { key: 'growth', label: 'Growth', align: 'center',
      render: (val) => (
        <span className={`table-badge ${val >= 0 ? 'success' : 'danger'}`}>
          {val >= 0 ? '↑' : '↓'} {Math.abs(val)}%
        </span>
      ),
    },
    { key: 'target', label: 'Target',
      render: (val) => (
        <div className="table-progress">
          <div className="table-progress-bar">
            <div className="table-progress-fill" style={{ width: `${val}%`, background: val >= 80 ? '#22c55e' : val >= 50 ? '#eab308' : '#ef4444' }} />
          </div>
          <span className="table-progress-value">{val}%</span>
        </div>
      ),
    },
  ]

  const salesRows = [
    { product: 'MacBook Pro 14"', category: 'Electronics', sold: '1,240', revenue: '$2.48M', growth: 18, target: 95 },
    { product: 'iPhone 15 Pro', category: 'Electronics', sold: '3,820', revenue: '$4.58M', growth: 12, target: 88 },
    { product: 'Nike Air Max', category: 'Sports', sold: '5,640', revenue: '$846K', growth: 8, target: 76 },
    { product: 'Samsung TV 55"', category: 'Electronics', sold: '890', revenue: '$712K', growth: -3, target: 62 },
    { product: 'Levi\'s 501', category: 'Clothing', sold: '4,200', revenue: '$336K', growth: 5, target: 71 },
    { product: 'Dyson V15', category: 'Home & Garden', sold: '1,560', revenue: '$936K', growth: 22, target: 92 },
    { product: 'AirPods Pro', category: 'Electronics', sold: '6,780', revenue: '$1.69M', growth: 15, target: 85 },
    { product: 'Adidas Ultraboost', category: 'Sports', sold: '3,450', revenue: '$621K', growth: -1, target: 58 },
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
          <span>Last updated: 3 min ago</span>
        </div>
      </div>

      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </div>

      <div className="charts-grid">
        <LineChart
          title="Monthly Revenue"
          subtitle="Revenue trend over the past 12 months"
          data={revenueTrend}
        />
        <DonutChart
          title="Sales by Region"
          data={salesByRegion}
          centerValue="$1.28M"
          centerLabel="Total"
        />
      </div>

      <div className="charts-grid">
        <BarChart title="Revenue by Category" data={productSales} />
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Sales Targets</h3>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '24px', padding: '16px 0' }}>
            <ProgressRing value={88} label="Q4 Revenue" color="#6366f1" />
            <ProgressRing value={76} label="New Customers" color="#8b5cf6" />
            <ProgressRing value={92} label="Repeat Orders" color="#06b6d4" />
            <ProgressRing value={65} label="Upsell Rate" color="#22c55e" />
          </div>
        </div>
      </div>

      <DataTable
        title="Top Products Performance"
        subtitle="Sales data for top-performing products"
        columns={salesColumns}
        rows={salesRows}
      />
    </div>
  )
}

export default SalesDashboard
