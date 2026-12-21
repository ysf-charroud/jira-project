import { useState } from 'react'
import { Link } from 'react-router'
import { GENRES } from '../services/bookService'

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
    <form className="card book-form" onSubmit={submit}>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        Titre *
        <input name="titre" value={form.titre} onChange={update} required />
      </label>
      <label>
        Auteur *
        <input name="auteur" value={form.auteur} onChange={update} required />
      </label>
      <div className="row">
        <label>
          Genre
          <select name="genre" value={form.genre} onChange={update}>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>
          Année de publication *
          <input name="annee" type="number" value={form.annee} onChange={update} required />
        </label>
      </div>
      <label>
        ISBN (facultatif)
        <input name="isbn" value={form.isbn} onChange={update} placeholder="978-2-07-036002-4" />
        <small className="muted">
          La couverture est récupérée automatiquement grâce à l’ISBN (Open Library).
          Sans ISBN, une couverture est générée.
        </small>
      </label>
      <label>
        Résumé
        <textarea name="resume" rows="5" value={form.resume} onChange={update} />
      </label>
      <div className="actions">
        <button className="btn">{submitLabel}</button>
        <Link to="/livres" className="btn btn-secondary">Annuler</Link>
      </div>
    </form>
  )
}
