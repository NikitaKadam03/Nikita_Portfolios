import { useEffect, useRef, useState } from 'react'
import imageManifest from '../generated/imageManifest.json'

function buildSrcSet(sources = {}) {
  return Object.entries(sources)
    .map(([width, url]) => `${url} ${width}w`)
    .join(', ')
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  sizes = '100vw',
  priority = false,
  className = '',
  wrapperClassName = '',
}) {
  const containerRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(priority)
  const [isLoaded, setIsLoaded] = useState(false)

  const manifestEntry = imageManifest[src]
  const avifSrcSet = manifestEntry ? buildSrcSet(manifestEntry.sources?.avif) : ''
  const webpSrcSet = manifestEntry ? buildSrcSet(manifestEntry.sources?.webp) : ''
  const fallbackSrc = manifestEntry?.fallback ?? src
  const placeholder = manifestEntry?.placeholder

  useEffect(() => {
    if (priority || shouldLoad) return undefined

    const node = containerRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px', threshold: 0.01 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [priority, shouldLoad])

  const aspectRatioStyle =
    width && height
      ? { aspectRatio: `${width} / ${height}` }
      : manifestEntry?.aspectRatio
        ? { aspectRatio: manifestEntry.aspectRatio }
        : undefined

  return (
    <span
      ref={containerRef}
      className={`relative block overflow-hidden ${wrapperClassName}`}
      style={aspectRatioStyle}
    >
      {placeholder && !isLoaded ? (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full scale-110 object-cover blur-lg ${className}`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800/80 to-slate-900/80 ${isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        />
      )}

      {shouldLoad ? (
        <picture>
          {avifSrcSet ? <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} /> : null}
          {webpSrcSet ? <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} /> : null}
          <img
            src={fallbackSrc}
            srcSet={webpSrcSet || undefined}
            sizes={webpSrcSet ? sizes : undefined}
            alt={alt}
            width={width ?? manifestEntry?.width}
            height={height ?? manifestEntry?.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            className={`h-full w-full transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
          />
        </picture>
      ) : null}
    </span>
  )
}

export function getLcpImageSrc(src) {
  return imageManifest[src]?.lcpSrc ?? src
}
