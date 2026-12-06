import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Timer,
  UserCheck,
} from 'lucide-react';
import { JamJarMascot } from '../components/JammieStickers';

const JOURNEY_STEPS = [
  { num: '01', title: 'Enters Game', desc: 'Creator clicks in from social feed' },
  { num: '02', title: 'Juggles 5 Tasks', desc: 'Feels real solo marketing chaos' },
  { num: '03', title: 'Jammie Enters', desc: 'AI teammate steps in mid-chaos' },
  { num: '04', title: 'Automated Flow', desc: 'Watches workload clear 2x faster' },
  { num: '05', title: 'Waitlist Signup', desc: 'High-intent conversion moment' },
];

const SIM_TASKS = [
  'Content Reel',
  'Ad Budget',
  'Launch Email',
  'Lead Funnel',
  'Brand DMs',
];

export const Slide3GameInAction: React.FC = () => {
  const [boostActive, setBoostActive] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [tick, setTick] = useState(0);

  // Subtle live timer animation for the interactive split-screen simulation
  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 180);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-1.5">
            Slide 03 • Product-Led Acquisition
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl leading-tight text-[#19140F]">
            MORE THAN A GAME. <span className="text-[#C53238]">A CUSTOMER ACQUISITION TOOL.</span>
          </h1>
        </div>

        {/* 2X Jammie Boost Master Toggle */}
        <motion.button
          type="button"
          onClick={() => setBoostActive((v) => !v)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={`jammie-btn px-4 py-2.5 rounded-2xl flex items-center gap-2.5 cursor-pointer font-display font-bold text-sm ${
            boostActive
              ? 'bg-[#C53238] text-[#FDF4E3]'
              : 'bg-[#FDF4E3] text-[#19140F]'
          }`}
        >
          <Zap className={`w-4 h-4 ${boostActive ? 'fill-[#FDF4E3]' : 'text-[#C53238]'}`} />
          <span>2X JAMMIE BOOST: {boostActive ? 'ACTIVE' : 'OFF'}</span>
        </motion.button>
      </div>

      {/* 5-Step Interactive Journey Flow */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 items-stretch">
        {JOURNEY_STEPS.map((step, i) => {
          const isCurrent = activeStep === i;
          return (
            <div key={step.num} className="relative flex items-center">
              <motion.button
                type="button"
                onClick={() => {
                  setActiveStep(i);
                  if (i >= 2) setBoostActive(true);
                  else setBoostActive(false);
                }}
                whileHover={{ y: -3 }}
                className={`w-full h-full text-left p-3 rounded-2xl border-2 border-[#19140F] transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#C53238] text-[#FDF4E3] shadow-[4px_4px_0px_#19140F]'
                    : 'bg-[#FDF4E3] text-[#19140F] shadow-[3px_3px_0px_#19140F] hover:bg-[#D88482]/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-display font-bold text-xs tabular-nums px-2 py-0.5 rounded-full border border-[#19140F] ${
                      isCurrent
                        ? 'bg-[#FDF4E3] text-[#C53238]'
                        : 'bg-[#D88482]/35 text-[#19140F]'
                    }`}
                  >
                    {step.num}
                  </span>
                  {i < JOURNEY_STEPS.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 3, 0] }}
                      transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.2 }}
                      className="hidden md:block"
                    >
                      <ArrowRight className="w-3.5 h-3.5 opacity-75" />
                    </motion.div>
                  )}
                </div>
                <div className="font-display font-bold text-sm leading-tight">
                  {step.title}
                </div>
                <div
                  className={`text-[11px] leading-tight mt-0.5 ${
                    isCurrent ? 'text-[#FDF4E3]/90' : 'text-[#19140F]/75'
                  }`}
                >
                  {step.desc}
                </div>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Interactive Before / After Split-Screen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-auto">
        {/* LEFT: Without Jammie */}
        <motion.div
          animate={{ opacity: boostActive ? 0.65 : 1, scale: boostActive ? 0.985 : 1 }}
          className="jammie-card p-4 bg-[#FDF4E3] relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#C53238]" />
              <h3 className="font-display font-bold text-lg text-[#19140F]">
                Without Jammie (Solo Chaos)
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] text-[11px] font-bold border border-[#19140F]">
              5 Timers At Once
            </span>
          </div>

          <div className="space-y-2">
            {SIM_TASKS.map((t, idx) => {
              const secLeft = Math.max(1, 9 - ((tick + idx * 3) % 9));
              return (
                <div
                  key={t}
                  className="flex items-center justify-between px-3 py-2 rounded-xl border-2 border-[#19140F] bg-[#D88482]/20"
                >
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 text-[#C53238] animate-pulse" />
                    <span className="font-bold text-xs text-[#19140F]">{t}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 rounded-full bg-[#19140F]/15 overflow-hidden border border-[#19140F]">
                      <motion.div
                        className="h-full bg-[#C53238]"
                        animate={{ width: `${(secLeft / 9) * 100}%` }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                    <span className="font-display font-bold text-xs tabular-nums text-[#C53238] w-7 text-right">
                      0{secLeft}s
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT: With Jammie (2X Boost Active) */}
        <motion.div
          animate={{
            scale: boostActive ? 1.015 : 0.99,
          }}
          className={`jammie-card p-4 relative overflow-hidden transition-colors ${
            boostActive ? 'bg-[#19140F] text-[#FDF4E3]' : 'bg-[#D88482]/20 text-[#19140F]'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <JamJarMascot size={36} variant="winged" showShadow={false} />
              <h3 className="font-display font-bold text-lg">
                With Jammie (2X Boost)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setBoostActive(true)}
              className="px-2.5 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] text-[11px] font-bold border border-[#FDF4E3]/40 cursor-pointer"
            >
              {boostActive ? 'AI Co-Pilot Clearing' : 'Activate Boost'}
            </button>
          </div>

          <div className="space-y-2">
            {SIM_TASKS.map((t, idx) => (
              <motion.div
                key={t}
                animate={boostActive ? { x: [0, 3, 0] } : {}}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className={`flex items-center justify-between px-3 py-2 rounded-xl border-2 ${
                  boostActive
                    ? 'border-[#D88482] bg-[#FDF4E3]/10'
                    : 'border-[#19140F] bg-[#FDF4E3]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      boostActive ? 'text-[#D88482]' : 'text-[#19140F]/50'
                    }`}
                  />
                  <span className="font-bold text-xs">{t}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 rounded-full bg-[#FDF4E3]/20 overflow-hidden border border-[#19140F]">
                    <motion.div
                      className="h-full bg-[#D88482]"
                      animate={{ width: boostActive ? '100%' : '35%' }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                    />
                  </div>
                  <span className="font-display font-bold text-[11px] text-[#D88482] w-12 text-right">
                    {boostActive ? 'CLEARED' : 'READY'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Takeaway Bar */}
      <div className="flex items-center justify-between px-4 py-2 rounded-2xl border-2 border-[#19140F] bg-[#FDF4E3] text-xs font-bold">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-[#C53238]" />
          <span>
            Players don&apos;t read a pitch—they{' '}
            <span className="text-[#C53238]">feel the problem</span> and{' '}
            <span className="text-[#C53238]">experience Jammie</span> before converting.
          </span>
        </div>
        <span className="hidden sm:inline text-[#19140F]/70">
          Click any journey step or toggle 2X Boost
        </span>
      </div>
    </div>
  );
};
