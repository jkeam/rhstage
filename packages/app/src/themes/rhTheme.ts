import {
  createBaseThemeOptions,
  createUnifiedTheme,
  palettes,
  genPageTheme,
  shapes,
} from '@backstage/theme';

export const rhTheme = createUnifiedTheme({
  ...createBaseThemeOptions({palette: palettes.dark}),
  fontFamily: 'Trebuchet MS, sans-serif',
  defaultPageTheme: 'home', 
  pageTheme: {
    home: genPageTheme({ colors: ['#0b0000', '#ed0000'], shape: shapes.wave }),
  },
});
