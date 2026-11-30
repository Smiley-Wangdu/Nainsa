import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EnvelopeProps {
  onComplete: () => void
}

export function Envelope({ onComplete }: EnvelopeProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed')

  const handleClick = () => {
    if (phase === 'closed') {
      setPhase('opening')
      setTimeout(() => {
        setPhase('open')
        setTimeout(onComplete, 700)
      }, 1000)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        className="relative cursor-pointer select-none"
        style={{ width: 230, height: 165 }}
        onClick={handleClick}
        whileHover={phase === 'closed' ? { scale: 1.04, y: -4 } : {}}
        whileTap={{ scale: 0.97 }}
        animate={phase === 'closed' ? { y: [0, -6, 0] } : {}}
        transition={
          phase === 'closed'
            ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 300, damping: 25 }
        }
        role="button"
        aria-label="Open envelope"
        tabIndex={0}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleClick()}
      >
        {/* Envelope body */}
        <svg width="230" height="165" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
          {/* Main pocket */}
          <rect x="2" y="38" width="216" height="120" rx="12" fill="#FFF5F7" stroke="#E99AB4" strokeWidth="2.5" />
          {/* Side fold lines */}
          <path d="M2 158 L85 96 M218 158 L135 96" stroke="#F7B8CB" strokeWidth="2" strokeLinecap="round" />
          {/* Bottom fold fill */}
          <path d="M2 158 L110 90 L218 158 Z" fill="#FFEBF0" stroke="#E99AB4" strokeWidth="1.5" />
          {/* Heart wax seal */}
          <circle cx="110" cy="98" r="23" fill="#E99AB4" className="drop-shadow-sm" />
          <path d="M110 110 C110 105 104 101 100 105 C96 109 96 114 110 122 C124 114 124 109 120 105 C116 101 110 105 110 110Z" fill="white" />
        </svg>

        {/* Envelope flap — animates open with natural 3D easing */}
        <motion.div
          className="absolute top-0 left-0 w-full"
          style={{ transformOrigin: 'top center', perspective: 1000 }}
          animate={phase === 'opening' || phase === 'open' ? { rotateX: -165, y: -2 } : { rotateX: 0, y: 0 }}
          transition={{
            duration: 0.85,
            ease: [0.34, 1.3, 0.64, 1], // Gentle natural spring overshoot
          }}
        >
          <svg width="230" height="92" viewBox="0 0 220 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 10 C2 5 6 2 12 2 L208 2 C214 2 218 5 218 10 L110 80 Z" fill="#F7B8CB" stroke="#E99AB4" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </motion.div>

        {/* Letter sliding out */}
        <AnimatePresence>
          {(phase === 'opening' || phase === 'open') && (
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 z-20"
              style={{ bottom: 50 }}
              initial={{ y: 0, opacity: 0, scale: 0.85 }}
              animate={{ y: -80, opacity: 1, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-40 h-24 bg-white/95 backdrop-blur-sm rounded-xl border-2 border-soft-rose shadow-lg flex items-center justify-center gap-2">
                <span className="text-3xl animate-bounce">💌</span>
                <span className="font-caveat text-berry-pink text-lg font-bold">For Nainsa</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {phase === 'closed' && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-nunito text-sm text-berry-pink/75 text-center flex items-center gap-1.5"
        >
          <span>Tap the letter to gently open it</span>
          <span className="text-base animate-pulse">✨</span>
        </motion.p>
      )}
    </div>
  )
}
