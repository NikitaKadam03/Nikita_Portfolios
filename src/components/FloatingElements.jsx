import { motion } from 'framer-motion'

const blobs = [
  { size: 400, x: '10%', y: '15%', color: 'rgba(59, 130, 246, 0.12)', duration: 20 },
  { size: 300, x: '75%', y: '10%', color: 'rgba(6, 182, 212, 0.1)', duration: 25 },
  { size: 350, x: '60%', y: '60%', color: 'rgba(59, 130, 246, 0.08)', duration: 22 },
  { size: 250, x: '20%', y: '70%', color: 'rgba(6, 182, 212, 0.12)', duration: 18 },
  { size: 200, x: '85%', y: '80%', color: 'rgba(99, 102, 241, 0.1)', duration: 24 },
]

export default function FloatingElements() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
            background: blob.color,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
