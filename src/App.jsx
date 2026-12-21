import { Navigate, Route, Routes } from 'react-router'
import { Toaster } from '@/components/ui/sonner'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import GuestRoute from './components/GuestRoute'
import Books from './pages/Books'
import BookDetail from './pages/BookDetail'
import BookNew from './pages/BookNew'
import BookEdit from './pages/BookEdit'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <Navbar />
      <Toaster richColors position="top-center" />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/livres" replace />} />
            <Route path="/livres" element={<Books />} />
            <Route path="/livres/nouveau" element={<BookNew />} />
            <Route path="/livres/:id" element={<BookDetail />} />
            <Route path="/livres/:id/modifier" element={<BookEdit />} />
          </Route>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
