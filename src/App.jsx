import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import SalesDashboard from './components/SalesDashboard.jsx'
import FinancialDashboard from './components/FinancialDashboard.jsx'
import MarketingDashboard from './components/MarketingDashboard.jsx'
import OperationsDashboard from './components/OperationsDashboard.jsx'
import './App.css'

const dashboards = [
  {
    id: 1,
    title: 'Sales Overview',
    description: 'Revenue & sales performance metrics',
    icon: '💰',
    type: 'sales',
  },
  {
    id: 2,
    title: 'Financial Report',
    description: 'P&L, balance sheet & cash flow',
    icon: '📊',
    type: 'financial',
  },
  {
    id: 3,
    title: 'Marketing Analytics',
    description: 'Campaign performance & ROI',
    icon: '🎯',
    type: 'marketing',
  },
  {
    id: 4,
    title: 'Operations',
    description: 'Supply chain & logistics',
    icon: '⚙️',
    type: 'operations',
  },
]

function App() {
  const [activeDashboard, setActiveDashboard] = useState(dashboards[0])
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const renderDashboard = () => {
    switch (activeDashboard.type) {
      case 'sales':
        return <SalesDashboard dashboard={activeDashboard} />
      case 'financial':
        return <FinancialDashboard dashboard={activeDashboard} />
      case 'marketing':
        return <MarketingDashboard dashboard={activeDashboard} />
      case 'operations':
        return <OperationsDashboard dashboard={activeDashboard} />
      default:
        return <SalesDashboard dashboard={activeDashboard} />
    }
  }

  return (
    <div className="app">
      <Sidebar
        dashboards={dashboards}
        activeDashboard={activeDashboard}
        onSelect={setActiveDashboard}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <main className={`main-content ${sidebarOpen ? '' : 'expanded'}`}>
        {renderDashboard()}
      </main>
    </div>
  )
}

export default App
