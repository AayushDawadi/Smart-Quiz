import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import PageLoader from './PageLoader'
export default function PrivateRoute() {
  const { token, user, loading } = useSelector(s => s.auth)
  if (loading) return <PageLoader />
  if (!token) return <Navigate to="/eligibility-test" replace />
  return <Outlet />
}
