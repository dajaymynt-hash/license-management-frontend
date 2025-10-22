import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material';

interface MobileStatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  gradient?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const MobileStatsCard: React.FC<MobileStatsCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color = 'primary',
  gradient,
  trend,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const getGradient = () => {
    if (gradient) return gradient;
    
    const gradients = {
      primary: 'linear-gradient(135deg, #2196f3 0%, #42a5f5 100%)',
      secondary: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)',
      success: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
      warning: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)',
      error: 'linear-gradient(135deg, #f44336 0%, #ef5350 100%)',
      info: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)',
    };
    
    return gradients[color];
  };

  const getShadowColor = () => {
    const shadowColors = {
      primary: 'rgba(33, 150, 243, 0.3)',
      secondary: 'rgba(156, 39, 176, 0.3)',
      success: 'rgba(76, 175, 80, 0.3)',
      warning: 'rgba(255, 152, 0, 0.3)',
      error: 'rgba(244, 67, 54, 0.3)',
      info: 'rgba(156, 39, 176, 0.3)',
    };
    
    return shadowColors[color];
  };

  return (
    <Card
      sx={{
        height: '100%',
        background: getGradient(),
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        boxShadow: `0 8px 32px ${getShadowColor()}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 40px ${getShadowColor().replace('0.3', '0.4')}`,
        },
      }}
    >
      {/* Background Graphics */}
      <Box sx={{
        position: 'absolute',
        top: -30,
        right: -30,
        width: 100,
        height: 100,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.15)',
        opacity: 0.6
      }} />
      <Box sx={{
        position: 'absolute',
        top: -10,
        right: -10,
        width: 60,
        height: 60,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        opacity: 0.4
      }} />
      <Box sx={{
        position: 'absolute',
        bottom: -20,
        left: -20,
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.08)',
        opacity: 0.3
      }} />

      <CardContent sx={{ position: 'relative', zIndex: 2, p: { xs: 2, sm: 3 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start'
        }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                opacity: 0.95, 
                mb: { xs: 0.5, sm: 1 }, 
                color: 'white',
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                fontWeight: 600,
              }}
            >
              {title}
            </Typography>
            <Typography 
              variant={isMobile ? 'h4' : 'h3'} 
              fontWeight="bold" 
              sx={{ 
                color: 'white',
                fontSize: '2.8rem',
                lineHeight: 1.2,
                mb: { xs: 0.5, sm: 1 },
              }}
            >
              {value}
            </Typography>
            {subtitle && (
              <Typography 
                variant="body2" 
                sx={{ 
                  opacity: 0.9, 
                  color: 'white',
                  fontSize: { xs: '0.7rem', sm: '0.8rem' },
                  fontWeight: 500,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box sx={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: { xs: 40, sm: 48 }, 
            height: { xs: 40, sm: 48 },
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.2)',
            ml: 1,
            '&:hover': {
              transform: 'scale(1.05)',
              transition: 'transform 0.2s ease-in-out',
            }
          }}>
            {React.cloneElement(icon as React.ReactElement, { 
              sx: { color: 'white', fontSize: { xs: 20, sm: 24 } } 
            })}
          </Box>
        </Box>

        {trend && (
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 0.5, 
            mt: 'auto'
          }}>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'white',
                opacity: 0.95,
                fontSize: { xs: '0.65rem', sm: '0.75rem' },
                fontWeight: 600,
              }}
            >
              {trend.isPositive ? '+' : ''}{trend.value}%
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'white',
                opacity: 0.8,
                fontSize: { xs: '0.65rem', sm: '0.75rem' },
              }}
            >
              vs last period
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default MobileStatsCard;
