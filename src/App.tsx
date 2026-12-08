/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HeroComposition } from './components/HeroComposition';
import { Navbar, NavSection } from './components/Navbar';
import { NavModal } from './components/NavModal';

const DISTINCT_DELAY_MS = 900;
const STARTS_DEEP_DELAY_MS = 1700;
const DETAILS_DELAY_MS = 2350;

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection | null>(null);
  const [revealStage, setRevealStage] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 3;
    }
    return 0;
  });

  useEffect(() => {
    if (revealStage >= 3) return;

    const t1 = window.setTimeout(() => setRevealStage(1), DISTINCT_DELAY_MS);
    const t2 = window.setTimeout(() => setRevealStage(2), STARTS_DEEP_DELAY_MS);
    const t3 = window.setTimeout(() => setRevealStage(3), DETAILS_DELAY_MS);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="min-h-screen w-full bg-[#0B1733] text-white font-times flex flex-col justify-between">
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        visible={revealStage >= 3}
      />
      <HeroComposition
        showDistinct={revealStage >= 1}
        showStartsDeep={revealStage >= 2}
        showDetails={revealStage >= 3}
      />
      <NavModal
        section={activeSection}
        onClose={() => setActiveSection(null)}
      />
    </div>
  );
}
