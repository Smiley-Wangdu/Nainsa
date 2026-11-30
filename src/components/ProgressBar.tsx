import { motion } from 'framer-motion'

interface ProgressBarProps {
  currentScene: number
  totalScenes: number
}

const SCENE_LABELS = [
  'Welcome',
  'Letter',
  'Appreciation',
  'Hearts',
  'Promises',
  'Finale',
]

export function ProgressBar({ currentScene, totalScenes }: ProgressBarProps) {
  const progress = ((currentScene) / (totalScenes - 1)) * 100

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1 w-56 sm:w-72">
      {/* Dots */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalScenes }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: i === currentScene ? 1.3 : 1,
              backgroundColor: i <= currentScene ? '#E99AB4' : '#FFE1E9',
            }}
            transition={{ duration: 0.3 }}
            className="rounded-full border border-soft-rose/40"
            style={{ width: i === currentScene ? 10 : 7, height: i === currentScene ? 10 : 7 }}
            title={SCENE_LABELS[i]}
          />
        ))}
      </div>

      {/* Bar */}
      <div className="progress-track w-full h-1.5">
        <motion.div
          className="progress-fill h-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </div>

      <p className="font-nunito text-xs text-berry-pink/70">
        {SCENE_LABELS[currentScene]}
      </p>
    </div>
  )
}
