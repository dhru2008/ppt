import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Compass,
  Sparkles,
  PhoneCall,
  Maximize2,
  X,
  ImagePlus,
  Smartphone,
} from 'lucide-react';
import { ToastLightbulbSticker, JamJarMascot } from '../components/JammieStickers';

interface GameScreen {
  id: string;
  tag: 'PLAY' | 'EXPERIENCE' | 'DISCOVER' | 'CONVERT';
  title: string;
  subtitle: string;
  assetPath: string;
  icon: React.ElementType;
  tilt: number;
}

const GAME_SCREENS: GameScreen[] = [
  {
    id: 'landing',
    tag: 'PLAY',
    title: 'Landing Page',
    subtitle: '"One Creator. Five Tasks. Zero Time."',
    assetPath: '/assets/game-1-landing.png',
    icon: Play,
    tilt: -2,
  },
  {
    id: 'intro',
    tag: 'EXPERIENCE',
    title: 'Player Intro & Rules',
    subtitle: 'Quick 3-second onboarding before the clock starts.',
    assetPath: '/assets/game-2-intro.png',
    icon: Compass,
    tilt: 1.5,
  },
  {
    id: 'gameplay',
    tag: 'DISCOVER',
    title: 'Active Gameplay Screen',
    subtitle: '5 live marketing tasks piling up simultaneously.',
    assetPath: '/assets/game-3-gameplay.png',
    icon: Sparkles,
    tilt: -1.5,
  },
  {
    id: 'timesup',
    tag: 'CONVERT',
    title: "Time's Up / Call Jammie",
    subtitle: 'High-intent reveal & direct waitlist conversion.',
    assetPath: '/assets/game-4-timesup.png',
    icon: PhoneCall,
    tilt: 2,
  },
];

export const Slide2GrowthEngine: React.FC = () => {
  const [selected, setSelected] = useState<GameScreen | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [missingAssets, setMissingAssets] = useState<Record<string, boolean>>({});

  const handleUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomImages((prev) => ({ ...prev, [id]: url }));
    setMissingAssets((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D88482]/30 border-2 border-[#19140F] text-xs font-extrabold uppercase tracking-wider mb-2">
            Slide 02 • Product-Led Growth Engine
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-[42px] leading-[1.06] text-[#19140F]">
            WHAT IF <span className="text-[#C53238]">DOOMSCROLLING</span> MADE YOUR BRAND MONEY?
          </h1>
          <p className="text-sm md:text-base font-medium text-[#19140F]/80 mt-1.5 max-w-3xl">
            &ldquo;We turned the everyday chaos of a solo marketer into an interactive
            playable challenge that hooks our exact target audience.&rdquo;
          </p>
        </div>

        {/* Floating Sticker Inspired by "make something they can't scroll past." */}
        <div className="hidden lg:flex items-center gap-2.5 jammie-card-sm px-3.5 py-2 shrink-0 bg-[#FDF4E3]">
          <ToastLightbulbSticker size={52} />
          <div className="leading-tight">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C53238]">
              Hook Mantra
            </div>
            <div className="font-display font-bold text-xs text-[#19140F]">
              Make something they
              <br />
              can&apos;t scroll past.
            </div>
          </div>
        </div>
      </div>

      {/* Tactile 4-Phone Gallery */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 my-auto py-3">
        {GAME_SCREENS.map((screen, idx) => {
          const Icon = screen.icon;
          const imgSrc = customImages[screen.id] || screen.assetPath;
          const isMissing = missingAssets[screen.id] && !customImages[screen.id];

          return (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 20, rotate: screen.tilt }}
              animate={{ opacity: 1, y: 0, rotate: screen.tilt }}
              transition={{ delay: idx * 0.08, type: 'spring', stiffness: 200 }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              className="group relative flex flex-col"
            >
              {/* Tactile Smartphone Frame */}
              <div
                onClick={() => setSelected(screen)}
                className="jammie-card p-2.5 bg-[#19140F] cursor-pointer flex flex-col h-[310px] md:h-[345px]"
              >
                {/* Phone Notch + Top Pill */}
                <div className="flex items-center justify-between px-1.5 pb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] text-[10px] font-display font-bold tracking-wider">
                    {screen.tag}
                  </span>
                  <div className="w-12 h-2.5 rounded-full bg-[#FDF4E3]/20" />
                  <Maximize2 className="w-3.5 h-3.5 text-[#FDF4E3]/70 group-hover:text-[#FDF4E3]" />
                </div>

                {/* Screen Viewport */}
                <div className="relative flex-1 rounded-xl overflow-hidden border-2 border-[#FDF4E3]/20 bg-[#FDF4E3] flex flex-col items-center justify-center">
                  {!isMissing ? (
                    <img
                      src={imgSrc}
                      alt={screen.title}
                      onError={() =>
                        setMissingAssets((prev) => ({ ...prev, [screen.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-3 text-center flex flex-col items-center justify-center h-full w-full sunburst-cream">
                      <div className="w-11 h-11 rounded-2xl bg-[#C53238] text-[#FDF4E3] border-2 border-[#19140F] shadow-[2px_2px_0px_#19140F] flex items-center justify-center mb-2">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D88482]/35 border border-[#19140F] mb-1.5">
                        Game Screenshot Slot
                      </span>
                      <div className="font-display font-bold text-sm text-[#19140F] leading-tight">
                        {screen.title}
                      </div>
                      <p className="text-[11px] text-[#19140F]/75 mt-1 leading-tight px-1">
                        {screen.subtitle}
                      </p>

                      {/* Optional local attach button so presenter can drop screenshots */}
                      <label
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FDF4E3] border border-[#19140F] text-[10px] font-bold cursor-pointer hover:bg-[#D88482]/25"
                      >
                        <ImagePlus className="w-3 h-3 text-[#C53238]" />
                        <span>Attach Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUpload(screen.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}
                </div>

                {/* Bottom Caption */}
                <div className="pt-2 px-1 flex items-center justify-between text-[#FDF4E3]">
                  <div className="min-w-0">
                    <div className="font-display font-bold text-xs truncate">
                      {idx + 1}. {screen.title}
                    </div>
                    <div className="text-[10px] text-[#D88482] truncate">
                      {screen.subtitle}
                    </div>
                  </div>
                  <Smartphone className="w-3.5 h-3.5 text-[#D88482] shrink-0 ml-1" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Interactive Hint Strip */}
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-2xl border-2 border-[#19140F] bg-[#D88482]/25">
        <div className="flex items-center gap-2.5 text-xs font-bold text-[#19140F]">
          <JamJarMascot size={32} variant="grin" showShadow={false} />
          <span>
            Click any smartphone frame to inspect in lightbox mode • Drop{' '}
            <code className="px-1.5 py-0.5 rounded bg-[#FDF4E3] border border-[#19140F]/30 text-[11px]">
              public/assets/game-1..4.png
            </code>{' '}
            or attach live.
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-display font-bold text-[#C53238]">
          <span>PLAY → EXPERIENCE → DISCOVER → CONVERT</span>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#19140F]/75 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="jammie-card max-w-md w-full p-5 bg-[#FDF4E3] relative"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full border-2 border-[#19140F] bg-[#D88482]/30 flex items-center justify-center hover:bg-[#C53238] hover:text-[#FDF4E3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#C53238] text-[#FDF4E3] border border-[#19140F] text-xs font-display font-bold mb-2">
                {selected.tag}
              </span>
              <h3 className="font-display font-bold text-2xl text-[#19140F]">
                {selected.title}
              </h3>
              <p className="text-sm text-[#19140F]/80 mb-4">{selected.subtitle}</p>
              <div className="rounded-2xl border-2 border-[#19140F] bg-[#19140F] p-2 h-[360px] flex items-center justify-center overflow-hidden">
                {!missingAssets[selected.id] || customImages[selected.id] ? (
                  <img
                    src={customImages[selected.id] || selected.assetPath}
                    alt={selected.title}
                    className="w-full h-full object-contain rounded-xl"
                  />
                ) : (
                  <div className="text-center text-[#FDF4E3] p-6">
                    <selected.icon className="w-10 h-10 text-[#D88482] mx-auto mb-2" />
                    <div className="font-display font-bold text-lg">
                      {selected.title}
                    </div>
                    <p className="text-xs text-[#FDF4E3]/75 mt-1">
                      Expected file: <code>{selected.assetPath}</code>
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
