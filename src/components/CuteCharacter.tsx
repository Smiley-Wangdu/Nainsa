import { motion } from 'framer-motion'

type CharacterType =
  | 'teddy-envelope'
  | 'teddy-wave'
  | 'teddy-normal'
  | 'bunny-letter'
  | 'bunny-normal'
  | 'teddy-bunny-together'
  | 'teddy-bunny-hug'

interface CuteCharacterProps {
  type: CharacterType
  size?: number
  className?: string
  animate?: boolean
}

// Pastel pink teddy bear with envelope (SVG)
function TeddyEnvelope({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ears */}
      <circle cx="55" cy="52" r="28" fill="#F9C8D8" />
      <circle cx="55" cy="52" r="18" fill="#FFB3C8" />
      <circle cx="145" cy="52" r="28" fill="#F9C8D8" />
      <circle cx="145" cy="52" r="18" fill="#FFB3C8" />
      {/* Body */}
      <ellipse cx="100" cy="150" rx="60" ry="65" fill="#F9C8D8" />
      {/* Head */}
      <circle cx="100" cy="90" r="55" fill="#F9C8D8" />
      {/* Face */}
      <circle cx="82" cy="82" r="8" fill="white" />
      <circle cx="118" cy="82" r="8" fill="white" />
      <circle cx="85" cy="85" r="4" fill="#5A3A4A" />
      <circle cx="121" cy="85" r="4" fill="#5A3A4A" />
      <circle cx="86" cy="83" r="1.5" fill="white" />
      <circle cx="122" cy="83" r="1.5" fill="white" />
      {/* Blush */}
      <ellipse cx="72" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="128" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      {/* Nose */}
      <ellipse cx="100" cy="102" rx="8" ry="6" fill="#E99AB4" />
      {/* Smile */}
      <path d="M88 112 Q100 122 112 112" stroke="#5A3A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Arms */}
      <ellipse cx="47" cy="145" rx="22" ry="14" fill="#F9C8D8" transform="rotate(-30 47 145)" />
      <ellipse cx="153" cy="145" rx="22" ry="14" fill="#F9C8D8" transform="rotate(30 153 145)" />
      {/* Tummy */}
      <ellipse cx="100" cy="160" rx="35" ry="30" fill="#FFD6E7" />
      {/* Envelope */}
      <rect x="62" y="168" width="76" height="52" rx="5" fill="white" stroke="#E99AB4" strokeWidth="2" />
      <path d="M62 173 L100 198 L138 173" stroke="#E99AB4" strokeWidth="2" fill="none" />
      {/* Heart on envelope */}
      <path d="M97 185 C97 182 94 180 92 182 C90 184 90 187 97 192 C104 187 104 184 102 182 C100 180 97 182 97 185Z" fill="#E99AB4" />
      {/* Feet */}
      <ellipse cx="78" cy="212" rx="20" ry="10" fill="#F9C8D8" />
      <ellipse cx="122" cy="212" rx="20" ry="10" fill="#F9C8D8" />
    </svg>
  )
}

// Teddy bear waving
function TeddyWave({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ears */}
      <circle cx="55" cy="52" r="28" fill="#F9C8D8" />
      <circle cx="55" cy="52" r="18" fill="#FFB3C8" />
      <circle cx="145" cy="52" r="28" fill="#F9C8D8" />
      <circle cx="145" cy="52" r="18" fill="#FFB3C8" />
      {/* Body */}
      <ellipse cx="100" cy="150" rx="60" ry="65" fill="#F9C8D8" />
      {/* Head */}
      <circle cx="100" cy="90" r="55" fill="#F9C8D8" />
      {/* Happy eyes (closed/squinting) */}
      <path d="M78 85 Q86 78 94 85" stroke="#5A3A4A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M106 85 Q114 78 122 85" stroke="#5A3A4A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="72" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="128" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      {/* Nose */}
      <ellipse cx="100" cy="102" rx="8" ry="6" fill="#E99AB4" />
      {/* Big smile */}
      <path d="M85 112 Q100 128 115 112" stroke="#5A3A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Waving arm (raised) */}
      <ellipse cx="40" cy="118" rx="22" ry="12" fill="#F9C8D8" transform="rotate(-60 40 118)" />
      {/* Paw at top of raised arm */}
      <circle cx="22" cy="90" r="14" fill="#F9C8D8" />
      {/* Other arm normal */}
      <ellipse cx="153" cy="145" rx="22" ry="14" fill="#F9C8D8" transform="rotate(30 153 145)" />
      {/* Tummy */}
      <ellipse cx="100" cy="160" rx="35" ry="30" fill="#FFD6E7" />
      {/* Feet */}
      <ellipse cx="78" cy="212" rx="20" ry="10" fill="#F9C8D8" />
      <ellipse cx="122" cy="212" rx="20" ry="10" fill="#F9C8D8" />
    </svg>
  )
}

// White bunny with pink bow
function BunnyNormal({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Long ears */}
      <ellipse cx="75" cy="45" rx="18" ry="45" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="75" cy="45" rx="10" ry="37" fill="#FFD6E7" />
      <ellipse cx="125" cy="45" rx="18" ry="45" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="125" cy="45" rx="10" ry="37" fill="#FFD6E7" />
      {/* Body */}
      <ellipse cx="100" cy="170" rx="58" ry="62" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Head */}
      <circle cx="100" cy="105" r="52" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Face */}
      <circle cx="84" cy="98" r="7" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <circle cx="116" cy="98" r="7" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <circle cx="86" cy="100" r="3.5" fill="#5A3A4A" />
      <circle cx="118" cy="100" r="3.5" fill="#5A3A4A" />
      <circle cx="87" cy="98" r="1.2" fill="white" />
      <circle cx="119" cy="98" r="1.2" fill="white" />
      {/* Blush */}
      <ellipse cx="74" cy="112" rx="10" ry="6" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="126" cy="112" rx="10" ry="6" fill="#FFB3C8" opacity="0.6" />
      {/* Nose */}
      <ellipse cx="100" cy="114" rx="6" ry="4" fill="#FFB3C8" />
      {/* Mouth */}
      <path d="M94 118 Q100 126 106 118" stroke="#5A3A4A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Pink bow on head */}
      <path d="M82 68 Q100 60 118 68 Q100 76 82 68Z" fill="#E99AB4" />
      <circle cx="100" cy="68" r="5" fill="#C8788A" />
      {/* Arms */}
      <ellipse cx="48" cy="155" rx="18" ry="12" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(-25 48 155)" />
      <ellipse cx="152" cy="155" rx="18" ry="12" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(25 152 155)" />
      {/* Tummy circle */}
      <ellipse cx="100" cy="175" rx="32" ry="28" fill="#FFF5F5" />
      {/* Feet */}
      <ellipse cx="78" cy="228" rx="22" ry="11" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="122" cy="228" rx="22" ry="11" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Tail */}
      <circle cx="158" cy="192" r="12" fill="white" stroke="#FFB3C8" strokeWidth="1" />
    </svg>
  )
}

// Bunny holding a letter
function BunnyLetter({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Long ears */}
      <ellipse cx="75" cy="45" rx="18" ry="45" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="75" cy="45" rx="10" ry="37" fill="#FFD6E7" />
      <ellipse cx="125" cy="45" rx="18" ry="45" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="125" cy="45" rx="10" ry="37" fill="#FFD6E7" />
      {/* Body */}
      <ellipse cx="100" cy="170" rx="58" ry="62" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Head */}
      <circle cx="100" cy="105" r="52" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Happy squint eyes */}
      <path d="M80 98 Q88 91 96 98" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M104 98 Q112 91 120 98" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="74" cy="112" rx="10" ry="6" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="126" cy="112" rx="10" ry="6" fill="#FFB3C8" opacity="0.6" />
      {/* Nose */}
      <ellipse cx="100" cy="114" rx="6" ry="4" fill="#FFB3C8" />
      {/* Smile */}
      <path d="M92 120 Q100 130 108 120" stroke="#5A3A4A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Bow */}
      <path d="M82 68 Q100 60 118 68 Q100 76 82 68Z" fill="#E99AB4" />
      <circle cx="100" cy="68" r="5" fill="#C8788A" />
      {/* Arms holding letter */}
      <ellipse cx="40" cy="160" rx="18" ry="10" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(-10 40 160)" />
      <ellipse cx="160" cy="160" rx="18" ry="10" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(10 160 160)" />
      {/* Letter */}
      <rect x="55" y="170" width="90" height="62" rx="5" fill="#FFF0F5" stroke="#E99AB4" strokeWidth="2" />
      <path d="M55 175 L100 200 L145 175" stroke="#E99AB4" strokeWidth="2" fill="none" />
      <path d="M97 188 C97 185 94 183 92 185 C90 187 90 190 97 195 C104 190 104 187 102 185 C100 183 97 185 97 188Z" fill="#E99AB4" />
      {/* Tummy */}
      <ellipse cx="100" cy="165" rx="32" ry="22" fill="#FFF5F5" />
      {/* Feet */}
      <ellipse cx="78" cy="228" rx="22" ry="11" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="122" cy="228" rx="22" ry="11" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
    </svg>
  )
}

// Teddy and bunny together
function TeddyBunnyTogether({ size }: { size: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.1)} viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* === TEDDY (left) === */}
      <circle cx="78" cy="40" r="20" fill="#F9C8D8" /><circle cx="78" cy="40" r="13" fill="#FFB3C8" />
      <circle cx="128" cy="40" r="20" fill="#F9C8D8" /><circle cx="128" cy="40" r="13" fill="#FFB3C8" />
      <ellipse cx="103" cy="135" rx="48" ry="52" fill="#F9C8D8" />
      <circle cx="103" cy="78" r="44" fill="#F9C8D8" />
      <circle cx="88" cy="70" r="6" fill="white" /><circle cx="118" cy="70" r="6" fill="white" />
      <circle cx="90" cy="72" r="3" fill="#5A3A4A" /><circle cx="120" cy="72" r="3" fill="#5A3A4A" />
      <ellipse cx="78" cy="84" rx="9" ry="5" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="128" cy="84" rx="9" ry="5" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="103" cy="88" rx="6" ry="4" fill="#E99AB4" />
      <path d="M94 96 Q103 106 112 96" stroke="#5A3A4A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Teddy arm waving toward bunny */}
      <ellipse cx="148" cy="128" rx="20" ry="10" fill="#F9C8D8" transform="rotate(20 148 128)" />
      <ellipse cx="40" cy="128" rx="20" ry="10" fill="#F9C8D8" transform="rotate(-20 40 128)" />
      <ellipse cx="103" cy="145" rx="28" ry="22" fill="#FFD6E7" />
      <ellipse cx="78" cy="186" rx="17" ry="9" fill="#F9C8D8" />
      <ellipse cx="128" cy="186" rx="17" ry="9" fill="#F9C8D8" />

      {/* === BUNNY (right) === */}
      <ellipse cx="218" cy="30" rx="14" ry="36" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <ellipse cx="218" cy="30" rx="8" ry="29" fill="#FFD6E7" />
      <ellipse cx="252" cy="30" rx="14" ry="36" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <ellipse cx="252" cy="30" rx="8" ry="29" fill="#FFD6E7" />
      <ellipse cx="235" cy="135" rx="46" ry="52" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <circle cx="235" cy="85" r="42" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <path d="M222 79 Q230 73 238 79" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M232 79 Q240 73 248 79" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="220" cy="92" rx="8" ry="5" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="250" cy="92" rx="8" ry="5" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="235" cy="94" rx="5" ry="3.5" fill="#FFB3C8" />
      <path d="M228 100 Q235 108 242 100" stroke="#5A3A4A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Bow */}
      <path d="M222 55 Q235 48 248 55 Q235 62 222 55Z" fill="#E99AB4" />
      <circle cx="235" cy="55" r="4" fill="#C8788A" />
      {/* Bunny arms */}
      <ellipse cx="192" cy="130" rx="17" ry="10" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(-15 192 130)" />
      <ellipse cx="278" cy="130" rx="17" ry="10" fill="white" stroke="#FFB3C8" strokeWidth="1.5" transform="rotate(15 278 130)" />
      <ellipse cx="235" cy="148" rx="26" ry="22" fill="#FFF5F5" />
      <ellipse cx="210" cy="186" rx="18" ry="9" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="260" cy="186" rx="18" ry="9" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />

      {/* Hearts between them */}
      <text x="165" y="105" fontSize="22" textAnchor="middle">💗</text>
    </svg>
  )
}

// Teddy and bunny hugging
function TeddyBunnyHug({ size }: { size: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.0)} viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* === TEDDY (left, slightly forward) === */}
      <circle cx="72" cy="38" r="20" fill="#F9C8D8" /><circle cx="72" cy="38" r="13" fill="#FFB3C8" />
      <circle cx="118" cy="38" r="20" fill="#F9C8D8" /><circle cx="118" cy="38" r="13" fill="#FFB3C8" />
      <ellipse cx="95" cy="135" rx="50" ry="54" fill="#F9C8D8" />
      <circle cx="95" cy="76" r="44" fill="#F9C8D8" />
      {/* Teddy happy eyes */}
      <path d="M82 68 Q90 61 98 68" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M92 68 Q100 61 108 68" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="78" cy="82" rx="9" ry="5" fill="#FFB3C8" opacity="0.7" />
      <ellipse cx="112" cy="82" rx="9" ry="5" fill="#FFB3C8" opacity="0.7" />
      <ellipse cx="95" cy="86" rx="6" ry="4" fill="#E99AB4" />
      <path d="M86 95 Q95 108 104 95" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Teddy arms wrapping around bunny */}
      <ellipse cx="142" cy="130" rx="22" ry="11" fill="#F9C8D8" transform="rotate(15 142 130)" />
      <ellipse cx="40" cy="130" rx="20" ry="10" fill="#F9C8D8" transform="rotate(-20 40 130)" />
      <ellipse cx="95" cy="148" rx="28" ry="22" fill="#FFD6E7" />
      <ellipse cx="72" cy="186" rx="17" ry="9" fill="#F9C8D8" />
      <ellipse cx="118" cy="186" rx="17" ry="9" fill="#F9C8D8" />

      {/* === BUNNY (right, snuggling) === */}
      <ellipse cx="200" cy="34" rx="14" ry="36" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <ellipse cx="200" cy="34" rx="8" ry="29" fill="#FFD6E7" />
      <ellipse cx="234" cy="34" rx="14" ry="36" fill="white" stroke="#FFB3C8" strokeWidth="1" />
      <ellipse cx="234" cy="34" rx="8" ry="29" fill="#FFD6E7" />
      <ellipse cx="217" cy="140" rx="44" ry="50" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <circle cx="217" cy="80" r="42" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      {/* Bunny happy closed eyes */}
      <path d="M203 73 Q211 66 219 73" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M215 73 Q223 66 231 73" stroke="#5A3A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="204" cy="88" rx="8" ry="5" fill="#FFB3C8" opacity="0.7" />
      <ellipse cx="230" cy="88" rx="8" ry="5" fill="#FFB3C8" opacity="0.7" />
      <ellipse cx="217" cy="91" rx="5" ry="3.5" fill="#FFB3C8" />
      <path d="M210 97 Q217 107 224 97" stroke="#5A3A4A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Bow */}
      <path d="M205 50 Q217 43 229 50 Q217 57 205 50Z" fill="#E99AB4" />
      <circle cx="217" cy="50" r="4" fill="#C8788A" />
      <ellipse cx="217" cy="145" rx="26" ry="22" fill="#FFF5F5" />
      <ellipse cx="195" cy="186" rx="18" ry="9" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />
      <ellipse cx="239" cy="186" rx="18" ry="9" fill="white" stroke="#FFB3C8" strokeWidth="1.5" />

      {/* Big heart between them */}
      <text x="155" y="110" fontSize="28" textAnchor="middle">💗</text>
      <text x="130" y="80" fontSize="16" textAnchor="middle">✨</text>
      <text x="175" y="75" fontSize="14" textAnchor="middle">⭐</text>
    </svg>
  )
}

// Normal teddy
function TeddyNormal({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="55" cy="52" r="28" fill="#F9C8D8" /><circle cx="55" cy="52" r="18" fill="#FFB3C8" />
      <circle cx="145" cy="52" r="28" fill="#F9C8D8" /><circle cx="145" cy="52" r="18" fill="#FFB3C8" />
      <ellipse cx="100" cy="150" rx="60" ry="65" fill="#F9C8D8" />
      <circle cx="100" cy="90" r="55" fill="#F9C8D8" />
      <circle cx="82" cy="82" r="8" fill="white" /><circle cx="118" cy="82" r="8" fill="white" />
      <circle cx="85" cy="85" r="4" fill="#5A3A4A" /><circle cx="121" cy="85" r="4" fill="#5A3A4A" />
      <circle cx="86" cy="83" r="1.5" fill="white" /><circle cx="122" cy="83" r="1.5" fill="white" />
      <ellipse cx="72" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="128" cy="98" rx="12" ry="7" fill="#FFB3C8" opacity="0.6" />
      <ellipse cx="100" cy="102" rx="8" ry="6" fill="#E99AB4" />
      <path d="M88 112 Q100 122 112 112" stroke="#5A3A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <ellipse cx="47" cy="145" rx="22" ry="14" fill="#F9C8D8" transform="rotate(-30 47 145)" />
      <ellipse cx="153" cy="145" rx="22" ry="14" fill="#F9C8D8" transform="rotate(30 153 145)" />
      <ellipse cx="100" cy="160" rx="35" ry="30" fill="#FFD6E7" />
      <ellipse cx="78" cy="212" rx="20" ry="10" fill="#F9C8D8" />
      <ellipse cx="122" cy="212" rx="20" ry="10" fill="#F9C8D8" />
    </svg>
  )
}

export function CuteCharacter({ type, size = 180, className = '', animate: shouldAnimate = true }: CuteCharacterProps) {
  const idleAnimation = shouldAnimate
    ? {
        animate: {
          y: [0, -7, 0],
          scale: [1, 1.018, 1],
          rotate: [-0.6, 0.6, -0.6],
        },
        transition: {
          duration: 3.8,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        },
      }
    : {}

  return (
    <motion.div className={`inline-block select-none ${className}`} {...idleAnimation}>
      {type === 'teddy-envelope' && <TeddyEnvelope size={size} />}
      {type === 'teddy-wave' && <TeddyWave size={size} />}
      {type === 'teddy-normal' && <TeddyNormal size={size} />}
      {type === 'bunny-letter' && <BunnyLetter size={size} />}
      {type === 'bunny-normal' && <BunnyNormal size={size} />}
      {type === 'teddy-bunny-together' && <TeddyBunnyTogether size={size} />}
      {type === 'teddy-bunny-hug' && <TeddyBunnyHug size={size} />}
    </motion.div>
  )
}
