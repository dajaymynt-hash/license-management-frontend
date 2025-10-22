import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  LinearProgress,
  CircularProgress,
  Alert,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { apiClient } from '../../services/api';
import MobileDashboardStats from '../../components/admin/MobileDashboardStats';
import {
  People as PeopleIcon,
  Subscriptions as SubscriptionsIcon,
  PendingActions as PendingIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

interface DashboardStats {
  totalCustomers: number;
  activeSubscriptions: number;
  pendingRequests: number;
  totalRevenue: number;
  customerChange: number;
  subscriptionChange: number;
  revenueChange: number;
}

interface RecentActivity {
  id: number;
  type: 'subscription_approved' | 'subscription_requested' | 'customer_created' | 'subscription_deactivated';
  customer: string;
  pack?: string;
  timestamp: string;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 0,
    activeSubscriptions: 0,
    pendingRequests: 0,
    totalRevenue: 0,
    customerChange: 0,
    subscriptionChange: 0,
    revenueChange: 0,
  });

  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Fetching dashboard data...');
        
        // Fetch customers using the proper API client
        const customersResponse = await apiClient.getCustomers({
          page: 1,
          limit: 100, // Get all customers for stats
        });
        const customers = customersResponse.customers || [];
        
        // Fetch subscriptions using the proper API client
        const subscriptionsResponse = await apiClient.getAllSubscriptions({
          page: 1,
          limit: 100, // Get all subscriptions for stats
        });
        const subscriptions = subscriptionsResponse.subscriptions || [];
        
        console.log('Dashboard data fetched:', { 
          customersCount: customers.length, 
          subscriptionsCount: subscriptions.length,
          customers: customers,
          subscriptions: subscriptions 
        });
        
        // Calculate stats
        const totalCustomers = customers.length;
        const activeSubscriptions = subscriptions.filter((sub: any) => sub.status === 'active').length;
        const pendingRequests = subscriptions.filter((sub: any) => sub.status === 'requested').length;
        const totalRevenue = subscriptions
          .filter((sub: any) => sub.status === 'active')
          .reduce((sum: number, sub: any) => sum + (sub.pack_price || 0), 0);
        
        setStats({
          totalCustomers,
          activeSubscriptions,
          pendingRequests,
          totalRevenue,
          customerChange: 0, // TODO: Calculate from historical data
          subscriptionChange: 0, // TODO: Calculate from historical data
          revenueChange: 0, // TODO: Calculate from historical data
        });

        // Create recent activities from subscriptions
        const activities: RecentActivity[] = subscriptions
          .slice(0, 5) // Get latest 5
          .map((sub: any) => ({
            id: sub.id,
            type: sub.status === 'active' ? 'subscription_approved' : 
                  sub.status === 'requested' ? 'subscription_requested' : 
                  sub.status === 'deactivated' ? 'subscription_deactivated' : 'subscription_approved',
            customer: sub.user_name || 'Unknown Customer',
            pack: sub.pack_name || 'Unknown Pack',
            timestamp: sub.requested_at || sub.approved_at || new Date().toISOString(),
          }));
        
        setRecentActivities(activities);
        
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to load dashboard data';
        setError(errorMessage);
        
        // Set empty data on error
        setStats({
          totalCustomers: 0,
          activeSubscriptions: 0,
          pendingRequests: 0,
          totalRevenue: 0,
          customerChange: 0,
          subscriptionChange: 0,
          revenueChange: 0,
        });
        setRecentActivities([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'subscription_approved':
        return <CheckCircleIcon />;
      case 'subscription_requested':
        return <ScheduleIcon />;
      case 'customer_created':
        return <PeopleIcon />;
      case 'subscription_deactivated':
        return <CancelIcon />;
      default:
        return <WarningIcon />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'subscription_approved':
        return 'success.main';
      case 'subscription_requested':
        return 'warning.main';
      case 'customer_created':
        return 'primary.main';
      case 'subscription_deactivated':
        return 'error.main';
      default:
        return 'text.secondary';
    }
  };

  const getActivityDescription = (activity: RecentActivity) => {
    switch (activity.type) {
      case 'subscription_approved':
        return `Approved ${activity.pack} subscription for ${activity.customer}`;
      case 'subscription_requested':
        return `${activity.customer} requested ${activity.pack} subscription`;
      case 'customer_created':
        return `New customer ${activity.customer} registered`;
      case 'subscription_deactivated':
        return `Deactivated ${activity.pack} subscription for ${activity.customer}`;
      default:
        return 'Unknown activity';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
            <CircularProgress />
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Dashboard Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1 }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {user?.name || 'Admin'}! Here's your system overview.
          </Typography>
        </Box>
          
        {error && (
          <Alert 
            severity="error" 
            sx={{ mb: 3 }} 
            onClose={() => setError(null)}
          >
            {error}
          </Alert>
        )}

        {/* Mobile-Optimized Stats */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4, mb: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <MobileDashboardStats
            totalCustomers={stats.totalCustomers}
            activeSubscriptions={stats.activeSubscriptions}
            pendingRequests={stats.pendingRequests}
            totalRevenue={stats.totalRevenue}
            customerChange={stats.customerChange}
            subscriptionChange={stats.subscriptionChange}
            revenueChange={stats.revenueChange}
          />
        )}

        <Grid container spacing={4}>
          {/* Recent Activities */}
          <Grid size={{ xs: 12, lg: isMobile ? 12 : 8 }}>
            <Card sx={{ mb: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 4 }}>
                  Recent Activities
                </Typography>
                
                {loading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : recentActivities.length > 0 ? (
                  <List>
                    {recentActivities.map((activity) => (
                      <ListItem key={activity.id}>
                        <ListItemIcon>
                          <Box sx={{ color: getActivityColor(activity.type) }}>
                            {getActivityIcon(activity.type)}
                          </Box>
                        </ListItemIcon>
                        <ListItemText 
                          primary={getActivityDescription(activity)}
                          secondary={formatTimeAgo(activity.timestamp)}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                    No recent activities
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar - Hidden on mobile */}
          {!isMobile && (
            <Grid size={{ xs: 12, lg: 4 }}>
              {/* Quick Actions */}
              <Card sx={{ mb: 4 }}>
                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Quick Actions
                  </Typography>
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: { xs: 1.5, sm: 2 }
                  }}>
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<PeopleIcon />}
                      onClick={() => navigate('/admin/customers')}
                      size="large"
                      sx={{ 
                        py: { xs: 1.5, sm: 2 },
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }}
                    >
                      Manage Customers
                    </Button>
                    
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<SubscriptionsIcon />}
                      onClick={() => navigate('/admin/subscriptions')}
                      size="large"
                      sx={{ 
                        py: { xs: 1.5, sm: 2 },
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }}
                    >
                      View Subscriptions
                    </Button>
                    
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<PendingIcon />}
                      onClick={() => navigate('/admin/subscriptions?status=pending')}
                      size="large"
                      sx={{ 
                        py: { xs: 1.5, sm: 2 },
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }}
                    >
                      Review Pending Requests
                    </Button>
                    
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<SubscriptionsIcon />}
                      onClick={() => navigate('/admin/packs')}
                      size="large"
                      sx={{ 
                        py: { xs: 1.5, sm: 2 },
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }}
                    >
                      Manage Subscription Packs
                    </Button>
                  </Box>
                </CardContent>
              </Card>

            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
