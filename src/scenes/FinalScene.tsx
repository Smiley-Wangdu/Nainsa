import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CuteCharacter } from '../components/CuteCharacter'
import { FloatingHearts } from '../components/FloatingHearts'
import { FINAL_MESSAGE } from '../data/messages'
import { StarSparkle } from '../components/SparkleEffect'

interface FinalSceneProps {
  hasHugged: boolean
  onHug: () => void
  onRestart: () => void
}

// Check for optional personal photo
function PersonalPhoto() {
  const [hasPhoto, setHasPhoto] = useState(true)

  if (!hasPhoto) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="kawaii-card p-3 shadow-md border-2 border-soft-rose/40"
      style={{ maxWidth: 240 }}
    >
      <img
        src="/assets/our-memory.jpg"
        alt="A beautiful memory 💗"
        className="rounded-2xl w-full object-cover shadow-sm"
        style={{ maxHeight: 190 }}
        onError={() => setHasPhoto(false)}
      />
      <p className="font-caveat text-center text-base text-berry-pink mt-2 font-medium">
        Our precious memory 💗
      </p>
    </motion.div>
  )
}

const MESSAGE_PARAGRAPHS = FINAL_MESSAGE.trim().split('\n\n')

export function FinalScene({ hasHugged, onHug, onRestart }: FinalSceneProps) {
  const [visibleParas, setVisibleParas] = useState(0)
  const confettiFired = useRef(false)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    MESSAGE_PARAGRAPHS.forEach((_, i) => {
      const timer = setTimeout(() => {
        setVisibleParas(i + 1)
      }, i * 400 + 200)
      timers.push(timer)
    })
    return () => timers.forEach(t => clearTimeout(t))
  }, [])

  useEffect(() => {
    if (hasHugged && !confettiFired.current) {
      confettiFired.current = true
      const burst = (origin: { x: number; y: number }) => {
        confetti({
          particleCount: 75,
          spread: 80,
          origin,
          colors: ['#F7B8CB', '#E99AB4', '#FFD700', '#FF69B4', '#FFB3C8'],
        })
      }
      burst({ x: 0.35, y: 0.55 })
      setTimeout(() => burst({ x: 0.65, y: 0.45 }), 280)
      setTimeout(() => burst({ x: 0.5, y: 0.5 }), 550)
    }
  }, [hasHugged])

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(150deg, #FFE8C9 0%, #FFE1E9 40%, #FFF5F5 70%, #F7B8CB 100%)',
        minHeight: '100vh',
      }}
    >
      <FloatingHearts count={8} />

      {/* Ambient decorative sparkles */}
      <StarSparkle size={22} color="#FFD700" className="absolute top-12 left-10 opacity-70" />
      <StarSparkle size={18} color="#F7B8CB" className="absolute top-20 right-14 opacity-70" />
      <StarSparkle size={16} color="#FFD700" className="absolute bottom-28 left-16 opacity-60" />
      <StarSparkle size={20} color="#E99AB4" className="absolute bottom-24 right-20 opacity-60" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-5 py-14 flex flex-col items-center gap-7">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="heading-2 text-center"
        >
          One last thing, my precious Nainsa... 💗
        </motion.h2>

        {/* Character cuddle / together display with smooth spring animation */}
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.85, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={hasHugged ? 'hug' : 'together'}
              initial={{ scale: 0.92, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0.8 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            >
              <CuteCharacter
                type={hasHugged ? 'teddy-bunny-hug' : 'teddy-bunny-together'}
                size={270}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Optional personal photo */}
        <PersonalPhoto />

        {/* Message card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="kawaii-card shadow-xl w-full max-w-lg border-2 border-soft-rose/40"
        >
          <div className="flex justify-center mb-4 gap-2 opacity-85" aria-hidden="true">
            <span className="text-xl">💗</span>
            <span className="text-xl">✨</span>
            <span className="text-xl">💗</span>
          </div>

          <div className="space-y-4 font-caveat text-xl sm:text-2xl text-[#5a3a4a] leading-relaxed">
            {MESSAGE_PARAGRAPHS.map((para, i) => (
              <AnimatePresence key={i}>
                {i < visibleParas && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {para}
                  </motion.p>
                )}
              </AnimatePresence>
            ))}
          </div>
        </motion.div>

        {/* Hug interaction section */}
        <AnimatePresence mode="wait">
          {!hasHugged ? (
            <motion.div
              key="hug-ask"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <p className="font-fredoka text-xl text-berry-pink font-semibold">
                Can I have your big beautiful now? 🥺🥺
              </p>
              <motion.button
                onClick={onHug}
                className="btn-primary text-xl px-11 py-4 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                Send me a hug! 🫂
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="hug-done"
              initial={{ opacity: 0, scale: 0.88, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5"
            >
              {/* Heart burst */}
              <div className="text-3xl sm:text-4xl" aria-hidden="true">
                {['💗', '💕', '💖', '💝', '🩷', '❤️', '💗'].map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                    animate={{
                      scale: [0, 1.4, 0.9],
                      x: (i - 3) * 42,
                      y: [-50 - (i % 3) * 12],
                      opacity: [1, 1, 0],
                    }}
                    transition={{ duration: 1.6, delay: i * 0.08, ease: 'easeOut' }}
                    className="inline-block"
                  >
                    {h}
                  </motion.span>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="kawaii-card shadow-xl text-center border-2 border-soft-rose px-8 py-5"
              >
                <p className="font-caveat text-2xl sm:text-3xl text-berry-pink font-bold leading-normal">
                  I love you my dear wifeyy Mrs. Nainsa Maharjan🥰🥰. Always remember that. 💗💗
                </p>
              </motion.div>

              <motion.button
                onClick={onRestart}
                className="btn-secondary text-base mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                ↺ Experience it again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
