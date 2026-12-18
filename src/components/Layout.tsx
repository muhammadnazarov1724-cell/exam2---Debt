import { Outlet } from 'react-router-dom'
import Sidebar from '../pages/Dashboard/components/Sidebar'
import DashboardHeader from '../pages/Dashboard/components/DashboardHeader'
import '../pages/Dashboard/dashboard.css'

export default function Layout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <DashboardHeader />
        <Outlet />
      </div>
    </div>
  )
}
