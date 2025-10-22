import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Snackbar,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Subscriptions as SubscriptionsIcon,
  PendingActions as PendingIcon,
  AccountBalanceWallet as RevenueIcon,
} from '@mui/icons-material';
import { apiClient, type Subscription } from '../../services/api';
import SubscriptionList from '../../components/admin/SubscriptionList';
import MobileSearchFilter from '../../components/admin/MobileSearchFilter';
import MobileStatsCard from '../../components/admin/MobileStatsCard';
import ErrorBoundary from '../../components/common/ErrorBoundary';

const SubscriptionManagement: React.FC = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);

  // Fetch subscriptions on component mount
  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiClient.getAllSubscriptions({
        page: 1,
        limit: 100, // Get all subscriptions for now
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      });
      
      setSubscriptions(response.subscriptions);
    } catch (err) {
      console.error('Failed to fetch subscriptions:', err);
      setError(err instanceof Error ? err.message : 'Failed to load subscriptions');
      setSnackbar({ open: true, message: 'Failed to load subscriptions', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Refetch when search term or status filter changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchSubscriptions();
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [searchTerm, statusFilter]);



  const filteredSubscriptions = React.useMemo(() => {
    if (!subscriptions || !Array.isArray(subscriptions)) {
      return [];
    }
    
    return subscriptions.filter(subscription => {
      try {
        const matchesSearch = subscription.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             subscription.user_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             subscription.pack_name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || subscription.status === statusFilter;
        return matchesSearch && matchesStatus;
      } catch (error) {
        console.error('Error filtering subscription:', error, subscription);
        return false;
      }
    });
  }, [subscriptions, searchTerm, statusFilter]);


  const handleApproveSubscription = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setApproveDialogOpen(true);
  };

  const handleDeactivateSubscription = async (subscriptionId: number) => {
    if (!window.confirm('Are you sure you want to deactivate this subscription?')) {
      return;
    }

    try {
      await apiClient.deactivateSubscriptionAdmin(subscriptionId);
      setSnackbar({ open: true, message: 'Subscription deactivated successfully', severity: 'success' });
      fetchSubscriptions(); // Refresh the list
    } catch (err) {
      console.error('Failed to deactivate subscription:', err);
      setSnackbar({ open: true, message: 'Failed to deactivate subscription', severity: 'error' });
    }
  };

  const handleRejectSubscription = async (subscriptionId: number) => {
    if (!window.confirm('Are you sure you want to reject this subscription request?')) {
      return;
    }

    try {
      await apiClient.rejectSubscription(subscriptionId);
      setSnackbar({ open: true, message: 'Subscription request rejected successfully', severity: 'success' });
      fetchSubscriptions(); // Refresh the list
    } catch (err) {
      console.error('Failed to reject subscription:', err);
      setSnackbar({ open: true, message: 'Failed to reject subscription request', severity: 'error' });
    }
  };

  const handleEnableSubscription = async (subscriptionId: number) => {
    if (!window.confirm('Are you sure you want to enable this subscription?')) {
      return;
    }

    try {
      await apiClient.enableSubscription(subscriptionId);
      setSnackbar({ open: true, message: 'Subscription enabled successfully', severity: 'success' });
      fetchSubscriptions(); // Refresh the list
    } catch (err) {
      console.error('Failed to enable subscription:', err);
      setSnackbar({ open: true, message: 'Failed to enable subscription', severity: 'error' });
    }
  };

  const handleConfirmApprove = async () => {
    if (!selectedSubscription) return;

    try {
      await apiClient.approveSubscription(selectedSubscription.id);
      setSnackbar({ open: true, message: 'Subscription approved successfully', severity: 'success' });
      setApproveDialogOpen(false);
      setSelectedSubscription(null);
      fetchSubscriptions(); // Refresh the list
    } catch (err) {
      console.error('Failed to approve subscription:', err);
      setSnackbar({ open: true, message: 'Failed to approve subscription', severity: 'error' });
    }
  };

  const pendingCount = (subscriptions || []).filter(s => s.status === 'requested').length;
  const activeCount = (subscriptions || []).filter(s => s.status === 'active').length;

  if (loading && (subscriptions || []).length === 0) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <ErrorBoundary>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        mb: 4,
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 2, sm: 0 }
      }}>
        <Box>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              fontSize: { xs: '1.75rem', sm: '2.125rem' }
            }}
          >
            Subscription Management
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#757575', 
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
          >
            Manage customer subscriptions and approve pending requests.
          </Typography>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Mobile-Optimized Stats Cards */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
        gap: { xs: 2, sm: 3 },
        mb: 4 
      }}>
        <MobileStatsCard
          title="Pending Requests"
          value={pendingCount}
          subtitle="Awaiting approval"
          icon={<PendingIcon />}
          color="primary"
        />
        <MobileStatsCard
          title="Active Subscriptions"
          value={activeCount}
          subtitle="Currently active"
          icon={<CheckCircleIcon />}
          color="success"
        />
        <MobileStatsCard
          title="Total Subscriptions"
          value={(subscriptions || []).length}
          subtitle="All time subscriptions"
          icon={<SubscriptionsIcon />}
          color="secondary"
        />
        <MobileStatsCard
          title="Total Revenue"
          value={`$${(subscriptions || []).reduce((sum, s) => sum + (s.pack_price || 0), 0).toFixed(2)}`}
          subtitle="Generated revenue"
          icon={<RevenueIcon />}
          color="warning"
        />
      </Box>

      {/* Mobile-Optimized Search and Filter */}
      <MobileSearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onClearFilters={() => {
          setSearchTerm('');
          setStatusFilter('all');
        }}
        placeholder="Search subscriptions..."
        statusOptions={[
          { value: 'all', label: 'All' },
          { value: 'requested', label: 'Requested' },
          { value: 'approved', label: 'Approved' },
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
          { value: 'rejected', label: 'Rejected' },
          { value: 'expired', label: 'Expired' },
        ]}
      />

      {/* Pending Requests Alert */}
      {pendingCount > 0 && (
        <Paper
          sx={{
            p: 2,
            mb: 3,
            backgroundColor: 'warning.50',
            border: '1px solid',
            borderColor: 'warning.200',
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ScheduleIcon color="warning" />
              <Typography variant="body2" fontWeight="medium">
                {pendingCount} subscription{pendingCount !== 1 ? 's' : ''} pending approval
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="warning"
              size="small"
              startIcon={<ScheduleIcon />}
              onClick={() => setStatusFilter('requested')}
              sx={{ borderRadius: 2 }}
            >
              Review Now
            </Button>
          </Box>
        </Paper>
      )}

      {/* Subscription List View */}
      <Box sx={{ mt: 2 }}>
        {filteredSubscriptions.length === 0 ? (
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <SubscriptionsIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No subscriptions found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'No subscriptions have been created yet'
                }
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <SubscriptionList
            subscriptions={filteredSubscriptions}
            onApprove={handleApproveSubscription}
            onReject={handleRejectSubscription}
            onDeactivate={handleDeactivateSubscription}
            onEnable={handleEnableSubscription}
          />
        )}
      </Box>

      {/* Approve Subscription Dialog */}
      <Dialog open={approveDialogOpen} onClose={() => setApproveDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Approve Subscription Request</DialogTitle>
        <DialogContent>
          {selectedSubscription && (
            <Box>
              <Alert severity="info" sx={{ mb: 2 }}>
                Review the subscription request details before approving.
              </Alert>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Customer
                  </Typography>
                  <Typography variant="body1">
                    {selectedSubscription.user_name || 'Unknown'} ({selectedSubscription.user_email || 'N/A'})
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Subscription Pack
                  </Typography>
                  <Typography variant="body1">
                    {selectedSubscription.pack_name || 'Unknown'} (SKU: {selectedSubscription.pack_sku || 'N/A'})
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 4 }}>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Price
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      ${selectedSubscription.pack_price || 0}
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Requested Date
                    </Typography>
                    <Typography variant="body1">
                      {selectedSubscription.requested_at ? new Date(selectedSubscription.requested_at).toLocaleDateString() : 'N/A'}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApproveDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleConfirmApprove}>
            Approve Subscription
          </Button>
        </DialogActions>
      </Dialog>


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
      </Container>
    </ErrorBoundary>
  );
};

export default SubscriptionManagement;
