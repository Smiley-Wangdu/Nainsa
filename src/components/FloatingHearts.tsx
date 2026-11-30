import { useEffect, useState } from 'react'

interface Heart {
  id: number
  x: number
  duration: number
  size: number
  delay: number
  opacity: number
  emoji: string
}

interface FloatingHeartsProps {
  count?: number
  className?: string
}

const HEART_EMOJIS = ['💗', '💕', '💖', '💝', '🩷', '❤️', '🌸']

export function FloatingHearts({ count = 8, className = '' }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 88 + 6, // 6% to 94%
      duration: Math.random() * 8 + 10,  // 10-18s for super graceful, relaxed float
      size: Math.random() * 14 + 16,     // 16-30px
      delay: Math.random() * 6,
      opacity: Math.random() * 0.35 + 0.45, // 0.45-0.8
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
    }))
    setHearts(generated)
  }, [count])

  return (
    <div className={`pointer-events-none select-none fixed inset-0 overflow-hidden z-0 ${className}`} aria-hidden="true">
      {hearts.map(heart => (
        <span
          key={heart.id}
          className="fixed floating-heart"
          style={{
            left: `${heart.x}%`,
            bottom: '-6%',
            fontSize: heart.size,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}
