import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import PageLoader from './PageLoader'
export default function AdminRoute() {
  const { token, user, loading } = useSelector(s => s.auth)
  if (loading) return <PageLoader />
  if (!token) return <Navigate to="/admin-login" replace />
  if (user && user.role !== 'admin') return <Navigate to="/dashboard" replace />
  return <Outlet />
}
