import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext'

// Login and register pages are pointless once signed in.
export default function GuestRoute() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />
}
