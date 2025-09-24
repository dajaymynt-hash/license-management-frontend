import { createTheme } from '@mui/material/styles';

// Material Design 3 Color Tokens
const colorTokens = {
  light: {
    primary: {
      50: '#F3F0FF',
      100: '#E9E0FF',
      200: '#D6C7FF',
      300: '#B8A3FF',
      400: '#9A7AFF',
      500: '#7C4DFF',
      600: '#6750A4',
      700: '#5A3F8C',
      800: '#4D3474',
      900: '#40295C',
    },
    secondary: {
      50: '#F5F4F6',
      100: '#E8E5EA',
      200: '#D1CCD5',
      300: '#B4AEB8',
      400: '#9A919C',
      500: '#80747F',
      600: '#625B71',
      700: '#4A4458',
      800: '#332D41',
      900: '#1D192B',
    },
    surface: {
      main: '#FEF7FF',
      container: '#F3EDF7',
      containerHigh: '#E8DEF8',
      containerHighest: '#E0D5F0',
    },
    error: {
      container: '#FFDAD6',
      onContainer: '#410002',
    },
  },
  dark: {
    primary: {
      50: '#F3F0FF',
      100: '#E9E0FF',
      200: '#D6C7FF',
      300: '#B8A3FF',
      400: '#9A7AFF',
      500: '#7C4DFF',
      600: '#6750A4',
      700: '#5A3F8C',
      800: '#4D3474',
      900: '#40295C',
    },
    secondary: {
      50: '#F5F4F6',
      100: '#E8E5EA',
      200: '#D1CCD5',
      300: '#B4AEB8',
      400: '#9A919C',
      500: '#80747F',
      600: '#625B71',
      700: '#4A4458',
      800: '#332D41',
      900: '#1D192B',
    },
    surface: {
      main: '#141218',
      container: '#1D1B20',
      containerHigh: '#2B2930',
      containerHighest: '#36343B',
    },
    error: {
      container: '#93000A',
      onContainer: '#FFDAD6',
    },
  },
};

// Light Theme
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colorTokens.light.primary[600],
      light: colorTokens.light.primary[400],
      dark: colorTokens.light.primary[800],
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: colorTokens.light.secondary[600],
      light: colorTokens.light.secondary[400],
      dark: colorTokens.light.secondary[800],
      contrastText: '#FFFFFF',
    },
    background: {
      default: colorTokens.light.surface.main,
      paper: colorTokens.light.surface.container,
    },
    surface: {
      main: colorTokens.light.surface.main,
      container: colorTokens.light.surface.container,
      containerHigh: colorTokens.light.surface.containerHigh,
      containerHighest: colorTokens.light.surface.containerHighest,
    },
    error: {
      main: '#BA1A1A',
      light: '#FFDAD6',
      dark: '#93000A',
      contrastText: '#FFFFFF',
    },
    text: {
      primary: '#1C1B1F',
      secondary: '#49454F',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '57px',
      lineHeight: '64px',
      fontWeight: 400,
      letterSpacing: '-0.25px',
    },
    h2: {
      fontSize: '45px',
      lineHeight: '52px',
      fontWeight: 400,
    },
    h3: {
      fontSize: '36px',
      lineHeight: '44px',
      fontWeight: 400,
    },
    h4: {
      fontSize: '32px',
      lineHeight: '40px',
      fontWeight: 400,
    },
    h5: {
      fontSize: '28px',
      lineHeight: '36px',
      fontWeight: 400,
    },
    h6: {
      fontSize: '24px',
      lineHeight: '32px',
      fontWeight: 400,
    },
    subtitle1: {
      fontSize: '22px',
      lineHeight: '28px',
      fontWeight: 400,
    },
    subtitle2: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 500,
    },
    body1: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 400,
    },
    body2: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 400,
    },
    button: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 500,
      textTransform: 'none',
    },
    caption: {
      fontSize: '12px',
      lineHeight: '16px',
      fontWeight: 400,
    },
    overline: {
      fontSize: '10px',
      lineHeight: '16px',
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          textTransform: 'none',
          fontWeight: 500,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          },
        },
        contained: {
          backgroundColor: colorTokens.light.primary[600],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: colorTokens.light.primary[700],
          },
        },
        outlined: {
          borderColor: colorTokens.light.primary[600],
          color: colorTokens.light.primary[600],
          '&:hover': {
            backgroundColor: colorTokens.light.primary[50],
            borderColor: colorTokens.light.primary[700],
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: colorTokens.light.primary[600],
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: colorTokens.light.primary[600],
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colorTokens.light.surface.main,
          color: colorTokens.light.secondary[600],
          boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        },
      },
    },
  },
});

// Dark Theme
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colorTokens.dark.primary[400],
      light: colorTokens.dark.primary[300],
      dark: colorTokens.dark.primary[600],
      contrastText: '#000000',
    },
    secondary: {
      main: colorTokens.dark.secondary[400],
      light: colorTokens.dark.secondary[300],
      dark: colorTokens.dark.secondary[600],
      contrastText: '#000000',
    },
    background: {
      default: colorTokens.dark.surface.main,
      paper: colorTokens.dark.surface.container,
    },
    surface: {
      main: colorTokens.dark.surface.main,
      container: colorTokens.dark.surface.container,
      containerHigh: colorTokens.dark.surface.containerHigh,
      containerHighest: colorTokens.dark.surface.containerHighest,
    },
    error: {
      main: '#FFB4AB',
      light: '#FFDAD6',
      dark: '#93000A',
      contrastText: '#000000',
    },
    text: {
      primary: '#E6E1E5',
      secondary: '#CAC4D0',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '57px',
      lineHeight: '64px',
      fontWeight: 400,
      letterSpacing: '-0.25px',
    },
    h2: {
      fontSize: '45px',
      lineHeight: '52px',
      fontWeight: 400,
    },
    h3: {
      fontSize: '36px',
      lineHeight: '44px',
      fontWeight: 400,
    },
    h4: {
      fontSize: '32px',
      lineHeight: '40px',
      fontWeight: 400,
    },
    h5: {
      fontSize: '28px',
      lineHeight: '36px',
      fontWeight: 400,
    },
    h6: {
      fontSize: '24px',
      lineHeight: '32px',
      fontWeight: 400,
    },
    subtitle1: {
      fontSize: '22px',
      lineHeight: '28px',
      fontWeight: 400,
    },
    subtitle2: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 500,
    },
    body1: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 400,
    },
    body2: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 400,
    },
    button: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 500,
      textTransform: 'none',
    },
    caption: {
      fontSize: '12px',
      lineHeight: '16px',
      fontWeight: 400,
    },
    overline: {
      fontSize: '10px',
      lineHeight: '16px',
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          textTransform: 'none',
          fontWeight: 500,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          },
        },
        contained: {
          backgroundColor: colorTokens.dark.primary[400],
          color: '#000000',
          '&:hover': {
            backgroundColor: colorTokens.dark.primary[300],
          },
        },
        outlined: {
          borderColor: colorTokens.dark.primary[400],
          color: colorTokens.dark.primary[400],
          '&:hover': {
            backgroundColor: colorTokens.dark.primary[900],
            borderColor: colorTokens.dark.primary[300],
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: colorTokens.dark.primary[400],
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: colorTokens.dark.primary[400],
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colorTokens.dark.surface.main,
          color: colorTokens.dark.secondary[400],
          boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        },
      },
    },
  },
});

export default { lightTheme, darkTheme };
