import { useState } from 'react'
import FormError from '@/components/FormError'
import { Button } from '@/components/ui/button'
import LinkButton from '@/components/LinkButton'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { GENRES } from '@/services/bookService'

const ISBN_RE = /^(\d{9}[\dX]|\d{13})$/

// Formulaire partagé par « Ajouter » et « Modifier ».
export default function BookForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    titre: initial?.titre ?? '',
    auteur: initial?.auteur ?? '',
    genre: initial?.genre ?? GENRES[0],
    annee: initial?.annee ?? '',
    isbn: initial?.isbn ?? '',
    resume: initial?.resume ?? '',
  })
  const [error, setError] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const isbn = form.isbn.replace(/[\s-]/g, '').toUpperCase()
    const annee = Number(form.annee)
    const maxYear = new Date().getFullYear() + 1
    if (!form.titre.trim() || !form.auteur.trim()) {
      return setError('Le titre et l’auteur sont obligatoires.')
    }
    if (!Number.isInteger(annee) || annee < 1 || annee > maxYear) {
      return setError(`L’année doit être comprise entre 1 et ${maxYear}.`)
    }
    if (isbn && !ISBN_RE.test(isbn)) {
      return setError('L’ISBN doit contenir 10 ou 13 caractères (chiffres, tirets autorisés).')
    }
    setError('')
    onSubmit(form)
  }

  return (
    <Card className="max-w-2xl">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <CardContent className="flex flex-col gap-4">
          <FormError>{error}</FormError>
          <div className="grid gap-2">
            <Label htmlFor="titre">Titre *</Label>
            <Input id="titre" name="titre" value={form.titre} onChange={update} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="auteur">Auteur *</Label>
            <Input id="auteur" name="auteur" value={form.auteur} onChange={update} required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label>Genre</Label>
              <Select value={form.genre} onValueChange={(genre) => setForm({ ...form, genre })}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GENRES.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="annee">Année de publication *</Label>
              <Input id="annee" name="annee" type="number" value={form.annee} onChange={update} required />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="isbn">ISBN (facultatif)</Label>
            <Input id="isbn" name="isbn" value={form.isbn} onChange={update} placeholder="978-2-07-036002-4" />
            <p className="text-xs text-muted-foreground">
              La couverture est récupérée automatiquement grâce à l’ISBN (Open Library).
              Sans ISBN, une couverture est générée.
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="resume">Résumé</Label>
            <Textarea id="resume" name="resume" rows={5} value={form.resume} onChange={update} />
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button type="submit">{submitLabel}</Button>
          <LinkButton to="/livres" variant="outline">Annuler</LinkButton>
        </CardFooter>
      </form>
    </Card>
  )
}
