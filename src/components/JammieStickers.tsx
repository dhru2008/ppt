import React from 'react';
import { motion } from 'framer-motion';

interface JamJarProps {
  className?: string;
  size?: number;
  variant?: 'grin' | 'chaos' | 'winged';
  animateLid?: boolean;
  showShadow?: boolean;
}

/**
 * Animated Jammie Jam Jar mascot modeled after the Buildathon banners:
 * golden lid with heart-shaped eyes, dripping red jam, and playful expressions.
 */
export const JamJarMascot: React.FC<JamJarProps> = ({
  className = '',
  size = 110,
  variant = 'grin',
  animateLid = true,
  showShadow = true,
}) => {
  return (
    <motion.svg
      width={size}
      height={size * 1.18}
      viewBox="0 0 140 165"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${showShadow ? 'sticker-cutout' : ''} ${className}`}
      whileHover={{ scale: 1.07, rotate: [-2, 2, 0] }}
      transition={{ duration: 0.35 }}
    >
      {/* Cute Wings for flying jam bottles */}
      {variant === 'winged' && (
        <g>
          <motion.path
            d="M24 72 C6 58, 4 80, 22 88 Z"
            fill="#FDF4E3"
            stroke="#19140F"
            strokeWidth="3"
            animate={{ rotate: [-10, 14, -10] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: 'easeInOut' }}
            style={{ originX: '24px', originY: '80px' }}
          />
          <motion.path
            d="M116 72 C134 58, 136 80, 118 88 Z"
            fill="#FDF4E3"
            stroke="#19140F"
            strokeWidth="3"
            animate={{ rotate: [10, -14, 10] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: 'easeInOut' }}
            style={{ originX: '116px', originY: '80px' }}
          />
        </g>
      )}

      {/* White/Cream die-cut sticker backdrop */}
      <rect
        x="22"
        y="46"
        width="96"
        height="94"
        rx="26"
        fill="#FDF4E3"
        stroke="#19140F"
        strokeWidth="4"
      />

      {/* Feet for standing grin variant */}
      {variant === 'grin' && (
        <g>
          <path
            d="M52 138 V152 C52 155, 42 156, 40 151 C38 147, 46 146, 46 146 V138"
            fill="#C53238"
            stroke="#19140F"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M88 138 V152 C88 155, 98 156, 100 151 C102 147, 94 146, 94 146 V138"
            fill="#C53238"
            stroke="#19140F"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Jar Glass Body */}
      <rect
        x="28"
        y="54"
        width="84"
        height="80"
        rx="22"
        fill={variant === 'chaos' ? '#19140F' : '#C53238'}
        stroke="#19140F"
        strokeWidth="3.5"
      />

      {/* Inside Jam Liquid Wave */}
      {variant === 'chaos' ? (
        <g>
          <path
            d="M30 106 Q50 98 70 106 T110 106 V114 Q110 132 90 132 H50 Q30 132 30 114 Z"
            fill="#C53238"
          />
          {/* Tiny Toast Raft + Relaxing Creator Silhouette */}
          <rect
            x="49"
            y="107"
            width="42"
            height="14"
            rx="4"
            fill="#FDF4E3"
            stroke="#19140F"
            strokeWidth="2.5"
          />
          <circle cx="62" cy="105" r="4" fill="#D88482" />
          <path d="M66 107 H83" stroke="#D88482" strokeWidth="3.5" strokeLinecap="round" />
          {/* Tiny chaos task icons floating inside jar */}
          <motion.circle
            cx="48"
            cy="75"
            r="5"
            fill="#FDF4E3"
            animate={{ y: [-2, 3, -2] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          />
          <motion.rect
            x="68"
            y="67"
            width="12"
            height="9"
            rx="2"
            fill="#D88482"
            animate={{ y: [2, -3, 2], rotate: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 1.9 }}
          />
          <motion.circle
            cx="94"
            cy="82"
            r="4.5"
            fill="#FDF4E3"
            animate={{ y: [-3, 2, -3] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          />
        </g>
      ) : (
        <g>
          {/* Soft Rose Jam Highlight Layer */}
          <path
            d="M30 66 Q50 74 70 66 T110 66 V58 Q110 56 90 56 H50 Q30 56 30 58 Z"
            fill="#D88482"
            opacity="0.7"
          />
          {/* Glossy shine */}
          <rect x="37" y="75" width="6" height="32" rx="3" fill="#FDF4E3" opacity="0.55" />
          {/* Big Retro Toothy Smile */}
          <path
            d="M44 92 Q70 122 96 92 Q70 98 44 92 Z"
            fill="#FDF4E3"
            stroke="#19140F"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="56" y1="95" x2="56" y2="107" stroke="#19140F" strokeWidth="2.2" />
          <line x1="70" y1="96" x2="70" y2="109" stroke="#19140F" strokeWidth="2.2" />
          <line x1="84" y1="95" x2="84" y2="107" stroke="#19140F" strokeWidth="2.2" />
          <line x1="48" y1="101" x2="92" y2="101" stroke="#19140F" strokeWidth="2" />
        </g>
      )}

      {/* Jar Neck Rim + Jam Drip */}
      <rect
        x="36"
        y="47"
        width="68"
        height="10"
        rx="5"
        fill="#D88482"
        stroke="#19140F"
        strokeWidth="3"
      />
      <path
        d="M90 55 V69 C90 73, 96 73, 96 69 V55 Z"
        fill="#B92D34"
        stroke="#19140F"
        strokeWidth="2.2"
      />

      {/* Floating Lid with Heart Eyes */}
      <motion.g
        animate={
          animateLid
            ? {
                y: [0, -5, 0],
                rotate: [-3, 2, -3],
              }
            : undefined
        }
        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        style={{ originX: '70px', originY: '28px' }}
      >
        <rect
          x="26"
          y="14"
          width="88"
          height="24"
          rx="10"
          fill="#FDF4E3"
          stroke="#19140F"
          strokeWidth="3.5"
        />
        <rect
          x="30"
          y="17"
          width="80"
          height="18"
          rx="7"
          fill="#D88482"
          stroke="#19140F"
          strokeWidth="2"
        />
        {/* Lid ridges */}
        <line x1="38" y1="18" x2="38" y2="34" stroke="#19140F" strokeWidth="2" opacity="0.45" />
        <line x1="102" y1="18" x2="102" y2="34" stroke="#19140F" strokeWidth="2" opacity="0.45" />

        {/* Left & Right Round Goggles with Heart Eyes */}
        <circle cx="55" cy="26" r="10.5" fill="#FDF4E3" stroke="#19140F" strokeWidth="2.8" />
        <circle cx="85" cy="26" r="10.5" fill="#FDF4E3" stroke="#19140F" strokeWidth="2.8" />

        {/* Hearts */}
        <motion.path
          d="M55 30.5 C55 30.5 49 26.5 49 23.2 C49 21.3 50.6 20 52.3 20 C53.5 20 54.5 20.8 55 21.7 C55.5 20.8 56.5 20 57.7 20 C59.4 20 61 21.3 61 23.2 C61 26.5 55 30.5 55 30.5 Z"
          fill="#C53238"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ originX: '55px', originY: '25px' }}
        />
        <motion.path
          d="M85 30.5 C85 30.5 79 26.5 79 23.2 C79 21.3 80.6 20 82.3 20 C83.5 20 84.5 20.8 85 21.7 C85.5 20.8 86.5 20 87.7 20 C89.4 20 91 21.3 91 23.2 C91 26.5 85 30.5 85 30.5 Z"
          fill="#C53238"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
          style={{ originX: '85px', originY: '25px' }}
        />
      </motion.g>
    </motion.svg>
  );
};

/**
 * Tall condensed "jammie.ai" sticker modeled directly after the die-cut laptop sticker.
 */
export const JammieWordmarkSticker: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'text-3xl px-3 py-0.5',
    md: 'text-5xl px-4 py-1',
    lg: 'text-7xl px-6 py-2',
  };
  const aiSizes = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-2xl',
  };

  return (
    <motion.div
      whileHover={{ rotate: -2, scale: 1.04 }}
      className={`inline-flex items-baseline bg-[#FDF4E3] border-2 border-[#19140F] shadow-[3px_3px_0px_#19140F] rounded-2xl select-none ${sizes[size]} ${className}`}
    >
      <span className="font-jammie-tall tracking-wide text-[#C53238] leading-none">
        jammie
      </span>
      <span className={`font-display font-bold text-[#C53238] ml-0.5 ${aiSizes[size]}`}>
        .ai
      </span>
    </motion.div>
  );
};

/**
 * Animated "funded by chai." die-cut sticker with rising Rupee steam.
 */
export const FundedByChaiSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <motion.div
    whileHover={{ rotate: 3, scale: 1.06 }}
    className={`inline-flex items-center gap-2 bg-[#FDF4E3] border-2 border-[#19140F] shadow-[3px_3px_0px_#19140F] rounded-full px-3.5 py-1.5 select-none ${className}`}
  >
    <div className="relative w-6 h-7 flex items-end justify-center">
      <motion.span
        animate={{ y: [-1, -6, -1], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute -top-1 text-[10px] font-bold text-[#C53238] leading-none"
      >
        ₹
      </motion.span>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M5 7 H19 L17 21 H7 L5 7 Z"
          fill="#D88482"
          stroke="#19140F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="9" y1="10" x2="9.5" y2="18" stroke="#19140F" strokeWidth="1.2" opacity="0.5" />
        <line x1="12" y1="10" x2="12" y2="18" stroke="#19140F" strokeWidth="1.2" opacity="0.5" />
        <line x1="15" y1="10" x2="14.5" y2="18" stroke="#19140F" strokeWidth="1.2" opacity="0.5" />
      </svg>
    </div>
    <span className="font-display font-bold text-xs text-[#19140F] tracking-tight">
      funded by <span className="text-[#C53238]">chai.</span>
    </span>
  </motion.div>
);

/**
 * Animated Toast + Glowing Red Lightbulb sticker ("make something they can't scroll past.")
 */
export const ToastLightbulbSticker: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 78, className = '' }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={`sticker-cutout ${className}`}
    animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
    transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
  >
    {/* Animated steam lines */}
    <motion.path
      d="M36 22 Q32 14 38 7"
      stroke="#19140F"
      strokeWidth="2.5"
      strokeLinecap="round"
      animate={{ opacity: [0.45, 1, 0.45], y: [0, -3, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
    />
    <motion.path
      d="M50 20 Q54 11 49 4"
      stroke="#C53238"
      strokeWidth="2.8"
      strokeLinecap="round"
      animate={{ opacity: [0.5, 1, 0.5], y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 2.2, delay: 0.3 }}
    />
    <motion.path
      d="M64 22 Q68 14 62 7"
      stroke="#19140F"
      strokeWidth="2.5"
      strokeLinecap="round"
      animate={{ opacity: [0.45, 1, 0.45], y: [0, -3, 0] }}
      transition={{ repeat: Infinity, duration: 2.1, delay: 0.6 }}
    />

    {/* Toast Bread Silhouette */}
    <path
      d="M22 44 C16 36, 22 25, 34 26 H66 C78 25, 84 36, 78 44 V82 C78 88, 74 91, 68 91 H32 C26 91, 22 88, 22 82 V44 Z"
      fill="#FDF4E3"
      stroke="#19140F"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M28 45 C24 39, 28 32, 36 32 H64 C72 32, 76 39, 72 45 V79 C72 83, 70 85, 66 85 H34 C30 85, 28 83, 28 79 V45 Z"
      fill="#D88482"
      opacity="0.35"
    />

    {/* Glowing Red Lightbulb inside Toast */}
    <motion.g
      animate={{ scale: [1, 1.07, 1] }}
      transition={{ repeat: Infinity, duration: 1.8 }}
      style={{ originX: '50px', originY: '56px' }}
    >
      <path
        d="M50 38 C40 38, 35 46, 38 54 C40 59, 43 62, 43 66 H57 C57 62, 60 59, 62 54 C65 46, 60 38, 50 38 Z"
        fill="#C53238"
        stroke="#19140F"
        strokeWidth="2.8"
      />
      <rect x="44" y="68" width="12" height="4" rx="2" fill="#19140F" />
      <rect x="46" y="74" width="8" height="3.5" rx="1.75" fill="#C53238" stroke="#19140F" strokeWidth="1.5" />
      <path d="M43 45 C42 48, 42 50, 44 52" stroke="#FDF4E3" strokeWidth="2.2" strokeLinecap="round" />
    </motion.g>
  </motion.svg>
);

/**
 * Animated "upStart: build. iterate. scale." loop-the-loop rocket sticker.
 */
export const UpstartLoopSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <motion.div
    whileHover={{ scale: 1.04 }}
    className={`inline-flex items-center gap-3 bg-[#FDF4E3] border-2 border-[#19140F] shadow-[3px_3px_0px_#19140F] rounded-2xl px-4 py-2 select-none ${className}`}
  >
    <div className="flex items-center gap-2 text-xs font-display font-bold text-[#19140F]">
      <span>build.</span>
      <span className="text-[#C53238]">•••</span>
      <span className="px-2 py-0.5 rounded-full border border-[#19140F] bg-[#D88482]/30">iterate.</span>
      <span className="text-[#C53238]">•••</span>
      <span className="text-[#C53238]">scale.</span>
    </div>
    <motion.div
      animate={{ x: [0, 4, 0], y: [0, -4, 0], rotate: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
      className="text-[#19140F]"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M14 4 C18 4, 20 6, 20 10 C20 13, 15 17, 11 19 L5 13 C7 9, 11 4, 14 4 Z"
          fill="#C53238"
          stroke="#19140F"
          strokeWidth="2"
        />
        <circle cx="14.5" cy="9.5" r="2" fill="#FDF4E3" stroke="#19140F" strokeWidth="1.5" />
      </svg>
    </motion.div>
  </motion.div>
);

/**
 * Ambient flying Jam Jar bottles that gently glide across the background.
 */
export const FlyingJamBottlesLayer: React.FC<{ boost?: boolean }> = ({ boost = false }) => {
  const flyers = [
    { id: 1, top: '12%', duration: boost ? 9 : 18, delay: 0, size: 46, scale: 0.9 },
    { id: 2, top: '72%', duration: boost ? 11 : 22, delay: 4, size: 38, scale: 0.8 },
    { id: 3, top: '38%', duration: boost ? 13 : 26, delay: 9, size: 34, scale: 0.75 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {flyers.map((f, idx) => (
        <motion.div
          key={f.id}
          initial={{ x: '-12vw', y: 0, rotate: -12 }}
          animate={{
            x: '112vw',
            y: [0, -28, 18, -22, 0],
            rotate: [-10, 10, -8, 12, -10],
          }}
          transition={{
            x: { repeat: Infinity, duration: f.duration, delay: f.delay, ease: 'linear' },
            y: { repeat: Infinity, duration: 4.5 + idx, ease: 'easeInOut' },
            rotate: { repeat: Infinity, duration: 3.5 + idx, ease: 'easeInOut' },
          }}
          style={{ top: f.top }}
          className="absolute opacity-20"
        >
          <JamJarMascot size={f.size} variant="winged" showShadow={false} />
        </motion.div>
      ))}
    </div>
  );
};
