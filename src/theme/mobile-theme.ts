import { createTheme, ThemeOptions } from '@mui/material/styles';
import { professionalColors } from './professional-theme';

// Mobile-optimized theme configuration
export const mobileThemeOptions: ThemeOptions = {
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
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: professionalColors.neutral[900],
      secondary: professionalColors.neutral[600],
    },
    divider: professionalColors.neutral[200],
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2rem', // Reduced from 3.5rem for mobile
      lineHeight: 1.2,
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h2: {
      fontSize: '1.75rem', // Reduced from 2.75rem
      lineHeight: 1.3,
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '1.5rem', // Reduced from 2.25rem
      lineHeight: 1.3,
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.25rem', // Reduced from 1.875rem
      lineHeight: 1.4,
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.125rem', // Reduced from 1.5rem
      lineHeight: 1.4,
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem', // Reduced from 1.25rem
      lineHeight: 1.4,
      fontWeight: 600,
    },
    body1: {
      fontSize: '0.875rem', // Reduced from 1rem
      lineHeight: 1.6,
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.8rem', // Reduced from 0.875rem
      lineHeight: 1.5,
      fontWeight: 400,
    },
    button: {
      fontSize: '0.875rem',
      lineHeight: 1.4,
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.02em',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12, // Increased for better mobile touch targets
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          padding: '14px 24px', // Increased padding for better touch targets
          fontSize: '0.875rem',
          minHeight: 44, // Minimum touch target size
          boxShadow: 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-1px)',
          },
        },
        sizeSmall: {
          padding: '10px 16px',
          minHeight: 36,
          fontSize: '0.8rem',
        },
        sizeLarge: {
          padding: '18px 32px',
          minHeight: 52,
          fontSize: '1rem',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 44, // Minimum touch target
          minHeight: 44,
          padding: 10,
          '&.MuiIconButton-sizeSmall': {
            minWidth: 36,
            minHeight: 36,
            padding: 8,
          },
          '&.MuiIconButton-sizeLarge': {
            minWidth: 52,
            minHeight: 52,
            padding: 12,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16, // Increased for mobile
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${professionalColors.neutral[200]}`,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#FFFFFF',
            minHeight: 44, // Minimum touch target
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[400],
              borderWidth: '2px',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: professionalColors.primary[600],
              borderWidth: '2px',
            },
          },
          '& .MuiFormLabel-root': {
            color: professionalColors.secondary[600],
            fontSize: '0.875rem',
            '&.Mui-focused': {
              color: professionalColors.primary[600],
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          minHeight: 32, // Minimum touch target
          fontSize: '0.8rem',
          fontWeight: 500,
          '& .MuiChip-label': {
            paddingLeft: 12,
            paddingRight: 12,
          },
        },
        sizeSmall: {
          minHeight: 28,
          fontSize: '0.75rem',
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          height: 64, // Increased height for better touch targets
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            padding: '8px 12px',
            '&.Mui-selected': {
              color: professionalColors.primary[600],
            },
            '& .MuiSvgIcon-root': {
              fontSize: '1.5rem',
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
              fontWeight: 500,
              marginTop: '4px',
            },
          },
        },
      },
    },
    MuiSpeedDial: {
      styleOverrides: {
        fab: {
          width: 56,
          height: 56,
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiSpeedDialAction: {
      styleOverrides: {
        fab: {
          width: 48,
          height: 48,
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: professionalColors.neutral[900],
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          borderBottom: `1px solid ${professionalColors.neutral[200]}`,
          minHeight: 64, // Increased for better touch targets
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 64,
          paddingLeft: 16,
          paddingRight: 16,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          minHeight: 48, // Minimum touch target
          paddingLeft: 16,
          paddingRight: 16,
          borderRadius: 8,
          margin: '2px 8px',
          '&:hover': {
            backgroundColor: professionalColors.primary[50],
          },
          '&.Mui-selected': {
            backgroundColor: professionalColors.primary[100],
            '&:hover': {
              backgroundColor: professionalColors.primary[200],
            },
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          margin: 16, // Add margin for mobile
          maxHeight: 'calc(100vh - 32px)',
          '&.MuiDialog-paperFullScreen': {
            margin: 0,
            borderRadius: 0,
          },
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: '20px 24px 16px',
          fontSize: '1.25rem',
          fontWeight: 600,
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '0 24px 20px',
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '16px 24px 24px',
          gap: 12,
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
};

export const mobileTheme = createTheme(mobileThemeOptions);
