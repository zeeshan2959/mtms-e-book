export interface SpreadTheme {
  id: string;
  chapter: string;
  bgBase: string;
  bgGradient: string;
  accentColor: string;
  glowColor: string;
}

export interface BookSpreadInfo {
  index: number;
  title: string;
  subtitle: string;
  theme: SpreadTheme;
}
