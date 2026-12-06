import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface PieChartProps {
  solved: boolean;
}

const SOLO_SLICES = [
  { label: 'Content', pct: 20, color: '#C53238' },
  { label: 'Paid Ads', pct: 20, color: '#B92D34' },
  { label: 'Campaigns', pct: 20, color: '#D88482' },
  { label: 'Acquisition', pct: 20, color: '#19140F' },
  { label: 'Brand', pct: 20, color: '#E6A5A3' },
];

/**
 * Animated SVG Donut / Pie Chart illustrating the 5-way split of a solo
 * marketer's bandwidth vs. Jammie.AI handling the operational load.
 */
export const SoloBandwidthPieChart: React.FC<PieChartProps> = ({ solved }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const slices = solved
    ? [
        { label: 'Jammie AI Ops', pct: 80, color: '#C53238' },
        { label: 'Creator Strategy', pct: 20, color: '#19140F' },
      ]
    : SOLO_SLICES;

  let cumulativePct = 0;

  return (
    <div className="jammie-card-sm p-3.5 flex items-center gap-4 bg-[#FDF4E3]">
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#19140F"
            strokeWidth="22"
            opacity="0.1"
          />
          {slices.map((slice, i) => {
            const dashLength = (slice.pct / 100) * circumference;
            const dashOffset = -(cumulativePct / 100) * circumference;
            cumulativePct += slice.pct;

            return (
              <motion.circle
                key={`${solved ? 'solved' : 'solo'}-${slice.label}`}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth="20"
                strokeDasharray={`${Math.max(dashLength - 2.5, 0)} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={{
                  strokeDasharray: `${Math.max(dashLength - 2.5, 0)} ${circumference}`,
                }}
                transition={{ duration: 0.75, delay: i * 0.08, ease: 'easeOut' }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span
            key={solved ? '80' : '20'}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-display font-bold text-2xl text-[#C53238] tabular-nums leading-none"
          >
            {solved ? '80%' : '20%'}
          </motion.span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#19140F]/80 mt-0.5">
            {solved ? 'Automated' : 'Per Hat'}
          </span>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C53238] mb-1.5">
          {solved ? 'With Jammie.AI Active' : 'Bandwidth Split (5 Hats)'}
        </div>
        <div className="space-y-1">
          {slices.map((s) => (
            <div key={s.label} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 truncate">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-[#19140F] shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className="font-semibold text-[#19140F] truncate">{s.label}</span>
              </div>
              <span className="font-bold tabular-nums text-[#19140F]/80 ml-2">{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

/**
 * Interactive Running Survey ("Live Creator Bottleneck Pulse") for live pitch engagement.
 */
export const RunningSurveyWidget: React.FC<{ title?: string }> = ({
  title = 'Live Pitch Poll: Biggest Solo Bottleneck?',
}) => {
  const [options, setOptions] = useState<PollOption[]>([
    { id: 'content', label: 'Daily Content', votes: 6 },
    { id: 'ads', label: 'Paid Promotions', votes: 4 },
    { id: 'leads', label: 'Acquisition', votes: 7 },
    { id: 'all', label: 'All 5 at Once!', votes: 9 },
  ]);
  const [lastVoted, setLastVoted] = useState<string | null>(null);

  const totalVotes = options.reduce((acc, o) => acc + o.votes, 0);

  const handleVote = (id: string) => {
    setLastVoted(id);
    setOptions((prev) =>
      prev.map((o) => (o.id === id ? { ...o, votes: o.votes + 1 } : o))
    );
  };

  return (
    <div className="jammie-card-sm p-3.5 bg-[#FDF4E3]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C53238] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C53238]" />
          </span>
          <span className="font-display font-bold text-xs uppercase tracking-wide text-[#19140F]">
            {title}
          </span>
        </div>
        <span className="text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-full bg-[#D88482]/30 border border-[#19140F]">
          {totalVotes} taps
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {options.map((opt) => {
          const pct = Math.round((opt.votes / totalVotes) * 100);
          const isPicked = lastVoted === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => handleVote(opt.id)}
              className={`relative overflow-hidden text-left px-2.5 py-1.5 rounded-xl border-2 border-[#19140F] transition-transform active:scale-95 cursor-pointer ${
                isPicked ? 'bg-[#D88482]/25' : 'bg-[#FDF4E3] hover:bg-[#D88482]/15'
              }`}
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#C53238]/20 pointer-events-none"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              />
              <div className="relative z-10 flex items-center justify-between text-xs font-bold">
                <span className="truncate">{opt.label}</span>
                <span className="tabular-nums text-[#C53238] ml-1">{pct}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
