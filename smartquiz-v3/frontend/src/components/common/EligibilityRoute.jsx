import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
export default function EligibilityRoute({ children }) {
  const { token } = useSelector(s => s.auth)
  if (token) return <Navigate to="/dashboard" replace />
  const passed = sessionStorage.getItem('sq_eligibility_passed') === 'true'
  if (!passed) return <Navigate to="/eligibility-test" replace />
  return children
}
