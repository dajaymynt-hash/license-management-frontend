import React from 'react';
import { ThemeProvider, useMediaQuery, useTheme } from '@mui/material';
import { mobileTheme } from '../../theme/mobile-theme';
import { professionalLightTheme } from '../../theme/professional-theme';

interface MobileThemeProviderProps {
  children: React.ReactNode;
}

const MobileThemeProvider: React.FC<MobileThemeProviderProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <ThemeProvider theme={isMobile ? mobileTheme : professionalLightTheme}>
      {children}
    </ThemeProvider>
  );
};

export default MobileThemeProvider;
