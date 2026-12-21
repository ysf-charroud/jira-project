import { useNavigate, useParams } from 'react-router'
import { ArrowLeft, Pencil } from 'lucide-react'
import { toast } from 'sonner'
import BookCover from '@/components/BookCover'
import DeleteBookButton from '@/components/DeleteBookButton'
import { Badge } from '@/components/ui/badge'
import LinkButton from '@/components/LinkButton'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { deleteBook, getBook } from '@/services/bookService'

export default function BookDetail() {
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

  const handleDelete = () => {
    deleteBook(book.id)
    toast.success(`« ${book.titre} » a été supprimé.`)
    navigate('/livres')
  }

  return (
    <section className="flex flex-col gap-4">
      <LinkButton to="/livres" variant="ghost" className="self-start">
        <ArrowLeft /> Retour au catalogue
      </LinkButton>
      <Card>
        <CardContent className="grid gap-8 md:grid-cols-[240px_1fr]">
          <BookCover book={book} />
          <div className="flex flex-col gap-3">
            <Badge variant="secondary" className="self-start">{book.genre}</Badge>
            <h1 className="text-3xl font-bold tracking-tight">{book.titre}</h1>
            <p className="text-muted-foreground">
              par <span className="font-medium text-foreground">{book.auteur}</span> · {book.annee}
            </p>
            {book.isbn && <p className="text-sm text-muted-foreground">ISBN : {book.isbn}</p>}
            <Separator />
            <p className="leading-relaxed">{book.resume || 'Aucun résumé.'}</p>
            <div className="mt-2 flex gap-2">
              <LinkButton to={`/livres/${book.id}/modifier`}>
                <Pencil /> Modifier
              </LinkButton>
              <DeleteBookButton book={book} onConfirm={handleDelete} />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
