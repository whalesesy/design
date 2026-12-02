import { useState } from 'react'

type StudioImageProps = {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
}

const imageWidths = [480, 768, 960, 1024, 1440, 1920]
type ImageLoadStatus = 'loading' | 'loaded' | 'failed'

function getSizedSource(src: string, width: number) {
  try {
    const url = new URL(src)
    if (url.hostname !== 'images.unsplash.com') return src
    url.searchParams.set('w', String(width))
    url.searchParams.set('auto', 'format')
    url.searchParams.set('q', '80')
    return url.toString()
  } catch {
    return src
  }
}

export default function StudioImage({
  src,
  alt,
  className = '',
  width = 1600,
  height = 1200,
  sizes = '(max-width: 700px) 100vw, 50vw',
  priority = false
}: StudioImageProps) {
  const [imageState, setImageState] = useState<{ src: string; status: ImageLoadStatus }>({
    src,
    status: 'loading'
  })
  const imageStatus = imageState.src === src ? imageState.status : 'loading'
  const loaded = imageStatus === 'loaded'
  const failed = imageStatus === 'failed'

  const localImageMatch = src.match(/^(.*)-\d+\.webp$/)
  const responsiveSource = localImageMatch
    ? (localImageMatch[1].includes('/team-') ? [480, 960] : [480, 960, 1440])
      .map(candidateWidth => `${localImageMatch[1]}-${candidateWidth}.webp ${candidateWidth}w`)
      .join(', ')
    : src.startsWith('https://images.unsplash.com/')
      ? imageWidths.map(candidateWidth => `${getSizedSource(src, candidateWidth)} ${candidateWidth}w`).join(', ')
      : undefined
  const priorityAttributes = priority ? { fetchpriority: 'high' } : {}

  return <span className={`studio-image${className ? ` ${className}` : ''}${loaded ? ' is-loaded' : ''}${failed ? ' is-failed' : ''}`} aria-busy={!loaded && !failed}>
    {!loaded && !failed && <span className="studio-image-skeleton" aria-hidden="true"/>}
    {failed
      ? <span className="studio-image-error" role="status">Image unavailable</span>
      : <img
          src={getSizedSource(src, 1024)}
          srcSet={responsiveSource}
          sizes={responsiveSource ? sizes : undefined}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          {...priorityAttributes}
          decoding="async"
          alt={alt}
          onLoad={() => setImageState({ src, status: 'loaded' })}
          onError={() => setImageState({ src, status: 'failed' })}
        />}
  </span>
}
