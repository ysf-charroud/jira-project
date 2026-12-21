import { Link, useNavigate } from 'react-router'
import { BookOpen, LogIn, LogOut, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import LinkButton from '@/components/LinkButton'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Vous êtes déconnecté.')
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpen className="size-4" />
          </span>
          Bibliothèque numérique
        </Link>
        <nav className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-muted-foreground sm:inline">
                Bonjour, <strong className="text-foreground">{user.name}</strong>
              </span>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut /> Se déconnecter
              </Button>
            </>
          ) : (
            <>
              <LinkButton to="/login" variant="ghost">
                <LogIn /> Connexion
              </LinkButton>
              <LinkButton to="/register">
                <UserPlus /> Inscription
              </LinkButton>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
