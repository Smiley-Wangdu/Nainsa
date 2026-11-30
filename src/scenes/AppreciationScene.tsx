import { motion, AnimatePresence } from 'framer-motion'
import { FlipCard } from '../components/FlipCard'
import { FloatingHearts } from '../components/FloatingHearts'
import { FLIP_CARDS } from '../data/messages'

interface AppreciationSceneProps {
  flippedCards: Set<number>
  onFlip: (id: number) => void
  onNext: () => void
}

const CARD_COLORS = ['#F7B8CB', '#FFB3C8', '#E99AB4']

export function AppreciationScene({ flippedCards, onFlip, onNext }: AppreciationSceneProps) {
  const allFlipped = FLIP_CARDS.every(c => flippedCards.has(c.id))

  return (
    <div
      className="scene-container"
      style={{
        background: 'linear-gradient(150deg, #FFE1E9 0%, #FFF5F5 50%, #FFE8C9 100%)',
        minHeight: '100vh',
      }}
    >
      <FloatingHearts count={5} />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 py-14 flex flex-col items-center gap-9">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="heading-2">Three things I want you to know 💗</h2>
          <p className="text-body mt-2 text-berry-pink/80 font-medium">
            Tap each card to read my heart ✨
          </p>
        </motion.div>

        {/* Cards container with gentle staggered entrance */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {FLIP_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.2 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <FlipCard
                frontEmoji={card.frontEmoji}
                frontLabel={card.frontLabel}
                backMessage={card.backMessage}
                isFlipped={flippedCards.has(card.id)}
                onFlip={() => onFlip(card.id)}
                color={CARD_COLORS[i]}
              />
            </motion.div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-2.5">
          {FLIP_CARDS.map(card => (
            <motion.div
              key={card.id}
              animate={{
                backgroundColor: flippedCards.has(card.id) ? '#E99AB4' : '#FFE1E9',
                scale: flippedCards.has(card.id) ? 1.25 : 1,
              }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-3.5 h-3.5 rounded-full border border-soft-rose/50 shadow-sm"
            />
          ))}
        </div>

        {/* All flipped reward */}
        <AnimatePresence>
          {allFlipped && (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center flex flex-col items-center gap-4 mt-2"
            >
              <div className="kawaii-card shadow-lg text-center max-w-sm border-soft-rose">
                <p className="font-fredoka text-lg text-berry-pink">
                  There's something fun waiting for you next! 🥰🥰
                </p>
              </div>

              <motion.button
                onClick={onNext}
                className="btn-primary text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Let's play! 🌟
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
