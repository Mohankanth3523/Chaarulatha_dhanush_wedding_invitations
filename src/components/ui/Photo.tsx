import { useState } from 'react'
import type { Photo as PhotoData } from '@/content/media'
import { cn } from '@/lib/cn'

interface PhotoProps {
  photo: PhotoData
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
}

/**
 * Photograph with lazy loading and a silk-coloured placeholder, so layout never
 * jumps and a missing file degrades to an elegant gradient instead of a broken icon.
 */
export function Photo({ photo, className, imgClassName, eager = false }: PhotoProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <div className={cn('relative overflow-hidden bg-gradient-to-br from-champagne-200 via-ivory-100 to-gold-400/60', className)}>
      {!failed && (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-1000 ease-temple',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
