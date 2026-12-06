import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Flame, Rocket, Sparkles } from 'lucide-react';
import {
  JamJarMascot,
  JammieWordmarkSticker,
  UpstartLoopSticker,
  FundedByChaiSticker,
} from '../components/JammieStickers';

const PHASES = [
  {
    phase: 'PHASE 1',
    title: 'OPTIMISE',
    desc: 'Boost game performance, refine UI polish, and eliminate early friction.',
    icon: Wrench,
  },
  {
    phase: 'PHASE 2',
    title: 'ENGAGE',
    desc: 'Upgrade interactive mechanics and pacing so more players complete the full arc.',
    icon: Flame,
  },
  {
    phase: 'PHASE 3',
    title: 'SCALE',
    desc: 'Deepen the referral loop, streamline waitlist conversion, and continuously A/B test.',
    icon: Rocket,
  },
];

export const Slide8Roadmap: React.FC = () => {
  const [activePhase, setActivePhase] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between relative">
      {/* Header + Buildathon Stickers */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-2">
            Slide 08 • The Road Ahead
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-[44px] leading-tight text-[#19140F]">
            BUILD. LEARN. IMPROVE. <span className="text-[#C53238]">SCALE.</span>
          </h1>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <UpstartLoopSticker />
          <FundedByChaiSticker />
        </div>
      </div>

      {/* 3-Phase Interactive Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto py-2">
        {PHASES.map((item, idx) => {
          const Icon = item.icon;
          const isCurrent = activePhase === idx;
          return (
            <motion.button
              key={item.phase}
              type="button"
              onClick={() => setActivePhase(idx)}
              whileHover={{ y: -6 }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`text-left p-5 rounded-2xl border-2 border-[#19140F] transition-colors cursor-pointer flex flex-col justify-between min-h-[185px] ${
                isCurrent
                  ? 'bg-[#C53238] text-[#FDF4E3] shadow-[5px_5px_0px_#19140F]'
                  : 'bg-[#FDF4E3] text-[#19140F] shadow-[4px_4px_0px_#19140F] hover:bg-[#D88482]/20'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`px-3 py-0.5 rounded-full border border-[#19140F] font-display font-bold text-xs ${
                    isCurrent
                      ? 'bg-[#FDF4E3] text-[#C53238]'
                      : 'bg-[#D88482]/35 text-[#19140F]'
                  }`}
                >
                  {item.phase}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl border-2 border-[#19140F] flex items-center justify-center ${
                    isCurrent
                      ? 'bg-[#FDF4E3] text-[#C53238]'
                      : 'bg-[#D88482]/25 text-[#19140F]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl mb-1">{item.title}</h3>
                <p
                  className={`text-sm font-medium leading-snug ${
                    isCurrent ? 'text-[#FDF4E3]/95' : 'text-[#19140F]/80'
                  }`}
                >
                  {item.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Closing Statement & Grand Brand Lockup */}
      <div className="jammie-card-dark p-5 md:p-6 relative overflow-hidden">
        {/* Celebration Flying Jam Bottles when CTA is clicked */}
        {celebrating && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[0, 1, 2, 3, 4].map((n) => (
              <motion.div
                key={n}
                initial={{ y: 120, x: `${15 + n * 18}%`, opacity: 1, scale: 0.7 }}
                animate={{ y: -140, rotate: [-15, 20, -10], opacity: 0, scale: 1.15 }}
                transition={{ duration: 1.4, delay: n * 0.09, ease: 'easeOut' }}
                onAnimationComplete={() => n === 4 && setCelebrating(false)}
                className="absolute bottom-0"
              >
                <JamJarMascot size={48} variant="winged" showShadow={false} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [-3, 3, -3], y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 3.2 }}
              className="shrink-0"
            >
              <JamJarMascot size={84} variant="chaos" />
            </motion.div>
            <div>
              <p className="font-display font-bold text-lg md:text-xl text-[#FDF4E3] leading-snug max-w-xl">
                &ldquo;WE DIDN&apos;T JUST BUILD A GAME. WE BUILT A WAY TO MAKE PEOPLE
                DISCOVER JAMMIE.&rdquo;
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#D88482] font-bold">
                <span>THE NEXT BET • BUILDATHON 2026 • TEAM 10</span>
                <span>•</span>
                <span>jammie does the boring bits, you bring the madness :)</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2.5 shrink-0">
            <JammieWordmarkSticker size="md" />
            <motion.button
              type="button"
              onClick={() => setCelebrating(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="jammie-btn px-5 py-2.5 rounded-2xl bg-[#C53238] text-[#FDF4E3] border-[#FDF4E3] font-display font-bold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>DISCOVER JAMMIE. JOIN THE MOVEMENT.</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
