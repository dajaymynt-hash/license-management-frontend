import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  Button,
  IconButton,
  Collapse,
  useTheme,
  useMediaQuery,
  Stack,
  Divider,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Edit as EditIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  status: 'active' | 'inactive' | 'pending';
  created_at: string;
  updated_at?: string;
}

interface MobileCustomerCardProps {
  customer: Customer;
  onEdit?: (customer: Customer) => void;
  onToggleStatus?: (customerId: number) => void;
}

const MobileCustomerCard: React.FC<MobileCustomerCardProps> = ({
  customer,
  onEdit,
  onToggleStatus,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = React.useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon />;
      case 'inactive':
        return <CancelIcon />;
      case 'pending':
        return <CheckCircleIcon />;
      default:
        return <CheckCircleIcon />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getActionButtons = () => {
    const buttons = [];

    if (onEdit) {
      buttons.push(
        <Button
          key="edit"
          variant="outlined"
          size="small"
          startIcon={<EditIcon />}
          onClick={() => onEdit(customer)}
          sx={{
            color: 'primary.main',
            borderColor: 'primary.main',
            '&:hover': {
              borderColor: 'primary.dark',
              backgroundColor: 'primary.50',
            },
            minWidth: 100,
            fontSize: '0.75rem',
            py: 1,
          }}
        >
          Edit
        </Button>
      );
    }

    if (onToggleStatus) {
      buttons.push(
        <Button
          key="toggle"
          variant={customer.status === 'active' ? 'outlined' : 'contained'}
          size="small"
          startIcon={customer.status === 'active' ? <CancelIcon /> : <CheckCircleIcon />}
          onClick={() => onToggleStatus(customer.id)}
          sx={{
            color: customer.status === 'active' ? 'error.main' : 'success.main',
            borderColor: customer.status === 'active' ? 'error.main' : 'success.main',
            backgroundColor: customer.status === 'active' ? 'transparent' : 'success.main',
            '&:hover': {
              borderColor: customer.status === 'active' ? 'error.dark' : 'success.dark',
              backgroundColor: customer.status === 'active' ? 'error.50' : 'success.dark',
            },
            minWidth: 100,
            fontSize: '0.75rem',
            py: 1,
          }}
        >
          {customer.status === 'active' ? 'Disable' : 'Enable'}
        </Button>
      );
    }

    return buttons;
  };

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        border: '1px solid',
        borderColor: 'divider',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
          transform: 'translateY(-4px)',
          borderColor: 'primary.main',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        {/* Header Section */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 0 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48, flexShrink: 0 }}>
              <PersonIcon />
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
                  mb: 0.5,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {customer.name}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.9rem' },
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {customer.email}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
            <Chip
              icon={getStatusIcon(customer.status)}
              label={customer.status?.toUpperCase() || 'UNKNOWN'}
              color={getStatusColor(customer.status) as any}
              size="small"
              sx={{
                fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
                height: { xs: 20, sm: 22, md: 24 },
                fontWeight: 'bold',
                minWidth: { xs: 'auto', sm: 60, md: 70 },
                '& .MuiChip-label': {
                  px: { xs: 0.5, sm: 1, md: 1.2 },
                  py: 0.25,
                  whiteSpace: 'nowrap',
                },
                '& .MuiChip-icon': {
                  fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' },
                },
              }}
            />
            <IconButton
              size="small"
              onClick={() => setExpanded(!expanded)}
              sx={{
                color: 'text.secondary',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease-in-out',
                display: { xs: 'flex', md: 'none' }, // Hide on desktop
              }}
            >
              <ExpandMoreIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Customer Information - Compact and efficient design */}
        <Box sx={{ mb: 2 }}>
          {/* Contact Details - Vertical stack for better space usage */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: 1.5,
            mb: 2,
          }}>
            {/* Email */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              background: 'rgba(25, 118, 210, 0.05)',
              border: '1px solid',
              borderColor: 'primary.light',
            }}>
              <EmailIcon sx={{ fontSize: 18, color: 'primary.main', flexShrink: 0 }} />
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontWeight: 500,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem',
                  }}
                >
                  {customer.email}
                </Typography>
              </Box>
            </Box>

            {/* Phone */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              background: 'rgba(76, 175, 80, 0.05)',
              border: '1px solid',
              borderColor: 'success.light',
            }}>
              <PhoneIcon sx={{ fontSize: 18, color: 'success.main', flexShrink: 0 }} />
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontWeight: 500,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem',
                  }}
                >
                  {customer.phone || 'No phone provided'}
                </Typography>
              </Box>
            </Box>

            {/* Company - Only show if exists */}
            {customer.company && (
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5,
                p: 1.5,
                borderRadius: 2,
                background: 'rgba(255, 152, 0, 0.05)',
                border: '1px solid',
                borderColor: 'warning.light',
              }}>
                <BusinessIcon sx={{ fontSize: 18, color: 'warning.main', flexShrink: 0 }} />
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontWeight: 500,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontSize: '0.9rem',
                    }}
                  >
                    {customer.company}
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        {/* Action Buttons - Push to bottom */}
        <Box sx={{ 
          mt: 'auto', 
          pt: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.02) 100%)',
        }}>
          {getActionButtons().length > 0 && (
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={1} 
              justifyContent="center"
              sx={{ gap: 1 }}
            >
              {getActionButtons()}
            </Stack>
          )}
        </Box>

        {/* Expandable Details - Always show on desktop, collapsible on mobile */}
        <Collapse in={expanded || !isMobile} timeout="auto" unmountOnExit>
          <Divider sx={{ mb: 2 }} />
          
          {/* Account Information */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Account Information
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                  Created: {formatDate(customer.created_at)}
                </Typography>
              </Box>
              {customer.updated_at && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                    Updated: {formatDate(customer.updated_at)}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>

          {/* Status Information */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Status Details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
              {customer.status === 'active' && 'This customer account is active and can access all features.'}
              {customer.status === 'inactive' && 'This customer account is disabled and cannot access the system.'}
              {customer.status === 'pending' && 'This customer account is pending approval.'}
            </Typography>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default MobileCustomerCard;
