import nurseImg from '../assets/slides/01-nurse.png';
import astronautImg from '../assets/slides/02-astronaut.png';
import snowballImg from '../assets/slides/03-snowball.jpeg';
import flagImg from '../assets/slides/04-flag.jpeg';
import vrManImg from '../assets/slides/05-vr-man.jpeg';

export interface SlideItem {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
}

/**
 * Slideshow sequence — replace or reorder images in `src/assets/slides/`
 * and update the imports above.
 */
export const SLIDES: SlideItem[] = [
  {
    id: 'nurse',
    src: nurseImg,
    alt: 'Medical professional in pink scrubs with a stethoscope',
    objectPosition: '50% 25%',
  },
  {
    id: 'astronaut',
    src: astronautImg,
    alt: 'Astronaut reaching out above Earth horizon',
    objectPosition: '50% 45%',
  },
  {
    id: 'snowball',
    src: snowballImg,
    alt: 'Winter snow globe resting on a dark surface',
    objectPosition: '50% 50%',
  },
  {
    id: 'flag',
    src: flagImg,
    alt: 'Green flag flying against a bright sky',
    objectPosition: '46% 42%',
  },
  {
    id: 'vr-man',
    src: vrManImg,
    alt: 'Person wearing a virtual reality headset in deep blue lighting',
    objectPosition: '54% 38%',
  },
];

export const SLIDE_INTERVAL_MS = 3200;
export const SLIDE_TRANSITION_MS = 950;
