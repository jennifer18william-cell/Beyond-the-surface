import React from 'react';
import { ImageSlideshow } from './ImageSlideshow';

interface HeroCompositionProps {
  showDistinct: boolean;
  showStartsDeep: boolean;
  showDetails: boolean;
}

export const HeroComposition: React.FC<HeroCompositionProps> = ({
  showDistinct,
  showStartsDeep,
  showDetails,
}) => {
  const headingTransition =
    'transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]';
  const distinctState = showDistinct
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-4';
  const startsDeepState = showStartsDeep
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-4';
  const detailsState = showDetails
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-2';

  return (
    <main className="flex-1 flex items-center justify-center w-full px-4 sm:px-8 lg:px-14 py-6 sm:py-8">
      <section
        aria-label="DISTINCT Showcase"
        className="w-full max-w-[1320px] mx-auto flex flex-col items-center justify-center"
      >
        {/* Top Main Heading: DISTINCT (animates in right after the nurse photo) */}
        <h1
          className={`font-times font-bold uppercase text-white text-center select-none tracking-[0.04em] leading-[0.88] text-[clamp(3.15rem,10vw,8.5rem)] relative z-20 md:-mb-[0.19em] hero-display-shadow ${headingTransition} ${distinctState}`}
        >
          DISTINCT
        </h1>

        {/* Mobile Secondary Label Above Image */}
        <p
          className={`md:hidden font-times font-normal text-white text-[clamp(1.1rem,4.5vw,1.35rem)] tracking-[0.015em] self-start pl-2 mt-4 mb-3 relative z-20 hero-side-shadow ${headingTransition} ${detailsState}`}
        >
          Beyond The Surface
        </p>

        {/* Three-Part Middle Composition: Left Text | Rectangular Slideshow | Right Text */}
        <div className="w-full flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-center">
          {/* Left Side Text (Desktop/Tablet foreground z-20) */}
          <div
            className={`hidden md:flex items-center justify-end pr-6 lg:pr-10 xl:pr-12 relative z-20 ${headingTransition} ${detailsState}`}
          >
            <p className="font-times font-normal text-white text-[clamp(1.2rem,2.1vw,1.95rem)] leading-[1.2] tracking-[0.01em] text-right whitespace-nowrap hero-side-shadow">
              Beyond The Surface
            </p>
          </div>

          {/* Central Rectangular Image Frame (z-10 behind all foreground typography) */}
          <div className="relative z-10 w-[min(84vw,340px)] md:w-[clamp(260px,31vw,430px)] aspect-[10/11] shrink-0">
            <ImageSlideshow startSlideshow={showDetails} />
          </div>

          {/* Right Side Text (Desktop/Tablet foreground z-20) */}
          <div
            className={`hidden md:flex items-center justify-start pl-6 lg:pl-10 xl:pl-12 relative z-20 ${headingTransition} ${detailsState}`}
          >
            <p className="font-times font-normal text-white text-[clamp(1.2rem,2.1vw,1.95rem)] leading-[1.2] tracking-[0.01em] text-left whitespace-nowrap hero-side-shadow">
              In-Deep Innovation
            </p>
          </div>
        </div>

        {/* Mobile Secondary Label Below Image */}
        <p
          className={`md:hidden font-times font-normal text-white text-[clamp(1.1rem,4.5vw,1.35rem)] tracking-[0.015em] self-end pr-2 mt-3 mb-4 relative z-20 hero-side-shadow ${headingTransition} ${detailsState}`}
        >
          In-Deep Innovation
        </p>

        {/* Bottom Heading: STARTS DEEP (animates in right after DISTINCT) */}
        <h2
          className={`font-times font-bold uppercase text-white text-center select-none tracking-[0.04em] leading-[0.88] text-[clamp(3.15rem,10vw,8.5rem)] relative z-20 md:-mt-[0.19em] hero-display-shadow ${headingTransition} ${startsDeepState}`}
        >
          STARTS DEEP
        </h2>
      </section>
    </main>
  );
};
