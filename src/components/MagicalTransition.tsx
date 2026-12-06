import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JamJarMascot } from './JammieStickers';

interface MagicalSlideStageProps {
  slideKey: number;
  direction: number;
  children: React.ReactNode;
}

const transitionVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 90 : -90,
    scale: 0.94,
    opacity: 0,
    rotateY: direction >= 0 ? 7 : -7,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    rotateY: 0,
    transition: {
      type: 'spring',
      stiffness: 240,
      damping: 24,
      mass: 0.9,
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -90 : 90,
    scale: 0.95,
    opacity: 0,
    rotateY: direction >= 0 ? -6 : 6,
    transition: {
      duration: 0.24,
      ease: 'easeInOut',
    },
  }),
};

/**
 * Wraps each slide with a magical 3D spring portal transition plus a burst
 * of flying Jam Jar bottles swooshing across on every slide change.
 */
export const MagicalSlideStage: React.FC<MagicalSlideStageProps> = ({
  slideKey,
  direction,
  children,
}) => {
  const forward = direction >= 0;

  return (
    <div className="relative w-full h-full overflow-hidden perspective-[1400px]">
      {/* Magical Flying Jam Jar Burst on every slide change */}
      <AnimatePresence>
        <motion.div
          key={`magic-burst-${slideKey}`}
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.95, delay: 0.15 }}
        >
          {/* Radial Jam Sparkle Flash */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0.55 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border-4 border-[#C53238]/50 bg-[#D88482]/15"
          />

          {/* 3 Flying Jam Bottles arcing across the slide change */}
          {[
            { top: '18%', delay: 0, size: 58, arc: -45 },
            { top: '48%', delay: 0.06, size: 72, arc: 35 },
            { top: '74%', delay: 0.12, size: 52, arc: -25 },
          ].map((jar, i) => (
            <motion.div
              key={i}
              initial={{
                x: forward ? '-12vw' : '112vw',
                y: 0,
                rotate: forward ? -18 : 18,
                scale: 0.75,
              }}
              animate={{
                x: forward ? '114vw' : '-14vw',
                y: [0, jar.arc, 0],
                rotate: forward ? [-16, 12, -8] : [16, -12, 8],
                scale: [0.85, 1.15, 0.85],
              }}
              transition={{
                duration: 0.85,
                delay: jar.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ top: jar.top }}
              className="absolute"
            >
              <div className="relative flex items-center">
                <motion.div
                  className="w-16 h-1.5 rounded-full bg-[#C53238]/60 mr-1"
                  style={{ order: forward ? 0 : 2 }}
                />
                <JamJarMascot size={jar.size} variant="winged" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Main Slide Content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slideKey}
          custom={direction}
          variants={transitionVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="w-full h-full flex items-center justify-center"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
