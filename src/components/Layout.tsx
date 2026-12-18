import { Outlet } from 'react-router-dom'
import Sidebar from '../pages/Dashboard/components/Sidebar'
import DashboardHeader from '../pages/Dashboard/components/DashboardHeader'
import '../pages/Dashboard/dashboard.css'
import { useUserStore } from '../store/useUserStore'
import { useQuery } from '@tanstack/react-query'
import { getMyProfile } from '../api/user'
import { useEffect } from 'react'

export default function Layout() {

  const setUser = useUserStore((state) => state.setUser)

const profileQuery = useQuery({
  queryKey: ['profile'],
  queryFn: getMyProfile,
  enabled: Boolean(
  sessionStorage.getItem('accessToken') ||
  sessionStorage.getItem('refreshToken')
),
})



useEffect(() => {
  if (profileQuery.data) {
    setUser(profileQuery.data)
  }
}, [profileQuery.data, setUser])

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
