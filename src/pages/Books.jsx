import { useState } from 'react'
import { Link } from 'react-router'
import { LibraryBig, Pencil, Plus, Search } from 'lucide-react'
import { toast } from 'sonner'
import BookCover from '@/components/BookCover'
import DeleteBookButton from '@/components/DeleteBookButton'
import { Badge } from '@/components/ui/badge'
import LinkButton from '@/components/LinkButton'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GENRES, deleteBook, listBooks } from '@/services/bookService'

const ALL = 'tous'
const GENRE_ITEMS = [{ value: ALL, label: 'Tous les genres' }, ...GENRES.map((g) => ({ value: g, label: g }))]

export default function Books() {
  const [books, setBooks] = useState(() => listBooks())
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState(ALL)

  const handleDelete = (book) => {
    deleteBook(book.id)
    setBooks(listBooks())
    toast.success(`« ${book.titre} » a été supprimé.`)
  }

  const query = search.trim().toLowerCase()
  const shown = books.filter(
    (b) =>
      (genre === ALL || b.genre === genre) &&
      (!query || `${b.titre} ${b.auteur}`.toLowerCase().includes(query)),
  )

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Catalogue des livres</h1>
          <p className="text-sm text-muted-foreground">
            {books.length} livre{books.length > 1 ? 's' : ''} dans la bibliothèque
          </p>
        </div>
        <LinkButton to="/livres/nouveau" size="lg">
          <Plus /> Ajouter un livre
        </LinkButton>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            className="h-9 pl-8"
            placeholder="Rechercher par titre ou auteur…"
            aria-label="Rechercher"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select items={GENRE_ITEMS} value={genre} onValueChange={setGenre}>
          <SelectTrigger className="h-9 w-48" aria-label="Filtrer par genre">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {GENRE_ITEMS.map((g) => <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {shown.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
            <LibraryBig className="size-10" />
            <p>{books.length === 0 ? 'Aucun livre pour le moment.' : 'Aucun livre ne correspond à votre recherche.'}</p>
          </CardContent>
        </Card>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((book) => (
            <li key={book.id}>
              <Card className="group h-full gap-3 transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-3">
                  <Link to={`/livres/${book.id}`} className="block overflow-hidden rounded-lg">
                    <BookCover book={book} className="transition-transform duration-300 group-hover:scale-105" />
                  </Link>
                  <div className="flex flex-col gap-1">
                    <h2 className="line-clamp-2 leading-snug font-semibold">
                      <Link to={`/livres/${book.id}`} className="hover:text-primary">{book.titre}</Link>
                    </h2>
                    <p className="text-sm text-muted-foreground">{book.auteur} · {book.annee}</p>
                    <Badge variant="secondary" className="mt-1 self-start">{book.genre}</Badge>
                  </div>
                </CardContent>
                <CardFooter className="mt-auto gap-2">
                  <LinkButton to={`/livres/${book.id}/modifier`}
                    variant="outline"
                    className="flex-1"
                  >
                    <Pencil /> Modifier
                  </LinkButton>
                  <DeleteBookButton book={book} onConfirm={handleDelete} iconOnly />
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
