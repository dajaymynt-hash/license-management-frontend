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
  Inventory as InventoryIcon,
  AttachMoney as MoneyIcon,
  Schedule as ScheduleIcon,
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Edit as EditIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

interface SubscriptionPack {
  id: number;
  name: string;
  description?: string;
  price: number;
  validity_months: number;
  sku: string;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at?: string;
}

interface MobilePackCardProps {
  pack: SubscriptionPack;
  onEdit?: (pack: SubscriptionPack) => void;
  onToggleStatus?: (packId: number) => void;
}

const MobilePackCard: React.FC<MobilePackCardProps> = ({
  pack,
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
          onClick={() => onEdit(pack)}
          sx={{
            color: 'primary.main',
            borderColor: 'primary.main',
            '&:hover': {
              borderColor: 'primary.dark',
              backgroundColor: 'primary.50',
            },
            minWidth: { xs: '100%', sm: 100 },
            fontSize: '0.75rem',
            py: 1,
            fontWeight: 'bold',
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
          variant={pack.status === 'active' ? 'outlined' : 'contained'}
          size="small"
          startIcon={pack.status === 'active' ? <CancelIcon /> : <CheckCircleIcon />}
          onClick={() => onToggleStatus(pack.id)}
          sx={{
            color: pack.status === 'active' ? 'error.main' : 'white',
            borderColor: pack.status === 'active' ? 'error.main' : 'success.main',
            backgroundColor: pack.status === 'active' ? 'transparent' : 'success.main',
            '&:hover': {
              color: pack.status === 'active' ? 'error.dark' : 'white',
              borderColor: pack.status === 'active' ? 'error.dark' : 'success.dark',
              backgroundColor: pack.status === 'active' ? 'error.50' : 'success.dark',
            },
            minWidth: { xs: '100%', sm: 100 },
            fontSize: '0.75rem',
            py: 1,
            fontWeight: 'bold',
          }}
        >
          {pack.status === 'active' ? 'Disable' : 'Enable'}
        </Button>
      );
    }

    return buttons;
  };

  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
          transform: 'translateY(-4px)',
          borderColor: 'primary.main',
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
          opacity: 0,
          transition: 'opacity 0.3s ease',
        },
        '&:hover::before': {
          opacity: 1,
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header Section */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 0 }}>
            <Avatar sx={{ 
              bgcolor: 'primary.main', 
              width: { xs: 48, sm: 52, md: 56 }, 
              height: { xs: 48, sm: 52, md: 56 }, 
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.3s ease',
            }}>
              <InventoryIcon sx={{ fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' } }} />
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
                  background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {pack.name}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.9rem' },
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontWeight: 500,
                }}
              >
                SKU: {pack.sku}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
            <Chip
              icon={getStatusIcon(pack.status)}
              label={pack.status?.toUpperCase() || 'UNKNOWN'}
              color={getStatusColor(pack.status) as any}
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

        {/* Price and Validity */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          mb: 2,
          p: { xs: 2, sm: 2.5, md: 3 },
          borderRadius: 3,
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          border: '1px solid',
          borderColor: 'divider',
          minHeight: { xs: 'auto', md: 100 },
        }}>
          <Box>
            <Typography 
              variant="h5" 
              sx={{
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 'bold',
                fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
              }}
            >
              ${pack.price}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              per subscription
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography 
              variant="body2" 
              fontWeight="medium"
              sx={{
                fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
                color: 'success.main',
              }}
            >
              {pack.validity_months} month{pack.validity_months !== 1 ? 's' : ''}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              validity
            </Typography>
          </Box>
        </Box>

        {/* Description */}
        {pack.description && (
          <Box sx={{ mb: 2 }}>
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                fontSize: '0.8rem',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.3
              }}
            >
              {pack.description}
            </Typography>
          </Box>
        )}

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
          

          {/* Timeline */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Timeline
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                  Created: {formatDate(pack.created_at)}
                </Typography>
              </Box>
              {pack.updated_at && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                    Updated: {formatDate(pack.updated_at)}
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

export default MobilePackCard;
