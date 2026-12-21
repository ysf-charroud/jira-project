import { Link, useNavigate, useParams } from 'react-router'
import BookForm from '../components/BookForm'
import { getBook, updateBook } from '../services/bookService'

export default function BookEdit() {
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

  return (
    <section>
      <h1>Modifier « {book.titre} »</h1>
      <BookForm
        initial={book}
        submitLabel="Enregistrer"
        onSubmit={(data) => {
          updateBook(book.id, data)
          navigate(`/livres/${book.id}`)
        }}
      />
    </section>
  )
}
