import { Link, useNavigate, useParams } from 'react-router'
import BookCover from '../components/BookCover'
import { deleteBook, getBook } from '../services/bookService'

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = getBook(id)

  if (!book) {
    return (
      <section className="card">
        <h1>Livre introuvable</h1>
        <Link to="/livres">Retour au catalogue</Link>
      </section>
    )
  }

  const handleDelete = () => {
    if (!window.confirm(`Supprimer « ${book.titre} » ? Cette action est irréversible.`)) return
    deleteBook(book.id)
    navigate('/livres')
  }

  return (
    <section className="card book-detail">
      <BookCover book={book} />
      <div>
        <h1>{book.titre}</h1>
        <p className="muted">{book.auteur} · {book.annee}</p>
        <span className="tag">{book.genre}</span>
        {book.isbn && <p className="muted">ISBN : {book.isbn}</p>}
        <p>{book.resume || 'Aucun résumé.'}</p>
        <div className="actions">
          <Link to={`/livres/${book.id}/modifier`} className="btn">Modifier</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Supprimer</button>
          <Link to="/livres" className="btn btn-secondary">Retour</Link>
        </div>
      </div>
    </section>
  )
}
