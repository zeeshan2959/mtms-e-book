import { BookSpreadInfo } from '../types/book';

export const BOOK_SPREADS: BookSpreadInfo[] = [
  {
    index: 0,
    title: 'Cover',
    subtitle: '4D Engineering Monograph',
    theme: {
      id: 'cover',
      chapter: 'Front Cover',
      bgBase: '#1b1714',
      bgGradient:
        'radial-gradient(circle at 28% 35%, rgba(44, 78, 168, 0.34), transparent 55%), radial-gradient(circle at 75% 70%, rgba(168, 146, 120, 0.18), transparent 55%), linear-gradient(145deg, #241d18 0%, #151210 100%)',
      accentColor: '#3b66d4',
      glowColor: 'rgba(46, 86, 190, 0.35)',
    },
  },
  {
    index: 1,
    title: '01 · Origins',
    subtitle: 'Inside Cover & Preface',
    theme: {
      id: 'origins',
      chapter: '01 — Studio Origins',
      bgBase: '#131b2e',
      bgGradient:
        'radial-gradient(circle at 22% 45%, rgba(46, 82, 178, 0.44), transparent 56%), radial-gradient(circle at 82% 40%, rgba(235, 228, 214, 0.14), transparent 50%), linear-gradient(135deg, #101728 0%, #192238 55%, #1d1e24 100%)',
      accentColor: '#4f7df3',
      glowColor: 'rgba(47, 89, 201, 0.4)',
    },
  },
  {
    index: 2,
    title: '02 · Visualization',
    subtitle: 'Visualizing the Idea',
    theme: {
      id: 'visualization',
      chapter: '02 — Visualizing the Idea',
      bgBase: '#070b14',
      bgGradient:
        'radial-gradient(circle at 30% 50%, rgba(14, 116, 234, 0.35), transparent 55%), radial-gradient(circle at 75% 50%, rgba(56, 189, 248, 0.14), transparent 50%), linear-gradient(160deg, #05080f 0%, #0b1220 55%, #10151f 100%)',
      accentColor: '#38bdf8',
      glowColor: 'rgba(14, 165, 233, 0.35)',
    },
  },
  {
    index: 3,
    title: '03 · Beyond',
    subtitle: 'One Step Beyond',
    theme: {
      id: 'beyond',
      chapter: '03 — One Step Beyond',
      bgBase: '#1e1d1b',
      bgGradient:
        'radial-gradient(circle at 68% 35%, rgba(54, 88, 178, 0.28), transparent 52%), radial-gradient(circle at 25% 65%, rgba(214, 206, 192, 0.14), transparent 55%), linear-gradient(135deg, #25221e 0%, #191817 100%)',
      accentColor: '#3d63c9',
      glowColor: 'rgba(61, 99, 201, 0.3)',
    },
  },
  {
    index: 4,
    title: '04 · Precision',
    subtitle: 'Structural Blueprint',
    theme: {
      id: 'precision',
      chapter: '04 — Structural Systems',
      bgBase: '#0b1824',
      bgGradient:
        'radial-gradient(circle at 35% 40%, rgba(20, 184, 166, 0.24), transparent 52%), radial-gradient(circle at 75% 65%, rgba(37, 99, 235, 0.22), transparent 55%), linear-gradient(145deg, #08121c 0%, #0e1e2c 100%)',
      accentColor: '#2dd4bf',
      glowColor: 'rgba(20, 184, 166, 0.32)',
    },
  },
  {
    index: 5,
    title: '05 · Colophon',
    subtitle: 'Edition & Specs',
    theme: {
      id: 'colophon',
      chapter: '05 — Colophon',
      bgBase: '#1b1a18',
      bgGradient:
        'radial-gradient(circle at 50% 45%, rgba(180, 168, 148, 0.2), transparent 58%), radial-gradient(circle at 20% 20%, rgba(58, 92, 178, 0.18), transparent 45%), linear-gradient(150deg, #22201d 0%, #141312 100%)',
      accentColor: '#c9bfa8',
      glowColor: 'rgba(201, 191, 168, 0.24)',
    },
  },
  {
    index: 6,
    title: 'Back Cover',
    subtitle: 'Closed Edition',
    theme: {
      id: 'back-cover',
      chapter: 'Back Cover',
      bgBase: '#171614',
      bgGradient:
        'radial-gradient(circle at 60% 45%, rgba(160, 155, 145, 0.22), transparent 55%), radial-gradient(circle at 30% 65%, rgba(44, 78, 168, 0.2), transparent 50%), linear-gradient(145deg, #201e1b 0%, #121110 100%)',
      accentColor: '#98a6c9',
      glowColor: 'rgba(152, 166, 201, 0.25)',
    },
  },
];
