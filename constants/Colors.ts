const palette = {
  background: '#000000',
  box: '#171717',
  boxLight: '#262626',
  boxOutline: '#404040',
  redAccent: '#EF4444',
  logoAccent: '#E5C68D',
  greenAccent: '#6EE7B7',
  white: '#FFFFFF',
};

export const Colors = {
  dark: {
    ...palette,
    text: palette.white,
    background: palette.background,
    tint: palette.logoAccent,
    tabIconDefault: palette.boxOutline,
    tabIconSelected: palette.logoAccent,
    card: palette.box,
    border: palette.boxOutline,
    notification: palette.redAccent,
  },
  light: {
    ...palette,
    text: palette.background,
    background: palette.white,
    tint: palette.logoAccent,
    tabIconDefault: '#C0C0C0',
    tabIconSelected: palette.logoAccent,
    card: '#F2F2F7',
    border: '#D1D1D6',
    notification: palette.redAccent,
  },
};
