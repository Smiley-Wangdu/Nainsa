import { AnimatePresence, motion } from 'framer-motion'

interface SceneTransitionProps {
  sceneKey: number
  children: React.ReactNode
}

const variants = {
  enter: {
    opacity: 0,
    y: 24,
    scale: 0.985,
    filter: 'blur(4px)',
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.99,
    filter: 'blur(3px)',
  },
}

export function SceneTransition({ sceneKey, children }: SceneTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sceneKey}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1], // Natural Quintic ease-out
        }}
        className="w-full min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
