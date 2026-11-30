import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ProgressBar } from './components/ProgressBar'
import { SceneTransition } from './components/SceneTransition'
import { WelcomeScene } from './scenes/WelcomeScene'
import { LetterScene } from './scenes/LetterScene'
import { AppreciationScene } from './scenes/AppreciationScene'
import { HeartGameScene } from './scenes/HeartGameScene'
import { PromiseGardenScene } from './scenes/PromiseGardenScene'
import { FinalScene } from './scenes/FinalScene'
import { useGameProgress } from './hooks/useGameProgress'

const TOTAL_SCENES = 6

function App() {
  const [scene, setScene] = useState(0)
  const game = useGameProgress()

  const goNext = () => setScene(prev => Math.min(prev + 1, TOTAL_SCENES - 1))
  const restart = () => setScene(0)

  return (
    <div className="relative min-h-screen bg-cloud-white selection:bg-soft-rose/30">
      {/* Progress bar - visible after scene 0 */}
      <AnimatePresence>
        {scene > 0 && scene < TOTAL_SCENES - 1 && (
          <ProgressBar currentScene={scene} totalScenes={TOTAL_SCENES} />
        )}
      </AnimatePresence>

      {/* Scenes */}
      <SceneTransition sceneKey={scene}>
        {scene === 0 && (
          <WelcomeScene onNext={goNext} />
        )}
        {scene === 1 && (
          <LetterScene onNext={goNext} />
        )}
        {scene === 2 && (
          <AppreciationScene
            flippedCards={game.flippedCards}
            onFlip={game.flipCard}
            onNext={goNext}
          />
        )}
        {scene === 3 && (
          <HeartGameScene
            collectedHearts={game.collectedHearts}
            heartCount={game.heartCount}
            onCollect={game.collectHeart}
            onNext={goNext}
          />
        )}
        {scene === 4 && (
          <PromiseGardenScene
            bloomedFlowers={game.bloomedFlowers}
            onBloom={game.bloomFlower}
            onNext={goNext}
          />
        )}
        {scene === 5 && (
          <FinalScene
            hasHugged={game.hasHugged}
            onHug={game.triggerHug}
            onRestart={restart}
          />
        )}
      </SceneTransition>
    </div>
  )
}

export default App
