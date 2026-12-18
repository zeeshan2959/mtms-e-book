export type PatternKind =
  | 'isometric-lattice'
  | 'editorial-dots'
  | 'parametric-waves'
  | 'triangular-truss'
  | 'blueprint-grid'
  | 'radial-compass';

export interface SpreadTheme {
  id: string;
  label: string;
  chapter: string;
  pattern: PatternKind;
  bgBase: string;
  bgGradient: string;
  patternColor: string;
  patternSecondary: string;
  accentColor: string;
  glowColor: string;
  isDarkBackdrop: boolean;
}

export interface BookSpreadInfo {
  index: number;
  title: string;
  subtitle: string;
  theme: SpreadTheme;
}
