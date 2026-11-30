import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CuteCharacter } from '../components/CuteCharacter'
import { HEART_MILESTONES } from '../data/messages'

const TOTAL_HEARTS = 15

interface FloatingGameHeart {
  id: number
  x: number  // %
  y: number  // %
  size: number
  duration: number
  deltaY: number
  deltaX: number
  collected: boolean
  popping: boolean
}

interface HeartGameSceneProps {
  collectedHearts: Set<number>
  heartCount: number
  onCollect: (id: number) => void
  onNext: () => void
}

function generateHearts(count: number): FloatingGameHeart[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 10 + (i % 5) * 18 + Math.random() * 6,
    y: 12 + Math.floor(i / 5) * 24 + Math.random() * 6,
    size: Math.random() * 14 + 28, // 28 - 42px
    duration: Math.random() * 2 + 3.2, // 3.2 - 5.2s
    deltaY: Math.random() * 12 + 10,
    deltaX: Math.random() * 10 - 5,
    collected: false,
    popping: false,
  }))
}

export function HeartGameScene({ collectedHearts, heartCount, onCollect, onNext }: HeartGameSceneProps) {
  const [hearts, setHearts] = useState<FloatingGameHeart[]>(() => generateHearts(TOTAL_HEARTS))
  const [milestone, setMilestone] = useState<string | null>(null)
  const prevCountRef = useRef(heartCount)
  const confettiFired = useRef(false)

  // Sync collected state from parent
  useEffect(() => {
    setHearts(prev =>
      prev.map(h => ({
        ...h,
        collected: collectedHearts.has(h.id),
      }))
    )
  }, [collectedHearts])

  // Show milestone messages with gentle timer
  useEffect(() => {
    if (heartCount !== prevCountRef.current) {
      prevCountRef.current = heartCount
      if (HEART_MILESTONES[heartCount]) {
        setMilestone(HEART_MILESTONES[heartCount])
        const timer = setTimeout(() => setMilestone(null), 2400)
        return () => clearTimeout(timer)
      }
    }
  }, [heartCount])

  // Confetti on win
  useEffect(() => {
    if (heartCount >= TOTAL_HEARTS && !confettiFired.current) {
      confettiFired.current = true
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#F7B8CB', '#E99AB4', '#FFD700', '#FFB3C8', '#FF69B4'],
      })
    }
  }, [heartCount])

  const handleCollect = useCallback((heartId: number) => {
    if (collectedHearts.has(heartId)) return
    // Pop animation
    setHearts(prev =>
      prev.map(h => h.id === heartId ? { ...h, popping: true } : h)
    )
    setTimeout(() => {
      onCollect(heartId)
    }, 280)
  }, [collectedHearts, onCollect])

  const isComplete = heartCount >= TOTAL_HEARTS

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(150deg, #FFE1E9 0%, #FFF5F5 60%, #FFE8C9 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Header */}
      <div className="relative z-20 w-full px-5 pt-10 pb-3 flex flex-col items-center gap-3 max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="heading-2 text-center"
        >
          Can you help me collect some love? 💗
        </motion.h2>

        {/* Counter and progress bar */}
        <div className="flex flex-col items-center gap-2 w-full max-w-xs">
          <p className="font-fredoka text-xl text-berry-pink font-semibold">
            {heartCount} / {TOTAL_HEARTS}
          </p>
          <div className="progress-track w-full h-3">
            <motion.div
              className="progress-fill h-full"
              animate={{ width: `${(heartCount / TOTAL_HEARTS) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Game area */}
      <div
        className="relative w-full max-w-2xl mx-auto px-4 select-none"
        style={{ height: 390 }}
        aria-label="Heart collection game area"
      >
        {/* Bunny character standing in the garden */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CuteCharacter type="bunny-normal" size={115} animate={false} />
        </motion.div>

        {/* Decorative scenery flowers */}
        {['🌸', '🌼', '🌺', '🌻'].map((f, i) => (
          <span
            key={i}
            className="absolute text-2xl pointer-events-none select-none opacity-50"
            style={{ left: `${8 + i * 26}%`, bottom: '4%' }}
            aria-hidden="true"
          >
            {f}
          </span>
        ))}

        {/* Soft stars in background */}
        {['⭐', '✨', '💫'].map((s, i) => (
          <span
            key={i}
            className="absolute text-lg pointer-events-none select-none opacity-40 animate-pulse"
            style={{ right: `${6 + i * 16}%`, top: `${8 + i * 12}%` }}
            aria-hidden="true"
          >
            {s}
          </span>
        ))}

        {/* Hearts to collect with natural floating physics */}
        {hearts.filter(h => !h.collected).map(heart => (
          <motion.button
            key={heart.id}
            className={`absolute z-20 cursor-pointer border-none bg-transparent p-0 select-none ${
              heart.popping ? 'heart-pop' : ''
            }`}
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              fontSize: heart.size,
              lineHeight: 1,
            }}
            animate={
              heart.popping
                ? { scale: [1, 1.4, 0], opacity: [1, 0.8, 0] }
                : {
                    y: [0, -heart.deltaY, 0],
                    x: [0, heart.deltaX, 0],
                    rotate: [-4, 5, -4],
                  }
            }
            transition={
              heart.popping
                ? { duration: 0.35, ease: 'easeOut' }
                : {
                    duration: heart.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            onClick={() => handleCollect(heart.id)}
            onTouchStart={e => { e.preventDefault(); handleCollect(heart.id) }}
            aria-label="Collect heart"
            whileHover={{ scale: 1.25, rotate: 8 }}
            whileTap={{ scale: 0.85 }}
          >
            💗
          </motion.button>
        ))}
      </div>

      {/* Milestone toast notification */}
      <AnimatePresence>
        {milestone && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.92 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 kawaii-card shadow-xl px-7 py-3 text-center border-2 border-soft-rose"
          >
            <p className="font-fredoka text-lg text-berry-pink font-semibold">{milestone}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion state */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex flex-col items-center gap-4 mt-3 px-5"
          >
            <div className="kawaii-card text-center max-w-sm shadow-lg border-soft-rose">
              <p className="font-fredoka text-xl text-berry-pink font-semibold">
                One giant virtual cuddle unlocked! 🐻
              </p>
              <p className="text-body mt-2">You collected all {TOTAL_HEARTS} hearts with love!</p>
            </div>

            <motion.button
              onClick={onNext}
              className="btn-primary text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Continue to our garden 🌸
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
