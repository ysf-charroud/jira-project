import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const MIN_PASSWORD = 8

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password.length < MIN_PASSWORD) {
      return setError(`Password must be at least ${MIN_PASSWORD} characters.`)
    }
    if (form.password !== form.confirm) {
      return setError('Passwords do not match.')
    }
    setLoading(true)
    try {
      await register({ name: form.name, email: form.email, password: form.password })
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card auth-form" onSubmit={submit}>
      <h1>Create an account</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        Full name
        <input name="name" value={form.name} onChange={update} required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={update} required autoComplete="new-password" />
      </label>
      <label>
        Confirm password
        <input name="confirm" type="password" value={form.confirm} onChange={update} required autoComplete="new-password" />
      </label>
      <button className="btn" disabled={loading}>{loading ? 'Creating…' : 'Sign up'}</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  )
}
