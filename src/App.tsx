import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import { FlyingJamBottlesLayer, JammieWordmarkSticker } from './components/JammieStickers';
import { MagicalSlideStage } from './components/MagicalTransition';
import { Slide1ProblemReveal } from './slides/Slide1ProblemReveal';
import { Slide2GrowthEngine } from './slides/Slide2GrowthEngine';
import { Slide3GameInAction } from './slides/Slide3GameInAction';
import { Slide4ViralLoop } from './slides/Slide4ViralLoop';
import { Slide5Validation } from './slides/Slide5Validation';
import { Slide6Distribution } from './slides/Slide6Distribution';
import { Slide7Challenges } from './slides/Slide7Challenges';
import { Slide8Roadmap } from './slides/Slide8Roadmap';

const SLIDES = [
  { id: 0, short: 'Problem' },
  { id: 1, short: 'Engine' },
  { id: 2, short: 'In Action' },
  { id: 3, short: 'Viral Loop' },
  { id: 4, short: 'Validation' },
  { id: 5, short: 'Channel' },
  { id: 6, short: 'Learnings' },
  { id: 7, short: 'Roadmap' },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [jamBoost, setJamBoost] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDES.length || index === currentSlide) return;
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);
    },
    [currentSlide]
  );

  const nextSlide = useCallback(() => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide((s) => s + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((s) => s - 1);
    }
  }, [currentSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded webviews
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, toggleFullscreen]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1ProblemReveal onNext={nextSlide} />;
      case 1:
        return <Slide2GrowthEngine />;
      case 2:
        return <Slide3GameInAction />;
      case 3:
        return <Slide4ViralLoop />;
      case 4:
        return <Slide5Validation />;
      case 5:
        return <Slide6Distribution />;
      case 6:
        return <Slide7Challenges />;
      case 7:
        return <Slide8Roadmap />;
      default:
        return <Slide1ProblemReveal onNext={nextSlide} />;
    }
  };

  const progressPct = ((currentSlide + 1) / SLIDES.length) * 100;

  return (
    <div className="h-screen w-screen overflow-hidden sunburst-cream flex flex-col justify-between relative select-none">
      {/* Ambient Flying Jam Bottles */}
      <FlyingJamBottlesLayer boost={jamBoost} />

      {/* Top Compact Brand + Pitch Bar */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-6 pt-3 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <JammieWordmarkSticker size="sm" />
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF4E3] border-2 border-[#19140F] shadow-[2px_2px_0px_#19140F] text-[11px] font-extrabold uppercase tracking-wider">
            <span className="text-[#C53238]">THE NEXT BET</span>
            <span>•</span>
            <span>TEAM 10</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setJamBoost((b) => !b)}
            title="Toggle Flying Jam Bottles Speed"
            className={`jammie-btn px-3 py-1.5 rounded-xl text-xs font-display font-bold flex items-center gap-1.5 cursor-pointer ${
              jamBoost ? 'bg-[#C53238] text-[#FDF4E3]' : 'bg-[#FDF4E3] text-[#19140F]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {jamBoost ? 'Jam Flight: Turbo' : 'Jam Flight'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen (F)"
            className="jammie-btn px-3 py-1.5 rounded-xl bg-[#FDF4E3] text-[#19140F] text-xs font-display font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Magical Slide Stage (fits cleanly inside 100vh) */}
      <main className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
        <MagicalSlideStage slideKey={currentSlide} direction={direction}>
          {renderSlide()}
        </MagicalSlideStage>
      </main>

      {/* Floating Bottom Navigation Dock */}
      <footer className="relative z-30 w-full max-w-5xl mx-auto px-4 pb-3 shrink-0">
        <div className="jammie-card-sm bg-[#FDF4E3]/95 backdrop-blur-sm px-3 py-2 flex flex-col gap-1.5">
          {/* Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-[#19140F]/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#C53238] rounded-full"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            />
          </div>

          {/* Controls + 8 Slide Pills */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="jammie-btn px-2.5 py-1 rounded-lg bg-[#FDF4E3] text-[#19140F] disabled:opacity-35 disabled:pointer-events-none flex items-center gap-1 text-xs font-display font-bold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
              {SLIDES.map((s) => {
                const isActive = s.id === currentSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(s.id)}
                    className={`px-2.5 py-1 rounded-lg border-2 border-[#19140F] text-[11px] font-display font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#C53238] text-[#FDF4E3] shadow-[2px_2px_0px_#19140F]'
                        : 'bg-[#FDF4E3] text-[#19140F] hover:bg-[#D88482]/25'
                    }`}
                  >
                    <span className="tabular-nums mr-1 opacity-75">0{s.id + 1}</span>
                    <span className="hidden md:inline">{s.short}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              disabled={currentSlide === SLIDES.length - 1}
              className="jammie-btn px-2.5 py-1 rounded-lg bg-[#C53238] text-[#FDF4E3] disabled:opacity-35 disabled:pointer-events-none flex items-center gap-1 text-xs font-display font-bold cursor-pointer"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
