import { useState } from 'react'

// Couverture : image Open Library (API publique) à partir de l'ISBN,
// sinon une couverture SVG générée à partir du titre.
function GeneratedCover({ titre, auteur }) {
  let hash = 0
  for (const ch of titre) hash = (hash * 31 + ch.charCodeAt(0)) % 360
  return (
    <svg className="cover" viewBox="0 0 200 300" role="img" aria-label={`Couverture de ${titre}`}>
      <rect width="200" height="300" fill={`hsl(${hash} 45% 38%)`} />
      <rect x="14" y="14" width="172" height="272" fill="none" stroke="#ffffff66" strokeWidth="2" />
      <path d="M70 80h60a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6H70a6 6 0 0 1-6-6V86a6 6 0 0 1 6-6z" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M100 80v66M76 96h16M76 108h16" stroke="#fff" strokeWidth="3" />
      <foreignObject x="24" y="170" width="152" height="110">
        <div className="cover-text">
          <strong>{titre}</strong>
          <span>{auteur}</span>
        </div>
      </foreignObject>
    </svg>
  )
}

export default function BookCover({ book }) {
  const [failed, setFailed] = useState(false)
  if (!book.isbn || failed) return <GeneratedCover titre={book.titre} auteur={book.auteur} />
  return (
    <img
      className="cover"
      src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg?default=false`}
      alt={`Couverture de ${book.titre}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
