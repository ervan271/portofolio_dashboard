import './BarChart.css'

function BarChart({ title, data, maxValue }) {
  const max = maxValue || Math.max(...data.map(d => d.value))

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
      </div>
      <div className="bar-chart">
        {data.map((item, index) => (
          <div className="bar-row" key={index}>
            <span className="bar-label">{item.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  animationDelay: `${index * 0.1}s`,
                  background: item.color || 'var(--gradient-1)',
                }}
              />
            </div>
            <span className="bar-value">{item.displayValue || item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BarChart
