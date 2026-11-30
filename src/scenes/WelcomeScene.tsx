import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CuteCharacter } from '../components/CuteCharacter'
import { FloatingHearts } from '../components/FloatingHearts'
import { StarSparkle } from '../components/SparkleEffect'

interface WelcomeSceneProps {
  onNext: () => void
}

// Gentle animated cloud component
function Cloud({ x, y, scale = 1, duration = 12 }: { x: string; y: string; scale?: number; duration?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none opacity-85"
      style={{ left: x, top: y, scale }}
      animate={{ x: [-10, 15, -10], y: [0, -6, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width="130" height="65" viewBox="0 0 120 60" fill="none" aria-hidden="true" className="filter drop-shadow-sm">
        <ellipse cx="60" cy="40" rx="55" ry="22" fill="white" opacity="0.9" />
        <ellipse cx="40" cy="32" rx="28" ry="22" fill="white" opacity="0.9" />
        <ellipse cx="80" cy="30" rx="24" ry="20" fill="white" opacity="0.9" />
        <ellipse cx="60" cy="26" rx="22" ry="18" fill="white" opacity="0.95" />
      </svg>
    </motion.div>
  )
}

export function WelcomeScene({ onNext }: WelcomeSceneProps) {
  const [clicked, setClicked] = useState(false)
  const [characterType, setCharacterType] = useState<'teddy-envelope' | 'teddy-wave'>('teddy-envelope')

  const handleClick = () => {
    if (clicked) return
    setClicked(true)
    setCharacterType('teddy-wave')
    setTimeout(() => {
      onNext()
    }, 1200)
  }

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(160deg, #FFF5F5 0%, #FFE1E9 50%, #FFE8C9 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Background clouds drifting naturally */}
      <Cloud x="4%" y="10%" scale={0.95} duration={14} />
      <Cloud x="68%" y="7%" scale={0.8} duration={18} />
      <Cloud x="82%" y="24%" scale={0.65} duration={16} />
      <Cloud x="3%" y="36%" scale={0.6} duration={20} />

      {/* Decorative sparkles */}
      <StarSparkle size={24} color="#FFD700" className="absolute top-16 left-12 opacity-80" />
      <StarSparkle size={18} color="#F7B8CB" className="absolute top-24 right-16 opacity-75" />
      <StarSparkle size={20} color="#FFD700" className="absolute bottom-28 left-20 opacity-60" />
      <StarSparkle size={16} color="#E99AB4" className="absolute top-44 left-1/4 opacity-70" />

      <FloatingHearts count={7} />

      <div className="relative z-10 flex flex-col items-center text-center px-6 py-10 max-w-lg mx-auto gap-6">
        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-nunito text-berry-pink/80 text-lg sm:text-xl font-medium tracking-wide"
        >
          Your hubby has a little surprise for you...
        </motion.p>

        {/* Character */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            <CuteCharacter
              key={characterType}
              type={characterType}
              size={210}
            />
          </AnimatePresence>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="heading-1"
        >
          Heyyy, my precious Cutiee! 🥺🥺💗💗
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-body max-w-sm text-base sm:text-lg"
        >
          Before you go anywhere, there's something I want to tell you.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            onClick={handleClick}
            disabled={clicked}
            className="btn-primary text-lg px-10 py-4 disabled:opacity-80"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            {clicked ? 'Opening with love... 💌' : 'Open your surprise 💌'}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
