import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Lightbulb,
  ClipboardCheck,
  Send,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { JamJarMascot } from '../components/JammieStickers';

const STAGES = [
  {
    num: '01',
    title: 'PLAYED',
    desc: 'Experienced our Creator Chase game firsthand.',
    icon: Gamepad2,
  },
  {
    num: '02',
    title: 'REALISED',
    desc: 'Immediately saw how Jammie solves his daily marketing bottleneck.',
    icon: Lightbulb,
  },
  {
    num: '03',
    title: 'JOINED',
    desc: 'Signed up for the Jammie waitlist.',
    icon: ClipboardCheck,
  },
  {
    num: '04',
    title: 'SHARED',
    desc: 'Sent the game link directly to fellow creator friends.',
    icon: Send,
  },
];

export const Slide5Validation: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-2">
            Slide 05 • Real User Validation
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight text-[#19140F]">
            FROM PLAYING THE GAME TO <span className="text-[#C53238]">JOINING THE WAITLIST!</span>
          </h1>
        </div>
      </div>

      {/* Real-World Context Banner */}
      <div className="jammie-card-sm p-4 bg-[#D88482]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#C53238] text-[#FDF4E3] border-2 border-[#19140F] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C53238]">
              Real-World Hometown Validation
            </div>
            <p className="text-sm md:text-base font-semibold text-[#19140F]">
              Shared the game with an independent creator in our hometown managing
              content and marketing solo.
            </p>
          </div>
        </div>
        <span className="shrink-0 px-3 py-1 rounded-full bg-[#FDF4E3] border-2 border-[#19140F] text-xs font-display font-bold">
          100% Organic Arc
        </span>
      </div>

      {/* 4-Stage Horizontal Journey Timeline with Flying Jam Jar Runner */}
      <div className="relative my-auto py-4">
        {/* Progress Track */}
        <div className="hidden md:block absolute top-11 left-[10%] right-[10%] h-2 rounded-full bg-[#19140F]/15 border border-[#19140F] overflow-hidden z-0">
          <motion.div
            className="h-full bg-[#C53238]"
            animate={{ width: `${(activeStage / 3) * 100}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          />
        </div>

        {/* Flying Jam Jar traveling along timeline */}
        <motion.div
          className="hidden md:block absolute -top-2 z-30 pointer-events-none"
          animate={{ left: `${10 + (activeStage / 3) * 74}%` }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <JamJarMascot size={46} variant="winged" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 relative z-10 pt-4">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStage;
            const isReached = idx <= activeStage;

            return (
              <motion.button
                key={stage.num}
                type="button"
                onClick={() => setActiveStage(idx)}
                whileHover={{ y: -5 }}
                className={`text-left p-5 rounded-2xl border-2 border-[#19140F] transition-colors cursor-pointer flex flex-col justify-between min-h-[195px] ${
                  isActive
                    ? 'bg-[#C53238] text-[#FDF4E3] shadow-[5px_5px_0px_#19140F]'
                    : isReached
                    ? 'bg-[#FDF4E3] text-[#19140F] shadow-[4px_4px_0px_#C53238]'
                    : 'bg-[#FDF4E3] text-[#19140F] shadow-[4px_4px_0px_#19140F] hover:bg-[#D88482]/15'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-11 h-11 rounded-2xl border-2 border-[#19140F] flex items-center justify-center ${
                      isActive
                        ? 'bg-[#FDF4E3] text-[#C53238]'
                        : 'bg-[#D88482]/30 text-[#19140F]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`font-display font-bold text-lg tabular-nums ${
                      isActive ? 'text-[#FDF4E3]/90' : 'text-[#C53238]'
                    }`}
                  >
                    {stage.num}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl tracking-wide mb-1.5">
                    {stage.title}
                  </h3>
                  <p
                    className={`text-sm font-medium leading-snug ${
                      isActive ? 'text-[#FDF4E3]/95' : 'text-[#19140F]/80'
                    }`}
                  >
                    {stage.desc}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Key Takeaway Callout */}
      <div className="jammie-card-dark p-4 md:p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#D88482] shrink-0" />
          <p className="font-display font-semibold text-base md:text-lg text-[#FDF4E3]">
            &ldquo;An interactive game turned a creator&apos;s real everyday struggle into an
            organic discovery of Jammie.&rdquo;
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveStage((s) => (s + 1) % 4)}
          className="jammie-btn shrink-0 px-4 py-2 rounded-xl bg-[#C53238] text-[#FDF4E3] border-[#FDF4E3] font-display font-bold text-xs cursor-pointer"
        >
          Step Timeline →
        </button>
      </div>
    </div>
  );
};
