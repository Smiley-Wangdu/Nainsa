import { motion, AnimatePresence } from 'framer-motion'

interface SparkleEffectProps {
  active: boolean
  x?: number
  y?: number
  count?: number
}

interface Sparkle {
  id: number
  angle: number
  distance: number
  size: number
  color: string
}

const COLORS = ['#FFD700', '#F7B8CB', '#FFE8C9', '#E99AB4', '#FF69B4']

export function SparkleEffect({ active, x = 50, y = 50, count = 8 }: SparkleEffectProps) {
  const sparkles: Sparkle[] = Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: (i / count) * 360,
    distance: Math.random() * 40 + 30,
    size: Math.random() * 8 + 6,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }))

  return (
    <AnimatePresence>
      {active && (
        <div
          className="pointer-events-none absolute"
          style={{ left: x, top: y }}
          aria-hidden="true"
        >
          {sparkles.map(s => {
            const rad = (s.angle * Math.PI) / 180
            const tx = Math.cos(rad) * s.distance
            const ty = Math.sin(rad) * s.distance
            return (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                  left: -s.size / 2,
                  top: -s.size / 2,
                }}
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{ scale: 1, x: tx, y: ty, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            )
          })}
        </div>
      )}
    </AnimatePresence>
  )
}

// Standalone sparkle star for decorative use
export function StarSparkle({ size = 20, color = '#FFD700', className = '' }: {
  size?: number
  color?: string
  className?: string
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.1, 0.9, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
    </motion.svg>
  )
}
