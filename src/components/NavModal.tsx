import React, { useEffect, useState } from 'react';
import { NavSection } from './Navbar';

interface NavModalProps {
  section: NavSection | null;
  onClose: () => void;
}

const SECTION_COPY: Record<
  Exclude<NavSection, 'Contact'>,
  { heading: string; lead: string; entries: { title: string; detail: string }[] }
> = {
  Work: {
    heading: 'Work',
    lead: 'Selected commissions examining clarity, material depth, and quiet precision.',
    entries: [
      {
        title: '01. Clinical Clarity',
        detail: 'Identity and digital architecture for modern care environments.',
      },
      {
        title: '02. Orbital Horizons',
        detail: 'Editorial direction and spatial storytelling for frontier research.',
      },
      {
        title: '03. Tactile Worlds',
        detail: 'Experiential brand systems bridging physical craft and virtual space.',
      },
    ],
  },
  Space: {
    heading: 'Space',
    lead: 'A studio structured around silence, proportion, and unhurried craft.',
    entries: [
      {
        title: '01. Editorial Direction',
        detail: 'Typography, pacing, and visual systems shaped without noise.',
      },
      {
        title: '02. Motion & Atmosphere',
        detail: 'Cinematic transitions engineered for stillness and continuity.',
      },
    ],
  },
  About: {
    heading: 'About',
    lead: 'DISTINCT operates beyond surface ornament—where durable ideas begin deep.',
    entries: [
      {
        title: 'Philosophy',
        detail: 'Reduction as discipline. Every element earns its space through intent.',
      },
      {
        title: 'Practice',
        detail: 'Independent creative direction, visual identity, and digital architecture.',
      },
    ],
  },
};

export const NavModal: React.FC<NavModalProps> = ({ section, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!section) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [section, onClose]);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [section]);

  if (!section) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a brief note.');
      return;
    }

    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${section} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071024]/85 px-4 py-8 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="panel-reveal w-full max-w-xl border border-white/20 bg-[#0B1733] p-8 sm:p-10 text-white font-times"
      >
        <div className="flex items-baseline justify-between border-b border-white/15 pb-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.03em]">
            {section}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-white/80 hover:text-white tracking-[0.04em] py-1.5 px-2 cursor-pointer transition-opacity duration-200 focus-visible:outline-1 focus-visible:outline-white"
          >
            Close
          </button>
        </div>

        {section === 'Contact' ? (
          <div>
            <p className="text-base text-white/85 leading-relaxed mb-6">
              For commissions and studio inquiries, leave a brief message below.
            </p>

            {submitted ? (
              <div className="border border-white/20 p-5 text-white/95">
                <p className="text-lg font-bold mb-1">Inquiry received</p>
                <p className="text-sm text-white/80">
                  Thank you. We will respond thoughtfully within two business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-white/80 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-white/20 bg-[#081229] px-3.5 py-2.5 text-base text-white placeholder:text-white/40 focus:outline-none focus:border-white/70"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm text-white/80 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-white/20 bg-[#081229] px-3.5 py-2.5 text-base text-white placeholder:text-white/40 focus:outline-none focus:border-white/70"
                    placeholder="name@domain.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm text-white/80 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-white/20 bg-[#081229] px-3.5 py-2.5 text-base text-white placeholder:text-white/40 focus:outline-none focus:border-white/70 resize-none"
                    placeholder="Project scope or inquiry"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-white/90 underline underline-offset-4">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="border border-white/80 px-6 py-2.5 text-sm tracking-[0.04em] text-white hover:bg-white hover:text-[#0B1733] transition-colors duration-200 cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-7">
              {SECTION_COPY[section].lead}
            </p>
            <div className="space-y-5">
              {SECTION_COPY[section].entries.map((entry) => (
                <div key={entry.title} className="border-t border-white/12 pt-4">
                  <h3 className="text-base font-bold text-white mb-1">
                    {entry.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
