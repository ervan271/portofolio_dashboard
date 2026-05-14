import KPICard from './charts/KPICard.jsx'
import BarChart from './charts/BarChart.jsx'
import DonutChart from './charts/DonutChart.jsx'
import LineChart from './charts/LineChart.jsx'
import DataTable from './charts/DataTable.jsx'
import ProgressRing from './charts/ProgressRing.jsx'
import './DashboardLayout.css'

function OperationsDashboard({ dashboard }) {
  // ===== KPI DATA =====
  const kpis = [
    {
      title: 'Order Fulfillment Rate',
      value: '97.3%',
      change: '+1.2%',
      changeType: 'positive',
      icon: '📦',
      subtitle: 'Target: 95%',
    },
    {
      title: 'Avg Delivery Time',
      value: '2.4 days',
      change: '-0.3 days',
      changeType: 'positive',
      icon: '🚚',
      subtitle: 'SLA: 3 days',
    },
    {
      title: 'Inventory Turnover',
      value: '8.6x',
      change: '+0.9x',
      changeType: 'positive',
      icon: '🔄',
      subtitle: 'Annual rate',
    },
    {
      title: 'Defect Rate',
      value: '0.8%',
      change: '-0.2%',
      changeType: 'positive',
      icon: '⚠️',
      subtitle: 'Target: <1%',
    },
    {
      title: 'Warehouse Utilization',
      value: '82%',
      change: '+5%',
      changeType: 'neutral',
      icon: '🏭',
      subtitle: 'Capacity: 50K sqft',
    },
    {
      title: 'On-Time Delivery',
      value: '94.7%',
      change: '+2.1%',
      changeType: 'positive',
      icon: '⏱️',
      subtitle: 'Target: 93%',
    },
  ]

  // ===== DELIVERY PERFORMANCE TREND =====
  const deliveryTrend = [
    { label: 'Jan', value: 91 },
    { label: 'Feb', value: 89 },
    { label: 'Mar', value: 92 },
    { label: 'Apr', value: 90 },
    { label: 'May', value: 93 },
    { label: 'Jun', value: 94 },
    { label: 'Jul', value: 92 },
    { label: 'Aug', value: 95 },
    { label: 'Sep', value: 93 },
    { label: 'Oct', value: 96 },
    { label: 'Nov', value: 94 },
    { label: 'Dec', value: 97 },
  ]

  // ===== SHIPMENT BY REGION =====
  const regionData = [
    { label: 'Jakarta', value: 4200, displayValue: '4,200', color: 'linear-gradient(90deg, #6366f1, #818cf8)' },
    { label: 'Surabaya', value: 3100, displayValue: '3,100', color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
    { label: 'Bandung', value: 2800, displayValue: '2,800', color: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
    { label: 'Medan', value: 2200, displayValue: '2,200', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
    { label: 'Semarang', value: 1800, displayValue: '1,800', color: 'linear-gradient(90deg, #f59e0b, #fbbf24)' },
    { label: 'Makassar', value: 1400, displayValue: '1,400', color: 'linear-gradient(90deg, #f43f5e, #fb7185)' },
  ]

  // ===== INVENTORY STATUS =====
  const inventoryStatus = [
    { label: 'In Stock', value: 62, color: '#22c55e' },
    { label: 'Low Stock', value: 18, color: '#f59e0b' },
    { label: 'Out of Stock', value: 8, color: '#ef4444' },
    { label: 'In Transit', value: 12, color: '#6366f1' },
  ]

  // ===== SHIPPING METHOD =====
  const shippingMethod = [
    { label: 'Express', value: 35, color: '#6366f1' },
    { label: 'Standard', value: 42, color: '#8b5cf6' },
    { label: 'Economy', value: 15, color: '#06b6d4' },
    { label: 'Same Day', value: 8, color: '#22c55e' },
  ]

  // ===== COST BREAKDOWN =====
  const costData = [
    { label: 'Shipping', value: 38000, displayValue: '$38K', color: 'linear-gradient(90deg, #6366f1, #818cf8)' },
    { label: 'Warehousing', value: 28000, displayValue: '$28K', color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
    { label: 'Packaging', value: 15000, displayValue: '$15K', color: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
    { label: 'Labor', value: 42000, displayValue: '$42K', color: 'linear-gradient(90deg, #22c55e, #4ade80)' },
    { label: 'Returns', value: 8000, displayValue: '$8K', color: 'linear-gradient(90deg, #f43f5e, #fb7185)' },
  ]

  // ===== ORDER TABLE =====
  const orderColumns = [
    { key: 'orderId', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'origin', label: 'Origin' },
    { key: 'destination', label: 'Destination' },
    { key: 'items', label: 'Items', align: 'center' },
    { key: 'weight', label: 'Weight', align: 'right' },
    {
      key: 'status',
      label: 'Status',
      align: 'center',
      render: (val) => {
        const statusMap = {
          'Delivered': 'success',
          'In Transit': 'info',
          'Processing': 'warning',
          'Delayed': 'danger',
        }
        return <span className={`table-badge ${statusMap[val]}`}>{val}</span>
      },
    },
    {
      key: 'progress',
      label: 'Progress',
      render: (val) => (
        <div className="table-progress">
          <div className="table-progress-bar">
            <div
              className="table-progress-fill"
              style={{
                width: `${val}%`,
                background: val === 100 ? '#22c55e' : val >= 50 ? '#6366f1' : '#eab308',
              }}
            />
          </div>
          <span className="table-progress-value">{val}%</span>
        </div>
      ),
    },
  ]

  const orderRows = [
    { orderId: 'ORD-7842', customer: 'PT Maju Jaya', origin: 'Jakarta', destination: 'Surabaya', items: 24, weight: '45 kg', status: 'Delivered', progress: 100 },
    { orderId: 'ORD-7843', customer: 'CV Berkah', origin: 'Bandung', destination: 'Medan', items: 12, weight: '28 kg', status: 'In Transit', progress: 65 },
    { orderId: 'ORD-7844', customer: 'PT Sentosa', origin: 'Jakarta', destination: 'Makassar', items: 36, weight: '82 kg', status: 'In Transit', progress: 40 },
    { orderId: 'ORD-7845', customer: 'UD Makmur', origin: 'Surabaya', destination: 'Bali', items: 8, weight: '15 kg', status: 'Processing', progress: 20 },
    { orderId: 'ORD-7846', customer: 'PT Global', origin: 'Jakarta', destination: 'Semarang', items: 18, weight: '52 kg', status: 'Delivered', progress: 100 },
    { orderId: 'ORD-7847', customer: 'CV Abadi', origin: 'Medan', destination: 'Jakarta', items: 42, weight: '96 kg', status: 'Delayed', progress: 30 },
    { orderId: 'ORD-7848', customer: 'PT Nusantara', origin: 'Jakarta', destination: 'Bandung', items: 6, weight: '12 kg', status: 'Delivered', progress: 100 },
    { orderId: 'ORD-7849', customer: 'UD Sejahtera', origin: 'Semarang', destination: 'Surabaya', items: 15, weight: '34 kg', status: 'In Transit', progress: 75 },
  ]

  // ===== SUPPLIER TABLE =====
  const supplierColumns = [
    { key: 'supplier', label: 'Supplier' },
    { key: 'category', label: 'Category' },
    { key: 'leadTime', label: 'Lead Time', align: 'right' },
    { key: 'reliability', label: 'Reliability', align: 'right' },
    {
      key: 'rating',
      label: 'Rating',
      align: 'center',
      render: (val) => {
        const color = val >= 4.5 ? 'success' : val >= 3.5 ? 'warning' : 'danger'
        return <span className={`table-badge ${color}`}>★ {val}</span>
      },
    },
    {
      key: 'fulfillment',
      label: 'Fulfillment',
      render: (val) => (
        <div className="table-progress">
          <div className="table-progress-bar">
            <div
              className="table-progress-fill"
              style={{
                width: `${val}%`,
                background: val >= 90 ? '#22c55e' : val >= 70 ? '#eab308' : '#ef4444',
              }}
            />
          </div>
          <span className="table-progress-value">{val}%</span>
        </div>
      ),
    },
  ]

  const supplierRows = [
    { supplier: 'PT Bahan Utama', category: 'Raw Materials', leadTime: '3 days', reliability: '98.5%', rating: 4.8, fulfillment: 98 },
    { supplier: 'CV Packaging Pro', category: 'Packaging', leadTime: '2 days', reliability: '96.2%', rating: 4.5, fulfillment: 95 },
    { supplier: 'PT Logistik Cepat', category: 'Logistics', leadTime: '1 day', reliability: '94.8%', rating: 4.3, fulfillment: 92 },
    { supplier: 'UD Komponen', category: 'Components', leadTime: '5 days', reliability: '91.0%', rating: 4.0, fulfillment: 88 },
    { supplier: 'PT Teknologi', category: 'Electronics', leadTime: '7 days', reliability: '89.5%', rating: 3.8, fulfillment: 82 },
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
          <span>Last updated: 2 min ago</span>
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
          title="On-Time Delivery Rate"
          subtitle="Monthly delivery performance (%)"
          data={deliveryTrend}
        />
        <DonutChart
          title="Inventory Status"
          data={inventoryStatus}
          centerValue="12.4K"
          centerLabel="Total SKUs"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="charts-grid">
        <BarChart
          title="Shipments by Region"
          data={regionData}
        />
        <DonutChart
          title="Shipping Methods"
          data={shippingMethod}
          centerValue="15.5K"
          centerLabel="Orders"
        />
      </div>

      {/* Operational Metrics */}
      <div className="chart-card">
        <div className="chart-header">
          <h3 className="chart-title">Operational Efficiency Metrics</h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '24px', padding: '16px 0' }}>
          <ProgressRing value={97} label="Fulfillment Rate" color="#22c55e" />
          <ProgressRing value={82} label="Warehouse Usage" color="#6366f1" />
          <ProgressRing value={94} label="On-Time Delivery" color="#8b5cf6" />
          <ProgressRing value={91} label="Quality Score" color="#06b6d4" />
          <ProgressRing value={76} label="Fleet Utilization" color="#f59e0b" />
          <ProgressRing value={88} label="Staff Efficiency" color="#f43f5e" />
        </div>
      </div>

      {/* Cost Breakdown */}
      <BarChart
        title="Operational Cost Breakdown"
        data={costData}
      />

      {/* Order Tracking Table */}
      <DataTable
        title="Recent Orders & Shipments"
        subtitle="Real-time order tracking and status"
        columns={orderColumns}
        rows={orderRows}
      />

      {/* Supplier Performance */}
      <DataTable
        title="Supplier Performance"
        subtitle="Key supplier metrics and ratings"
        columns={supplierColumns}
        rows={supplierRows}
      />
    </div>
  )
}

export default OperationsDashboard
