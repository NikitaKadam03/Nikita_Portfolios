export default function ProjectImage({ src, alt, className = '' }) {
  if (!src) return null

  return (
    <img
      src={src}
      alt={alt}
      width={800}
      height={500}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${className}`}
    />
  )
}
