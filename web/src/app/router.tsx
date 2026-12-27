import { createBrowserRouter } from 'react-router'

import { ManagePage } from '../features/academics/pages/ManagePage'
import { UsersPage } from '../features/admin/pages/UsersPage'
import { GuestOnly } from '../features/auth/components/GuestOnly'
import { RequireAuth } from '../features/auth/components/RequireAuth'
import { ForgotPasswordPage } from '../features/auth/pages/ForgotPasswordPage'
import { LoginPage } from '../features/auth/pages/LoginPage'
import { RegisterPage } from '../features/auth/pages/RegisterPage'
import { ResetPasswordPage } from '../features/auth/pages/ResetPasswordPage'
import { DashboardPage } from '../features/dashboard/pages/DashboardPage'
import { HomePage } from '../features/dashboard/pages/HomePage'
import { ProfilePage } from '../features/profile/pages/ProfilePage'
import { QuestionEditorPage } from '../features/questions/pages/QuestionEditorPage'
import { QuestionsPage } from '../features/questions/pages/QuestionsPage'
import { StatusPage } from '../features/system/pages/StatusPage'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/status', element: <StatusPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },
      {
        element: <RequireAuth roles={['ADMIN']} />,
        children: [{ path: '/users', element: <UsersPage /> }],
      },
      {
        element: <RequireAuth roles={['ADMIN', 'DEAN']} />,
        children: [{ path: '/manage/:resource', element: <ManagePage /> }],
      },
      {
        element: <RequireAuth roles={['TEACHER', 'DEAN', 'ADMIN']} />,
        children: [{ path: '/questions', element: <QuestionsPage /> }],
      },
      {
        element: <RequireAuth roles={['TEACHER']} />,
        children: [
          { path: '/questions/new', element: <QuestionEditorPage /> },
          { path: '/questions/:id', element: <QuestionEditorPage /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/reset-password', element: <ResetPasswordPage /> },
      {
        element: <GuestOnly />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
        ],
      },
    ],
  },
])