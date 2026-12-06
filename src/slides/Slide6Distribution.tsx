import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Film,
  BadgeCheck,
  MousePointerClick,
  Sparkles,
  Play,
} from 'lucide-react';
import { JamJarMascot, ToastLightbulbSticker } from '../components/JammieStickers';

const REEL_CARDS = [
  {
    id: 1,
    tag: 'HOOK REEL',
    title: 'Running 5 marketing roles solo?',
    cta: 'Play the 30s challenge',
  },
  {
    id: 2,
    tag: 'GAME CLIP',
    title: 'Watch creators beat the clock',
    cta: 'Link in bio → Creator Chase',
  },
  {
    id: 3,
    tag: 'REVEAL',
    title: 'How Jammie steps in at 00:00',
    cta: 'Join waitlist via game',
  },
];

export const Slide6Distribution: React.FC = () => {
  const [activeReel, setActiveReel] = useState(0);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-2">
            Slide 06 • Our Distribution Channel
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-[44px] leading-tight text-[#19140F]">
            TURNING ATTENTION INTO <span className="text-[#C53238]">DISCOVERY.</span>
          </h1>
        </div>
        <div className="hidden lg:block">
          <ToastLightbulbSticker size={64} />
        </div>
      </div>

      {/* Main Layout: Animated Phone Mockup with Real IG Screenshot + Interactive Reel Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto py-2">
        {/* Left: Sleek Animated Phone Mockup with exact Instagram screenshot */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02, rotate: -0.5 }}
            className="jammie-card bg-[#19140F] p-3 w-full max-w-[330px] relative"
          >
            {/* Floating Verified Badge + Jam Jar */}
            <motion.div
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 3.2 }}
              className="absolute -top-6 -right-5 z-20"
            >
              <JamJarMascot size={62} variant="grin" />
            </motion.div>

            {/* Phone Top Bar */}
            <div className="flex items-center justify-between px-2 pb-2 text-[#FDF4E3]">
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[#D88482]" />
                <span className="font-display font-bold text-xs tracking-wide">
                  @rajnandgaon.city
                </span>
              </div>
              <div className="w-12 h-2 rounded-full bg-[#FDF4E3]/20" />
            </div>

            {/* Real Instagram Profile Screenshot */}
            <div className="rounded-2xl overflow-hidden border-2 border-[#FDF4E3]/25 bg-[#FDF4E3]">
              <img
                src="/assets/instagram-rajnandgaon.jpg"
                alt="Instagram profile screenshot of rajnandgaon.city"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Interactive Footer Inside Phone */}
            <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
              <div className="text-[11px] text-[#FDF4E3]/80 font-medium">
                Reel creator • 23.3K followers
              </div>
              <a
                href="https://www.instagram.com/rajnandgaon.city/"
                target="_blank"
                rel="noopener noreferrer"
                className="jammie-btn px-3 py-1 rounded-xl bg-[#C53238] text-[#FDF4E3] border-[#FDF4E3] text-[11px] font-display font-bold inline-flex items-center gap-1.5"
              >
                <span>FOLLOW / EXPLORE</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Distribution Playbook + Animated Reel Preview Cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="jammie-card p-5 bg-[#FDF4E3]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#C53238]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C53238]">
                Content → Playable Experience
              </span>
            </div>
            <p className="text-base md:text-lg font-semibold text-[#19140F] leading-snug">
              &ldquo;We pair short-form social content with playable experiences to put
              Jammie directly in front of solo creators.&rdquo;
            </p>
          </div>

          {/* 3 Hover-Reactive Animated Reel Preview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {REEL_CARDS.map((reel, idx) => {
              const isFocused = activeReel === idx;
              return (
                <motion.button
                  key={reel.id}
                  type="button"
                  onMouseEnter={() => setActiveReel(idx)}
                  onClick={() => setActiveReel(idx)}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className={`text-left p-3.5 rounded-2xl border-2 border-[#19140F] transition-colors cursor-pointer flex flex-col justify-between min-h-[168px] ${
                    isFocused
                      ? 'bg-[#C53238] text-[#FDF4E3] shadow-[4px_4px_0px_#19140F]'
                      : 'bg-[#FDF4E3] text-[#19140F] shadow-[3px_3px_0px_#19140F]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#19140F] ${
                        isFocused
                          ? 'bg-[#FDF4E3] text-[#C53238]'
                          : 'bg-[#D88482]/35 text-[#19140F]'
                      }`}
                    >
                      {reel.tag}
                    </span>
                    <motion.div
                      animate={isFocused ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 1.4 }}
                    >
                      <Play className="w-4 h-4" />
                    </motion.div>
                  </div>

                  <div>
                    <div className="font-display font-bold text-sm leading-tight mb-1.5">
                      {reel.title}
                    </div>
                    <div
                      className={`text-[11px] font-semibold flex items-center gap-1 ${
                        isFocused ? 'text-[#FDF4E3]/90' : 'text-[#C53238]'
                      }`}
                    >
                      <MousePointerClick className="w-3 h-3 shrink-0" />
                      <span>{reel.cta}</span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="jammie-card-sm px-4 py-2.5 bg-[#D88482]/25 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C53238]" />
              <span>Reels earn attention → Link in bio opens the interactive game</span>
            </div>
            <span className="font-display text-[#C53238]">@rajnandgaon.city</span>
          </div>
        </div>
      </div>
    </div>
  );
};
