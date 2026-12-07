import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export function Logo({ className, linked = true }: { className?: string; linked?: boolean }) {
  const image = (
    <img
      src="/brand/logo.webp"
      alt="Salad Lovers"
      width={520}
      height={486}
      className={cn('h-14 w-auto', className)}
    />
  )

  if (!linked) return image

  return (
    <Link to="/" aria-label="Salad Lovers — inicio" className="inline-flex items-center">
      {image}
    </Link>
  )
}
