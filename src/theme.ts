import { createTheme } from '@mantine/core';
import type { MantineColorsTuple } from '@mantine/core';

const brandBlue: MantineColorsTuple = [
  '#e8f4fc',
  '#d1e9f9',
  '#a3d3f3',
  '#71bced',
  '#4aa8e7',
  '#2383e2',
  '#1a6bc4',
  '#1254a3',
  '#0d6bce',
  '#064a8f',
];

export const appTheme = createTheme({
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  primaryColor: 'brand',
  colors: {
    brand: brandBlue,
  },
  defaultRadius: 'md',
  radius: {
    xs: '4px',
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  headings: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontWeight: '600',
  },
  components: {
    Card: {
      defaultProps: {
        shadow: 'none',
        withBorder: true,
        styles: {
          root: {
            borderColor: 'var(--mantine-color-default-border)',
            backgroundColor: 'var(--mantine-color-body)',
          },
        },
      },
    },
    Button: {
      defaultProps: {
        size: 'sm',
      },
    },
    TextInput: {
      defaultProps: {
        size: 'sm',
      },
    },
    PasswordInput: {
      defaultProps: {
        size: 'sm',
      },
    },
    Table: {
      styles: {
        th: {
          fontWeight: 600,
          fontSize: '12px',
          textTransform: 'uppercase' as const,
          letterSpacing: '0.05em',
          color: 'var(--mantine-color-dimmed)',
        },
      },
    },
  },
});
