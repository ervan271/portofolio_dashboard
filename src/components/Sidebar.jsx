import './Sidebar.css'

function Sidebar({ dashboards, activeDashboard, onSelect, isOpen, onToggle }) {
  const handleSelect = (dashboard) => {
    onSelect(dashboard)
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 1024 && isOpen) {
      onToggle()
    }
  }

  return (
    <>
      <button className="sidebar-toggle-mobile" onClick={onToggle} aria-label="Toggle sidebar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onToggle}
      />

      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon-wrapper">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#logoGradient)" strokeWidth="2" strokeLinecap="round">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <path d="M3 3v18h18" />
                <path d="M7 16l4-8 4 4 4-6" />
              </svg>
            </div>
            {isOpen && (
              <div className="logo-text-wrapper">
                <span className="logo-text">Analytics</span>
                <span className="logo-badge">View</span>
              </div>
            )}
          </div>
        </div>

        <div className="sidebar-section-label">
          {isOpen && <span>DASHBOARDS</span>}
        </div>

        <nav className="sidebar-nav">
          <ul>
            {dashboards.map((dashboard) => (
              <li key={dashboard.id}>
                <button
                  className={`nav-item ${activeDashboard.id === dashboard.id ? 'active' : ''}`}
                  onClick={() => handleSelect(dashboard)}
                  title={dashboard.title}
                >
                  <span className="nav-icon">{dashboard.icon}</span>
                  {isOpen && (
                    <div className="nav-content">
                      <span className="nav-label">{dashboard.title}</span>
                      <span className="nav-description">{dashboard.description}</span>
                    </div>
                  )}
                  {isOpen && activeDashboard.id === dashboard.id && (
                    <span className="nav-active-indicator" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          {isOpen && (
            <div className="footer-content">
              <div className="footer-status">
                <span className="status-dot" />
                <span className="status-text">Created By Erfan</span>
              </div>
            </div>
          )}
          <button className="sidebar-collapse-btn" onClick={onToggle} aria-label="Toggle sidebar">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}
            >
              <polyline points="11 17 6 12 11 7" />
              <polyline points="18 17 13 12 18 7" />
            </svg>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
