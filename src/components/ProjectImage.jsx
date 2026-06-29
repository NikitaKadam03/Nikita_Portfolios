import OptimizedImage from './OptimizedImage'

const PROJECT_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px'
const THUMBNAIL_SIZES = '(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 240px'

export default function ProjectImage({
  src,
  alt,
  className = '',
  sizes = PROJECT_SIZES,
  priority = false,
  width = 800,
  height = 500,
}) {
  if (!src) return null

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={`object-cover object-top transition-transform duration-500 group-hover:scale-105 ${className}`}
      wrapperClassName="h-full w-full"
    />
  )
}

export { THUMBNAIL_SIZES }
