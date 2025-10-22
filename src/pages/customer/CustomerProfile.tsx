import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  TextField,
  Button,
  Paper,
  CircularProgress,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Stack,
  Badge,
  LinearProgress,
  Fade,
  Zoom,
  Slide,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Edit,
  Save,
  Cancel,
  CameraAlt,
  TrendingUp,
  Subscriptions,
  Support,
  CheckCircle,
  Warning,
  Schedule,
  Download,
  Verified,
  Security,
  Star,
  Analytics,
  CalendarToday,
} from '@mui/icons-material';
import { apiClient, User, AccountStats } from '../../services/api';
import { getCurrencyFontSize } from '../../utils/fontSizeUtils';


const CustomerProfile: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  
  const [accountStats, setAccountStats] = useState<AccountStats>({
    active_subscriptions: 0,
    total_licenses: 0,
    near_expire: 0,
    total_spent: 0,
    total_subscriptions: 0,
    expiring_soon: 0,
  });

  // Calculate dynamic font size for Total Spent
  const totalSpentData = getCurrencyFontSize(accountStats.total_spent, '$', 2);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching profile data...');
        
        // Fetch user profile
        try {
          const profile = await apiClient.getProfile();
          console.log('✅ Profile data loaded:', profile);
          setUserProfile(profile);
          setFormData({
            name: profile.name || '',
            email: profile.email || '',
            phone: profile.phone || '',
          });
        } catch (profileError) {
          console.error('❌ Failed to fetch profile:', profileError);
          // Set mock data for development
          const mockProfile = {
            id: 1,
            name: 'Alexandra Johnson',
            email: 'alexandra.johnson@example.com',
            phone: '+1 (555) 123-4567',
            role: 'customer' as const,
            created_at: new Date().toISOString(),
          };
          setUserProfile(mockProfile);
          setFormData({
            name: mockProfile.name,
            email: mockProfile.email,
            phone: mockProfile.phone,
          });
        }

        // Fetch real account statistics from API
        try {
          const stats = await apiClient.getAccountStats();
          console.log('✅ Account stats loaded:', stats);
          setAccountStats({
            active_subscriptions: stats.active_subscriptions ?? 0,
            total_licenses: stats.total_licenses ?? 0,
            near_expire: stats.near_expire ?? 0,
            total_spent: stats.total_spent ?? 0,
            total_subscriptions: stats.total_subscriptions ?? 0,
            expiring_soon: stats.expiring_soon ?? 0,
          });
        } catch (statsError) {
          console.error('❌ Failed to fetch account stats:', statsError);
          // Set mock data for development
          setAccountStats({
            active_subscriptions: 3,
            total_licenses: 12,
            near_expire: 1,
            total_spent: 299.97,
            total_subscriptions: 5,
            expiring_soon: 1,
          });
        }

      } catch (err) {
        console.error('❌ Failed to fetch profile data:', err);
        setErrorMessage('Failed to load profile data. Using demo data.');
        setShowError(true);
        
        // Set mock data as fallback
        const mockProfile = {
          id: 1,
          name: 'Alexandra Johnson',
          email: 'alexandra.johnson@example.com',
          phone: '+1 (555) 123-4567',
          role: 'customer' as const,
          created_at: new Date().toISOString(),
        };
        setUserProfile(mockProfile);
        setFormData({
          name: mockProfile.name,
          email: mockProfile.email,
          phone: mockProfile.phone,
        });
        setAccountStats({
          active_subscriptions: 3,
          total_licenses: 12,
          near_expire: 1,
          total_spent: 299.97,
          total_subscriptions: 5,
          expiring_soon: 1,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleInputChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleProfilePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicture(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      console.log('💾 Saving profile data...', formData);
      
      // Update user profile via API
      try {
        const updatedProfile = await apiClient.updateUserProfile({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        });
        
        console.log('✅ Profile updated successfully:', updatedProfile);
        setUserProfile(updatedProfile);
        setIsEditing(false);
        setShowSuccess(true);
      } catch (apiError) {
        console.error('❌ API update failed:', apiError);
        // For development, update local state even if API fails
        const updatedProfile = {
          ...userProfile!,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        };
        setUserProfile(updatedProfile);
        setIsEditing(false);
        setShowSuccess(true);
        setErrorMessage('Profile updated locally (API unavailable)');
        setShowError(true);
      }
    } catch (err) {
      console.error('❌ Failed to update profile:', err);
      setErrorMessage('Failed to update profile');
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: userProfile?.name || '',
      email: userProfile?.email || '',
      phone: userProfile?.phone || '',
    });
    setIsEditing(false);
  };


  const formatRegistrationDate = (createdAt?: string) => {
    if (!createdAt) return 'Unknown';
    const date = new Date(createdAt);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  const getMemberDuration = (createdAt?: string) => {
    if (!createdAt) return 'Unknown';
    const now = new Date();
    const created = new Date(createdAt);
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    
    if (years > 0) {
      return months > 0 ? `${years} year${years > 1 ? 's' : ''}, ${months} month${months > 1 ? 's' : ''}` : `${years} year${years > 1 ? 's' : ''}`;
    } else {
      return `${months} month${months > 1 ? 's' : ''}`;
    }
  };

  const handleEditProfile = () => {
    setEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setEditDialogOpen(false);
    setIsEditing(false);
  };


  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <Fade in={true}>
            <Box sx={{ textAlign: 'center' }}>
              <CircularProgress size={60} sx={{ mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                Loading your profile...
              </Typography>
            </Box>
          </Fade>
        </Box>
      </Container>
    );
  }

  return (
    <>
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      {/* Page Header */}
      <Box sx={{ mb: { xs: 3, md: 4 }, mt: { xs: 1, md: 2 } }}>
        <Typography variant="h4" component="h1" sx={{ 
          fontWeight: 'bold', 
          mb: 1,
          fontSize: { xs: '1.75rem', md: '2.125rem' }
        }}>
          Profile
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{
          fontSize: { xs: '0.875rem', md: '1rem' }
        }}>
          Manage your account information and view your subscription statistics.
        </Typography>
      </Box>

      {/* Modern Profile Header */}
      <Card
        sx={{
          mb: { xs: 3, md: 4 },
          mt: { xs: 2, md: 3 },
          background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 50%, #1E3A8A 100%)',
          borderRadius: 4,
          overflow: 'hidden',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
            zIndex: 0,
          }
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 }, position: 'relative', zIndex: 1 }}>
          {/* Mobile Layout */}
          {isMobile ? (
            <Box>
              {/* Mobile Header Row */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar
                    src={profilePicture || undefined}
                    sx={{
                      width: 60,
                      height: 60,
                      border: '3px solid rgba(255,255,255,0.3)',
                      fontSize: '1.5rem',
                      bgcolor: 'rgba(255,255,255,0.2)',
                    }}
                  >
                    {userProfile?.name?.charAt(0) || 'A'}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'white', mb: 0.5 }}>
                      {userProfile?.name || 'Alexandra Johnson'}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9, color: 'white' }}>
                      {userProfile?.email || 'alexandra.johnson@example.com'}
                    </Typography>
                  </Box>
                </Box>
                <IconButton
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                    width: 36,
                    height: 36,
                  }}
                  onClick={() => document.getElementById('profile-picture-upload')?.click()}
                >
                  <CameraAlt fontSize="small" />
                </IconButton>
                <input
                  id="profile-picture-upload"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleProfilePictureUpload}
                />
              </Box>

              {/* Mobile Member Since */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
                <CalendarToday sx={{ mr: 1, fontSize: 16, opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.8, color: 'white' }}>
                  Member since {formatRegistrationDate(userProfile?.created_at)}
                </Typography>
              </Box>

              {/* Mobile Edit Button */}
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={handleEditProfile}
                  fullWidth
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.3)',
                    },
                    py: 1.5,
                    borderRadius: 2,
                  }}
                >
                  Edit Profile
                </Button>
              </Box>
            </Box>
          ) : (
            /* Desktop Layout */
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
              {/* Profile Avatar Section */}
              <Box sx={{ position: 'relative' }}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={
                    <IconButton
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                        width: 32,
                        height: 32,
                      }}
                      onClick={() => document.getElementById('profile-picture-upload')?.click()}
                    >
                      <CameraAlt fontSize="small" />
                    </IconButton>
                  }
                >
                  <Avatar
                    src={profilePicture || undefined}
                    sx={{
                      width: 120,
                      height: 120,
                      border: '4px solid rgba(255,255,255,0.3)',
                      fontSize: '3rem',
                      bgcolor: 'rgba(255,255,255,0.2)',
                    }}
                  >
                    {userProfile?.name?.charAt(0) || 'A'}
                  </Avatar>
                </Badge>
                <input
                  id="profile-picture-upload"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleProfilePictureUpload}
                />
              </Box>

              {/* Profile Info Section */}
              <Box sx={{ flex: 1, color: 'white' }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, color: 'white' }}>
                  {userProfile?.name || 'Alexandra Johnson'}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9, mb: 1, color: 'white' }}>
                  {userProfile?.email || 'alexandra.johnson@example.com'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <CalendarToday sx={{ mr: 1, fontSize: 16, opacity: 0.8 }} />
                  <Typography variant="body2" sx={{ opacity: 0.8, color: 'white' }}>
                    Member since {formatRegistrationDate(userProfile?.created_at)}
                  </Typography>
                </Box>
              </Box>

              {/* Edit Profile Button */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={handleEditProfile}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.3)',
                    },
                  }}
                >
                  Edit Profile
                </Button>
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Main Content */}
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          border: '1px solid',
          borderColor: 'divider',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          overflow: 'hidden',
        }}
      >

        <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 2, md: 3 } }}>
          {isMobile ? (
            /* Mobile Layout - Stacked Cards */
            <Stack spacing={3}>
              {/* Personal Information - Full Width */}
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
                      Personal Information
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Your account details and contact information
                    </Typography>
                  </Box>

                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Full Name
                      </Typography>
                      <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                        <Person sx={{ mr: 1, color: 'text.secondary', fontSize: 18 }} />
                        {userProfile?.name || 'Not provided'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Email Address
                      </Typography>
                      <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', wordBreak: 'break-all' }}>
                        <Email sx={{ mr: 1, color: 'text.secondary', fontSize: 18 }} />
                        {userProfile?.email || 'Not provided'}
                      </Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Phone Number
                      </Typography>
                      <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                        <Phone sx={{ mr: 1, color: 'text.secondary', fontSize: 18 }} />
                        {userProfile?.phone || 'Not provided'}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Member Since
                      </Typography>
                      <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                        <CalendarToday sx={{ mr: 1, color: 'text.secondary', fontSize: 18 }} />
                        {formatRegistrationDate(userProfile?.created_at)} ({getMemberDuration(userProfile?.created_at)})
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Account Analytics - Centered and Bigger */}
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Card
                  sx={{
                    borderRadius: 2,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    border: '1px solid',
                    borderColor: 'divider',
                    width: '100%',
                    maxWidth: 400,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Analytics sx={{ mr: 2, color: 'primary.main', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Account Analytics
                      </Typography>
                    </Box>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                          color: 'white',
                          height: '140px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(16, 185, 129, 0.4)',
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
                          
                          <CardContent sx={{ 
                            p: 3, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h3" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '2.2rem', sm: '2.8rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.active_subscriptions}
                                </Typography>
                                <Typography variant="body1" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.95rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Active Subscriptions
                                </Typography>
                              </Box>
                              <Subscriptions sx={{ 
                                fontSize: { xs: '2.5rem', sm: '3rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                          color: 'white',
                          height: '140px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(59, 130, 246, 0.4)',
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
                          
                          <CardContent sx={{ 
                            p: 3, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h3" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '2.2rem', sm: '2.8rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.total_licenses}
                                </Typography>
                                <Typography variant="body1" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.95rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Total Licenses
                                </Typography>
                              </Box>
                              <Download sx={{ 
                                fontSize: { xs: '2.5rem', sm: '3rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                          color: 'white',
                          height: '140px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(245, 158, 11, 0.4)',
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
                          
                          <CardContent sx={{ 
                            p: 3, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h3" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '2.2rem', sm: '2.8rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.near_expire}
                                </Typography>
                                <Typography variant="body1" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.95rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Near Expire
                                </Typography>
                              </Box>
                              <Schedule sx={{ 
                                fontSize: { xs: '2.5rem', sm: '3rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
                          color: 'white',
                          height: '140px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(6, 182, 212, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(6, 182, 212, 0.4)',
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
                          
                          <CardContent sx={{ 
                            p: { xs: 2, sm: 3 }, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h3" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '1.8rem', sm: '2.8rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  ${accountStats.total_spent.toFixed(2)}
                                </Typography>
                                <Typography variant="body1" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.95rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Total Spent
                                </Typography>
                              </Box>
                              <Star sx={{ 
                                fontSize: { xs: '2.5rem', sm: '3rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>

                    <Box sx={{ mt: 3 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Account Summary
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        You have {accountStats.active_subscriptions} active subscriptions with {accountStats.total_licenses} total licenses. 
                        {accountStats.near_expire > 0 && ` ${accountStats.near_expire} subscription${accountStats.near_expire > 1 ? 's' : ''} ${accountStats.near_expire > 1 ? 'are' : 'is'} expiring soon.`}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Stack>
          ) : (
            /* Desktop Layout - Side by Side */
            <Grid container spacing={3}>
              {/* Profile Information */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ mb: 4 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
                        Personal Information
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Your account details and contact information
                      </Typography>
                    </Box>

                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                          Full Name
                        </Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                          <Person sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                          {userProfile?.name || 'Not provided'}
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                          Email Address
                        </Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', wordBreak: 'break-all' }}>
                          <Email sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                          {userProfile?.email || 'Not provided'}
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                          Phone Number
                        </Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                          <Phone sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                          {userProfile?.phone || 'Not provided'}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                          Member Since
                        </Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                          <CalendarToday sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                          {formatRegistrationDate(userProfile?.created_at)} ({getMemberDuration(userProfile?.created_at)})
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              {/* Analytics - 2x2 Grid on Right Side */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Analytics sx={{ mr: 2, color: 'primary.main', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Account Analytics
                      </Typography>
                    </Box>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 6 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                          color: 'white',
                          height: '120px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(16, 185, 129, 0.4)',
                          }
                        }}>
                          {/* Background Graphics */}
                          <Box sx={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.15)',
                            opacity: 0.6
                          }} />
                          <Box sx={{
                            position: 'absolute',
                            bottom: -15,
                            left: -15,
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.08)',
                            opacity: 0.3
                          }} />
                          
                          <CardContent sx={{ 
                            p: 2, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h4" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '1.8rem', sm: '2.2rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.active_subscriptions}
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.85rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Active Subscriptions
                                </Typography>
                              </Box>
                              <Subscriptions sx={{ 
                                fontSize: { xs: '2rem', sm: '2.5rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                          color: 'white',
                          height: '120px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(59, 130, 246, 0.4)',
                          }
                        }}>
                          {/* Background Graphics */}
                          <Box sx={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.15)',
                            opacity: 0.6
                          }} />
                          <Box sx={{
                            position: 'absolute',
                            bottom: -15,
                            left: -15,
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.08)',
                            opacity: 0.3
                          }} />
                          
                          <CardContent sx={{ 
                            p: 2, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h4" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '1.8rem', sm: '2.2rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.total_licenses}
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.85rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Total Licenses
                                </Typography>
                              </Box>
                              <Download sx={{ 
                                fontSize: { xs: '2rem', sm: '2.5rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                          color: 'white',
                          height: '120px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(245, 158, 11, 0.4)',
                          }
                        }}>
                          {/* Background Graphics */}
                          <Box sx={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.15)',
                            opacity: 0.6
                          }} />
                          <Box sx={{
                            position: 'absolute',
                            bottom: -15,
                            left: -15,
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.08)',
                            opacity: 0.3
                          }} />
                          
                          <CardContent sx={{ 
                            p: 2, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h4" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '1.8rem', sm: '2.2rem' }, 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {accountStats.near_expire}
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.85rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Near Expire
                                </Typography>
                              </Box>
                              <Schedule sx={{ 
                                fontSize: { xs: '2rem', sm: '2.5rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid size={{ xs: 6 }}>
                        <Card sx={{ 
                          background: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
                          color: 'white',
                          height: '120px',
                          borderRadius: 3,
                          boxShadow: '0 8px 32px rgba(6, 182, 212, 0.3)',
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(6, 182, 212, 0.4)',
                          }
                        }}>
                          {/* Background Graphics */}
                          <Box sx={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.15)',
                            opacity: 0.6
                          }} />
                          <Box sx={{
                            position: 'absolute',
                            bottom: -15,
                            left: -15,
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.08)',
                            opacity: 0.3
                          }} />
                          
                          <CardContent sx={{ 
                            p: { xs: 1.5, sm: 2 }, 
                            position: 'relative', 
                            zIndex: 2, 
                            height: '100%', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between' 
                          }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="h4" sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: isMobile ? totalSpentData.fontSize : '2.2rem', 
                                  color: 'white',
                                  lineHeight: 1
                                }}>
                                  {totalSpentData.value}
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  opacity: 0.95, 
                                  fontWeight: 600, 
                                  fontSize: '0.85rem', 
                                  color: 'white',
                                  mt: 0.5
                                }}>
                                  Total Spent
                                </Typography>
                              </Box>
                              <Star sx={{ 
                                fontSize: { xs: '2rem', sm: '2.5rem' }, 
                                opacity: 0.8, 
                                color: 'white'
                              }} />
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>

                    <Box sx={{ mt: 3 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Account Summary
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        You have {accountStats.active_subscriptions} active subscriptions with {accountStats.total_licenses} total licenses. 
                        {accountStats.near_expire > 0 && ` ${accountStats.near_expire} subscription${accountStats.near_expire > 1 ? 's' : ''} ${accountStats.near_expire > 1 ? 'are' : 'is'} expiring soon.`}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </Box>


      </Card>
    </Container>

    {/* Edit Profile Dialog */}
    <Dialog
      open={editDialogOpen}
      onClose={handleCloseEditDialog}
      maxWidth="sm"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: { 
          borderRadius: { xs: 0, md: 3 },
          m: { xs: 0, md: 2 },
          maxHeight: { xs: '100vh', md: '90vh' }
        }
      }}
    >
      <DialogTitle sx={{ 
        pb: 2, 
        borderBottom: '1px solid', 
        borderBottomColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: { xs: 2, md: 3 },
        pt: { xs: 2, md: 3 }
      }}>
        <Person sx={{ color: 'primary.main', fontSize: { xs: 20, md: 24 } }} />
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          Edit Profile
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ pt: { xs: 3, md: 4 }, px: { xs: 2, md: 3 } }}>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          <Grid size={{ xs: 12 }} sx={{ mt: { xs: 2, md: 2 } }}>
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              value={formData.name}
              onChange={handleInputChange('name')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: 'action', fontSize: { xs: 18, md: 20 } }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  minHeight: { xs: 48, md: 56 }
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
              value={formData.email}
              onChange={handleInputChange('email')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: 'action', fontSize: { xs: 18, md: 20 } }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  minHeight: { xs: 48, md: 56 }
                }
              }}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Phone Number"
              variant="outlined"
              value={formData.phone}
              onChange={handleInputChange('phone')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone sx={{ color: 'action', fontSize: { xs: 18, md: 20 } }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  minHeight: { xs: 48, md: 56 }
                }
              }}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ 
        p: { xs: 2, md: 3 }, 
        pt: 1,
        flexDirection: { xs: 'column', md: 'row' },
        gap: { xs: 1, md: 2 }
      }}>
        <Button
          onClick={handleCloseEditDialog}
          variant="outlined"
          fullWidth={isMobile}
          sx={{ 
            borderRadius: 2,
            minHeight: { xs: 48, md: 40 }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            handleSave();
            handleCloseEditDialog();
          }}
          variant="contained"
          disabled={loading}
          startIcon={<Save />}
          fullWidth={isMobile}
          sx={{ 
            borderRadius: 2,
            minHeight: { xs: 48, md: 40 }
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>

    {/* Success Snackbar */}
    <Snackbar
      open={showSuccess}
      autoHideDuration={6000}
      onClose={() => setShowSuccess(false)}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert onClose={() => setShowSuccess(false)} severity="success" sx={{ width: '100%' }}>
        Profile updated successfully!
      </Alert>
    </Snackbar>

    {/* Error Snackbar */}
    <Snackbar
      open={showError}
      autoHideDuration={6000}
      onClose={() => setShowError(false)}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert onClose={() => setShowError(false)} severity="error" sx={{ width: '100%' }}>
        {errorMessage}
      </Alert>
    </Snackbar>
    </>
  );
};

export default CustomerProfile;