import { createTheme } from '@mui/material/styles';

/**
 * Custom Material UI theme for Personal Finance App
 * - Primary: soft blue
 * - Secondary: teal
 * - Error: red, Success: green
 * - 12px rounded corners, subtle card elevation
 * - Light mode, modern financial look
 */

const softBlue = {
  main: '#5B8DEE',
  light: '#8BB4F7',
  dark: '#3D6BC7',
  contrastText: '#FFFFFF',
};

const teal = {
  main: '#0D9488',
  light: '#2DD4BF',
  dark: '#0F766E',
  contrastText: '#FFFFFF',
};

const red = {
  main: '#DC2626',
  light: '#EF4444',
  dark: '#B91C1C',
  contrastText: '#FFFFFF',
};

const green = {
  main: '#16A34A',
  light: '#22C55E',
  dark: '#15803D',
  contrastText: '#FFFFFF',
};

/** Subtle elevation for cards (replaces default shadow 1) */
const cardShadow = '0px 2px 8px rgba(0, 0, 0, 0.06)';

export const financeTheme = createTheme({
  palette: {
    mode: 'light',
    primary: softBlue,
    secondary: teal,
    error: red,
    success: green,
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
      disabled: '#94A3B8',
    },
    divider: '#E2E8F0',
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    cardShadow,
    '0px 4px 12px rgba(0, 0, 0, 0.07)',
    '0px 6px 16px rgba(0, 0, 0, 0.08)',
    '0px 8px 20px rgba(0, 0, 0, 0.08)',
    '0px 10px 24px rgba(0, 0, 0, 0.09)',
    '0px 12px 28px rgba(0, 0, 0, 0.09)',
    '0px 14px 32px rgba(0, 0, 0, 0.10)',
    '0px 16px 36px rgba(0, 0, 0, 0.10)',
    '0px 18px 40px rgba(0, 0, 0, 0.10)',
    '0px 20px 44px rgba(0, 0, 0, 0.11)',
    '0px 22px 48px rgba(0, 0, 0, 0.11)',
    '0px 24px 52px rgba(0, 0, 0, 0.11)',
    '0px 26px 56px rgba(0, 0, 0, 0.12)',
    '0px 28px 60px rgba(0, 0, 0, 0.12)',
    '0px 30px 64px rgba(0, 0, 0, 0.12)',
    '0px 32px 68px rgba(0, 0, 0, 0.13)',
    '0px 34px 72px rgba(0, 0, 0, 0.13)',
    '0px 36px 76px rgba(0, 0, 0, 0.13)',
    '0px 38px 80px rgba(0, 0, 0, 0.14)',
    '0px 40px 84px rgba(0, 0, 0, 0.14)',
    '0px 42px 88px rgba(0, 0, 0, 0.14)',
    '0px 44px 92px rgba(0, 0, 0, 0.15)',
    '0px 48px 96px rgba(0, 0, 0, 0.15)',
  ],
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.02em' },
    h6: { fontWeight: 600, letterSpacing: '-0.01em' },
    subtitle1: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.5 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: cardShadow,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: cardShadow,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'medium',
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.08)',
        },
      },
    },
  },
});

/**
 * ThemeProvider setup (already used in App.tsx for /tracker routes):
 *
 * import { ThemeProvider } from '@mui/material/styles';
 * import CssBaseline from '@mui/material/CssBaseline';
 * import { financeTheme } from './theme/trackerTheme';
 *
 * <ThemeProvider theme={financeTheme}>
 *   <CssBaseline />
 *   {children}
 * </ThemeProvider>
 */

/** @deprecated Use financeTheme. Kept for backward compatibility. */
export const trackerTheme = financeTheme;
