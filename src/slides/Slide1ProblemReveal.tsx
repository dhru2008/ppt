import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  PenTool,
  Megaphone,
  Rocket,
  Users,
  ShieldCheck,
  User,
  Zap,
} from 'lucide-react';
import {
  JamJarMascot,
  FundedByChaiSticker,
  JammieWordmarkSticker,
} from '../components/JammieStickers';
import { SoloBandwidthPieChart } from '../components/AnimatedCharts';

interface Slide1Props {
  onNext: () => void;
}

const TASKS = [
  {
    id: 'content',
    label: 'Content Creation',
    strain: 'Reels, carousels, hooks & copy daily',
    icon: PenTool,
    pos: { x: 50, y: 12 }, // percentages inside diagram container
  },
  {
    id: 'paid',
    label: 'Paid Promotions',
    strain: 'Ad creatives, ROAS & bid tweaks',
    icon: Megaphone,
    pos: { x: 86, y: 38 },
  },
  {
    id: 'campaigns',
    label: 'Campaign Execution',
    strain: 'Launches, emails & landing pages',
    icon: Rocket,
    pos: { x: 74, y: 84 },
  },
  {
    id: 'acquisition',
    label: 'Customer Acquisition',
    strain: 'Turning views into qualified signups',
    icon: Users,
    pos: { x: 26, y: 84 },
  },
  {
    id: 'brand',
    label: 'Brand Management',
    strain: 'Consistent voice, DMs & community',
    icon: ShieldCheck,
    pos: { x: 14, y: 38 },
  },
];

export const Slide1ProblemReveal: React.FC<Slide1Props> = ({ onNext }) => {
  const [activeTask, setActiveTask] = useState<string | null>('content');
  const [solved, setSolved] = useState(false);

  const focusedTask = TASKS.find((t) => t.id === activeTask);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-[#C53238] animate-pulse" />
            Slide 01 • The Solo Bottleneck
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-[42px] leading-[1.05] tracking-tight text-[#19140F]">
            ONE PERSON. <span className="text-[#C53238]">TOO MANY TASKS.</span> TOO LITTLE TIME.
          </h1>
        </div>
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <FundedByChaiSticker />
          <JammieWordmarkSticker size="sm" />
        </div>
      </div>

      {/* Center Stage: Chaos Diagram (Left) + Narrative & Pie Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto py-2">
        {/* Interactive Chaos Diagram */}
        <div className="lg:col-span-7 jammie-card p-4 relative h-[360px] md:h-[395px] overflow-hidden bg-[#FDF4E3]">
          <div className="absolute top-3 left-4 z-20 flex items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#19140F] bg-[#D88482]/25">
              {solved ? 'Jammie Active — Strain Absorbed' : 'Hover or Click Any Task Node'}
            </span>
          </div>

          {/* Animated SVG Tension Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {TASKS.map((t, i) => {
              const isHighlighted = activeTask === t.id;
              return (
                <g key={t.id}>
                  <motion.line
                    x1="50"
                    y1="52"
                    x2={t.pos.x}
                    y2={t.pos.y}
                    stroke={solved ? '#D88482' : isHighlighted ? '#C53238' : '#19140F'}
                    strokeWidth={isHighlighted ? '0.9' : '0.45'}
                    strokeDasharray={solved ? '1.8 1.8' : '2 1.4'}
                    animate={{
                      strokeDashoffset: solved ? [0, -10] : [0, 12],
                      opacity: solved ? 0.55 : isHighlighted ? 1 : 0.4,
                    }}
                    transition={{
                      strokeDashoffset: {
                        repeat: Infinity,
                        duration: isHighlighted ? 0.9 : 1.8,
                        ease: 'linear',
                      },
                    }}
                  />
                  {/* Tension pulse dot */}
                  {!solved && (
                    <motion.circle
                      cx={t.pos.x}
                      cy={t.pos.y}
                      r={isHighlighted ? 1.2 : 0.8}
                      fill="#C53238"
                      initial={{ cx: t.pos.x, cy: t.pos.y, opacity: 0 }}
                      animate={{
                        cx: [t.pos.x, 50],
                        cy: [t.pos.y, 52],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: isHighlighted ? 1.1 : 2.1,
                        delay: i * 0.25,
                        ease: 'easeIn',
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Solo Marketer / Jammie AI Node */}
          <motion.div
            animate={
              solved
                ? { scale: [1, 1.05, 1] }
                : activeTask
                ? { x: [-1.5, 1.5, -1.5, 0] }
                : {}
            }
            transition={{
              repeat: solved ? Infinity : 0,
              duration: solved ? 2.5 : 0.35,
            }}
            style={{ left: '50%', top: '52%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <AnimatePresence mode="wait">
              {solved ? (
                <motion.div
                  key="jammie-center"
                  initial={{ scale: 0.5, rotate: -14, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <JamJarMascot size={105} variant="grin" />
                  <span className="mt-1 px-3 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] border-2 border-[#19140F] text-xs font-display font-bold shadow-[2px_2px_0px_#19140F]">
                    Jammie.AI Teammate
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="solo-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-22 h-22 rounded-full bg-[#19140F] text-[#FDF4E3] border-4 border-[#C53238] shadow-[0_0_0_6px_rgba(197,50,56,0.18)] flex flex-col items-center justify-center">
                    <User className="w-8 h-8 text-[#D88482]" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider mt-0.5">
                      Solo (1)
                    </span>
                  </div>
                  {focusedTask && (
                    <motion.div
                      key={focusedTask.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 px-2.5 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] border border-[#19140F] text-[10px] font-bold whitespace-nowrap"
                    >
                      Strain: {focusedTask.label}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 5 Floating Interactive Task Cards */}
          {TASKS.map((task, idx) => {
            const Icon = task.icon;
            const isActive = activeTask === task.id;
            return (
              <motion.button
                key={task.id}
                type="button"
                onMouseEnter={() => setActiveTask(task.id)}
                onClick={() => setActiveTask(task.id)}
                style={{ left: `${task.pos.x}%`, top: `${task.pos.y}%` }}
                animate={{
                  y: [0, idx % 2 === 0 ? -4 : 4, 0],
                }}
                transition={{
                  y: { repeat: Infinity, duration: 2.8 + idx * 0.3, ease: 'easeInOut' },
                }}
                whileHover={{ scale: 1.07 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer px-3 py-2 rounded-xl border-2 border-[#19140F] transition-colors text-left min-w-[148px] max-w-[175px] ${
                  solved
                    ? 'bg-[#FDF4E3] shadow-[3px_3px_0px_#D88482]'
                    : isActive
                    ? 'bg-[#C53238] text-[#FDF4E3] shadow-[4px_4px_0px_#19140F]'
                    : 'bg-[#FDF4E3] text-[#19140F] shadow-[3px_3px_0px_#19140F] hover:bg-[#D88482]/25'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-lg border border-[#19140F] flex items-center justify-center shrink-0 ${
                      solved
                        ? 'bg-[#D88482]/35 text-[#C53238]'
                        : isActive
                        ? 'bg-[#FDF4E3] text-[#C53238]'
                        : 'bg-[#D88482]/30 text-[#19140F]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-display font-bold text-xs leading-tight">
                    {task.label}
                  </span>
                </div>
                {isActive && !solved && (
                  <p className="text-[10px] leading-tight mt-1 opacity-95 font-medium">
                    {task.strain}
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right Column: Problem Statement + Animated Pie Chart + Solution Reveal */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          {/* Framed Problem Statement */}
          <div className="jammie-card-sm p-4 bg-[#D88482]/20">
            <p className="text-sm md:text-[15px] font-medium leading-snug text-[#19140F]">
              &ldquo;Solo marketers are forced to run an entire marketing department
              single-handedly. Too many tasks, too little time—managing it all alone is
              impossible to sustain.&rdquo;
            </p>
          </div>

          {/* Animated Bandwidth Pie Chart */}
          <SoloBandwidthPieChart solved={solved} />

          {/* Interactive Solution Reveal Card / Trigger */}
          <AnimatePresence mode="wait">
            {!solved ? (
              <motion.button
                key="reveal-btn"
                type="button"
                onClick={() => setSolved(true)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="jammie-btn w-full py-3.5 px-5 rounded-2xl bg-[#C53238] text-[#FDF4E3] flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-display font-bold text-lg">
                    Reveal Our Solution
                  </span>
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider bg-[#19140F] px-2.5 py-1 rounded-full">
                  Click Me
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="solution-box"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="jammie-card-red p-4 relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 fill-[#FDF4E3]" />
                    <span className="font-display font-bold text-sm uppercase tracking-wider">
                      OUR SOLUTION: JAMMIE.AI
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSolved(false)}
                    className="text-[11px] font-bold underline opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
                <p className="text-sm font-medium leading-snug text-[#FDF4E3]">
                  &ldquo;Your built-in AI marketing teammate that takes over the heavy lifting
                  of everyday marketing.&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Transition Hook CTA -> Slide 2 */}
      <div className="jammie-card-dark px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs md:text-sm font-medium text-[#FDF4E3]/90">
          Building Jammie was step one. Next, we built an engine to attract{' '}
          <span className="text-[#D88482] font-bold">real, relevant customers</span>—not
          vanity clicks.
        </p>
        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="jammie-btn shrink-0 px-5 py-2 rounded-xl bg-[#C53238] text-[#FDF4E3] font-display font-bold text-sm flex items-center gap-2 cursor-pointer border-[#FDF4E3]"
        >
          <span>LET&apos;S SEE HOW</span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
};
