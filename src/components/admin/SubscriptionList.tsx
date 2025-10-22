import React from 'react';
import {
  Box,
  Typography,
  Avatar,
  Chip,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  useTheme,
  useMediaQuery,
  Stack,
  Tooltip,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  AttachMoney as MoneyIcon,
  CalendarToday as CalendarIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import { type Subscription } from '../../services/api';

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onApprove?: (subscription: Subscription) => void;
  onReject?: (subscriptionId: number) => void;
  onDeactivate?: (subscriptionId: number) => void;
  onEnable?: (subscriptionId: number) => void;
}

const SubscriptionList: React.FC<SubscriptionListProps> = ({
  subscriptions,
  onApprove,
  onReject,
  onDeactivate,
  onEnable,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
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
        return <WarningIcon />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'success';
      case 'requested':
        return 'warning';
      case 'approved':
        return 'info';
      case 'rejected':
        return 'error';
      case 'expired':
        return 'error';
      case 'inactive':
        return 'default';
      default:
        return 'default';
    }
  };

  const getActionButtons = (subscription: Subscription) => {
    const buttons = [];
    
    switch (subscription.status?.toLowerCase()) {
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
                minWidth: 80,
                fontSize: '0.75rem',
                py: 0.5,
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
                minWidth: 80,
                fontSize: '0.75rem',
                py: 0.5,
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
                minWidth: 80,
                fontSize: '0.75rem',
                py: 0.5,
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
                minWidth: 80,
                fontSize: '0.75rem',
                py: 0.5,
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

  if (isMobile) {
    // Mobile view - compact list
    return (
      <Box>
        {subscriptions.map((subscription) => (
          <Paper
            key={subscription.id}
            sx={{
              mb: 2,
              p: 2,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              background: 'linear-gradient(145deg, #ffffff 0%, #fafafa 100%)',
            }}
          >
            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1, minWidth: 0 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                  <PersonIcon />
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    sx={{
                      fontSize: '0.9rem',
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
                      fontSize: '0.75rem',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {subscription.user_email || 'No email'}
                  </Typography>
                </Box>
              </Box>
              <Chip
                icon={getStatusIcon(subscription.status)}
                label={subscription.status?.toUpperCase() || 'UNKNOWN'}
                color={getStatusColor(subscription.status) as any}
                size="small"
                sx={{
                  fontSize: '0.65rem',
                  height: 24,
                  fontWeight: 'bold',
                }}
              />
            </Box>

            {/* Subscription Details */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                  Pack:
                </Typography>
                <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.75rem' }}>
                  {subscription.pack_name || 'No Pack Assigned'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                  Price:
                </Typography>
                <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.75rem' }}>
                  ${subscription.pack_price || 0}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                  Validity:
                </Typography>
                <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.75rem' }}>
                  {subscription.pack_validity_months ? 
                    `${subscription.pack_validity_months} month${subscription.pack_validity_months !== 1 ? 's' : ''}` : 
                    'No validity set'
                  }
                </Typography>
              </Box>
            </Box>

            {/* Action Buttons */}
            {getActionButtons(subscription).length > 0 && (
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                {getActionButtons(subscription)}
              </Box>
            )}
          </Paper>
        ))}
      </Box>
    );
  }

  // Desktop view - table
  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'grey.50' }}>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Customer</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Pack</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Price</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Validity</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '0.875rem', textAlign: 'center' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {subscriptions.map((subscription) => (
            <TableRow
              key={subscription.id}
              sx={{
                '&:hover': {
                  backgroundColor: 'grey.50',
                },
                '&:last-child td': {
                  borderBottom: 0,
                },
              }}
            >
              {/* Customer Info */}
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
                    <PersonIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.875rem' }}>
                      {subscription.user_name || 'Unknown Customer'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      {subscription.user_email || 'No email'}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>

              {/* Pack Info */}
              <TableCell>
                <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                  {subscription.pack_name || 'No Pack Assigned'}
                </Typography>
              </TableCell>

              {/* Price */}
              <TableCell>
                <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.875rem' }}>
                  ${subscription.pack_price || 0}
                </Typography>
              </TableCell>

              {/* Validity */}
              <TableCell>
                <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                  {subscription.pack_validity_months ? 
                    `${subscription.pack_validity_months} month${subscription.pack_validity_months !== 1 ? 's' : ''}` : 
                    'No validity set'
                  }
                </Typography>
              </TableCell>

              {/* Status */}
              <TableCell>
                <Chip
                  icon={getStatusIcon(subscription.status)}
                  label={subscription.status?.toUpperCase() || 'UNKNOWN'}
                  color={getStatusColor(subscription.status) as any}
                  size="small"
                  sx={{
                    fontSize: '0.7rem',
                    height: 24,
                    fontWeight: 'bold',
                  }}
                />
              </TableCell>

              {/* Actions */}
              <TableCell sx={{ textAlign: 'center' }}>
                {getActionButtons(subscription).length > 0 ? (
                  <Stack direction="row" spacing={1} justifyContent="center">
                    {getActionButtons(subscription)}
                  </Stack>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    No actions
                  </Typography>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SubscriptionList;
