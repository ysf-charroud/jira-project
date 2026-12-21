import { useAuth } from '../context/AuthContext'

// Placeholder: the catalogue and other Jira tasks will be built here.
export default function Home() {
  const { user } = useAuth()
  return (
    <section className="card">
      <h1>Welcome, {user.name}</h1>
      <p className="muted">You are signed in as {user.email}. The book catalogue will appear here.</p>
    </section>
  )
}
