import './KPICard.css'

function KPICard({ title, value, change, changeType, icon, subtitle }) {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-icon">{icon}</span>
        <span className={`kpi-change ${changeType}`}>
          {changeType === 'positive' ? '↑' : changeType === 'negative' ? '↓' : '→'}
          {change}
        </span>
      </div>
      <div className="kpi-body">
        <h3 className="kpi-value">{value}</h3>
        <p className="kpi-title">{title}</p>
        {subtitle && <p className="kpi-subtitle">{subtitle}</p>}
      </div>
      <div className="kpi-sparkline">
        <div className={`kpi-sparkline-bar ${changeType}`} />
      </div>
    </div>
  )
}

export default KPICard
