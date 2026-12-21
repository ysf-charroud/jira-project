import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Combine des classes Tailwind sans conflit (utilisé par les composants shadcn).
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
