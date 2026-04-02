import { motion } from 'motion/react';

export const ChickenMascot = ({ className }: { className?: string }) => (
  <motion.div
    animate={{ y: [0, -15, 0], rotate: [0, 2, -2, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className={className}
  >
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
      {/* Body */}
      <circle cx="100" cy="110" r="70" fill="#FFD700" />
      <circle cx="100" cy="110" r="65" fill="#FFEA00" />
      {/* Head */}
      <circle cx="100" cy="60" r="40" fill="#FFD700" />
      {/* Comb */}
      <path d="M80,30 Q100,0 120,30" fill="#8B0000" />
      <path d="M70,40 Q85,20 100,40" fill="#8B0000" />
      {/* Eyes */}
      <circle cx="85" cy="55" r="5" fill="#1A1A1A" />
      <circle cx="115" cy="55" r="5" fill="#1A1A1A" />
      {/* Beak */}
      <path d="M95,65 L105,65 L100,80 Z" fill="#FF8C00" />
      {/* Wings */}
      <path d="M35,110 Q10,90 35,70" fill="#FFD700" stroke="#FF8C00" strokeWidth="2" />
      <path d="M165,110 Q190,90 165,70" fill="#FFD700" stroke="#FF8C00" strokeWidth="2" />
      {/* Legs */}
      <path d="M85,175 L85,190 M85,190 L75,195 M85,190 L95,195" stroke="#FF8C00" strokeWidth="4" strokeLinecap="round" />
      <path d="M115,175 L115,190 M115,190 L105,195 M115,190 L125,195" stroke="#FF8C00" strokeWidth="4" strokeLinecap="round" />
    </svg>
  </motion.div>
);

export const GoatMascot = ({ className }: { className?: string }) => (
  <motion.div
    animate={{ y: [0, -10, 0], scale: [1, 1.02, 1] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    className={className}
  >
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
      {/* Body */}
      <ellipse cx="100" cy="120" rx="75" ry="55" fill="#E0E0E0" />
      {/* Head */}
      <path d="M70,60 Q100,30 130,60 L120,110 Q100,130 80,110 Z" fill="#F5F5F5" />
      {/* Horns */}
      <path d="M75,45 Q60,10 40,30" fill="none" stroke="#4A4A4A" strokeWidth="8" strokeLinecap="round" />
      <path d="M125,45 Q140,10 160,30" fill="none" stroke="#4A4A4A" strokeWidth="8" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="85" cy="75" r="4" fill="#1A1A1A" />
      <circle cx="115" cy="75" r="4" fill="#1A1A1A" />
      {/* Nose */}
      <path d="M95,95 Q100,100 105,95" stroke="#4A4A4A" strokeWidth="2" fill="none" />
      {/* Beard */}
      <path d="M90,115 L100,135 L110,115" fill="#E0E0E0" />
      {/* Legs */}
      <rect x="60" y="165" width="12" height="25" rx="4" fill="#4A4A4A" />
      <rect x="128" y="165" width="12" height="25" rx="4" fill="#4A4A4A" />
    </svg>
  </motion.div>
);

export const FishMascot = ({ className }: { className?: string }) => (
  <motion.div
    animate={{ x: [0, 20, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className={className}
  >
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
      {/* Body */}
      <path d="M30,100 Q100,40 170,100 Q100,160 30,100" fill="#4FC3F7" />
      <path d="M40,100 Q100,55 160,100 Q100,145 40,100" fill="#81D4FA" />
      {/* Tail */}
      <path d="M30,100 L10,80 L10,120 Z" fill="#039BE5" />
      {/* Fins */}
      <path d="M100,65 L120,40 L140,60" fill="#039BE5" />
      <path d="M100,135 L120,160 L140,140" fill="#039BE5" />
      {/* Eye */}
      <circle cx="145" cy="90" r="6" fill="white" />
      <circle cx="147" cy="90" r="3" fill="#1A1A1A" />
      {/* Scales (simplified) */}
      <path d="M80,90 Q85,100 80,110" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M100,90 Q105,100 100,110" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M120,90 Q125,100 120,110" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  </motion.div>
);
