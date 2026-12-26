import { createBrowserRouter } from 'react-router'

import { LoginPage } from '../features/auth/pages/LoginPage'
import { HomePage } from '../features/dashboard/pages/HomePage'
import { StatusPage } from '../features/system/pages/StatusPage'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/status', element: <StatusPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
])