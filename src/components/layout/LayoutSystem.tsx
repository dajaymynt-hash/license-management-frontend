import React from 'react';
import { Box, Container, Grid, Stack, useTheme } from '@mui/material';

// Spacing System Component
interface SpacingProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  direction?: 'vertical' | 'horizontal';
}

export const Spacing: React.FC<SpacingProps> = ({ 
  children, 
  size = 'md', 
  direction = 'vertical' 
}) => {
  const theme = useTheme();
  
  const spacingMap = {
    xs: theme.spacing(0.5),   // 4px
    sm: theme.spacing(1),     // 8px
    md: theme.spacing(2),     // 16px
    lg: theme.spacing(3),     // 24px
    xl: theme.spacing(4),     // 32px
    xxl: theme.spacing(6),    // 48px
    xxxl: theme.spacing(8),   // 64px
  };

  const spacing = spacingMap[size];

  return (
    <Box
      sx={{
        ...(direction === 'vertical' && {
          marginTop: spacing,
          marginBottom: spacing,
        }),
        ...(direction === 'horizontal' && {
          marginLeft: spacing,
          marginRight: spacing,
        }),
      }}
    >
      {children}
    </Box>
  );
};

// Section Container Component
interface SectionProps {
  children: React.ReactNode;
  backgroundColor?: string;
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  backgroundColor = 'transparent',
  padding = 'xl',
  maxWidth = 'xl',
  id,
}) => {
  const theme = useTheme();
  
  const paddingMap = {
    xs: theme.spacing(2),     // 16px
    sm: theme.spacing(4),     // 32px
    md: theme.spacing(6),     // 48px
    lg: theme.spacing(8),     // 64px
    xl: theme.spacing(10),    // 80px
    xxl: theme.spacing(12),   // 96px
    xxxl: theme.spacing(16),  // 128px
  };

  return (
    <Box
      id={id}
      sx={{
        backgroundColor,
        paddingY: paddingMap[padding],
        width: '100%',
      }}
    >
      <Container maxWidth={maxWidth}>
        {children}
      </Container>
    </Box>
  );
};

// Grid System Component
interface GridContainerProps {
  children: React.ReactNode;
  spacing?: number;
  alignItems?: 'stretch' | 'center' | 'flex-start' | 'flex-end' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
}

export const GridContainer: React.FC<GridContainerProps> = ({
  children,
  spacing = 3,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
}) => {
  return (
    <Grid
      container
      spacing={spacing}
      alignItems={alignItems}
      justifyContent={justifyContent}
    >
      {children}
    </Grid>
  );
};

// Grid Item Component
interface GridItemProps {
  children: React.ReactNode;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  alignItems?: 'stretch' | 'center' | 'flex-start' | 'flex-end' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
}

export const GridItem: React.FC<GridItemProps> = ({
  children,
  xs = 12,
  sm,
  md,
  lg,
  xl,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
}) => {
  return (
    <Grid
      size={{ xs, sm, md, lg, xl }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems,
        justifyContent,
      }}
    >
      {children}
    </Grid>
  );
};

// Stack Component with consistent spacing
interface StackContainerProps {
  children: React.ReactNode;
  direction?: 'row' | 'column';
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  alignItems?: 'stretch' | 'center' | 'flex-start' | 'flex-end' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  wrap?: boolean;
}

export const StackContainer: React.FC<StackContainerProps> = ({
  children,
  direction = 'column',
  spacing = 'md',
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  wrap = false,
}) => {
  const theme = useTheme();
  
  const spacingMap = {
    xs: theme.spacing(0.5),   // 4px
    sm: theme.spacing(1),     // 8px
    md: theme.spacing(2),     // 16px
    lg: theme.spacing(3),     // 24px
    xl: theme.spacing(4),     // 32px
    xxl: theme.spacing(6),    // 48px
    xxxl: theme.spacing(8),   // 64px
  };

  return (
    <Stack
      direction={direction}
      spacing={spacingMap[spacing]}
      alignItems={alignItems}
      justifyContent={justifyContent}
      sx={{
        flexWrap: wrap ? 'wrap' : 'nowrap',
      }}
    >
      {children}
    </Stack>
  );
};

// Centered Content Component
interface CenteredContentProps {
  children: React.ReactNode;
  maxWidth?: string | number;
  textAlign?: 'left' | 'center' | 'right';
}

export const CenteredContent: React.FC<CenteredContentProps> = ({
  children,
  maxWidth = '800px',
  textAlign = 'center',
}) => {
  return (
    <Box
      sx={{
        maxWidth,
        margin: '0 auto',
        textAlign,
        width: '100%',
      }}
    >
      {children}
    </Box>
  );
};

// Flex Container Component
interface FlexContainerProps {
  children: React.ReactNode;
  direction?: 'row' | 'column';
  alignItems?: 'stretch' | 'center' | 'flex-start' | 'flex-end' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  wrap?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
}

export const FlexContainer: React.FC<FlexContainerProps> = ({
  children,
  direction = 'row',
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  gap = 'md',
  wrap = false,
  fullWidth = false,
  fullHeight = false,
}) => {
  const theme = useTheme();
  
  const gapMap = {
    xs: theme.spacing(0.5),   // 4px
    sm: theme.spacing(1),     // 8px
    md: theme.spacing(2),     // 16px
    lg: theme.spacing(3),     // 24px
    xl: theme.spacing(4),     // 32px
    xxl: theme.spacing(6),    // 48px
    xxxl: theme.spacing(8),   // 64px
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: direction,
        alignItems,
        justifyContent,
        gap: gapMap[gap],
        flexWrap: wrap ? 'wrap' : 'nowrap',
        width: fullWidth ? '100%' : 'auto',
        height: fullHeight ? '100%' : 'auto',
      }}
    >
      {children}
    </Box>
  );
};

// Responsive Container Component
interface ResponsiveContainerProps {
  children: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  center?: boolean;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  maxWidth = 'xl',
  padding = 'md',
  center = true,
}) => {
  const theme = useTheme();
  
  const paddingMap = {
    xs: theme.spacing(1),     // 8px
    sm: theme.spacing(2),     // 16px
    md: theme.spacing(3),     // 24px
    lg: theme.spacing(4),     // 32px
    xl: theme.spacing(5),     // 40px
    xxl: theme.spacing(6),    // 48px
    xxxl: theme.spacing(8),   // 64px
  };

  return (
    <Container
      maxWidth={maxWidth}
      sx={{
        paddingX: paddingMap[padding],
        ...(center && {
          margin: '0 auto',
        }),
      }}
    >
      {children}
    </Container>
  );
};

