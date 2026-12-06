import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  AlertCircle,
  Bot,
  Share2,
  Rocket,
  Gift,
  ArrowRight,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { JamJarMascot } from '../components/JammieStickers';

const LOOP_STAGES = [
  { id: 1, label: 'Creator plays the game', icon: Gamepad2, angle: -90 },
  { id: 2, label: 'Experiences the solo struggle', icon: AlertCircle, angle: -18 },
  { id: 3, label: 'Discovers Jammie', icon: Bot, angle: 54 },
  { id: 4, label: 'Shares the game with peers', icon: Share2, angle: 126, highlight: true },
  { id: 5, label: 'New relevant creators join & play', icon: Rocket, angle: 198 },
];

const FORMULA_STRIP = [
  'GAME ENGAGEMENT',
  'DISCOVERY',
  'REFERRALS',
  'WAITLIST SIGNUPS',
  'NEW PLAYERS',
];

export const Slide4ViralLoop: React.FC = () => {
  const [activeStage, setActiveStage] = useState(4);
  const [referrals, setReferrals] = useState(6);

  const unlocked = referrals >= 10;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-1.5">
            Slide 04 • The Viral Growth Loop
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl leading-tight text-[#19140F]">
            PLAY. FAIL. <span className="text-[#C53238]">DISCOVER.</span> SHARE. REPEAT.
          </h1>
        </div>
        <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FDF4E3] border-2 border-[#19140F] shadow-[2px_2px_0px_#19140F] text-xs font-bold">
          The loop repeats with every new player
        </span>
      </div>

      {/* Main Content: Animated Circular Loop (Left) + Referral Mechanic Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto py-1">
        {/* Left: Live Animated Circular Flowchart */}
        <div className="lg:col-span-7 jammie-card p-4 bg-[#FDF4E3] relative h-[360px] md:h-[385px] flex items-center justify-center overflow-hidden">
          {/* Animated Orbit Ring SVG */}
          <svg
            viewBox="0 0 400 340"
            className="w-full h-full max-w-[440px] pointer-events-none"
          >
            <circle
              cx="200"
              cy="170"
              r="116"
              fill="none"
              stroke="#19140F"
              strokeWidth="3"
              strokeDasharray="8 8"
              opacity="0.25"
            />
            <motion.circle
              cx="200"
              cy="170"
              r="116"
              fill="none"
              stroke="#C53238"
              strokeWidth="4"
              strokeDasharray="70 660"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -730] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: 'linear' }}
            />
          </svg>

          {/* Center Flying Jam Bottle Mascot */}
          <motion.div
            animate={{ y: [-4, 4, -4], rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute flex flex-col items-center justify-center text-center"
          >
            <JamJarMascot size={82} variant="grin" />
            <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#19140F] text-[#FDF4E3] text-[10px] font-display font-bold">
              Compounding Loop
            </span>
          </motion.div>

          {/* 5 Circular Stage Nodes */}
          {LOOP_STAGES.map((stage) => {
            const Icon = stage.icon;
            const rad = (stage.angle * Math.PI) / 180;
            const rx = 36; // percentage radius X
            const ry = 37; // percentage radius Y
            const left = 50 + rx * Math.cos(rad);
            const top = 50 + ry * Math.sin(rad);
            const isSelected = activeStage === stage.id;

            return (
              <motion.button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                style={{ left: `${left}%`, top: `${top}%` }}
                whileHover={{ scale: 1.07 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer px-3 py-2 rounded-2xl border-2 border-[#19140F] flex items-center gap-2 max-w-[185px] text-left transition-colors ${
                  isSelected
                    ? 'bg-[#C53238] text-[#FDF4E3] shadow-[4px_4px_0px_#19140F]'
                    : stage.highlight
                    ? 'bg-[#D88482]/45 text-[#19140F] shadow-[3px_3px_0px_#19140F]'
                    : 'bg-[#FDF4E3] text-[#19140F] shadow-[3px_3px_0px_#19140F]'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl border border-[#19140F] flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-[#FDF4E3] text-[#C53238]'
                      : 'bg-[#D88482]/30 text-[#19140F]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold uppercase opacity-80">
                    Step {stage.id}
                  </div>
                  <div className="font-display font-bold text-xs leading-tight">
                    {stage.label}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right: Highlighted Referral Mechanic Card */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <div className="jammie-card p-5 bg-[#FDF4E3] relative overflow-hidden">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C53238] text-[#FDF4E3] border-2 border-[#19140F] text-xs font-display font-bold mb-3 shadow-[2px_2px_0px_#19140F]">
              <Gift className="w-3.5 h-3.5" />
              <span>INVITE 10 FRIENDS. GET 1 MONTH OF JAMMIE FREE!</span>
            </div>

            <p className="text-sm font-medium text-[#19140F]/85 leading-snug mb-4">
              &ldquo;When 10 eligible friends join the Jammie waitlist via a player&apos;s
              referral link, they unlock 1 free month of Jammie.&rdquo;
            </p>

            {/* Simulated Progress Bar + Interactive Demo Slider */}
            <div className="p-3.5 rounded-2xl border-2 border-[#19140F] bg-[#D88482]/20">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display font-bold text-sm text-[#19140F]">
                  Referral Progress Simulator
                </span>
                <span className="font-display font-bold text-base tabular-nums text-[#C53238]">
                  {referrals}/10 Friends Joined
                </span>
              </div>

              <div className="w-full h-4 rounded-full bg-[#FDF4E3] border-2 border-[#19140F] overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-[#C53238]"
                  animate={{ width: `${(referrals / 10) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={referrals}
                  onChange={(e) => setReferrals(Number(e.target.value))}
                  aria-label="Simulate referral count"
                  className="flex-1 accent-[#C53238] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setReferrals((r) => (r >= 10 ? 0 : r + 1))}
                  className="jammie-btn px-3 py-1 rounded-xl bg-[#FDF4E3] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  {unlocked ? (
                    <>
                      <RotateCcw className="w-3 h-3" /> Reset
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3 text-[#C53238]" /> Invite
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Reward Unlock State */}
            <motion.div
              animate={{
                scale: unlocked ? [1, 1.03, 1] : 1,
              }}
              transition={{ repeat: unlocked ? Infinity : 0, duration: 1.4 }}
              className={`mt-3 p-3 rounded-xl border-2 border-[#19140F] flex items-center justify-between ${
                unlocked
                  ? 'bg-[#C53238] text-[#FDF4E3]'
                  : 'bg-[#FDF4E3] text-[#19140F]/70'
              }`}
            >
              <span className="font-display font-bold text-xs">
                {unlocked
                  ? '1 MONTH OF JAMMIE.AI UNLOCKED!'
                  : `${10 - referrals} more invite${10 - referrals === 1 ? '' : 's'} to unlock 1 free month`}
              </span>
              {unlocked && <JamJarMascot size={32} variant="winged" showShadow={false} />}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Growth Formula Strip */}
      <div className="jammie-card-dark px-4 py-2.5 flex flex-wrap items-center justify-center gap-2 text-xs font-display font-bold">
        {FORMULA_STRIP.map((item, idx) => (
          <React.Fragment key={item}>
            <span className="px-2.5 py-1 rounded-lg bg-[#FDF4E3]/10 border border-[#D88482]/40 text-[#FDF4E3]">
              {item}
            </span>
            {idx < FORMULA_STRIP.length - 1 && (
              <ArrowRight className="w-3.5 h-3.5 text-[#C53238]" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
