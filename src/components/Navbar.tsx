import React from 'react';

export type NavSection = 'Work' | 'Space' | 'About' | 'Contact';

interface NavbarProps {
  activeSection: NavSection | null;
  onSelectSection: (section: NavSection) => void;
  visible: boolean;
}

const NAV_ITEMS: NavSection[] = ['Work', 'Space', 'About', 'Contact'];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  visible,
}) => {
  return (
    <header
      className={`w-full pt-6 pb-3 px-4 sm:px-8 lg:px-14 relative z-30 transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-1 pointer-events-none'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto w-full max-w-[1320px] flex items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]"
      >
        <div className="hidden md:block" aria-hidden="true" />

        <div className="flex items-center justify-center gap-4 sm:gap-10 md:gap-16 lg:gap-20">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onSelectSection(item)}
                aria-expanded={isActive}
                className={`font-times text-[13px] sm:text-[15px] tracking-[0.04em] text-white/90 hover:text-white transition-opacity duration-200 whitespace-nowrap shrink-0 cursor-pointer relative py-2 px-1 focus-visible:outline-1 focus-visible:outline-white/80 focus-visible:outline-offset-4 ${
                  isActive ? 'text-white' : ''
                }`}
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-1 right-1 bottom-1.5 h-[1px] bg-white transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100 opacity-90' : 'scale-x-0 opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span className="font-times text-[13px] sm:text-[15px] tracking-[0.04em] text-white/90 whitespace-nowrap shrink-0 tabular-nums md:justify-self-end">
          Paris 11:59
        </span>
      </nav>
    </header>
  );
};
