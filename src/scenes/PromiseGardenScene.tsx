import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROMISES } from '../data/messages'
import { FloatingHearts } from '../components/FloatingHearts'

interface PromiseGardenSceneProps {
  bloomedFlowers: Set<number>
  onBloom: (id: number) => void
  onNext: () => void
}

interface FlowerSVGProps {
  bloomed: boolean
  petalColor: string
  stemColor: string
  size: number
}

function FlowerSVG({ bloomed, petalColor, stemColor, size }: FlowerSVGProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
      {/* Stem with natural curve */}
      <path d="M50 120 Q47 96 50 78" stroke={stemColor} strokeWidth="4.5" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M50 102 Q34 94 28 82 Q42 82 50 96" fill={stemColor} opacity="0.85" />
      <path d="M50 94 Q66 86 72 74 Q58 74 50 88" fill={stemColor} opacity="0.85" />

      {bloomed ? (
        // Bloomed flower petals
        <g className="flower-bloom">
          {/* 6 petals */}
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <ellipse
              key={angle}
              cx={50 + Math.cos((angle * Math.PI) / 180) * 22}
              cy={48 + Math.sin((angle * Math.PI) / 180) * 22}
              rx="15"
              ry="11"
              fill={petalColor}
              opacity="0.95"
              transform={`rotate(${angle + 90} ${50 + Math.cos((angle * Math.PI) / 180) * 22} ${48 + Math.sin((angle * Math.PI) / 180) * 22})`}
            />
          ))}
          {/* Center core */}
          <circle cx="50" cy="48" r="13" fill="#FFD700" className="drop-shadow-sm" />
          <circle cx="50" cy="48" r="8" fill="#FFA500" />
        </g>
      ) : (
        // Closed bud
        <g>
          <ellipse cx="50" cy="54" rx="12" ry="20" fill={petalColor} opacity="0.8" />
          <ellipse cx="50" cy="50" rx="8" ry="15" fill={petalColor} />
          {/* Sepals */}
          <path d="M42 66 Q40 55 50 62" fill={stemColor} opacity="0.8" />
          <path d="M58 66 Q60 55 50 62" fill={stemColor} opacity="0.8" />
        </g>
      )}
    </svg>
  )
}

function FlowerCard({
  promise,
  bloomed,
  onBloom,
  delay,
}: {
  promise: (typeof PROMISES)[number]
  bloomed: boolean
  onBloom: () => void
  delay: number
}) {
  const [showSparkles, setShowSparkles] = useState(false)

  const handleClick = () => {
    if (bloomed) return
    onBloom()
    setShowSparkles(true)
    setTimeout(() => setShowSparkles(false), 1400)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-3 w-64"
    >
      {/* Flower Interactive Area */}
      <motion.div
        className={`relative cursor-pointer select-none ${bloomed ? 'flower-sway' : ''}`}
        onClick={handleClick}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleClick()}
        tabIndex={0}
        role="button"
        aria-label={bloomed ? promise.message : `Bloom flower: ${promise.title}`}
        whileHover={{ scale: bloomed ? 1.03 : 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <FlowerSVG
          bloomed={bloomed}
          petalColor={promise.petalColor}
          stemColor={promise.stemColor}
          size={120}
        />

        {/* Sparkle burst on bloom */}
        <AnimatePresence>
          {showSparkles && (
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {['⭐', '✨', '🌸', '💫', '🌟'].map((s, i) => (
                <motion.span
                  key={i}
                  className="absolute text-xl"
                  style={{ left: '50%', top: '40%' }}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                  animate={{
                    opacity: 0,
                    x: (i - 2) * 36,
                    y: -50 - (i % 2) * 15,
                    scale: 1.3,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Title */}
      <h3 className="font-fredoka text-xl font-semibold text-berry-pink">
        {promise.title}
      </h3>

      {/* Revealed promise message */}
      <AnimatePresence>
        {bloomed ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="kawaii-card text-center shadow-md p-4 w-full"
            style={{
              borderColor: promise.petalColor,
              backgroundColor: `${promise.petalColor}18`,
            }}
          >
            <p className="font-caveat text-xl text-[#5a3a4a] leading-relaxed font-medium">
              "{promise.message}"
            </p>
          </motion.div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-nunito text-xs text-berry-pink/65 bg-white/70 px-3 py-1 rounded-full"
          >
            tap to gently bloom 🌱
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function PromiseGardenScene({ bloomedFlowers, onBloom, onNext }: PromiseGardenSceneProps) {
  const allBloomed = PROMISES.every(p => bloomedFlowers.has(p.id))

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(150deg, #FFF5F5 0%, #FFE1E9 40%, #FFE8C9 80%, #FFF5F5 100%)',
        minHeight: '100vh',
      }}
    >
      <FloatingHearts count={5} />

      {/* Floating butterflies & leaves */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {['🦋', '🌿', '🍃', '🦋'].map((e, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl opacity-40"
            style={{ left: `${12 + i * 24}%`, top: `${16 + (i % 2) * 55}%` }}
            animate={{ y: [0, -12, 0], x: [0, (i % 2 === 0 ? 8 : -8), 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.8, ease: 'easeInOut' }}
          >
            {e}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 py-14 flex flex-col items-center gap-9">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="heading-2">A few little things I want to do better... 💗</h2>
          <p className="text-body mt-2 text-berry-pink/80 font-medium">
            Tap each flower bud to help it bloom 🌱
          </p>
        </motion.div>

        {/* Flowers */}
        <div className="flex flex-wrap justify-center gap-7 sm:gap-9">
          {PROMISES.map((promise, i) => (
            <FlowerCard
              key={promise.id}
              promise={promise}
              bloomed={bloomedFlowers.has(promise.id)}
              onBloom={() => onBloom(promise.id)}
              delay={0.25 + i * 0.15}
            />
          ))}
        </div>

        {/* Ground decoration */}
        <div className="flex justify-center gap-3 mt-1" aria-hidden="true">
          {['🌾', '🌿', '🍀', '🌿', '🌾'].map((g, i) => (
            <span key={i} className="text-xl opacity-45">{g}</span>
          ))}
        </div>

        {/* All bloomed reward */}
        <AnimatePresence>
          {allBloomed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4 mt-2"
            >
              <div className="kawaii-card shadow-lg text-center max-w-md border-soft-rose">
                <p className="font-caveat text-2xl text-[#5a3a4a] leading-relaxed font-semibold">
                  Little things, but promises I genuinely want to keep. ❤️
                </p>
              </div>
              <motion.button
                onClick={onNext}
                className="btn-primary text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                One more thing, my love... 💗
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
