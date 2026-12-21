import LinkButton from '@/components/LinkButton'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-xl font-semibold">Page introuvable</h1>
      <LinkButton to="/">Retour à l’accueil</LinkButton>
    </div>
  )
}
