import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Alert,
  CircularProgress,
  Snackbar,
  useTheme,
  useMediaQuery,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  RequestQuote as RequestQuoteIcon,
  History as HistoryIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../../store';
import { apiClient, type Subscription } from '../../services/api';
import MobileCustomerStatsCard from '../../components/customer/MobileCustomerStatsCard';

const CustomerDashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // API-driven state
  const [allSubscriptions, setAllSubscriptions] = useState<Subscription[]>([]);
  
  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });

  // Fetch dashboard data on component mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if user is authenticated
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please log in to view your dashboard');
          return;
        }

        // Fetch user subscriptions
        const subscriptionsResponse = await apiClient.getUserSubscriptions();
        const subscriptions = Array.isArray(subscriptionsResponse) ? subscriptionsResponse : [];
        
        setAllSubscriptions(subscriptions);

      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard data';
        setError(errorMessage);
        setSnackbar({ open: true, message: errorMessage, severity: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate dashboard statistics
  const calculateDashboardStats = () => {
    const activeSubscriptions = allSubscriptions.filter(sub => sub.status === 'active');
    const totalSubscriptions = allSubscriptions.length;
    const pendingSubscriptions = allSubscriptions.filter(sub => sub.status === 'requested').length;
    const totalSpent = allSubscriptions.reduce((sum, sub) => sum + (sub.pack_price || 0), 0);

    return {
      activeSubscriptions: activeSubscriptions.length,
      totalSubscriptions,
      pendingSubscriptions,
      totalSpent,
    };
  };

  const stats = calculateDashboardStats();

  // Generate recent activity from subscriptions
  const generateRecentActivity = () => {
    const activities: Array<{
      id: number;
      type: string;
      description: string;
      timestamp: string;
      icon: React.ReactElement;
      color: string;
    }> = [];

    allSubscriptions.forEach(sub => {
      if (sub.assigned_at) {
        activities.push({
          id: sub.id,
          type: 'license_activated',
          description: `License activated: ${sub.pack_name || 'Unknown Package'}`,
          timestamp: sub.assigned_at,
          icon: <CheckCircleIcon />,
          color: 'success'
        });
      }
      
      if (sub.requested_at) {
        activities.push({
          id: sub.id + 1000,
          type: 'subscription_requested',
          description: `Subscription requested: ${sub.pack_name || 'Unknown Package'}`,
          timestamp: sub.requested_at,
          icon: <RequestQuoteIcon />,
          color: 'info'
        });
      }
    });

    // Sort by timestamp and return latest 3
    return activities
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 3);
  };

  const recentActivity = generateRecentActivity();

  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  const handleRequestSubscription = () => {
    navigate('/customer/subscriptions');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back! Here's an overview of your account.
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Mobile-Optimized Stats */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <MobileCustomerStatsCard
            activeSubscriptions={stats.activeSubscriptions}
            totalSubscriptions={stats.totalSubscriptions}
            pendingSubscriptions={stats.pendingSubscriptions}
            totalSpent={stats.totalSpent}
          />
        )}

        {/* Recent Activity */}
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Recent Activity
            </Typography>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                <CircularProgress />
              </Box>
            ) : recentActivity.length > 0 ? (
              <List>
                {recentActivity.map((activity) => (
                  <ListItem key={activity.id}>
                    <ListItemIcon>
                      <Box sx={{ color: `${activity.color}.main` }}>
                        {activity.icon}
                      </Box>
                    </ListItemIcon>
                    <ListItemText 
                      primary={activity.description}
                      secondary={formatTimestamp(activity.timestamp)}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                No recent activity
              </Typography>
            )}
          </CardContent>
        </Card>
      </Container>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CustomerDashboard;