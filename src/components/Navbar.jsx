import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">📚 Bibliothèque numérique</Link>
      <nav>
        {isAuthenticated ? (
          <>
            <span className="muted">Bonjour, {user.name}</span>
            <button className="btn btn-secondary" onClick={handleLogout}>Se déconnecter</button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register" className="btn">Inscription</Link>
          </>
        )}
      </nav>
    </header>
  )
}
