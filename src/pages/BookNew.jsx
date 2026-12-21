import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import BookForm from '@/components/BookForm'
import { createBook } from '@/services/bookService'

export default function BookNew() {
  const navigate = useNavigate()
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Ajouter un livre</h1>
      <BookForm
        submitLabel="Ajouter"
        onSubmit={(data) => {
          const book = createBook(data)
          toast.success(`« ${book.titre} » a été ajouté.`)
          navigate(`/livres/${book.id}`)
        }}
      />
    </section>
  )
}
