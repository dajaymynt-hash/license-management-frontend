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
  AttachMoney as MoneyIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';
import { type Subscription } from '../../services/api';

interface MobileSubscriptionCardProps {
  subscription: Subscription;
  onApprove?: (subscription: Subscription) => void;
  onReject?: (subscriptionId: number) => void;
  onDeactivate?: (subscriptionId: number) => void;
  onEnable?: (subscriptionId: number) => void;
}

const MobileSubscriptionCard: React.FC<MobileSubscriptionCardProps> = ({
  subscription,
  onApprove,
  onReject,
  onDeactivate,
  onEnable,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = React.useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'requested':
        return 'warning';
      case 'approved':
        return 'info';
      case 'inactive':
        return 'default';
      case 'rejected':
        return 'error';
      case 'expired':
        return 'error';
      default:
        return 'default';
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
      case 'inactive':
        return <CancelIcon />;
      case 'rejected':
        return <CancelIcon />;
      case 'expired':
        return <WarningIcon />;
      default:
        return <ScheduleIcon />;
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

    switch (subscription.status) {
      case 'requested':
        if (onApprove) {
          buttons.push(
            <Button
              key="approve"
              variant="contained"
              size="small"
              startIcon={<CheckCircleIcon />}
              onClick={() => onApprove(subscription)}
              sx={{
                backgroundColor: 'success.main',
                '&:hover': { backgroundColor: 'success.dark' },
                minWidth: 100,
                fontSize: '0.75rem',
                py: 1,
              }}
            >
              Approve
            </Button>
          );
        }
        if (onReject) {
          buttons.push(
            <Button
              key="reject"
              variant="outlined"
              size="small"
              startIcon={<CancelIcon />}
              onClick={() => onReject(subscription.id)}
              sx={{
                color: 'error.main',
                borderColor: 'error.main',
                '&:hover': {
                  borderColor: 'error.dark',
                  backgroundColor: 'error.50',
                },
                minWidth: 100,
                fontSize: '0.75rem',
                py: 1,
              }}
            >
              Reject
            </Button>
          );
        }
        break;
      case 'active':
        if (onDeactivate) {
          buttons.push(
            <Button
              key="deactivate"
              variant="outlined"
              size="small"
              startIcon={<CancelIcon />}
              onClick={() => onDeactivate(subscription.id)}
              sx={{
                color: 'error.main',
                borderColor: 'error.main',
                '&:hover': {
                  borderColor: 'error.dark',
                  backgroundColor: 'error.50',
                },
                minWidth: 100,
                fontSize: '0.75rem',
                py: 1,
              }}
            >
              Disable
            </Button>
          );
        }
        break;
      case 'inactive':
        if (onEnable) {
          buttons.push(
            <Button
              key="enable"
              variant="contained"
              size="small"
              startIcon={<CheckCircleIcon />}
              onClick={() => onEnable(subscription.id)}
              sx={{
                backgroundColor: 'success.main',
                '&:hover': { backgroundColor: 'success.dark' },
                minWidth: 100,
                fontSize: '0.75rem',
                py: 1,
              }}
            >
              Enable
            </Button>
          );
        }
        break;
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
      <CardContent sx={{ 
        p: { xs: 2, sm: 3 },
        display: 'flex',
        flexDirection: 'column',
        minHeight: { xs: 'auto', md: 280 }, // Ensure consistent card height
      }}>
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
                {subscription.user_name || 'Unknown Customer'}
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
                {subscription.user_email || 'No email'}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
            <Chip
              icon={getStatusIcon(subscription.status)}
              label={subscription.status?.toUpperCase() || 'UNKNOWN'}
              color={getStatusColor(subscription.status) as any}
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

        {/* Subscription Information - Compact and efficient design */}
        <Box sx={{ mb: 2, minHeight: { xs: 'auto', md: 120 } }}>
          {/* Subscription Details - Vertical stack for better space usage */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: 1.5,
            mb: 2,
          }}>
            {/* Pack Info */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              background: 'rgba(25, 118, 210, 0.05)',
              border: '1px solid',
              borderColor: 'primary.light',
              minHeight: 48, // Ensure consistent height
            }}>
              <MoneyIcon sx={{ fontSize: 18, color: 'primary.main', flexShrink: 0 }} />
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
                  {subscription.pack_name || 'No Pack Assigned'}
                </Typography>
              </Box>
            </Box>

            {/* Price */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              background: 'rgba(76, 175, 80, 0.05)',
              border: '1px solid',
              borderColor: 'success.light',
              minHeight: 48, // Ensure consistent height
            }}>
              <MoneyIcon sx={{ fontSize: 18, color: 'success.main', flexShrink: 0 }} />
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
                  ${subscription.pack_price || 0}
                </Typography>
              </Box>
            </Box>

            {/* Validity Info */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              background: 'rgba(255, 152, 0, 0.05)',
              border: '1px solid',
              borderColor: 'warning.light',
              minHeight: 48, // Ensure consistent height
            }}>
              <CalendarIcon sx={{ fontSize: 18, color: 'warning.main', flexShrink: 0 }} />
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
                  {subscription.pack_validity_months ? 
                    `${subscription.pack_validity_months} month${subscription.pack_validity_months !== 1 ? 's' : ''}` : 
                    'No validity set'
                  }
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Action Buttons - Push to bottom */}
        <Box sx={{ 
          mt: 'auto', 
          pt: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.02) 100%)',
          minHeight: 60, // Ensure consistent height for action area
        }}>
          {getActionButtons().length > 0 ? (
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={1} 
              justifyContent="center"
              sx={{ gap: 1 }}
            >
              {getActionButtons()}
            </Stack>
          ) : (
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              height: 40,
            }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                No actions available
              </Typography>
            </Box>
          )}
        </Box>

        {/* Expandable Details - Always show on desktop, collapsible on mobile */}
        <Collapse in={expanded || !isMobile} timeout="auto" unmountOnExit>
          <Divider sx={{ mb: 2 }} />
          
          {/* Contact Information */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Contact Information
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {subscription.user_email || 'No email'}
                </Typography>
              </Box>
              {subscription.user_phone && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {subscription.user_phone}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>

          {/* Pack Details */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Pack Details
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <MoneyIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  SKU: {subscription.pack_sku || 'N/A'}
                </Typography>
              </Box>
              {subscription.pack_description && (
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                  {subscription.pack_description}
                </Typography>
              )}
            </Stack>
          </Box>

          {/* Timeline */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Timeline
            </Typography>
            <Stack spacing={1}>
              {subscription.requested_at && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    Requested: {formatDate(subscription.requested_at)}
                  </Typography>
                </Box>
              )}
              {subscription.approved_at && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Approved: {formatDate(subscription.approved_at)}
                  </Typography>
                </Box>
              )}
              {subscription.expires_at && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TimeIcon sx={{ fontSize: 16, color: 'warning.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Expires: {formatDate(subscription.expires_at)}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default MobileSubscriptionCard;
