import './LineChart.css'

function LineChart({ title, data, subtitle }) {
  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))
  const range = maxValue - minValue || 1
  const height = 200
  const width = 100

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width
    const y = 100 - ((d.value - minValue) / range) * 80 - 10
    return `${x},${y}`
  }).join(' ')

  const areaPoints = `0,100 ${points} ${width},100`

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">{title}</h3>
          {subtitle && <p className="chart-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="line-chart-container">
        <svg viewBox={`0 0 ${width} 100`} className="line-chart-svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
              <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
            </linearGradient>
            <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[20, 40, 60, 80].map(y => (
            <line key={y} x1="0" y1={y} x2={width} y2={y} stroke="rgba(99,102,241,0.06)" strokeWidth="0.3" />
          ))}
          {/* Area */}
          <polygon points={areaPoints} fill="url(#lineGradient)" className="line-area" />
          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke="url(#strokeGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="line-path"
          />
          {/* Dots */}
          {data.map((d, i) => {
            const x = (i / (data.length - 1)) * width
            const y = 100 - ((d.value - minValue) / range) * 80 - 10
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1.5"
                fill="#6366f1"
                stroke="var(--bg-card)"
                strokeWidth="0.5"
                className="line-dot"
              />
            )
          })}
        </svg>
        <div className="line-chart-labels">
          {data.map((d, i) => (
            <span key={i} className="line-label">{d.label}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LineChart
