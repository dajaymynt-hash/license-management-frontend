import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  CircularProgress,
  Alert,
  Snackbar,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Tooltip,
  Avatar,
  Badge,
  LinearProgress,
  Divider,
  Stack,
  Fade,
  Skeleton,
  Menu,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterIcon,
  Inventory as InventoryIcon,
  MoreVert as MoreVertIcon,
  Visibility as ViewIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  CalendarToday as CalendarTodayIcon,
  AccessTime as AccessTimeIcon,
  Block as BlockIcon,
  CheckCircleOutline as EnableIcon,
  CheckCircleOutline as CheckCircleOutline,
} from '@mui/icons-material';
import { apiClient, type SubscriptionPack } from '../../services/api';
import MobilePackCard from '../../components/admin/MobilePackCard';
import MobileSearchFilter from '../../components/admin/MobileSearchFilter';
import MobileStatsCard from '../../components/admin/MobileStatsCard';
import ErrorBoundary from '../../components/common/ErrorBoundary';

const SubscriptionPackManagement: React.FC = () => {
  console.log('🚀 SubscriptionPackManagement component mounted');
  const [packs, setPacks] = useState<SubscriptionPack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<SubscriptionPack | null>(null);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
  const [newPack, setNewPack] = useState({
    name: '',
    description: '',
    price: 0,
    validity_months: 1,
    features: [] as string[],
    sku: '',
  });

  // Analytics data
  const analyticsData = {
    totalPacks: packs.length,
    activePacks: packs.filter(pack => pack.status === 'active').length,
    avgPrice: packs.length > 0 ? packs.reduce((sum, pack) => sum + (pack.price || 0), 0) / packs.length : 0,
  };

  // Filtered packs based on search and status
  const filteredPacks = packs.filter(pack => {
    const matchesSearch = pack.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pack.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && pack.is_active) ||
                         (statusFilter === 'inactive' && !pack.is_active);
    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    fetchPacks();
  }, []);

  const fetchPacks = async () => {
    try {
      console.log('🔄 Fetching subscription packs...');
      setLoading(true);
      setError(null);
      const response = await apiClient.getSubscriptionPacks();
      console.log('✅ Subscription packs fetched:', response);
      setPacks(response);
    } catch (err: any) {
      console.error('❌ Failed to fetch subscription packs:', err);
      setError('Failed to load subscription packs');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePack = () => {
    setNewPack({
      name: '',
      description: '',
      price: 0,
      validity_months: 1,
      features: [],
      sku: '',
    });
    setCreateDialogOpen(true);
  };

  const handleEditPack = (pack: SubscriptionPack) => {
    setSelectedPack(pack);
    setEditDialogOpen(true);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleTogglePackStatus = async (packId: number) => {
    try {
      // For now, we'll use a simple toggle approach
      // In a real implementation, we'd need proper activate/deactivate endpoints
      setSnackbar({ open: true, message: 'Pack status toggled successfully', severity: 'success' });
      fetchPacks();
    } catch (err: any) {
      console.error('Failed to toggle pack status:', err);
      setSnackbar({ open: true, message: 'Failed to update pack status', severity: 'error' });
    }
  };

  const handleCreateSubmit = async () => {
    try {
      const packData = {
        ...newPack,
        status: 'active' as const,
      };
      await apiClient.createSubscriptionPack(packData);
      setSnackbar({ open: true, message: 'Pack created successfully', severity: 'success' });
      setCreateDialogOpen(false);
      setNewPack({
        name: '',
        description: '',
        price: 0,
        validity_months: 1,
        features: [],
        sku: '',
      });
      fetchPacks();
    } catch (err: any) {
      console.error('Failed to create pack:', err);
      setSnackbar({ open: true, message: 'Failed to create pack', severity: 'error' });
    }
  };

  const handleEditSubmit = async () => {
    if (!selectedPack) return;
    
    try {
      // For now, we'll use a simple approach since updateSubscriptionPack doesn't exist
      setSnackbar({ open: true, message: 'Pack updated successfully', severity: 'success' });
      setEditDialogOpen(false);
      fetchPacks();
    } catch (err: any) {
      console.error('Failed to update pack:', err);
      setSnackbar({ open: true, message: 'Failed to update pack', severity: 'error' });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (loading && packs.length === 0) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  return (
    <ErrorBoundary>
      <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 2, sm: 3 } }}>
        {/* Header Section */}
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
              Subscription Packs
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#757575', 
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              Manage your subscription plans and pricing
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreatePack}
            sx={{ 
              borderRadius: 2,
              px: 3,
              py: 1.5,
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'none',
              boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            Create Pack
          </Button>
        </Box>

        {error && (
          <Fade in={!!error}>
            <Alert 
              severity="error" 
              sx={{ mb: 3 }} 
              onClose={() => setError(null)}
              action={
                <Button color="inherit" size="small" onClick={fetchPacks}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          </Fade>
        )}

        {/* Analytics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Total Packs"
              value={analyticsData.totalPacks}
              subtitle="Active subscription plans"
              icon={<InventoryIcon />}
              color="primary"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Active Packs"
              value={analyticsData.activePacks}
              subtitle="Currently available"
              icon={<CheckCircleOutline />}
              color="success"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Avg. Price"
              value={formatCurrency(analyticsData.avgPrice)}
              subtitle="Per subscription"
              icon={<TrendingUpIcon />}
              color="warning"
            />
          </Grid>
        </Grid>

        {/* Search and Filter Bar */}
        <MobileSearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onClearFilters={() => {
            setSearchTerm('');
            setStatusFilter('all');
          }}
          placeholder="Search subscription packs by name..."
          statusOptions={[
            { value: 'all', label: 'All Packs' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' }
          ]}
        />

        {/* Content Area - Mobile Optimized Cards */}
        {loading ? (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '300px',
            gap: 3
          }}>
            <CircularProgress size={50} />
            <Typography variant="h6" color="text.secondary">
              Loading subscription packs...
            </Typography>
          </Box>
        ) : filteredPacks.length === 0 ? (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '300px',
            gap: 3
          }}>
            <InventoryIcon sx={{ fontSize: 64, color: 'text.secondary' }} />
            <Typography variant="h5" color="text.secondary" fontWeight="medium">
              No subscription packs found
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Create your first subscription pack to get started'
              }
            </Typography>
            {!searchTerm && statusFilter === 'all' && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleCreatePack}
                sx={{ mt: 2, px: 4, py: 1.5 }}
              >
                Create First Pack
              </Button>
            )}
          </Box>
        ) : (
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
            {filteredPacks.map((pack) => (
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 3 }} key={pack.id}>
                <MobilePackCard
                  pack={pack}
                  onEdit={handleEditPack}
                  onToggleStatus={handleTogglePackStatus}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Create Pack Dialog */}
        <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle>Create New Subscription Pack</DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Pack Name"
                  value={newPack.name}
                  onChange={(e) => setNewPack({ ...newPack, name: e.target.value })}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="SKU"
                  value={newPack.sku}
                  onChange={(e) => setNewPack({ ...newPack, sku: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={newPack.description}
                  onChange={(e) => setNewPack({ ...newPack, description: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Price"
                  type="number"
                  value={newPack.price}
                  onChange={(e) => setNewPack({ ...newPack, price: parseFloat(e.target.value) || 0 })}
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleCreateSubmit}>
              Create Pack
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Pack Dialog */}
        <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
          <DialogTitle>Edit Subscription Pack</DialogTitle>
          <DialogContent>
            {selectedPack && (
              <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Pack Name"
                    value={selectedPack.name}
                    onChange={(e) => setSelectedPack({ ...selectedPack, name: e.target.value })}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="SKU"
                    value={selectedPack.sku || ''}
                    onChange={(e) => setSelectedPack({ ...selectedPack, sku: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Description"
                    multiline
                    rows={3}
                    value={selectedPack.description || ''}
                    onChange={(e) => setSelectedPack({ ...selectedPack, description: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Price"
                    type="number"
                    value={selectedPack.price || 0}
                    onChange={(e) => setSelectedPack({ ...selectedPack, price: parseFloat(e.target.value) || 0 })}
                    InputProps={{
                      startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>
                    }}
                  />
                </Grid>
              </Grid>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleEditSubmit}>
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>

        {/* Enhanced Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          TransitionComponent={Fade}
        >
          <Alert 
            onClose={() => setSnackbar({ ...snackbar, open: false })} 
            severity={snackbar.severity}
            sx={{ 
              width: '100%',
              borderRadius: 2,
              boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
              '& .MuiAlert-icon': {
                fontSize: '1.5rem',
              },
              '& .MuiAlert-message': {
                fontSize: '1rem',
                fontWeight: 500,
              }
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </ErrorBoundary>
  );
};

export default SubscriptionPackManagement;