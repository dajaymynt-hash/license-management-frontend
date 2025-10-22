import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  LinearProgress,
  Avatar,
  useTheme,
  useMediaQuery,
  Collapse,
  IconButton,
  Stack,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Subscriptions as SubscriptionsIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Schedule as ScheduleIcon,
  Cancel as CancelIcon,
  RequestQuote as RequestQuoteIcon,
} from '@mui/icons-material';
import { type Subscription } from '../../services/api';

interface MobileCustomerSubscriptionCardProps {
  subscription: Subscription;
  onRequestNew?: () => void;
  onDeactivate?: () => void;
  onViewHistory?: () => void;
}

const MobileCustomerSubscriptionCard: React.FC<MobileCustomerSubscriptionCardProps> = ({
  subscription,
  onRequestNew,
  onDeactivate,
  onViewHistory,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = useState(false);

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

  const getDaysRemaining = () => {
    if (!subscription.expires_at) return 0;
    const expiryDate = new Date(subscription.expires_at);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const getValidityDays = () => {
    if (!subscription.pack_validity_months) return 30;
    return subscription.pack_validity_months * 30;
  };

  const daysRemaining = getDaysRemaining();
  const validityDays = getValidityDays();
  const progressPercentage = validityDays > 0 ? ((validityDays - daysRemaining) / validityDays) * 100 : 0;

  const getActionButtons = () => {
    const buttons = [];
    
    if (subscription.status === 'active') {
      if (onDeactivate) {
        buttons.push(
          <Button
            key="deactivate"
            variant="outlined"
            size="small"
            startIcon={<CancelIcon />}
            onClick={onDeactivate}
            sx={{
              color: 'error.main',
              borderColor: 'error.main',
              '&:hover': {
                borderColor: 'error.dark',
                backgroundColor: 'error.50',
              },
              minWidth: { xs: '100%', sm: 100 },
              fontSize: '0.75rem',
              py: 1,
            }}
          >
            Deactivate
          </Button>
        );
      }
    } else if (subscription.status === 'expired' || subscription.status === 'rejected') {
      if (onRequestNew) {
        buttons.push(
          <Button
            key="request"
            variant="contained"
            size="small"
            startIcon={<RequestQuoteIcon />}
            onClick={onRequestNew}
            sx={{
              backgroundColor: 'success.main',
              '&:hover': { backgroundColor: 'success.dark' },
              minWidth: { xs: '100%', sm: 100 },
              fontSize: '0.75rem',
              py: 1,
            }}
          >
            Request New
          </Button>
        );
      }
    }

    if (onViewHistory) {
      buttons.push(
        <Button
          key="history"
          variant="outlined"
          size="small"
          startIcon={<ScheduleIcon />}
          onClick={onViewHistory}
          sx={{
            minWidth: { xs: '100%', sm: 100 },
            fontSize: '0.75rem',
            py: 1,
          }}
        >
          View History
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
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
          borderColor: 'primary.main',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              mr: 2,
              width: 48,
              height: 48,
              boxShadow: 2,
              '&:hover': {
                transform: 'scale(1.05)',
                transition: 'transform 0.2s ease-in-out',
              }
            }}
          >
            <SubscriptionsIcon />
          </Avatar>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 0.5,
              }}
            >
              {subscription.pack_name || 'Subscription Pack'}
            </Typography>
            <Chip
              icon={getStatusIcon(subscription.status)}
              label={subscription.status?.toUpperCase() || 'UNKNOWN'}
              color={getStatusColor(subscription.status) as any}
              size="small"
              sx={{
                height: 24,
                fontSize: '0.7rem',
                fontWeight: 'bold',
                '& .MuiChip-icon': {
                  fontSize: '0.8rem',
                },
              }}
            />
          </Box>
          <IconButton
            onClick={() => setExpanded(!expanded)}
            sx={{
              display: { xs: 'flex', md: 'none' },
              color: 'primary.main',
            }}
          >
            <ExpandMoreIcon
              sx={{
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease-in-out',
              }}
            />
          </IconButton>
        </Box>

        {/* Subscription Info */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Price: ${subscription.pack_price || 0}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Validity: {subscription.pack_validity_months || 0} months
            </Typography>
          </Box>
          
          {subscription.status === 'active' && (
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Days Remaining
                </Typography>
                <Typography variant="body2" fontWeight="bold" color="primary.main">
                  {daysRemaining} days
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progressPercentage}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: 'grey.200',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: 'linear-gradient(45deg, #4caf50 30%, #8bc34a 90%)',
                  },
                }}
              />
            </Box>
          )}
        </Box>

        {/* Collapsible Details */}
        <Collapse in={expanded || !isMobile}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Requested:</strong> {subscription.requested_at ? new Date(subscription.requested_at).toLocaleDateString() : 'N/A'}
            </Typography>
            {subscription.approved_at && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                <strong>Approved:</strong> {new Date(subscription.approved_at).toLocaleDateString()}
              </Typography>
            )}
            {subscription.expires_at && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                <strong>Expires:</strong> {new Date(subscription.expires_at).toLocaleDateString()}
              </Typography>
            )}
          </Box>
        </Collapse>

        {/* Action Buttons */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ mt: 2 }}
        >
          {getActionButtons()}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MobileCustomerSubscriptionCard;
