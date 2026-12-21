import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import BookForm from '@/components/BookForm'
import LinkButton from '@/components/LinkButton'
import { getBook, updateBook } from '@/services/bookService'

export default function BookEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = getBook(id)

  if (!book) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="text-xl font-semibold">Livre introuvable</h1>
        <LinkButton to="/livres">Retour au catalogue</LinkButton>
      </div>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Modifier « {book.titre} »</h1>
      <BookForm
        initial={book}
        submitLabel="Enregistrer"
        onSubmit={(data) => {
          updateBook(book.id, data)
          toast.success('Modifications enregistrées.')
          navigate(`/livres/${book.id}`)
        }}
      />
    </section>
  )
}
