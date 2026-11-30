import { useState, useCallback } from 'react'

export interface GameProgress {
  collectedHearts: Set<number>
  heartCount: number
  flippedCards: Set<number>
  bloomedFlowers: Set<number>
  hasHugged: boolean
}

interface UseGameProgressReturn extends GameProgress {
  collectHeart: (id: number) => void
  flipCard: (id: number) => void
  bloomFlower: (id: number) => void
  triggerHug: () => void
}

export function useGameProgress(): UseGameProgressReturn {
  const [collectedHearts, setCollectedHearts] = useState<Set<number>>(new Set())
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [bloomedFlowers, setBloomedFlowers] = useState<Set<number>>(new Set())
  const [hasHugged, setHasHugged] = useState(false)

  const collectHeart = useCallback((id: number) => {
    setCollectedHearts(prev => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const flipCard = useCallback((id: number) => {
    setFlippedCards(prev => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const bloomFlower = useCallback((id: number) => {
    setBloomedFlowers(prev => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const triggerHug = useCallback(() => {
    setHasHugged(true)
  }, [])

  return {
    collectedHearts,
    heartCount: collectedHearts.size,
    flippedCards,
    bloomedFlowers,
    hasHugged,
    collectHeart,
    flipCard,
    bloomFlower,
    triggerHug,
  }
}
