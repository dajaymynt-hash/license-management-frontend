import React from 'react';
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  useTheme,
  useMediaQuery,
  Badge,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Inventory as InventoryIcon,
  Subscriptions as SubscriptionsIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface MobileBottomNavigationProps {
  pendingCount?: number;
}

const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  pendingCount = 0,
}) => {
  // Force refresh to clear any cached issues
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navigationItems = [
    {
      label: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/admin/dashboard',
      value: 'dashboard',
    },
    {
      label: 'Customers',
      icon: <PeopleIcon />,
      path: '/admin/customers',
      value: 'customers',
    },
    {
      label: 'Packs',
      icon: <InventoryIcon />,
      path: '/admin/packs',
      value: 'packs',
    },
    {
      label: 'Subscriptions',
      icon: <SubscriptionsIcon />,
      path: '/admin/subscriptions',
      value: 'subscriptions',
    },
  ];

  const getCurrentValue = () => {
    const currentPath = location.pathname;
    const currentItem = navigationItems.find(item => 
      item.path !== '#' && currentPath.startsWith(item.path)
    );
    return currentItem?.value || 'dashboard';
  };

  const handleNavigation = (_event: React.SyntheticEvent, newValue: string) => {
    const item = navigationItems.find(nav => nav.value === newValue);
    if (item && item.path !== '#') {
      navigate(item.path);
    }
  };

  if (!isMobile) {
    return null;
  }

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: theme.zIndex.appBar,
        borderTop: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
        boxShadow: '0 -2px 8px rgba(0,0,0,0.1)',
      }}
      elevation={3}
    >
      <BottomNavigation
        value={getCurrentValue()}
        onChange={handleNavigation}
        showLabels
        sx={{
          height: 64,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            padding: '6px 8px',
            '&.Mui-selected': {
              color: theme.palette.primary.main,
              '& .MuiSvgIcon-root': {
                fontSize: '1.5rem',
              },
            },
            '& .MuiSvgIcon-root': {
              fontSize: '1.25rem',
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
              fontWeight: 500,
              marginTop: '4px',
            },
          },
        }}
      >
        {navigationItems.map((item) => (
          <BottomNavigationAction
            key={item.value}
            label={item.label}
            value={item.value}
            icon={
              item.value === 'subscriptions' && pendingCount > 0 ? (
                <Badge
                  badgeContent={pendingCount}
                  color="error"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '0.75rem',
                      height: 18,
                      minWidth: 18,
                      right: -6,
                      top: -2,
                    },
                  }}
                >
                  {item.icon}
                </Badge>
              ) : (
                item.icon
              )
            }
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default MobileBottomNavigation;
