import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  useTheme,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Paper,
  InputBase,
  Drawer,
  ListItemButton,
} from '@mui/material';
import {
  Security,
  Speed,
  Support,
  Analytics,
  ArrowForward,
  Star,
  CheckCircle,
  TrendingUp,
  Shield,
  CloudSync,
  Search,
  Phone,
  Email,
  LocationOn,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  YouTube,
  PlayArrow,
  Menu,
  Close,
  Business,
  People,
  Assessment,
  Verified,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import {
  Section,
  GridContainer,
  GridItem,
  StackContainer,
  CenteredContent,
  FlexContainer,
  ResponsiveContainer,
} from '../../components/layout/LayoutSystem';

const ProfessionalLandingPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Security sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Enterprise Security',
      description: 'Bank-level security with SOC 2 compliance and 99.9% uptime guarantee.',
    },
    {
      icon: <Speed sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Instant Activation',
      description: 'Automated license activation with real-time status updates.',
    },
    {
      icon: <Analytics sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Smart Analytics',
      description: 'AI-powered insights to optimize your software spending.',
    },
    {
      icon: <Support sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: '24/7 Support',
      description: 'Dedicated support team available around the clock.',
    },
  ];

  const services = [
    {
      title: 'License Management',
      description: 'Comprehensive tracking and management of all software licenses.',
      icon: <Shield sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Compliance Monitoring',
      description: 'Automated compliance tracking to avoid penalties.',
      icon: <CheckCircle sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Cost Optimization',
      description: 'Reduce software costs with intelligent recommendations.',
      icon: <TrendingUp sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Usage Analytics',
      description: 'Detailed insights into software usage patterns.',
      icon: <Assessment sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO, TechCorp',
      avatar: 'SJ',
      content: 'LicenseFlow transformed our license management. ROI was evident within the first month.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'IT Director, InnovateLab',
      avatar: 'MC',
      content: 'The automation features saved us 20 hours per week. Highly recommended.',
      rating: 5,
    },
  ];

  const stats = [
    { number: '50,000+', label: 'Active Licenses', icon: <Shield sx={{ fontSize: 32, color: 'primary.main' }} /> },
    { number: '1,200+', label: 'Enterprise Clients', icon: <Business sx={{ fontSize: 32, color: 'primary.main' }} /> },
    { number: '99.9%', label: 'Uptime SLA', icon: <TrendingUp sx={{ fontSize: 32, color: 'primary.main' }} /> },
    { number: '24/7', label: 'Expert Support', icon: <Support sx={{ fontSize: 32, color: 'primary.main' }} /> },
  ];

  const navigationItems = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Top Bar */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 1 }}>
        <ResponsiveContainer maxWidth="xl">
          <FlexContainer
            justifyContent="space-between"
            alignItems="center"
            fullWidth
          >
            <FlexContainer alignItems="center" gap="sm">
              <Phone sx={{ fontSize: 16 }} />
              <Typography variant="body2">(555) 123-4567</Typography>
            </FlexContainer>
            <FlexContainer alignItems="center" gap="sm">
              <IconButton size="small" sx={{ color: 'white' }}>
                <Facebook sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <Twitter sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <LinkedIn sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <Instagram sx={{ fontSize: 16 }} />
              </IconButton>
            </FlexContainer>
          </FlexContainer>
        </ResponsiveContainer>
      </Box>

      {/* Navigation */}
      <AppBar position="sticky" elevation={0}>
        <ResponsiveContainer maxWidth="xl">
          <Toolbar sx={{ px: 0, py: 1 }}>
            <FlexContainer alignItems="center" gap="sm">
              <Shield sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                LicenseFlow
              </Typography>
            </FlexContainer>
            
            <Box sx={{ flexGrow: 1 }} />
            
            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <FlexContainer gap="lg">
                {navigationItems.map((item) => (
                  <Button
                    key={item.label}
                    color="inherit"
                    sx={{ 
                      color: 'text.primary', 
                      fontWeight: 500,
                      textTransform: 'none',
                      '&:hover': {
                        color: 'primary.main',
                      },
                    }}
                    onClick={() => scrollToSection(item.href.replace('#', ''))}
                  >
                    {item.label}
                  </Button>
                ))}
              </FlexContainer>
            </Box>

            <FlexContainer alignItems="center" gap="sm">
              <IconButton>
                <Search />
              </IconButton>
              <Button
                variant="contained"
                onClick={() => navigate('/signup')}
                size="large"
              >
                Get Started
              </Button>
              <IconButton
                sx={{ display: { md: 'none' } }}
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu />
              </IconButton>
            </FlexContainer>
          </Toolbar>
        </ResponsiveContainer>
      </AppBar>

      {/* Mobile Menu */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <FlexContainer justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">Menu</Typography>
            <IconButton onClick={() => setMobileMenuOpen(false)}>
              <Close />
            </IconButton>
          </FlexContainer>
          <List>
            {navigationItems.map((item) => (
              <ListItemButton
                key={item.label}
                onClick={() => scrollToSection(item.href.replace('#', ''))}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Hero Section */}
      <Section id="home" backgroundColor="primary.main" padding="xl">
        <ResponsiveContainer maxWidth="xl">
          <GridContainer spacing={6} alignItems="center">
            <GridItem xs={12} md={6}>
              <StackContainer spacing="lg">
                <Chip
                  label="Trusted by 1,200+ Companies"
                  color="secondary"
                  sx={{ 
                    alignSelf: 'flex-start',
                    fontSize: '1.25rem',
                    height: '56px',
                    px: 3,
                    py: 1,
                    '& .MuiChip-label': {
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      px: 1,
                    }
                  }}
                />
                <Typography
                  variant="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 700,
                    lineHeight: 1.1,
                  }}
                >
                  Streamline Your License Management
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    lineHeight: 1.6,
                    maxWidth: '600px',
                  }}
                >
                  Take control of your software licenses with our comprehensive platform. 
                  Get complete visibility, automated compliance, and cost optimization.
                </Typography>
                <FlexContainer gap="md" wrap>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        bgcolor: 'grey.100',
                      },
                    }}
                    onClick={() => navigate('/signup')}
                  >
                    Start Free Trial
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      color: 'white',
                      borderColor: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                    startIcon={<PlayArrow />}
                  >
                    Watch Demo
                  </Button>
                </FlexContainer>
              </StackContainer>
            </GridItem>
            <GridItem xs={12} md={6}>
              <CenteredContent>
                <Box
                  sx={{
                    width: '100%',
                    maxWidth: 500,
                    height: 400,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Box
                    component="svg"
                    width="300"
                    height="350"
                    viewBox="0 0 300 350"
                    sx={{
                      '& .astronaut-body': { fill: '#ffffff' },
                      '& .helmet': { fill: '#0D47A1' },
                      '& .backpack': { fill: '#0D47A1' },
                      '& .panel': { fill: '#0D47A1' },
                      '& .gloves': { fill: '#0D47A1' },
                      '& .pants': { fill: 'url(#pantsGradient)' },
                      '& .socks': { fill: '#ffffff' },
                      '& .sock-outline': { fill: '#0D47A1' },
                      '& .antenna': { stroke: '#ffffff', strokeWidth: '2' },
                    }}
                  >
                    <defs>
                      <linearGradient id="pantsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ff9800" />
                        <stop offset="50%" stopColor="#e91e63" />
                        <stop offset="100%" stopColor="#f44336" />
                      </linearGradient>
                    </defs>
                    
                    {/* Astronaut Body */}
                    <ellipse cx="150" cy="180" rx="45" ry="60" className="astronaut-body" />
                    
                    {/* Helmet */}
                    <ellipse cx="150" cy="140" rx="35" ry="40" className="helmet" />
                    <ellipse cx="150" cy="140" rx="30" ry="35" className="astronaut-body" />
                    
                    {/* Antenna */}
                    <line x1="185" y1="100" x2="185" y2="80" className="antenna" />
                    <circle cx="185" cy="75" r="2" fill="#ffffff" />
                    
                    {/* Backpack */}
                    <rect x="110" y="160" width="30" height="45" rx="6" className="backpack" />
                    
                    {/* Chest Panel */}
                    <rect x="135" y="170" width="30" height="20" rx="3" className="panel" />
                    <circle cx="140" cy="178" r="1.5" fill="#0D47A1" />
                    <circle cx="147" cy="178" r="1.5" fill="#0D47A1" />
                    <circle cx="154" cy="178" r="1.5" fill="#0D47A1" />
                    
                    {/* Arms */}
                    <ellipse cx="100" cy="190" rx="20" ry="30" transform="rotate(-30 100 190)" className="astronaut-body" />
                    <ellipse cx="200" cy="190" rx="20" ry="30" transform="rotate(30 200 190)" className="astronaut-body" />
                    
                    {/* Gloves */}
                    <ellipse cx="85" cy="220" rx="12" ry="15" className="gloves" />
                    <ellipse cx="215" cy="220" rx="12" ry="15" className="gloves" />
                    
                    {/* Legs */}
                    <ellipse cx="135" cy="280" rx="25" ry="45" className="pants" />
                    <ellipse cx="165" cy="280" rx="25" ry="45" className="pants" />
                    
                    {/* Socks */}
                    <ellipse cx="135" cy="340" rx="15" ry="25" className="socks" />
                    <ellipse cx="165" cy="340" rx="15" ry="25" className="socks" />
                    <ellipse cx="135" cy="340" rx="13" ry="23" className="sock-outline" />
                    <ellipse cx="165" cy="340" rx="13" ry="23" className="sock-outline" />
                  </Box>
                </Box>
              </CenteredContent>
            </GridItem>
          </GridContainer>
        </ResponsiveContainer>
      </Section>

      {/* Stats Section */}
      <Section backgroundColor="grey.50" padding="lg">
        <ResponsiveContainer maxWidth="lg">
          <GridContainer spacing={4} justifyContent="center">
            {stats.map((stat, index) => (
              <GridItem xs={6} md={3} key={index}>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  textAlign: 'center',
                  width: '100%',
                  gap: 1
                }}>
                  <Box sx={{ p: 1.5, bgcolor: 'primary.50', borderRadius: 2 }}>
                    {stat.icon}
                  </Box>
                  <Typography variant="h3" color="primary.main" fontWeight={700} textAlign="center">
                    {stat.number}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" textAlign="center">
                    {stat.label}
                  </Typography>
                </Box>
              </GridItem>
            ))}
          </GridContainer>
        </ResponsiveContainer>
      </Section>

      {/* Features Section */}
      <Section id="features" padding="xxxl">
        <ResponsiveContainer maxWidth="lg">
          <StackContainer spacing="xl" alignItems="center">
            <CenteredContent maxWidth="600px">
              <StackContainer spacing="md" alignItems="center">
                <Chip 
                  label="Features" 
                  color="primary" 
                  sx={{ 
                    fontSize: '1.25rem',
                    height: '56px',
                    px: 3,
                    py: 1,
                    '& .MuiChip-label': {
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      px: 1,
                    }
                  }}
                />
                <Typography variant="h2" textAlign="center">
                  Everything You Need to Manage Licenses
                </Typography>
                <Typography variant="h6" color="text.secondary" textAlign="center">
                  Powerful features designed to simplify license management and maximize ROI
                </Typography>
              </StackContainer>
            </CenteredContent>
            
            <GridContainer spacing={4} justifyContent="center">
              {features.map((feature, index) => (
                <GridItem xs={12} sm={6} lg={3} key={index}>
                  <Card sx={{ 
                    height: '100%', 
                    textAlign: 'center',
                    width: '100%',
                    maxWidth: '300px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <CardContent sx={{ 
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      justifyContent: 'space-between'
                    }}>
                      <StackContainer spacing="md" alignItems="center">
                        <Box sx={{ p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
                          {feature.icon}
                        </Box>
                        <Typography variant="h6" fontWeight={600}>
                          {feature.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {feature.description}
                        </Typography>
                      </StackContainer>
                    </CardContent>
                  </Card>
                </GridItem>
              ))}
            </GridContainer>
          </StackContainer>
        </ResponsiveContainer>
      </Section>

      {/* Services Section */}
      <Section id="services" backgroundColor="grey.50" padding="xxxl">
        <ResponsiveContainer maxWidth="lg">
          <StackContainer spacing="xl" alignItems="center">
            <CenteredContent maxWidth="600px">
              <StackContainer spacing="md" alignItems="center">
                <Chip 
                  label="Services" 
                  color="primary" 
                  sx={{ 
                    fontSize: '1.25rem',
                    height: '56px',
                    px: 3,
                    py: 1,
                    '& .MuiChip-label': {
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      px: 1,
                    }
                  }}
                />
                <Typography variant="h2" textAlign="center">
                  Comprehensive License Solutions
                </Typography>
                <Typography variant="h6" color="text.secondary" textAlign="center">
                  From basic tracking to advanced analytics, we have you covered
                </Typography>
              </StackContainer>
            </CenteredContent>
            
            <GridContainer spacing={4} justifyContent="center">
              {services.map((service, index) => (
                <GridItem xs={12} md={6} key={index}>
                  <Card sx={{ 
                    height: '200px',
                    width: '100%',
                    maxWidth: '300px',
                    margin: '0 auto',
                    textAlign: 'center'
                  }}>
                    <CardContent sx={{ 
                      p: 3,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 2
                    }}>
                      <Box sx={{ p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
                        {service.icon}
                      </Box>
                      <Typography variant="h6" fontWeight={600} textAlign="center">
                        {service.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ lineHeight: 1.5 }}>
                        {service.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </GridItem>
              ))}
            </GridContainer>
          </StackContainer>
        </ResponsiveContainer>
      </Section>

      {/* Testimonials Section */}
      <Section padding="xxxl">
        <ResponsiveContainer maxWidth="lg">
          <StackContainer spacing="xl" alignItems="center">
            <CenteredContent maxWidth="600px">
              <StackContainer spacing="md" alignItems="center">
                <Chip 
                  label="Testimonials" 
                  color="primary" 
                  sx={{ 
                    fontSize: '1.25rem',
                    height: '56px',
                    px: 3,
                    py: 1,
                    '& .MuiChip-label': {
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      px: 1,
                    }
                  }}
                />
                <Typography variant="h2" textAlign="center">
                  What Our Clients Say
                </Typography>
                <Typography variant="h6" color="text.secondary" textAlign="center">
                  Trusted by industry leaders worldwide
                </Typography>
              </StackContainer>
            </CenteredContent>
            
            <GridContainer spacing={4} justifyContent="center">
              {testimonials.map((testimonial, index) => (
                <GridItem xs={12} md={6} key={index}>
                  <Card sx={{ 
                    height: '100%',
                    width: '100%',
                    maxWidth: '500px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <CardContent sx={{ 
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      justifyContent: 'space-between'
                    }}>
                      <StackContainer spacing="md">
                        <FlexContainer gap="sm" alignItems="center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} sx={{ color: 'warning.main', fontSize: 20 }} />
                          ))}
                        </FlexContainer>
                        <Typography variant="body1" sx={{ fontStyle: 'italic', lineHeight: 1.6 }}>
                          "{testimonial.content}"
                        </Typography>
                        <FlexContainer gap="md" alignItems="center">
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            {testimonial.avatar}
                          </Avatar>
                          <StackContainer spacing="xs">
                            <Typography variant="subtitle1" fontWeight={600}>
                              {testimonial.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {testimonial.role}
                            </Typography>
                          </StackContainer>
                        </FlexContainer>
                      </StackContainer>
                    </CardContent>
                  </Card>
                </GridItem>
              ))}
            </GridContainer>
          </StackContainer>
        </ResponsiveContainer>
      </Section>

      {/* CTA Section */}
      <Section backgroundColor="primary.main" padding="xxxl">
        <ResponsiveContainer maxWidth="md">
          <CenteredContent>
            <StackContainer spacing="lg" alignItems="center">
              <Typography variant="h2" color="white" textAlign="center">
                Ready to Get Started?
              </Typography>
              <Typography variant="h6" color="rgba(255, 255, 255, 0.9)" textAlign="center">
                Join thousands of companies already using LicenseFlow to manage their software licenses
              </Typography>
              <FlexContainer gap="md" wrap justifyContent="center">
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': {
                      bgcolor: 'grey.100',
                    },
                  }}
                  onClick={() => navigate('/signup')}
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    color: 'white',
                    borderColor: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                  onClick={() => navigate('/login')}
                >
                  Sign In
                </Button>
              </FlexContainer>
            </StackContainer>
          </CenteredContent>
        </ResponsiveContainer>
      </Section>

      {/* Footer */}
      <Section backgroundColor="grey.900" padding="xl">
        <ResponsiveContainer maxWidth="xl">
          <GridContainer spacing={4}>
            <GridItem xs={12} md={4}>
              <StackContainer spacing="md">
                <FlexContainer alignItems="center" gap="sm">
                  <Shield sx={{ color: 'primary.main', fontSize: 32 }} />
                  <Typography variant="h5" color="white" fontWeight={700}>
                    LicenseFlow
                  </Typography>
                </FlexContainer>
                <Typography variant="body2" color="grey.400">
                  The leading platform for enterprise license management. 
                  Trusted by 1,200+ companies worldwide.
                </Typography>
                <FlexContainer gap="sm">
                  <IconButton sx={{ color: 'grey.400' }}>
                    <Facebook />
                  </IconButton>
                  <IconButton sx={{ color: 'grey.400' }}>
                    <Twitter />
                  </IconButton>
                  <IconButton sx={{ color: 'grey.400' }}>
                    <LinkedIn />
                  </IconButton>
                  <IconButton sx={{ color: 'grey.400' }}>
                    <Instagram />
                  </IconButton>
                </FlexContainer>
              </StackContainer>
            </GridItem>
            <GridItem xs={12} md={2}>
              <StackContainer spacing="md">
                <Typography variant="h6" color="white" fontWeight={600}>
                  Product
                </Typography>
                <StackContainer spacing="sm">
                  <Typography variant="body2" color="grey.400">Features</Typography>
                  <Typography variant="body2" color="grey.400">Pricing</Typography>
                  <Typography variant="body2" color="grey.400">API</Typography>
                  <Typography variant="body2" color="grey.400">Integrations</Typography>
                </StackContainer>
              </StackContainer>
            </GridItem>
            <GridItem xs={12} md={2}>
              <StackContainer spacing="md">
                <Typography variant="h6" color="white" fontWeight={600}>
                  Company
                </Typography>
                <StackContainer spacing="sm">
                  <Typography variant="body2" color="grey.400">About</Typography>
                  <Typography variant="body2" color="grey.400">Careers</Typography>
                  <Typography variant="body2" color="grey.400">Blog</Typography>
                  <Typography variant="body2" color="grey.400">Press</Typography>
                </StackContainer>
              </StackContainer>
            </GridItem>
            <GridItem xs={12} md={2}>
              <StackContainer spacing="md">
                <Typography variant="h6" color="white" fontWeight={600}>
                  Support
                </Typography>
                <StackContainer spacing="sm">
                  <Typography variant="body2" color="grey.400">Help Center</Typography>
                  <Typography variant="body2" color="grey.400">Contact</Typography>
                  <Typography variant="body2" color="grey.400">Status</Typography>
                  <Typography variant="body2" color="grey.400">Security</Typography>
                </StackContainer>
              </StackContainer>
            </GridItem>
            <GridItem xs={12} md={2}>
              <StackContainer spacing="md">
                <Typography variant="h6" color="white" fontWeight={600}>
                  Legal
                </Typography>
                <StackContainer spacing="sm">
                  <Typography variant="body2" color="grey.400">Privacy</Typography>
                  <Typography variant="body2" color="grey.400">Terms</Typography>
                  <Typography variant="body2" color="grey.400">Cookies</Typography>
                  <Typography variant="body2" color="grey.400">GDPR</Typography>
                </StackContainer>
              </StackContainer>
            </GridItem>
          </GridContainer>
          <Divider sx={{ my: 4, bgcolor: 'grey.700' }} />
          <FlexContainer justifyContent="space-between" alignItems="center" wrap>
            <Typography variant="body2" color="grey.400">
              © 2024 LicenseFlow. All rights reserved.
            </Typography>
            <Typography variant="body2" color="grey.400">
              Made with ❤️ for enterprise teams
            </Typography>
          </FlexContainer>
        </ResponsiveContainer>
      </Section>
    </Box>
  );
};

export default ProfessionalLandingPage;
