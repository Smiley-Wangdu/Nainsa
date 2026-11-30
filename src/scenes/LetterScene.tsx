import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Envelope } from '../components/Envelope'
import { FloatingHearts } from '../components/FloatingHearts'
import { CuteCharacter } from '../components/CuteCharacter'
import { APOLOGY_LETTER } from '../data/messages'

interface LetterSceneProps {
  onNext: () => void
}

const PARAGRAPHS = APOLOGY_LETTER.trim().split('\n\n')

export function LetterScene({ onNext }: LetterSceneProps) {
  const [phase, setPhase] = useState<'envelope' | 'letter'>('envelope')
  const [visibleCount, setVisibleCount] = useState(0)

  const handleEnvelopeComplete = () => {
    setPhase('letter')
  }

  // Smooth progressive paragraph reveals with natural reading cadence
  useEffect(() => {
    if (phase === 'letter') {
      const timers: ReturnType<typeof setTimeout>[] = []
      PARAGRAPHS.forEach((_, i) => {
        const timer = setTimeout(() => {
          setVisibleCount(i + 1)
        }, i * 450 + 200)
        timers.push(timer)
      })
      return () => timers.forEach(t => clearTimeout(t))
    }
  }, [phase])

  const allVisible = visibleCount >= PARAGRAPHS.length

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(150deg, #FFF5F5 0%, #FFE1E9 55%, #F7B8CB 100%)',
        minHeight: '100vh',
      }}
    >
      <FloatingHearts count={6} />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-5 py-14 flex flex-col items-center gap-7">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="heading-2 text-center"
        >
          A little letter from your silly person 💗
        </motion.h2>

        {/* Envelope phase */}
        <AnimatePresence mode="wait">
          {phase === 'envelope' && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="py-6"
            >
              <Envelope onComplete={handleEnvelopeComplete} />
            </motion.div>
          )}

          {/* Letter phase */}
          {phase === 'letter' && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col items-center"
            >
              {/* Letter card with dreamy paper look */}
              <div className="kawaii-card relative max-w-xl mx-auto w-full shadow-[0_12px_35px_rgba(247,184,203,0.35)] border-2 border-soft-rose/40">
                {/* Decorative header */}
                <div className="flex justify-center items-center mb-5 gap-3 opacity-90" aria-hidden="true">
                  <span className="text-xl">🌸</span>
                  <span className="text-xl">💌</span>
                  <span className="text-xl">🌸</span>
                </div>

                <div className="space-y-4 font-caveat text-xl sm:text-2xl text-[#5a3a4a] leading-relaxed min-h-60">
                  {PARAGRAPHS.map((para, i) => (
                    <AnimatePresence key={i}>
                      {i < visibleCount && (
                        <motion.p
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {para}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  ))}
                </div>

                {/* Floating hearts inside letter */}
                <div className="flex justify-center mt-7 gap-2" aria-hidden="true">
                  {['💗', '❤️', '💕'].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="text-xl"
                    >
                      {h}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Bunny Character underneath */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center mt-4"
              >
                <CuteCharacter type="bunny-letter" size={135} />
              </motion.div>

              {/* Continue button */}
              <AnimatePresence>
                {allVisible && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex justify-center mt-6"
                  >
                    <button
                      onClick={onNext}
                      className="btn-primary text-lg"
                    >
                      I have something more to tell you... 💗
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
