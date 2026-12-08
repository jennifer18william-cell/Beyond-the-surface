import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  SLIDES,
  SLIDE_INTERVAL_MS,
  SLIDE_TRANSITION_MS,
} from '../data/slides';

/**
 * Seamless right-to-left horizontal track:
 * DOM order (left -> right): [1st (Nurse), 2nd (Astronaut), 3rd (Snowball), 4th (Flag), 5th (VR Man), clone(1st)]
 * Starting at slot 0 (1st = Nurse) and incrementing slotIndex translates
 * the track negatively (-X), sliding every incoming picture smoothly from
 * the right edge to the left edge inside the box.
 */
interface ImageSlideshowProps {
  startSlideshow?: boolean;
}

export const ImageSlideshow: React.FC<ImageSlideshowProps> = ({
  startSlideshow = true,
}) => {
  const trackSlides = useMemo(() => {
    return [...SLIDES, SLIDES[0]]; // [1st, 2nd, 3rd, 4th, 5th, clone(1st)]
  }, []);

  const totalSlots = trackSlides.length; // 6
  const lastCloneIndex = totalSlots - 1; // 5 (clone of 1st image: Nurse)

  const [slotIndex, setSlotIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const resetTimerRef = useRef<number | null>(null);

  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Preload all 5 images upfront so transitions never show blank gaps
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Advance left-to-right in DOM order (slot 0 -> 1 -> 2 -> 3 -> 4 -> 5),
  // which slides each incoming picture smoothly right-to-left (-X) inside the box
  useEffect(() => {
    if (!startSlideshow) return;

    let intervalId: number | null = null;
    const initialTimer = window.setTimeout(() => {
      const advance = () => {
        setIsAnimating(true);
        setSlotIndex((prev) => {
          if (prev >= lastCloneIndex) {
            return 1;
          }
          return prev + 1;
        });
      };

      advance();
      intervalId = window.setInterval(advance, SLIDE_INTERVAL_MS);
    }, 1500);

    return () => {
      window.clearTimeout(initialTimer);
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, [startSlideshow, lastCloneIndex]);

  // When reaching lastCloneIndex (clone of 1st image), silently snap back to slot 0 after transition
  useEffect(() => {
    if (slotIndex !== lastCloneIndex) return;

    const delay = prefersReducedMotion ? 50 : SLIDE_TRANSITION_MS + 40;
    resetTimerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
      setSlotIndex(0);
    }, delay);

    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [slotIndex, lastCloneIndex, prefersReducedMotion]);

  const handleImageError = (id: string) => {
    setFailedSlides((prev) => ({ ...prev, [id]: true }));
  };

  const translatePercent = -(slotIndex * 100) / totalSlots;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#081229] select-none"
      aria-roledescription="carousel"
      aria-label="Featured Visual Sequence"
    >
      <div
        style={{
          width: `${totalSlots * 100}%`,
          transform: `translate3d(${translatePercent}%, 0, 0)`,
          transitionProperty:
            isAnimating && !prefersReducedMotion ? 'transform' : 'none',
          transitionDuration: `${SLIDE_TRANSITION_MS}ms`,
          transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.35, 1)',
        }}
        className="flex flex-row h-full will-change-transform"
      >
        {trackSlides.map((slide, idx) => {
          const isCurrent = idx === slotIndex;
          return (
            <div
              key={`${slide.id}-${idx}`}
              aria-hidden={!isCurrent}
              style={{ width: `${100 / totalSlots}%` }}
              className="relative h-full shrink-0 overflow-hidden"
            >
              {failedSlides[slide.id] ? (
                <div className="w-full h-full flex items-center justify-center bg-[#0D1C3D] text-white/70 font-times text-sm px-6 text-center">
                  {slide.alt}
                </div>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  onError={() => handleImageError(slide.id)}
                  style={{ objectPosition: slide.objectPosition }}
                  className="w-full h-full object-cover block"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Subtle top/bottom edge scrims preserve crisp legibility where DISTINCT & STARTS DEEP overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[16%] z-[3]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11, 23, 51, 0.34), rgba(11, 23, 51, 0))',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%] z-[3]"
        style={{
          background:
            'linear-gradient(to top, rgba(11, 23, 51, 0.34), rgba(11, 23, 51, 0))',
        }}
      />
    </div>
  );
};
