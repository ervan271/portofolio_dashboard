import KPICard from './charts/KPICard.jsx'
import BarChart from './charts/BarChart.jsx'
import DonutChart from './charts/DonutChart.jsx'
import LineChart from './charts/LineChart.jsx'
import DataTable from './charts/DataTable.jsx'
import ProgressRing from './charts/ProgressRing.jsx'
import './DashboardLayout.css'

function MarketingDashboard({ dashboard }) {
  // ===== KPI DATA =====
  const kpis = [
    {
      title: 'Total Impressions',
      value: '2.4M',
      change: '+18.2%',
      changeType: 'positive',
      icon: '👁️',
      subtitle: 'vs last month: 2.03M',
    },
    {
      title: 'Click-Through Rate',
      value: '4.8%',
      change: '+0.6%',
      changeType: 'positive',
      icon: '🖱️',
      subtitle: 'Industry avg: 3.2%',
    },
    {
      title: 'Cost Per Click',
      value: '$1.24',
      change: '-12.3%',
      changeType: 'positive',
      icon: '💵',
      subtitle: 'Target: $1.50',
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.4%',
      changeType: 'positive',
      icon: '🎯',
      subtitle: 'Goal: 3.5%',
    },
    {
      title: 'Total Spend',
      value: '$48.5K',
      change: '+8.1%',
      changeType: 'neutral',
      icon: '💳',
      subtitle: 'Budget: $55K',
    },
    {
      title: 'ROAS',
      value: '4.2x',
      change: '+0.8x',
      changeType: 'positive',
      icon: '📈',
      subtitle: 'Return on Ad Spend',
    },
  ]

  // ===== CHANNEL PERFORMANCE =====
  const channelData = [
    { label: 'Google Ads', value: 42000, displayValue: '$42K', color: 'linear-gradient(90deg, #4285f4, #669df6)' },
    { label: 'Facebook', value: 35000, displayValue: '$35K', color: 'linear-gradient(90deg, #1877f2, #42a5f5)' },
    { label: 'Instagram', value: 28000, displayValue: '$28K', color: 'linear-gradient(90deg, #e4405f, #f06292)' },
    { label: 'LinkedIn', value: 18000, displayValue: '$18K', color: 'linear-gradient(90deg, #0077b5, #29b6f6)' },
    { label: 'TikTok', value: 15000, displayValue: '$15K', color: 'linear-gradient(90deg, #000000, #555555)' },
    { label: 'Email', value: 12000, displayValue: '$12K', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
  ]

  // ===== TRAFFIC SOURCE =====
  const trafficSource = [
    { label: 'Organic Search', value: 38, color: '#6366f1' },
    { label: 'Paid Search', value: 24, color: '#8b5cf6' },
    { label: 'Social Media', value: 20, color: '#06b6d4' },
    { label: 'Direct', value: 12, color: '#22c55e' },
    { label: 'Referral', value: 6, color: '#f59e0b' },
  ]

  // ===== MONTHLY TREND =====
  const monthlyTrend = [
    { label: 'Jan', value: 32000 },
    { label: 'Feb', value: 38000 },
    { label: 'Mar', value: 35000 },
    { label: 'Apr', value: 42000 },
    { label: 'May', value: 48000 },
    { label: 'Jun', value: 52000 },
    { label: 'Jul', value: 49000 },
    { label: 'Aug', value: 55000 },
    { label: 'Sep', value: 61000 },
    { label: 'Oct', value: 58000 },
    { label: 'Nov', value: 65000 },
    { label: 'Dec', value: 72000 },
  ]

  // ===== CONVERSION FUNNEL =====
  const funnelData = [
    { label: 'Impressions', value: 2400000, displayValue: '2.4M', color: 'linear-gradient(90deg, #6366f1, #818cf8)' },
    { label: 'Clicks', value: 115200, displayValue: '115.2K', color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
    { label: 'Leads', value: 8640, displayValue: '8,640', color: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
    { label: 'Conversions', value: 3456, displayValue: '3,456', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
    { label: 'Customers', value: 1728, displayValue: '1,728', color: 'linear-gradient(90deg, #f59e0b, #fbbf24)' },
  ]

  // ===== CAMPAIGN TABLE =====
  const campaignColumns = [
    { key: 'name', label: 'Campaign' },
    { key: 'platform', label: 'Platform' },
    { key: 'spend', label: 'Spend', align: 'right' },
    { key: 'impressions', label: 'Impressions', align: 'right' },
    { key: 'clicks', label: 'Clicks', align: 'right' },
    { key: 'ctr', label: 'CTR', align: 'right' },
    {
      key: 'status',
      label: 'Status',
      align: 'center',
      render: (val) => (
        <span className={`table-badge ${val === 'Active' ? 'success' : val === 'Paused' ? 'warning' : 'info'}`}>
          {val}
        </span>
      ),
    },
    {
      key: 'performance',
      label: 'Performance',
      render: (val) => (
        <div className="table-progress">
          <div className="table-progress-bar">
            <div
              className="table-progress-fill"
              style={{
                width: `${val}%`,
                background: val >= 70 ? '#22c55e' : val >= 40 ? '#eab308' : '#ef4444',
              }}
            />
          </div>
          <span className="table-progress-value">{val}%</span>
        </div>
      ),
    },
  ]

  const campaignRows = [
    { name: 'Summer Sale 2024', platform: 'Google Ads', spend: '$12,400', impressions: '580K', clicks: '28.5K', ctr: '4.9%', status: 'Active', performance: 92 },
    { name: 'Brand Awareness Q4', platform: 'Facebook', spend: '$8,200', impressions: '1.2M', clicks: '42K', ctr: '3.5%', status: 'Active', performance: 78 },
    { name: 'Product Launch', platform: 'Instagram', spend: '$6,800', impressions: '450K', clicks: '22K', ctr: '4.8%', status: 'Active', performance: 85 },
    { name: 'B2B Lead Gen', platform: 'LinkedIn', spend: '$9,500', impressions: '180K', clicks: '8.2K', ctr: '4.5%', status: 'Active', performance: 71 },
    { name: 'Retargeting', platform: 'Google Ads', spend: '$4,200', impressions: '320K', clicks: '19K', ctr: '5.9%', status: 'Paused', performance: 65 },
    { name: 'Holiday Promo', platform: 'TikTok', spend: '$3,800', impressions: '890K', clicks: '35K', ctr: '3.9%', status: 'Scheduled', performance: 45 },
  ]

  return (
    <div className="dashboard-page">
      {/* Header */}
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
          <span>Last updated: 5 min ago</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="charts-grid">
        <LineChart
          title="Revenue Trend"
          subtitle="Monthly revenue from marketing campaigns"
          data={monthlyTrend}
        />
        <DonutChart
          title="Traffic Sources"
          data={trafficSource}
          centerValue="100%"
          centerLabel="Total"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="charts-grid">
        <BarChart
          title="Revenue by Channel"
          data={channelData}
        />
        <BarChart
          title="Conversion Funnel"
          data={funnelData}
        />
      </div>

      {/* Performance Rings */}
      <div className="chart-card">
        <div className="chart-header">
          <h3 className="chart-title">Campaign Goals Progress</h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '24px', padding: '16px 0' }}>
          <ProgressRing value={88} label="Lead Target" color="#6366f1" />
          <ProgressRing value={72} label="Revenue Goal" color="#8b5cf6" />
          <ProgressRing value={95} label="Impressions" color="#06b6d4" />
          <ProgressRing value={64} label="New Customers" color="#22c55e" />
          <ProgressRing value={81} label="Engagement" color="#f59e0b" />
        </div>
      </div>

      {/* Campaign Table */}
      <DataTable
        title="Active Campaigns"
        subtitle="All running and scheduled campaigns"
        columns={campaignColumns}
        rows={campaignRows}
      />
    </div>
  )
}

export default MarketingDashboard
