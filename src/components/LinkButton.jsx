import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Lien de navigation qui ressemble à un bouton shadcn (reste un vrai <a> pour l'accessibilité).
export default function LinkButton({ variant, size, className, ...props }) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
