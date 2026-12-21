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
      <h1>Log in</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={update} required autoComplete="current-password" />
      </label>
      <button className="btn" disabled={loading}>{loading ? 'Logging in…' : 'Log in'}</button>
      <p className="muted">No account yet? <Link to="/register">Sign up</Link></p>
    </form>
  )
}
