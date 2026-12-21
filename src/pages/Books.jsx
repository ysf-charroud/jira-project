import { useState } from 'react'
import { Link } from 'react-router'
import BookCover from '../components/BookCover'
import { GENRES, deleteBook, listBooks } from '../services/bookService'

export default function Books() {
  const [books, setBooks] = useState(() => listBooks())
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')

  const handleDelete = (book) => {
    if (!window.confirm(`Supprimer « ${book.titre} » ? Cette action est irréversible.`)) return
    deleteBook(book.id)
    setBooks(listBooks())
  }

  const query = search.trim().toLowerCase()
  const shown = books.filter(
    (b) =>
      (!genre || b.genre === genre) &&
      (!query || `${b.titre} ${b.auteur}`.toLowerCase().includes(query)),
  )

  return (
    <section>
      <div className="page-head">
        <h1>Catalogue des livres</h1>
        <Link to="/livres/nouveau" className="btn">+ Ajouter un livre</Link>
      </div>

      <div className="filters">
        <input
          type="search"
          placeholder="Rechercher par titre ou auteur…"
          aria-label="Rechercher"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select aria-label="Filtrer par genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">Tous les genres</option>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="card muted">
          {books.length === 0 ? 'Aucun livre pour le moment.' : 'Aucun livre ne correspond à votre recherche.'}
        </p>
      ) : (
        <ul className="book-grid">
          {shown.map((book) => (
            <li key={book.id} className="card book-card">
              <Link to={`/livres/${book.id}`}>
                <BookCover book={book} />
              </Link>
              <h2><Link to={`/livres/${book.id}`}>{book.titre}</Link></h2>
              <p className="muted">{book.auteur} · {book.annee}</p>
              <span className="tag">{book.genre}</span>
              <div className="actions">
                <Link to={`/livres/${book.id}/modifier`} className="btn btn-secondary">Modifier</Link>
                <button className="btn btn-danger" onClick={() => handleDelete(book)}>Supprimer</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
