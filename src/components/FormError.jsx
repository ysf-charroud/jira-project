import { CircleAlert } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function FormError({ children }) {
  if (!children) return null
  return (
    <Alert variant="destructive" role="alert">
      <CircleAlert />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
