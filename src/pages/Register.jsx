import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import FormError from '@/components/FormError'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'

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
      return setError(`Le mot de passe doit contenir au moins ${MIN_PASSWORD} caractères.`)
    }
    if (form.password !== form.confirm) {
      return setError('Les mots de passe ne correspondent pas.')
    }
    setLoading(true)
    try {
      await register({ name: form.name, email: form.email, password: form.password })
      toast.success('Compte créé. Bienvenue !')
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="mx-auto mt-8 w-full max-w-md">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <CardHeader>
          <CardTitle className="text-xl">Créer un compte</CardTitle>
          <CardDescription>Quelques secondes suffisent pour commencer.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FormError>{error}</FormError>
          <div className="grid gap-2">
            <Label htmlFor="name">Nom complet</Label>
            <Input id="name" name="name" value={form.name} onChange={update} required autoComplete="name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" name="password" type="password" value={form.password} onChange={update} required autoComplete="new-password" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirm">Confirmer le mot de passe</Label>
            <Input id="confirm" name="confirm" type="password" value={form.confirm} onChange={update} required autoComplete="new-password" />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3">
          <Button type="submit" size="lg" disabled={loading}>{loading ? 'Création…' : 'S’inscrire'}</Button>
          <p className="text-center text-sm text-muted-foreground">
            Déjà inscrit ? <Link to="/login" className="font-medium text-primary hover:underline">Connectez-vous</Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
