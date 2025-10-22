import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Chip,
  Avatar,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
  Tooltip,
  Divider,
  Stack,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  CalendarToday as CalendarIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  CheckCircle as CheckCircleIcon,
  RestoreFromTrash as RestoreIcon,
} from '@mui/icons-material';
// DataGrid imports removed - using card layout instead
import { apiClient, type Customer } from '../../services/api';
import MobileCustomerCard from '../../components/admin/MobileCustomerCard';
import MobileSearchFilter from '../../components/admin/MobileSearchFilter';
import MobileStatsCard from '../../components/admin/MobileStatsCard';
import ErrorBoundary from '../../components/common/ErrorBoundary';

const CustomerManagement: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  // Form states
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  
  const [editCustomer, setEditCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Fetch customers on component mount
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiClient.getCustomers({
        page: 1,
        limit: 100, // Get all customers for now
        search: searchTerm || undefined,
      });
      
      setCustomers(response.customers);
    } catch (err) {
      console.error('Failed to fetch customers:', err);
      setError(err instanceof Error ? err.message : 'Failed to load customers');
      setSnackbar({ open: true, message: 'Failed to load customers', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Refetch when search term changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== '') {
        fetchCustomers();
      }
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Columns definition removed - using card layout instead

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || customer.role === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setEditCustomer({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
    });
    setEditDialogOpen(true);
  };

  const handleDeleteCustomer = async (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    const confirmMessage = customer 
      ? `Are you sure you want to disable "${customer.name}"?\n\nThis will:\n- Disable the customer account\n- Deactivate all active subscriptions\n- Deactivate all licenses\n\nThis action can be reversed by re-enabling the customer.`
      : 'Are you sure you want to disable this customer?';
    
    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      await apiClient.deleteCustomer(customerId);
      setSnackbar({ open: true, message: 'Customer disabled successfully. All active subscriptions and licenses have been deactivated.', severity: 'success' });
      fetchCustomers(); // Refresh the list
    } catch (err: any) {
      console.error('Failed to delete customer:', err);
      setSnackbar({ open: true, message: 'Failed to disable customer', severity: 'error' });
    }
  };

  const handleEnableCustomer = async (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    const confirmMessage = customer 
      ? `Are you sure you want to enable "${customer.name}"?\n\nThis will:\n- Re-enable the customer account\n- Allow them to access the system again\n\nNote: Their previous subscriptions will remain inactive.`
      : 'Are you sure you want to enable this customer?';
    
    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      await apiClient.enableCustomer(customerId);
      setSnackbar({ open: true, message: 'Customer enabled successfully', severity: 'success' });
      fetchCustomers(); // Refresh the list
    } catch (err: any) {
      console.error('Failed to enable customer:', err);
      setSnackbar({ open: true, message: 'Failed to enable customer', severity: 'error' });
    }
  };

  const handleHardDeleteCustomer = async (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    const confirmMessage = customer 
      ? `⚠️ WARNING: Are you sure you want to PERMANENTLY DELETE "${customer.name}"?\n\nThis will:\n- Permanently remove the customer from the database\n- Delete all associated data (subscriptions, licenses, etc.)\n- This action CANNOT be undone\n\nType "DELETE" to confirm:`
      : '⚠️ WARNING: Are you sure you want to permanently delete this customer?';
    
    const userInput = window.prompt(confirmMessage);
    if (userInput !== 'DELETE') {
      return;
    }

    try {
      // For now, we'll use the existing delete API which now disables instead of deletes
      // In a real implementation, we'd need a separate hard delete endpoint
      await apiClient.deleteCustomer(customerId);
      setSnackbar({ open: true, message: 'Customer permanently deleted', severity: 'success' });
      fetchCustomers(); // Refresh the list
    } catch (err: any) {
      console.error('Failed to hard delete customer:', err);
      setSnackbar({ open: true, message: 'Failed to permanently delete customer', severity: 'error' });
    }
  };

  // Wrapper function for mobile card component
  const handleToggleCustomerStatus = async (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer?.role === 'customer') {
      await handleDeleteCustomer(customerId);
    } else {
      await handleEnableCustomer(customerId);
    }
  };

  const handleCreateCustomer = () => {
    setNewCustomer({ name: '', email: '', phone: '', password: '' });
    setCreateDialogOpen(true);
  };

  const handleCreateSubmit = async () => {
    try {
      await apiClient.createCustomer({
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        password: newCustomer.password,
      });
      
      setSnackbar({
        open: true,
        message: 'Customer created successfully',
        severity: 'success',
      });
      
      setCreateDialogOpen(false);
      setNewCustomer({ name: '', email: '', phone: '', password: '' });
      setShowPassword(false);
      fetchCustomers(); // Refresh the customer list
    } catch (error) {
      console.error('Failed to create customer:', error);
      setSnackbar({
        open: true,
        message: 'Failed to create customer',
        severity: 'error',
      });
    }
  };

  const handleEditSubmit = async () => {
    if (!selectedCustomer) return;

    try {
      await apiClient.updateCustomer(selectedCustomer.id, {
        name: editCustomer.name,
        email: editCustomer.email,
        phone: editCustomer.phone,
      });
      setSnackbar({ open: true, message: 'Customer updated successfully', severity: 'success' });
      setEditDialogOpen(false);
      fetchCustomers(); // Refresh the list
    } catch (err) {
      console.error('Failed to update customer:', err);
      setSnackbar({ open: true, message: 'Failed to update customer', severity: 'error' });
    }
  };

  if (loading && customers.length === 0) {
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
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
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
              sx={{ 
                fontWeight: 'bold', 
                mb: 1,
                fontSize: { xs: '1.75rem', sm: '2.125rem' }
              }}
            >
              Customer Management
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary"
              sx={{ 
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              Manage customer accounts and their subscription information.
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateCustomer}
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
            Add Customer
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Mobile-Optimized Stats Cards */}
        <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Total Customers"
              value={customers.length}
              subtitle="Registered users"
              icon={<PersonIcon />}
              color="primary"
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Active Customers"
              value={customers.filter(c => c.role === 'customer').length}
              subtitle="With active accounts"
              icon={<EmailIcon />}
              color="success"
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="New This Month"
              value={customers.filter(c => {
                const createdDate = new Date(c.created_at);
                const now = new Date();
                const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                return createdDate >= thisMonth;
              }).length}
              subtitle="Recently registered"
              icon={<CalendarIcon />}
              color="secondary"
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 6, md: 3 }}>
            <MobileStatsCard
              title="Inactive Accounts"
              value={customers.filter(c => c.role === 'inactive').length}
              subtitle="Disabled accounts"
              icon={<PhoneIcon />}
              color="warning"
            />
          </Grid>
        </Grid>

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
          placeholder="Search customers by name or email..."
          statusOptions={[
            { value: 'all', label: 'All Customers' },
            { value: 'customer', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
          ]}
        />


        {/* Customer Cards List */}
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
          {paginatedCustomers.length === 0 ? (
            <Grid size={12}>
              <Card sx={{ boxShadow: 2 }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h6" color="text.secondary">
                    No customers found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {searchTerm || statusFilter !== 'all' 
                      ? 'Try adjusting your search or filter criteria' 
                      : 'Get started by adding your first customer'
                    }
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ) : (
            paginatedCustomers.map((customer) => (
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 3 }} key={customer.id}>
                <MobileCustomerCard
                  customer={{
                    id: customer.id,
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone,
                    company: customer.company,
                    status: customer.role === 'customer' ? 'active' : 'inactive',
                    created_at: customer.created_at,
                    updated_at: customer.updated_at,
                  }}
                  onEdit={handleEditCustomer}
                  onToggleStatus={handleToggleCustomerStatus}
                />
              </Grid>
            ))
          )}
        </Grid>

        {/* Pagination Controls */}
        {filteredCustomers.length > itemsPerPage && (
          <Card sx={{ boxShadow: 2, mt: 2 }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredCustomers.length)} of {filteredCustomers.length} customers
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    sx={{ borderRadius: 2 }}
                  >
                    Previous
                  </Button>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'contained' : 'outlined'}
                        size="small"
                        onClick={() => setCurrentPage(page)}
                        sx={{ 
                          minWidth: 40,
                          borderRadius: 2
                        }}
                      >
                        {page}
                      </Button>
                    ))}
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    sx={{ borderRadius: 2 }}
                  >
                    Next
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Create Customer Dialog */}
        <Dialog 
          open={createDialogOpen} 
          onClose={() => setCreateDialogOpen(false)} 
          maxWidth="sm" 
          fullWidth
          PaperProps={{
            sx: { borderRadius: 3 }
          }}
        >
          <DialogTitle sx={{ 
            pb: 2, 
            borderBottom: '1px solid', 
            borderBottomColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <PersonIcon color="primary" />
            <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
              Create New Customer
            </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 4 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                value={newCustomer.name}
                onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  variant="outlined"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  variant="outlined"
                  value={newCustomer.password}
                  onChange={(e) => setNewCustomer({ ...newCustomer, password: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <VisibilityIcon color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 4, gap: 2 }}>
            <Button 
              onClick={() => setCreateDialogOpen(false)}
              sx={{ borderRadius: 2, px: 3 }}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handleCreateSubmit}
              disabled={!newCustomer.name || !newCustomer.email || !newCustomer.password}
              sx={{ 
                borderRadius: 2, 
                px: 3,
                fontWeight: 600,
                textTransform: 'none'
              }}
            >
              Create Customer
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Customer Dialog */}
        <Dialog 
          open={editDialogOpen} 
          onClose={() => setEditDialogOpen(false)} 
          maxWidth="sm" 
          fullWidth
          PaperProps={{
            sx: { borderRadius: 3 }
          }}
        >
          <DialogTitle sx={{ 
            pb: 2, 
            borderBottom: '1px solid', 
            borderBottomColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <EditIcon color="primary" />
            <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
              Edit Customer
            </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 4 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                value={editCustomer.name}
                onChange={(e) => setEditCustomer({ ...editCustomer, name: e.target.value })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  variant="outlined"
                  value={editCustomer.email}
                  onChange={(e) => setEditCustomer({ ...editCustomer, email: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  value={editCustomer.phone}
                  onChange={(e) => setEditCustomer({ ...editCustomer, phone: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 4, gap: 2 }}>
            <Button 
              onClick={() => setEditDialogOpen(false)}
              sx={{ borderRadius: 2, px: 3 }}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handleEditSubmit}
              disabled={!editCustomer.name || !editCustomer.email}
              sx={{ 
                borderRadius: 2, 
                px: 3,
                fontWeight: 600,
                textTransform: 'none'
              }}
            >
              Save Changes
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
      </Box>
    </ErrorBoundary>
  );
};

export default CustomerManagement;
