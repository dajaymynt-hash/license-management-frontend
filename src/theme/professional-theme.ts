import { createTheme } from '@mui/material/styles';

// Professional Color Palette - Modern Navy Blue/Gray Theme
const professionalColors = {
  // Primary Navy Blue Palette - Updated for modern look
  primary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A', // Main primary - Deep navy
  },
  // Secondary Gray Palette - Updated for modern look
  secondary: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
  // Success Green
  success: {
    50: '#E8F5E8',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },
  // Warning Orange
  warning: {
    50: '#FFF3E0',
    100: '#FFE0B2',
    200: '#FFCC80',
    300: '#FFB74D',
    400: '#FFA726',
    500: '#FF9800',
    600: '#FB8C00',
    700: '#F57C00',
    800: '#EF6C00',
    900: '#E65100',
  },
  // Error Red
  error: {
    50: '#FFEBEE',
    100: '#FFCDD2',
    200: '#EF9A9A',
    300: '#E57373',
    400: '#EF5350',
    500: '#F44336',
    600: '#E53935',
    700: '#D32F2F',
    800: '#C62828',
    900: '#B71C1C',
  },
  // Neutral Grays
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
};

// Spacing System (8px base unit)
const spacing = {
  xs: '4px',   // 0.5 * 8
  sm: '8px',   // 1 * 8
  md: '16px',  // 2 * 8
  lg: '24px',  // 3 * 8
  xl: '32px',  // 4 * 8
  xxl: '48px', // 6 * 8
  xxxl: '64px', // 8 * 8
};

// Typography Scale
const typography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '3.5rem',    // 56px
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  h2: {
    fontSize: '2.75rem',   // 44px
    lineHeight: 1.2,
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },
  h3: {
    fontSize: '2.25rem',   // 36px
    lineHeight: 1.3,
    fontWeight: 600,
    letterSpacing: '-0.01em',
  },
  h4: {
    fontSize: '1.875rem',  // 30px
    lineHeight: 1.3,
    fontWeight: 600,
  },
  h5: {
    fontSize: '1.5rem',    // 24px
    lineHeight: 1.4,
    fontWeight: 600,
  },
  h6: {
    fontSize: '1.25rem',   // 20px
    lineHeight: 1.4,
    fontWeight: 600,
  },
  subtitle1: {
    fontSize: '1.125rem',  // 18px
    lineHeight: 1.5,
    fontWeight: 500,
  },
  subtitle2: {
    fontSize: '1rem',      // 16px
    lineHeight: 1.5,
    fontWeight: 500,
  },
  body1: {
    fontSize: '1rem',      // 16px
    lineHeight: 1.6,
    fontWeight: 400,
  },
  body2: {
    fontSize: '0.875rem',  // 14px
    lineHeight: 1.5,
    fontWeight: 400,
  },
  button: {
    fontSize: '0.875rem',  // 14px
    lineHeight: 1.4,
    fontWeight: 600,
    textTransform: 'none',
    letterSpacing: '0.02em',
  },
  caption: {
    fontSize: '0.75rem',   // 12px
    lineHeight: 1.4,
    fontWeight: 400,
  },
  overline: {
    fontSize: '0.75rem',   // 12px
    lineHeight: 1.4,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
};

// Light Theme
export const professionalLightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: professionalColors.primary[600],
      light: professionalColors.primary[400],
      dark: professionalColors.primary[800],
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: professionalColors.secondary[600],
      light: professionalColors.secondary[400],
      dark: professionalColors.secondary[800],
      contrastText: '#FFFFFF',
    },
    success: {
      main: professionalColors.success[600],
      light: professionalColors.success[400],
      dark: professionalColors.success[800],
      contrastText: '#FFFFFF',
    },
    warning: {
      main: professionalColors.warning[600],
      light: professionalColors.warning[400],
      dark: professionalColors.warning[800],
      contrastText: '#FFFFFF',
    },
    error: {
      main: professionalColors.error[600],
      light: professionalColors.error[400],
      dark: professionalColors.error[800],
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC', // Light gray background
      paper: '#FFFFFF',
    },
    text: {
      primary: professionalColors.neutral[900],
      secondary: professionalColors.neutral[600],
    },
    divider: professionalColors.neutral[200],
  },
  typography,
  shape: {
    borderRadius: 8,
  },
  spacing: 8, // 8px base unit
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 24px',
          fontSize: '0.875rem',
          boxShadow: 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          backgroundColor: professionalColors.primary[600],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: professionalColors.primary[700],
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
          },
        },
        outlined: {
          borderColor: professionalColors.primary[600],
          color: professionalColors.primary[600],
          borderWidth: '2px',
          '&:hover': {
            backgroundColor: professionalColors.primary[50],
            borderColor: professionalColors.primary[700],
            borderWidth: '2px',
          },
        },
        text: {
          color: professionalColors.primary[600],
          '&:hover': {
            backgroundColor: professionalColors.primary[50],
          },
        },
        sizeLarge: {
          padding: '16px 32px',
          fontSize: '1rem',
        },
        sizeSmall: {
          padding: '8px 16px',
          fontSize: '0.75rem',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
          border: `1px solid ${professionalColors.neutral[200]}`,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#FFFFFF',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[400],
              borderWidth: '2px',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[600],
              borderWidth: '2px',
            },
            '& .MuiInputAdornment-root': {
              color: professionalColors.secondary[500],
            },
          },
          '& .MuiFormLabel-root': {
            color: professionalColors.secondary[600],
            '&.Mui-focused': {
              color: professionalColors.primary[600],
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: professionalColors.neutral[900],
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
          borderBottom: `1px solid ${professionalColors.neutral[200]}`,
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: spacing.md,
          paddingRight: spacing.md,
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        h1: {
          color: professionalColors.neutral[900],
        },
        h2: {
          color: professionalColors.neutral[900],
        },
        h3: {
          color: professionalColors.neutral[900],
        },
        h4: {
          color: professionalColors.neutral[900],
        },
        h5: {
          color: professionalColors.neutral[900],
        },
        h6: {
          color: professionalColors.neutral[900],
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '&.Mui-checked': {
            color: professionalColors.primary[600],
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: professionalColors.primary[600],
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: professionalColors.secondary[200],
        },
      },
    },
  },
});

// Dark Theme
export const professionalDarkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: professionalColors.primary[400],
      light: professionalColors.primary[300],
      dark: professionalColors.primary[600],
      contrastText: '#000000',
    },
    secondary: {
      main: professionalColors.secondary[400],
      light: professionalColors.secondary[300],
      dark: professionalColors.secondary[600],
      contrastText: '#000000',
    },
    success: {
      main: professionalColors.success[400],
      light: professionalColors.success[300],
      dark: professionalColors.success[600],
      contrastText: '#000000',
    },
    warning: {
      main: professionalColors.warning[400],
      light: professionalColors.warning[300],
      dark: professionalColors.warning[600],
      contrastText: '#000000',
    },
    error: {
      main: professionalColors.error[400],
      light: professionalColors.error[300],
      dark: professionalColors.error[600],
      contrastText: '#000000',
    },
    background: {
      default: '#0A0A0A',
      paper: '#1A1A1A',
    },
    text: {
      primary: '#FFFFFF',
      secondary: professionalColors.neutral[400],
    },
    divider: professionalColors.neutral[700],
  },
  typography,
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          padding: '12px 24px',
          fontSize: '0.875rem',
          boxShadow: 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          backgroundColor: professionalColors.primary[400],
          color: '#000000',
          '&:hover': {
            backgroundColor: professionalColors.primary[300],
          },
        },
        outlined: {
          borderColor: professionalColors.primary[400],
          color: professionalColors.primary[400],
          borderWidth: '2px',
          '&:hover': {
            backgroundColor: professionalColors.primary[900],
            borderColor: professionalColors.primary[300],
            borderWidth: '2px',
          },
        },
        text: {
          color: professionalColors.primary[400],
          '&:hover': {
            backgroundColor: professionalColors.primary[900],
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
          border: `1px solid ${professionalColors.neutral[700]}`,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: professionalColors.neutral[800],
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[400],
              borderWidth: '2px',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[400],
              borderWidth: '2px',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A1A1A',
          color: '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
          borderBottom: `1px solid ${professionalColors.neutral[700]}`,
        },
      },
    },
  },
});

export default { professionalLightTheme, professionalDarkTheme };
