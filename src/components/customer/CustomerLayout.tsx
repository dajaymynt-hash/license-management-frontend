import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
  Tooltip,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  AccountCircle,
  Logout,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Dashboard,
  Menu as MenuIcon,
  Person as PersonIcon,
  Subscriptions,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { useTheme as useCustomTheme } from '../../contexts/ThemeContext';
import MobileCustomerBottomNavigation from './MobileCustomerBottomNavigation';

const drawerWidth = 280;
const collapsedDrawerWidth = 80;

const CustomerLayout: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useCustomTheme();
  const { user } = useSelector((state: RootState) => state.auth);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
  };

  const menuItems = [
    {
      text: 'Dashboard',
      icon: <Dashboard />,
      path: '/customer/dashboard',
    },
    {
      text: 'My Subscriptions',
      icon: <Subscriptions />,
      path: '/customer/subscriptions',
    },
    {
      text: 'Profile',
      icon: <PersonIcon />,
      path: '/customer/profile',
    },
  ];

  const drawer = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* User Profile Section */}
      <Box sx={{ 
        p: 2, 
        textAlign: 'center', 
        borderBottom: '1px solid', 
        borderColor: 'divider',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <Avatar sx={{ 
          width: sidebarOpen ? 64 : 48, 
          height: sidebarOpen ? 64 : 48, 
          bgcolor: 'primary.main', 
        }}>
          {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
        </Avatar>
      </Box>

      {/* Navigation Menu */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => handleNavigation(item.path)}
              sx={{
                flexDirection: sidebarOpen ? 'row' : 'column',
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
                alignItems: 'center',
                py: sidebarOpen ? 1 : 2,
                px: sidebarOpen ? 2 : 1,
                minHeight: sidebarOpen ? 48 : 64,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ 
                minWidth: sidebarOpen ? 40 : 'auto',
                justifyContent: 'center',
                mb: sidebarOpen ? 0 : 0.5
              }}>
                {item.icon}
              </ListItemIcon>
              {sidebarOpen && (
                <ListItemText 
                  primary={item.text} 
                  sx={{ 
                    '& .MuiListItemText-primary': {
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }
                  }}
                />
              )}
              {!sidebarOpen && (
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontSize: '0.7rem',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    color: location.pathname === item.path ? 'white' : 'inherit'
                  }}
                >
                  {item.text}
                </Typography>
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      {/* Theme Toggle */}
      <List>
        <ListItem disablePadding>
          <ListItemButton 
            onClick={toggleTheme}
            sx={{
              flexDirection: sidebarOpen ? 'row' : 'column',
              justifyContent: sidebarOpen ? 'flex-start' : 'center',
              alignItems: 'center',
              py: sidebarOpen ? 1 : 2,
              px: sidebarOpen ? 2 : 1,
              minHeight: sidebarOpen ? 48 : 64,
            }}
          >
            <ListItemIcon sx={{ 
              minWidth: sidebarOpen ? 40 : 'auto',
              justifyContent: 'center',
              mb: sidebarOpen ? 0 : 0.5
            }}>
              {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </ListItemIcon>
            {sidebarOpen && (
              <ListItemText primary={isDarkMode ? 'Light Mode' : 'Dark Mode'} />
            )}
            {!sidebarOpen && (
              <Typography 
                variant="caption" 
                sx={{ 
                  fontSize: '0.7rem',
                  textAlign: 'center',
                  lineHeight: 1.2,
                }}
              >
                {isDarkMode ? 'Light' : 'Dark'}
              </Typography>
            )}
          </ListItemButton>
        </ListItem>
      </List>

      <Divider />

      {/* Logout */}
      <List>
        <ListItem disablePadding>
          <ListItemButton 
            onClick={handleLogout}
            sx={{
              flexDirection: sidebarOpen ? 'row' : 'column',
              justifyContent: sidebarOpen ? 'flex-start' : 'center',
              alignItems: 'center',
              py: sidebarOpen ? 1 : 2,
              px: sidebarOpen ? 2 : 1,
              minHeight: sidebarOpen ? 48 : 64,
              color: 'error.main',
            }}
          >
            <ListItemIcon sx={{ 
              minWidth: sidebarOpen ? 40 : 'auto',
              justifyContent: 'center',
              mb: sidebarOpen ? 0 : 0.5,
              color: 'error.main'
            }}>
              <Logout />
            </ListItemIcon>
            {sidebarOpen && (
              <ListItemText primary="Logout" />
            )}
            {!sidebarOpen && (
              <Typography 
                variant="caption" 
                sx={{ 
                  fontSize: '0.7rem',
                  textAlign: 'center',
                  lineHeight: 1.2,
                  color: 'error.main'
                }}
              >
                Logout
              </Typography>
            )}
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${sidebarOpen ? drawerWidth : collapsedDrawerWidth}px)` },
          ml: { md: sidebarOpen ? `${drawerWidth}px` : `${collapsedDrawerWidth}px` },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          backgroundColor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar>
          <Tooltip title={sidebarOpen ? "Close sidebar" : "Open sidebar"}>
            <Box sx={{ position: 'relative', mr: 2 }}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ 
                  // Show more prominent styling when drawer is closed on desktop
                  ...(isMobile ? {} : !sidebarOpen && {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                    boxShadow: 2,
                  })
                }}
              >
                <MenuIcon />
              </IconButton>
              {/* Badge dot indicator */}
              {!isMobile && !sidebarOpen && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: 'secondary.main',
                    zIndex: 1,
                  }}
                />
              )}
            </Box>
          </Tooltip>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            License Management
          </Typography>

          <IconButton
            size="large"
            onClick={handleMenuOpen}
            color="inherit"
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem disabled>
              <Box>
                <Typography variant="subtitle2" fontWeight="bold">
                  {user?.name || 'User'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user?.email}
                </Typography>
              </Box>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: sidebarOpen ? drawerWidth : collapsedDrawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        
        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              overflowX: 'hidden',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { md: `calc(100% - ${sidebarOpen ? drawerWidth : collapsedDrawerWidth}px)` },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          // Add bottom padding for mobile navigation
          pb: { xs: 10, md: 3 },
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>

      {/* Mobile Bottom Navigation */}
      <MobileCustomerBottomNavigation />
    </Box>
  );
};

export default CustomerLayout;
