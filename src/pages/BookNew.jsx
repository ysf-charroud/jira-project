import { useNavigate } from 'react-router'
import BookForm from '../components/BookForm'
import { createBook } from '../services/bookService'

export default function BookNew() {
  const navigate = useNavigate()
  return (
    <section>
      <h1>Ajouter un livre</h1>
      <BookForm
        submitLabel="Ajouter"
        onSubmit={(data) => {
          const book = createBook(data)
          navigate(`/livres/${book.id}`)
        }}
      />
    </section>
  )
}
