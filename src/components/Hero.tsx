import React from 'react';
import { HeroCacheBlueprint } from './HeroCacheBlueprint';
import { HeroMemoryBlueprint } from './HeroMemoryBlueprint';
import { HeroLockFreeBlueprint } from './HeroLockFreeBlueprint';

interface HeroProps {
  onNavigateToProjects: () => void;
  onNavigateToResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateToProjects, onNavigateToResume }) => {
  return (
    <section className="w-full bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        {/* Main 2-Column Grid */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">

          {/* Left Column: Rounded Portrait */}
          <div className="w-full lg:w-[44%] shrink-0">
            <div className="anim-portrait w-full aspect-[4/5] max-w-[460px] mx-auto rounded-[48px] overflow-hidden shadow-sm bg-neutral-100 border border-neutral-200/60 transition-transform duration-500 hover:scale-[1.01]">
              <img
                src="./profile.jpg"
                alt="Umair Manzoor"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Top-Left Cache Blueprint + Headline, 2 Sentences, and 2 Flanking Blueprints */}
          <div className="w-full lg:w-[56%] flex flex-col items-center">

            {/* Header Row: Top-Left Cache Blueprint + Masked Line-Reveal Headline */}
            <div className="w-full max-w-xl flex items-start justify-center gap-4 sm:gap-5">
              <div className="hidden sm:block w-24 sm:w-28 lg:w-[116px] shrink-0 -mt-1 select-none pointer-events-none opacity-90 anim-fade-up anim-delay-1">
                <div className="anim-float-slow-3">
                  <HeroCacheBlueprint className="w-full h-auto" />
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-neutral-900 tracking-tight leading-[1.1] text-center sm:text-left">
                <span className="anim-line-mask">
                  <span className="anim-line-inner anim-delay-1">I’m Umair Manzoor,</span>
                </span>
                <span className="anim-line-mask">
                  <span className="anim-line-inner anim-delay-2">Systems &amp; Engine</span>
                </span>
                <span className="anim-line-mask">
                  <span className="anim-line-inner anim-delay-3">
                    Engineer<span className="anim-dot-pulse">.</span>
                  </span>
                </span>
              </h1>
            </div>

            {/* Independent, 2-sentence intro */}
            <p className="anim-fade-up anim-delay-4 mt-6 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg text-center">
              I build low-latency C++20 systems, custom game engines, and production backends.
              I care about memory layout, predictable latency, and owning the stack from scratch.
            </p>

            {/* Balanced, Overflow-Proof Row: Arena Blueprint | 3 Buttons | SPSC Ring Blueprint */}
            <div className="anim-fade-up anim-delay-5 mt-9 w-full max-w-xl flex items-center justify-center gap-4 sm:gap-6">

              {/* Left Animated Monochrome Blueprint: Cache-Aligned Arena */}
              <div className="hidden sm:block flex-1 min-w-0 max-w-[180px] select-none pointer-events-none opacity-90">
                <div className="anim-float-slow">
                  <HeroMemoryBlueprint className="w-full h-auto" />
                </div>
              </div>

              {/* Center: 3 Dark Navy Buttons */}
              <div className="w-48 sm:w-52 shrink-0 flex flex-col gap-3 z-10">
                <a
                  href="https://www.linkedin.com/in/umair-manzoor/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-center shadow-sm"
                >
                  LinkedIn
                </a>

                <button
                  onClick={onNavigateToProjects}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-center shadow-sm"
                >
                  Projects
                </button>

                <button
                  onClick={onNavigateToResume}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-center shadow-sm"
                >
                  Resume
                </button>
              </div>

              {/* Right Animated Monochrome Blueprint: Wait-Free SPSC Ring */}
              <div className="hidden sm:block flex-1 min-w-0 max-w-[180px] select-none pointer-events-none opacity-90">
                <div className="anim-float-slow-alt">
                  <HeroLockFreeBlueprint className="w-full h-auto" />
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
