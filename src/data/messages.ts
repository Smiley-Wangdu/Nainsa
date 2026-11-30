// All static messages and content for the apology website

export const APOLOGY_LETTER = `Dear Cutiee mayaluu mrs Nainichii Maharjan,

I know you were waiting for my message during my lunch break today.

You were patiently waiting, expecting that little moment with me, while I was busy playing nonsense HOK with Saksham.

And gadhaa me... I got caught up in everything ani time ma message ni garina.

I know you felt sad, and honestly, u got a valid reason pani. If I were u ma ni sad hunthyee mayaluuu.

I'm not here to make excuses. I just want you to know that I'm genuinely sorry for making you wait and for not giving you the attention you were expecting.

You deserved that little message, my love. 🥺💗❤️`

export const FINAL_MESSAGE = `My precious little sweetiee,

I wish I could go back to today's lunch break and send you that little message you were waiting for.

I can't change what happened, but I can do better next time.

Thank you for waiting for me darlingg. Thank you for caring about me. And thank you for being such a special part of my life.

I'm sorry, my preciouss little bubuu🥺🥺.

I really love you so much. 💗🥰🥰💗`

export interface FlipCardData {
  id: number
  frontEmoji: string
  frontLabel: string
  backMessage: string
}

export const FLIP_CARDS: FlipCardData[] = [
  {
    id: 1,
    frontEmoji: '🐻',
    frontLabel: 'I noticed',
    backMessage: 'Timi mero message ko lagi parkhiyou, and I genuinely appreciate your patience bubuu.',
  },
  {
    id: 2,
    frontEmoji: '🌷',
    frontLabel: 'I appreciate',
    backMessage: 'Thank you for caring about me and always being the lovely wife I dreamed of.',
  },
  {
    id: 3,
    frontEmoji: '💗',
    frontLabel: 'I understand',
    backMessage: 'I understand why u were sad. Your feelings matter to me so from next time this will not be repeated',
  },
]

export interface PromiseData {
  id: number
  title: string
  message: string
  color: string
  petalColor: string
  stemColor: string
}

export const PROMISES: PromiseData[] = [
  {
    id: 1,
    title: 'Communication',
    message: "I'll make an effort to message you when I know I'll be busy.",
    color: '#F7B8CB',
    petalColor: '#FFB3C8',
    stemColor: '#8BC34A',
  },
  {
    id: 2,
    title: 'Attention',
    message: "I'll be more thoughtful of u and try to complete your expectations.",
    color: '#FFD6E0',
    petalColor: '#FF9EB5',
    stemColor: '#66BB6A',
  },
  {
    id: 3,
    title: 'Appreciation',
    message: "I'll never take your patience and care for granted and will always respect u more than anything.",
    color: '#FFE4B5',
    petalColor: '#FFD700',
    stemColor: '#4CAF50',
  },
]

export const HEART_MILESTONES: Record<number, string> = {
  5: 'A little hug for you! 🫂',
  10: 'You deserve all the love, Nainsa! 💗',
  15: 'One giant virtual cuddle unlocked! 🐻',
}
