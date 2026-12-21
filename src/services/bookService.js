// Fausse « base de données » des livres, stockée dans localStorage.
// À remplacer par des appels API si un backend est ajouté plus tard.

const BOOKS_KEY = 'library.books'

export const GENRES = [
  'Roman',
  'Science-fiction',
  'Policier',
  'Fantastique',
  'Histoire',
  'Poésie',
  'Théâtre',
  'Essai',
  'Jeunesse',
  'Autre',
]

// Quelques livres au premier lancement. Le dernier n'a pas d'ISBN :
// il sert à montrer la couverture générée.
const SEED = [
  { titre: "L'Étranger", auteur: 'Albert Camus', genre: 'Roman', annee: 1942, isbn: '9782070360024', resume: "Meursault, employé à Alger, enterre sa mère sans larmes. Quelques jours plus tard, un coup de feu sur une plage change sa vie." },
  { titre: '1984', auteur: 'George Orwell', genre: 'Science-fiction', annee: 1949, isbn: '9782070368228', resume: "Dans un monde surveillé par Big Brother, Winston Smith tente de penser librement." },
  { titre: 'Vingt mille lieues sous les mers', auteur: 'Jules Verne', genre: 'Science-fiction', annee: 1870, isbn: '9782253006329', resume: "À bord du Nautilus, le capitaine Nemo entraîne ses prisonniers dans un tour du monde sous-marin." },
  { titre: 'Le Petit Prince', auteur: 'Antoine de Saint-Exupéry', genre: 'Jeunesse', annee: 1943, isbn: '9782070612758', resume: "Un aviateur tombé en panne dans le désert rencontre un petit garçon venu d'une autre planète." },
  { titre: 'Les Misérables', auteur: 'Victor Hugo', genre: 'Roman', annee: 1862, isbn: '', resume: "Jean Valjean, ancien forçat, tente de se racheter sous la poursuite obstinée de l'inspecteur Javert." },
]

function read() {
  const raw = localStorage.getItem(BOOKS_KEY)
  if (raw === null) {
    const books = SEED.map((b, i) => ({
      ...b,
      id: crypto.randomUUID(),
      creeLe: new Date(Date.now() - i * 1000).toISOString(),
    }))
    write(books)
    return books
  }
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

const write = (books) => localStorage.setItem(BOOKS_KEY, JSON.stringify(books))

// Nettoie les champs saisis dans le formulaire.
const clean = ({ titre, auteur, genre, annee, isbn, resume }) => ({
  titre: titre.trim(),
  auteur: auteur.trim(),
  genre,
  annee: Number(annee),
  isbn: isbn.replace(/[\s-]/g, '').toUpperCase(),
  resume: resume.trim(),
})

// Create
export function createBook(data) {
  const book = { ...clean(data), id: crypto.randomUUID(), creeLe: new Date().toISOString() }
  write([book, ...read()])
  return book
}

// Read
export function listBooks() {
  return read().sort((a, b) => b.creeLe.localeCompare(a.creeLe))
}

export function getBook(id) {
  return read().find((b) => b.id === id) ?? null
}

// Update
export function updateBook(id, data) {
  const books = read()
  const index = books.findIndex((b) => b.id === id)
  if (index === -1) throw new Error('Livre introuvable.')
  books[index] = { ...books[index], ...clean(data) }
  write(books)
  return books[index]
}

// Delete
export function deleteBook(id) {
  write(read().filter((b) => b.id !== id))
}
