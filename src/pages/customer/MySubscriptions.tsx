import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  LinearProgress,
  Alert,
  CircularProgress,
  Snackbar,
  useTheme,
  useMediaQuery,
  Grid,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
} from '@mui/material';
import {
  Subscriptions as SubscriptionsIcon,
  RequestQuote as RequestQuoteIcon,
  Cancel as CancelIcon,
  History as HistoryIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Schedule as ScheduleIcon,
  PlayArrow as ActiveIcon,
  Pending as PendingIcon,
  Block as RejectedIcon,
  AccessTime as ExpiredIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../../store';
import { apiClient, type Subscription, type SubscriptionPack } from '../../services/api';

const MySubscriptions: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // API-driven state
  const [allSubscriptions, setAllSubscriptions] = useState<Subscription[]>([]);
  const [availablePacks, setAvailablePacks] = useState<SubscriptionPack[]>([]);
  const [showApiKey, setShowApiKey] = useState<{ [key: number]: boolean }>({});
  
  // Filter state
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });

  // Fetch subscriptions data on component mount
  useEffect(() => {
    const fetchSubscriptionsData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if user is authenticated
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please log in to view your subscriptions');
          return;
        }

        // Fetch user subscriptions
        const subscriptionsResponse = await apiClient.getUserSubscriptions();
        const subscriptions = Array.isArray(subscriptionsResponse) ? subscriptionsResponse : [];
        
        // Fetch available packs
        const packsResponse = await apiClient.getSubscriptionPacks();
        const packs = Array.isArray(packsResponse) ? packsResponse : [];

        setAllSubscriptions(subscriptions);
        setAvailablePacks(packs);

      } catch (err) {
        console.error('Failed to fetch subscriptions data:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to load subscriptions data';
        setError(errorMessage);
        setSnackbar({ open: true, message: errorMessage, severity: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptionsData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'requested':
        return 'warning';
      case 'approved':
        return 'info';
      case 'rejected':
        return 'error';
      case 'expired':
        return 'default';
      case 'inactive':
        return 'error';
      default:
        return 'info';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon />;
      case 'requested':
        return <ScheduleIcon />;
      case 'approved':
        return <CheckCircleIcon />;
      case 'rejected':
        return <CancelIcon />;
      case 'expired':
        return <WarningIcon />;
      case 'inactive':
        return <CancelIcon />;
      default:
        return <ScheduleIcon />;
    }
  };

  const calculateDaysRemaining = (expiresAt: string) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const calculateProgress = (assignedAt: string | undefined, expiresAt: string | undefined) => {
    if (!assignedAt || !expiresAt) return 0;
    const now = new Date();
    const start = new Date(assignedAt);
    const end = new Date(expiresAt);
    const total = end.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();
    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  };

  const toggleApiKeyVisibility = (subscriptionId: number) => {
    setShowApiKey(prev => ({
      ...prev,
      [subscriptionId]: !prev[subscriptionId]
    }));
  };

  const generateApiKey = (subscription: Subscription) => {
    // Generate a mock API key based on subscription data
    const prefix = subscription.pack_sku?.toUpperCase() || 'API';
    const id = subscription.id.toString().padStart(4, '0');
    const timestamp = new Date(subscription.assigned_at || subscription.requested_at).getTime().toString(36);
    return `${prefix}-${id}-${timestamp}`.toUpperCase();
  };

  // Filter subscriptions based on status
  const filteredSubscriptions = allSubscriptions.filter(subscription => {
    if (statusFilter === 'all') return true;
    return subscription.status === statusFilter;
  });

  // Calculate status counts
  const statusCounts = {
    all: allSubscriptions.length,
    active: allSubscriptions.filter(sub => sub.status === 'active').length,
    requested: allSubscriptions.filter(sub => sub.status === 'requested').length,
    approved: allSubscriptions.filter(sub => sub.status === 'approved').length,
    rejected: allSubscriptions.filter(sub => sub.status === 'rejected').length,
    expired: allSubscriptions.filter(sub => sub.status === 'expired').length,
    inactive: allSubscriptions.filter(sub => sub.status === 'inactive').length,
  };

  const handleStatusFilterChange = (event: React.MouseEvent<HTMLElement>, newStatus: string | null) => {
    if (newStatus !== null) {
      setStatusFilter(newStatus);
    }
  };

  const handleRequestSubscription = () => {
    navigate('/customer/dashboard');
  };

  const handleDeactivateSubscription = () => {
    // This would open a deactivation dialog
    setSnackbar({ open: true, message: 'Deactivation feature coming soon', severity: 'info' });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            My Subscriptions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your subscription plans and view API keys
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Stats Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 6, sm: 3 }}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
              color: 'white',
              height: '140px',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(76, 175, 80, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(76, 175, 80, 0.4)',
              }
            }}>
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
              
              <CardContent sx={{ p: 3, position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: '2.8rem', color: 'white' }}>
                      {statusCounts.active}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 600, fontSize: '0.95rem', color: 'white' }}>
                      Active
                    </Typography>
                  </Box>
                  <ActiveIcon sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, opacity: 0.8, color: 'white' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 6, sm: 3 }}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)',
              color: 'white',
              height: '140px',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(255, 152, 0, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(255, 152, 0, 0.4)',
              }
            }}>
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
              
              <CardContent sx={{ p: 3, position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: '2.8rem', color: 'white' }}>
                      {statusCounts.requested}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 600, fontSize: '0.95rem', color: 'white' }}>
                      Requested
                    </Typography>
                  </Box>
                  <PendingIcon sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, opacity: 0.8, color: 'white' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 6, sm: 3 }}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #f44336 0%, #ef5350 100%)',
              color: 'white',
              height: '140px',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(244, 67, 54, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(244, 67, 54, 0.4)',
              }
            }}>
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
              
              <CardContent sx={{ p: 3, position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: '2.8rem', color: 'white' }}>
                      {statusCounts.rejected}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 600, fontSize: '0.95rem', color: 'white' }}>
                      Rejected
                    </Typography>
                  </Box>
                  <RejectedIcon sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, opacity: 0.8, color: 'white' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 6, sm: 3 }}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #9e9e9e 0%, #bdbdbd 100%)',
              color: 'white',
              height: '140px',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(158, 158, 158, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(158, 158, 158, 0.4)',
              }
            }}>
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
              
              <CardContent sx={{ p: 3, position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: { xs: '2.2rem', sm: '2.8rem' }, color: 'white' }}>
                      {statusCounts.expired}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 600, fontSize: '0.95rem', color: 'white' }}>
                      Expired
                    </Typography>
                  </Box>
                  <ExpiredIcon sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, opacity: 0.8, color: 'white' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Status Filter */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Filter by Status
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {filteredSubscriptions.length} of {allSubscriptions.length} subscriptions
              </Typography>
            </Box>
            
            {isMobile ? (
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="all">All ({statusCounts.all})</MenuItem>
                  <MenuItem value="active">Active ({statusCounts.active})</MenuItem>
                  <MenuItem value="requested">Requested ({statusCounts.requested})</MenuItem>
                  <MenuItem value="approved">Approved ({statusCounts.approved})</MenuItem>
                  <MenuItem value="rejected">Rejected ({statusCounts.rejected})</MenuItem>
                  <MenuItem value="expired">Expired ({statusCounts.expired})</MenuItem>
                  <MenuItem value="inactive">Inactive ({statusCounts.inactive})</MenuItem>
                </Select>
              </FormControl>
            ) : (
              <ToggleButtonGroup
                value={statusFilter}
                exclusive
                onChange={handleStatusFilterChange}
                aria-label="subscription status filter"
                size="small"
                sx={{ flexWrap: 'wrap', gap: 1 }}
              >
                <ToggleButton value="all" sx={{ minWidth: 80 }}>
                  All ({statusCounts.all})
                </ToggleButton>
                <ToggleButton value="active" sx={{ minWidth: 80 }}>
                  Active ({statusCounts.active})
                </ToggleButton>
                <ToggleButton value="requested" sx={{ minWidth: 80 }}>
                  Requested ({statusCounts.requested})
                </ToggleButton>
                <ToggleButton value="approved" sx={{ minWidth: 80 }}>
                  Approved ({statusCounts.approved})
                </ToggleButton>
                <ToggleButton value="rejected" sx={{ minWidth: 80 }}>
                  Rejected ({statusCounts.rejected})
                </ToggleButton>
                <ToggleButton value="expired" sx={{ minWidth: 80 }}>
                  Expired ({statusCounts.expired})
                </ToggleButton>
                <ToggleButton value="inactive" sx={{ minWidth: 80 }}>
                  Inactive ({statusCounts.inactive})
                </ToggleButton>
              </ToggleButtonGroup>
            )}
          </CardContent>
        </Card>

        {/* Subscriptions */}
        <Card sx={{ mb: 4 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                Subscription Plans
              </Typography>
              <Button
                variant="outlined"
                startIcon={<RequestQuoteIcon />}
                onClick={handleRequestSubscription}
                size="small"
              >
                Request New
              </Button>
            </Box>
            
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : filteredSubscriptions.length > 0 ? (
              <Box>
                {filteredSubscriptions.map((subscription) => (
                  <Card key={subscription.id} sx={{ mb: 3, border: '1px solid', borderColor: 'divider' }}>
                    <CardContent sx={{ p: 3 }}>
                      {/* Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                            {subscription.pack_name || 'Unknown Package'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            SKU: {subscription.pack_sku || 'N/A'}
                          </Typography>
                          <Chip
                            icon={getStatusIcon(subscription.status)}
                            label={subscription.status.toUpperCase()}
                            color={getStatusColor(subscription.status) as any}
                            size="small"
                            sx={{ fontWeight: 'bold' }}
                          />
                        </Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                          ${subscription.pack_price || 0}
                        </Typography>
                      </Box>

                      {/* Progress Bar for Active Subscriptions */}
                      {subscription.status === 'active' && subscription.assigned_at && subscription.expires_at && (
                        <Box sx={{ mb: 3 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body2" color="text.secondary">
                              Subscription Progress
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                              {calculateDaysRemaining(subscription.expires_at)} days remaining
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={calculateProgress(subscription.assigned_at, subscription.expires_at)}
                            sx={{ height: 8, borderRadius: 4 }}
                          />
                        </Box>
                      )}

                      {/* API Key Section */}
                      {subscription.status === 'active' && (
                        <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2, border: '1px solid', borderColor: 'grey.200' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                              API Key / License
                            </Typography>
                            <Button
                              size="small"
                              onClick={() => toggleApiKeyVisibility(subscription.id)}
                              sx={{ minWidth: 'auto', px: 1 }}
                            >
                              {showApiKey[subscription.id] ? 'Hide' : 'Show'}
                            </Button>
                          </Box>
                          <Box sx={{ 
                            fontFamily: 'monospace', 
                            fontSize: '0.875rem',
                            bgcolor: 'white',
                            p: 1,
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'grey.300',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                            {showApiKey[subscription.id] ? generateApiKey(subscription) : '••••••••••••••••••••••••••••••••'}
                          </Box>
                        </Box>
                      )}

                      {/* Subscription Details */}
                      <Grid container spacing={2} sx={{ mb: 3 }}>
                        <Grid size={{ xs: 6, sm: 3 }}>
                          <Typography variant="body2" color="text.secondary">
                            Validity
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                            {subscription.pack_validity_months || 0} months
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 6, sm: 3 }}>
                          <Typography variant="body2" color="text.secondary">
                            Requested
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                            {subscription.requested_at ? new Date(subscription.requested_at).toLocaleDateString() : 'N/A'}
                          </Typography>
                        </Grid>
                        {subscription.approved_at && (
                          <Grid size={{ xs: 6, sm: 3 }}>
                            <Typography variant="body2" color="text.secondary">
                              Approved
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              {new Date(subscription.approved_at).toLocaleDateString()}
                            </Typography>
                          </Grid>
                        )}
                        {subscription.expires_at && (
                          <Grid size={{ xs: 6, sm: 3 }}>
                            <Typography variant="body2" color="text.secondary">
                              Expires
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              {new Date(subscription.expires_at).toLocaleDateString()}
                            </Typography>
                          </Grid>
                        )}
                      </Grid>

                      {/* Action Buttons */}
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        {subscription.status === 'active' && (
                          <Button
                            variant="outlined"
                            startIcon={<CancelIcon />}
                            color="error"
                            onClick={handleDeactivateSubscription}
                            size="small"
                          >
                            Deactivate
                          </Button>
                        )}
                        {(subscription.status === 'expired' || subscription.status === 'rejected') && (
                          <Button
                            variant="contained"
                            startIcon={<RequestQuoteIcon />}
                            onClick={handleRequestSubscription}
                            size="small"
                          >
                            Request New
                          </Button>
                        )}
                        <Button
                          variant="outlined"
                          startIcon={<HistoryIcon />}
                          onClick={() => navigate('/customer/history')}
                          size="small"
                        >
                          View History
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <SubscriptionsIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 3 }} />
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {statusFilter === 'all' ? 'No Subscriptions' : `No ${statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)} Subscriptions`}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                  {statusFilter === 'all' 
                    ? "You don't have any subscriptions yet. Browse our plans to get started."
                    : `You don't have any ${statusFilter} subscriptions. Try selecting a different status filter.`
                  }
                </Typography>
                {statusFilter === 'all' && (
                  <Button variant="contained" onClick={handleRequestSubscription} size="large">
                    View Plans
                  </Button>
                )}
              </Box>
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

export default MySubscriptions;
