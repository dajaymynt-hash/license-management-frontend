import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  People as PeopleIcon,
  Subscriptions as SubscriptionsIcon,
  PendingActions as PendingIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from '@mui/icons-material';
import { getCurrencyFontSize } from '../../utils/fontSizeUtils';

interface MobileDashboardStatsProps {
  totalCustomers: number;
  activeSubscriptions: number;
  pendingRequests: number;
  totalRevenue: number;
  customerChange?: number;
  subscriptionChange?: number;
  revenueChange?: number;
}

const MobileDashboardStats: React.FC<MobileDashboardStatsProps> = ({
  totalCustomers,
  activeSubscriptions,
  pendingRequests,
  totalRevenue,
  customerChange = 0,
  subscriptionChange = 0,
  revenueChange = 0,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Calculate dynamic font size for Total Revenue
  const totalRevenueData = getCurrencyFontSize(totalRevenue, '$', 2);

  const statsData = [
    {
      title: 'Total Customers',
      value: totalCustomers,
      icon: <PeopleIcon />,
      color: 'primary' as const,
      change: customerChange,
      gradient: 'linear-gradient(135deg, #2196f3 0%, #42a5f5 100%)',
      shadowColor: 'rgba(33, 150, 243, 0.3)',
    },
    {
      title: 'Active Subscriptions',
      value: activeSubscriptions,
      icon: <SubscriptionsIcon />,
      color: 'success' as const,
      change: subscriptionChange,
      gradient: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
      shadowColor: 'rgba(76, 175, 80, 0.3)',
    },
    {
      title: 'Pending Requests',
      value: pendingRequests,
      icon: <PendingIcon />,
      color: 'warning' as const,
      change: 0,
      gradient: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)',
      shadowColor: 'rgba(255, 152, 0, 0.3)',
    },
    {
      title: 'Total Revenue',
      value: totalRevenueData.value,
      fontSize: totalRevenueData.fontSize,
      icon: <MoneyIcon />,
      color: 'info' as const,
      change: revenueChange,
      gradient: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)',
      shadowColor: 'rgba(156, 39, 176, 0.3)',
    },
  ];

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUpIcon sx={{ fontSize: 16 }} />;
    if (change < 0) return <TrendingDownIcon sx={{ fontSize: 16 }} />;
    return null;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'success.main';
    if (change < 0) return 'error.main';
    return 'text.secondary';
  };

  if (isMobile) {
    // Mobile view - 2x2 grid with compact cards
    return (
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(2, 1fr)', 
        gap: 2,
        mb: 3 
      }}>
        {statsData.map((stat, index) => (
          <Card
            key={index}
            sx={{
              p: 2,
              borderRadius: 3,
              background: stat.gradient,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 8px 32px ${stat.shadowColor}`,
              height: 140,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: `0 12px 40px ${stat.shadowColor.replace('0.3', '0.4')}`,
              }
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

            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.95, fontSize: '0.7rem', fontWeight: 600, color: 'white' }}>
                  {stat.title}
                </Typography>
                <Typography variant="h5" fontWeight="bold" sx={{ 
                  fontSize: (stat as any).fontSize || '2.8rem', 
                  lineHeight: 1.2, 
                  color: 'white' 
                }}>
                  {stat.value}
                </Typography>
              </Box>
              <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  transform: 'scale(1.05)',
                  transition: 'transform 0.2s ease-in-out',
                }
              }}>
                {React.cloneElement(stat.icon, { sx: { color: 'white', fontSize: 20 } })}
              </Box>
            </Box>

            {/* Change indicator */}
            {stat.change !== 0 && (
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 0.5,
                mt: 'auto',
                position: 'relative',
                zIndex: 2
              }}>
                {getChangeIcon(stat.change)}
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    opacity: 0.95,
                    color: 'white'
                  }}
                >
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </Typography>
              </Box>
            )}
          </Card>
        ))}
      </Box>
    );
  }

  // Desktop view - 4x1 grid with larger cards
  return (
    <Box sx={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(4, 1fr)', 
      gap: 3,
      mb: 4 
    }}>
        {statsData.map((stat, index) => (
          <Card
            key={index}
            sx={{
              p: 3,
              borderRadius: 3,
              background: stat.gradient,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 8px 32px ${stat.shadowColor}`,
              minHeight: 160,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: `0 12px 40px ${stat.shadowColor.replace('0.3', '0.4')}`,
              }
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

            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.95, fontSize: '0.875rem', fontWeight: 600, mb: 1, color: 'white' }}>
                  {stat.title}
                </Typography>
                <Typography variant="h4" fontWeight="bold" sx={{ 
                  fontSize: (stat as any).fontSize || '2.8rem', 
                  lineHeight: 1.2, 
                  color: 'white' 
                }}>
                  {stat.value}
                </Typography>
              </Box>
              <Box sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  transform: 'scale(1.05)',
                  transition: 'transform 0.2s ease-in-out',
                }
              }}>
                {React.cloneElement(stat.icon, { sx: { color: 'white', fontSize: 28 } })}
              </Box>
            </Box>

            {/* Change indicator */}
            {stat.change !== 0 && (
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1,
                mt: 'auto',
                position: 'relative',
                zIndex: 2
              }}>
                {getChangeIcon(stat.change)}
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    opacity: 0.95,
                    color: 'white'
                  }}
                >
                  {stat.change > 0 ? '+' : ''}{stat.change}% from last month
                </Typography>
              </Box>
            )}
          </Card>
        ))}
    </Box>
  );
};

export default MobileDashboardStats;
