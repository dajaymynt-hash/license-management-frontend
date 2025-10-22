import React, { useState } from 'react';
import {
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  useTheme,
  useMediaQuery,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  PersonAdd as PersonAddIcon,
  Inventory as InventoryIcon,
  Subscriptions as SubscriptionsIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface MobileFABProps {
  onRefresh?: () => void;
  onSearch?: () => void;
}

const MobileFAB: React.FC<MobileFABProps> = ({
  onRefresh,
  onSearch,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getActions = () => {
    const currentPath = location.pathname;
    const actions = [];

    // Common actions
    if (onRefresh) {
      actions.push({
        icon: <RefreshIcon />,
        name: 'Refresh',
        onClick: onRefresh,
      });
    }

    if (onSearch) {
      actions.push({
        icon: <SearchIcon />,
        name: 'Search',
        onClick: onSearch,
      });
    }

    // Page-specific actions
    if (currentPath.includes('/customers')) {
      actions.push({
        icon: <PersonAddIcon />,
        name: 'Add Customer',
        onClick: () => {
          // This would trigger the add customer dialog
          const event = new CustomEvent('openAddCustomer');
          window.dispatchEvent(event);
        },
      });
    } else if (currentPath.includes('/packs')) {
      actions.push({
        icon: <InventoryIcon />,
        name: 'Create Pack',
        onClick: () => {
          const event = new CustomEvent('openCreatePack');
          window.dispatchEvent(event);
        },
      });
    } else if (currentPath.includes('/subscriptions')) {
      actions.push({
        icon: <SubscriptionsIcon />,
        name: 'View Pending',
        onClick: () => navigate('/admin/subscriptions?status=requested'),
      });
    }

    return actions;
  };

  if (!isMobile) {
    return null;
  }

  const actions = getActions();

  if (actions.length === 0) {
    return null;
  }

  return (
    <SpeedDial
      ariaLabel="Quick Actions"
      sx={{
        position: 'fixed',
        bottom: 80, // Above bottom navigation
        right: 16,
        zIndex: theme.zIndex.speedDial,
        '& .MuiFab-primary': {
          width: 56,
          height: 56,
          backgroundColor: theme.palette.primary.main,
          '&:hover': {
            backgroundColor: theme.palette.primary.dark,
          },
        },
      }}
      icon={<SpeedDialIcon />}
      onClose={handleClose}
      onOpen={handleOpen}
      open={open}
    >
      {actions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          onClick={() => {
            action.onClick();
            handleClose();
          }}
          sx={{
            '& .MuiFab-primary': {
              width: 48,
              height: 48,
            },
          }}
        />
      ))}
    </SpeedDial>
  );
};

export default MobileFAB;
