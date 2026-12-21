import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card auth-form" onSubmit={submit}>
      <h1>Connexion</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        E-mail
        <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
      </label>
      <label>
        Mot de passe
        <input name="password" type="password" value={form.password} onChange={update} required autoComplete="current-password" />
      </label>
      <button className="btn" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</button>
      <p className="muted">Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link></p>
    </form>
  )
}
