import './ProgressRing.css'

function ProgressRing({ value, max = 100, label, color = '#6366f1', size = 80 }) {
  const percentage = (value / max) * 100
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="progress-ring-item">
      <svg width={size} height={size} className="progress-ring-svg">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(99, 102, 241, 0.1)"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring-circle"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy="0.35em"
          className="progress-ring-text"
          fill="var(--text-primary)"
        >
          {percentage.toFixed(0)}%
        </text>
      </svg>
      <span className="progress-ring-label">{label}</span>
    </div>
  )
}

export default ProgressRing
