import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Clock,
  TrendingDown,
  AlertOctagon,
} from 'lucide-react';
import { RunningSurveyWidget } from '../components/AnimatedCharts';

const FLOW_CHAIN = [
  'LIMITED DEV CAPACITY',
  'INITIAL GAME EXPERIENCE',
  'USER ATTENTION CHALLENGE',
  'RETENTION BECOMES CRITICAL',
];

const PAIN_POINTS = [
  {
    id: 'tech',
    title: 'Technical Limitations',
    desc: 'Current build has clear headroom for performance, polish, and smoother mechanics.',
    icon: Cpu,
  },
  {
    id: 'attention',
    title: 'Short Attention Spans',
    desc: "Fast-scrolling users drop off quickly if pacing doesn't hook them immediately.",
    icon: Clock,
  },
  {
    id: 'retention',
    title: 'Retention Gap',
    desc: 'Getting a click to start is easy; keeping players engaged until the Jammie reveal and waitlist CTA is the real battle.',
    icon: TrendingDown,
  },
];

export const Slide7Challenges: React.FC = () => {
  const [selectedPain, setSelectedPain] = useState<string>('retention');

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C53238]/15 border-2 border-[#C53238] text-[#C53238] text-xs font-extrabold uppercase tracking-wider mb-2">
          <AlertOctagon className="w-3.5 h-3.5" />
          Slide 07 • Honest Learnings
        </div>
        <h1 className="font-display font-bold text-3xl md:text-4xl leading-tight text-[#19140F]">
          BUILDING THE GAME WAS <span className="text-[#C53238]">JUST THE FIRST STEP.</span>
        </h1>
      </div>

      {/* Diagnostic Flow Diagram */}
      <div className="jammie-card-dark p-3.5 flex flex-wrap items-center justify-between gap-2">
        {FLOW_CHAIN.map((node, i) => (
          <React.Fragment key={node}>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`px-3 py-2 rounded-xl border text-xs font-display font-bold tracking-wide flex-1 text-center min-w-[160px] ${
                i === FLOW_CHAIN.length - 1
                  ? 'bg-[#C53238] text-[#FDF4E3] border-[#FDF4E3]'
                  : 'bg-[#FDF4E3]/10 text-[#FDF4E3] border-[#D88482]/40'
              }`}
            >
              {node}
            </motion.div>
            {i < FLOW_CHAIN.length - 1 && (
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.3, delay: i * 0.2 }}
                className="hidden lg:block"
              >
                <ArrowRight className="w-4 h-4 text-[#D88482]" />
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* 3 Connected Pain-Point Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto py-2">
        {PAIN_POINTS.map((pain, idx) => {
          const Icon = pain.icon;
          const isSelected = selectedPain === pain.id;
          return (
            <motion.button
              key={pain.id}
              type="button"
              onClick={() => setSelectedPain(pain.id)}
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`text-left p-5 rounded-2xl border-2 border-[#19140F] transition-colors cursor-pointer flex flex-col justify-between min-h-[190px] ${
                isSelected
                  ? 'bg-[#C53238] text-[#FDF4E3] shadow-[5px_5px_0px_#19140F]'
                  : 'bg-[#FDF4E3] text-[#19140F] shadow-[4px_4px_0px_#C53238]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl border-2 border-[#19140F] flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#FDF4E3] text-[#C53238]'
                      : 'bg-[#C53238]/15 text-[#C53238]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                    isSelected
                      ? 'border-[#FDF4E3]/40 bg-[#19140F] text-[#FDF4E3]'
                      : 'border-[#C53238] text-[#C53238]'
                  }`}
                >
                  Learning 0{idx + 1}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl mb-1.5">
                  {pain.title}
                </h3>
                <p
                  className={`text-sm font-medium leading-snug ${
                    isSelected ? 'text-[#FDF4E3]/95' : 'text-[#19140F]/80'
                  }`}
                >
                  {pain.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Interactive Running Survey Widget */}
      <RunningSurveyWidget title="Live Running Survey • Where Should We Double Down First?" />
    </div>
  );
};
