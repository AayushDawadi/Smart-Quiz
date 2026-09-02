import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getMe } from './redux/slices/authSlice'
import PrivateRoute    from './components/common/PrivateRoute'
import AdminRoute      from './components/common/AdminRoute'
import EligibilityRoute from './components/common/EligibilityRoute'
import PageLoader      from './components/common/PageLoader'

const HomePage         = lazy(() => import('./pages/HomePage'))
const EligibilityPage  = lazy(() => import('./pages/auth/EligibilityTestPage'))
const LoginPage        = lazy(() => import('./pages/auth/LoginPage'))
const AdminLoginPage   = lazy(() => import('./pages/auth/AdminLoginPage'))
const RegisterPage     = lazy(() => import('./pages/auth/RegisterPage'))
const Dashboard        = lazy(() => import('./pages/user/Dashboard'))
const QuizListPage     = lazy(() => import('./pages/user/QuizListPage'))
const QuizPage         = lazy(() => import('./pages/user/QuizPage'))
const ResultPage       = lazy(() => import('./pages/user/ResultPage'))
const LeaderboardPage  = lazy(() => import('./pages/user/LeaderboardPage'))
const ProfilePage      = lazy(() => import('./pages/user/ProfilePage'))
const HistoryPage      = lazy(() => import('./pages/user/HistoryPage'))
const AdminDashboard   = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminUsers       = lazy(() => import('./pages/admin/AdminUsers'))
const AdminQuizzes     = lazy(() => import('./pages/admin/AdminQuizzes'))
const AdminCategories  = lazy(() => import('./pages/admin/AdminCategories'))
const AdminQuestions   = lazy(() => import('./pages/admin/AdminQuestions'))
const NotFoundPage     = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const dispatch = useDispatch()
  const { token } = useSelector(s => s.auth)
  useEffect(() => { if (token) dispatch(getMe()) }, [dispatch, token])

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public */}
        <Route path="/"                  element={<HomePage />} />
        <Route path="/eligibility-test"  element={<EligibilityPage />} />
        <Route path="/admin-login"       element={<AdminLoginPage />} />

        {/* User auth — requires eligibility test */}
        <Route path="/login"    element={<EligibilityRoute><LoginPage /></EligibilityRoute>} />
        <Route path="/register" element={<EligibilityRoute><RegisterPage /></EligibilityRoute>} />

        {/* Protected user routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard"    element={<Dashboard />} />
          <Route path="/quizzes"      element={<QuizListPage />} />
          <Route path="/quiz/:id"     element={<QuizPage />} />
          <Route path="/result/:id"   element={<ResultPage />} />
          <Route path="/leaderboard"  element={<LeaderboardPage />} />
          <Route path="/profile"      element={<ProfilePage />} />
          <Route path="/history"      element={<HistoryPage />} />
        </Route>

        {/* Admin routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin"              element={<AdminDashboard />} />
          <Route path="/admin/users"        element={<AdminUsers />} />
          <Route path="/admin/quizzes"      element={<AdminQuizzes />} />
          <Route path="/admin/categories"   element={<AdminCategories />} />
          <Route path="/admin/questions"    element={<AdminQuestions />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
