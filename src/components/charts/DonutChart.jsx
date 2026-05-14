import './DonutChart.css'

function DonutChart({ title, data, centerLabel, centerValue }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let cumulativePercent = 0

  const segments = data.map((item) => {
    const percent = (item.value / total) * 100
    const offset = cumulativePercent
    cumulativePercent += percent
    return { ...item, percent, offset }
  })

  const generateConicGradient = () => {
    let gradient = ''
    segments.forEach((seg, i) => {
      const start = seg.offset
      const end = seg.offset + seg.percent
      gradient += `${seg.color} ${start}% ${end}%`
      if (i < segments.length - 1) gradient += ', '
    })
    return `conic-gradient(${gradient})`
  }

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
      </div>
      <div className="donut-chart-wrapper">
        <div className="donut-chart" style={{ background: generateConicGradient() }}>
          <div className="donut-hole">
            <span className="donut-center-value">{centerValue}</span>
            <span className="donut-center-label">{centerLabel}</span>
          </div>
        </div>
        <div className="donut-legend">
          {segments.map((item, index) => (
            <div className="legend-item" key={index}>
              <span className="legend-dot" style={{ background: item.color }} />
              <span className="legend-label">{item.label}</span>
              <span className="legend-value">{item.percent.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DonutChart
