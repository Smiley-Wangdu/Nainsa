import { useState } from 'react'
import { motion } from 'framer-motion'

interface FlipCardProps {
  frontEmoji: string
  frontLabel: string
  backMessage: string
  isFlipped: boolean
  onFlip: () => void
  color?: string
}

export function FlipCard({
  frontEmoji,
  frontLabel,
  backMessage,
  isFlipped,
  onFlip,
  color = '#F7B8CB',
}: FlipCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      style={{ width: 210, height: 235, perspective: 1200 }}
      onClick={onFlip}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onFlip()}
      tabIndex={0}
      role="button"
      aria-pressed={isFlipped}
      aria-label={isFlipped ? backMessage : `Flip card: ${frontLabel}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
    >
      <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div
          className="flip-card-front flex flex-col items-center justify-center gap-3 shadow-[0_8px_25px_rgba(247,184,203,0.3)] border-2 backdrop-blur-sm p-5"
          style={{ backgroundColor: `${color}25`, borderColor: color }}
        >
          <motion.span
            className="text-6xl inline-block"
            role="img"
            aria-label={frontLabel}
            animate={!isFlipped ? { y: [0, -5, 0], scale: isHovered ? 1.08 : 1 } : {}}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {frontEmoji}
          </motion.span>
          <p className="font-fredoka text-xl font-semibold text-berry-pink text-center px-2">
            {frontLabel}
          </p>
          <span className="font-nunito text-xs text-berry-pink/65 bg-white/70 px-3 py-1 rounded-full">
            tap to reveal ✨
          </span>
        </div>

        {/* Back */}
        <div
          className="flip-card-back flex flex-col items-center justify-center shadow-[0_10px_30px_rgba(233,154,180,0.35)] border-2 p-5 text-white"
          style={{
            background: `linear-gradient(145deg, ${color}, #E99AB4)`,
            borderColor: color,
          }}
        >
          <p className="font-caveat text-xl sm:text-2xl text-white text-center leading-snug drop-shadow-sm font-medium">
            "{backMessage}"
          </p>
          <span className="mt-4 text-2xl filter drop-shadow">💗</span>
        </div>
      </div>
    </motion.div>
  )
}
