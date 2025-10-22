import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  AppBar,
  Toolbar,
  useTheme,
  Avatar,
  IconButton,
  Paper,
  Divider,
  Fade,
  Slide,
} from '@mui/material';
import {
  Security,
  Analytics,
  Star,
  CheckCircle,
  TrendingUp,
  Shield,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

const LandingPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  // Scroll animation effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Redirect authenticated users to their dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/customer/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  const features = [
    {
      icon: <Security sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'License Management',
      description: 'Comprehensive tracking and management of all software licenses.',
    },
    {
      icon: <CheckCircle sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Compliance Monitoring',
      description: 'Automated compliance tracking to avoid penalties.',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Cost Optimization',
      description: 'Reduce software costs with intelligent recommendations.',
    },
    {
      icon: <Analytics sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Usage Analytics',
      description: 'Detailed insights into software usage patterns.',
    },
  ];

  const services = [
    {
      title: 'Software License Management',
      description: 'Comprehensive management of all your software licenses with automated tracking and compliance monitoring.',
      icon: <Shield sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
    {
      title: 'Subscription Analytics',
      description: 'Advanced analytics and reporting to optimize your software spending and usage patterns.',
      icon: <Analytics sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
    {
      title: 'Compliance Monitoring',
      description: 'Automated compliance tracking to ensure you stay within license terms and avoid penalties.',
      icon: <CheckCircle sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
    {
      title: 'Cost Optimization',
      description: 'AI-powered insights to reduce software costs and eliminate unused or underutilized licenses.',
      icon: <TrendingUp sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO, TechCorp',
      avatar: 'SJ',
      content: 'LicenseFlow has transformed how we manage our 50,000+ software licenses. The ROI was evident within the first month.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'IT Director, InnovateLab',
      avatar: 'MC',
      content: 'The automation features saved us 20 hours per week. Our team can now focus on strategic initiatives.',
      rating: 5,
    },
  ];

  const stats = [
    { number: '50,000+', label: 'Active Licenses' },
    { number: '1,200+', label: 'Happy Customers' },
    { number: '99.9%', label: 'Uptime SLA' },
    { number: '24/7', label: 'Expert Support' },
  ];

  const teamMembers = [
    { name: 'David James', role: 'CEO & Founder', avatar: 'DJ' },
    { name: 'Sarah Wilson', role: 'CTO', avatar: 'SW' },
    { name: 'Michael Brown', role: 'Head of Sales', avatar: 'MB' },
    { name: 'Emily Davis', role: 'Head of Support', avatar: 'ED' },
  ];

  const faqs = [
    {
      question: 'How quickly can I get started with LicenseFlow?',
      answer: 'You can get started in under 5 minutes. Simply sign up, connect your software inventory, and our system will automatically begin tracking your licenses.',
    },
    {
      question: 'What types of software licenses does LicenseFlow support?',
      answer: 'We support all major software vendors including Microsoft, Adobe, Oracle, SAP, and thousands of other applications across all categories.',
    },
    {
      question: 'Is my data secure with LicenseFlow?',
      answer: 'Yes, we use enterprise-grade encryption and are SOC 2 Type II certified. Your data is protected with bank-level security standards.',
    },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', width: '100%' }}>
      {/* Top Bar */}
      <Box sx={{ bgcolor: 'primary.dark', color: 'white', py: 1 }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2">Call Our Experts</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone sx={{ fontSize: 16 }} />
                <Typography variant="body2">(555) 123-4567</Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Navigation */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ px: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Shield sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                LicenseFlow
              </Typography>
            </Box>
            
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
                <Button color="inherit" sx={{ color: 'text.primary', fontWeight: 500 }} onClick={() => scrollToSection('home')}>
                  Home
                </Button>
                <Button color="inherit" sx={{ color: 'text.primary', fontWeight: 500 }} onClick={() => scrollToSection('about')}>
                  About
                </Button>
                <Button color="inherit" sx={{ color: 'text.primary', fontWeight: 500 }} onClick={() => scrollToSection('services')}>
                  Services
                </Button>
                <Button color="inherit" sx={{ color: 'text.primary', fontWeight: 500 }} onClick={() => scrollToSection('contact')}>
                  Contact
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                variant="contained"
                onClick={() => navigate('/signup')}
                sx={{ borderRadius: 2, px: 3 }}
              >
                Get Started
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box
        id="home"
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, opacity: 0.9, color: 'white' }}>
                WELCOME TO LICENSEFLOW
              </Typography>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 'bold',
                  mb: 3,
                  lineHeight: 1.2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  color: 'white',
                }}
              >
                License Management Makes You Happy
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  lineHeight: 1.6,
                  maxWidth: '500px',
                  color: 'white',
                }}
              >
                Streamline your software license management with our comprehensive platform. 
                Get complete visibility, control, and optimization of your software assets.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/signup')}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    borderRadius: 2,
                    px: 4,
                    py: 1.5,
                    '&:hover': {
                      bgcolor: 'grey.100',
                    },
                  }}
                >
                  Get Started Free
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  height: { xs: 400, md: 500 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 10, bgcolor: 'grey.50' }}>
        <Container maxWidth="xl">
          <Fade in={visibleSections.has('features')} timeout={400}>
            <Box sx={{ textAlign: 'center', mb: 6 }} data-animate id="features">
              <Typography variant="h4" color="primary.main" sx={{ mb: 2, fontWeight: 'bold' }}>
                Our Features
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
                Powerful Tools That Drive Real Results
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
                Comprehensive license management solutions designed to optimize your software investments 
                and ensure compliance across your organization.
              </Typography>
            </Box>
          </Fade>
          
          <Grid container spacing={3} justifyContent="center">
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Slide 
                  direction="up" 
                  in={visibleSections.has('features')} 
                  timeout={300 + index * 100}
                >
                  <Card
                    sx={{
                      height: '220px',
                      width: '100%',
                      maxWidth: '280px',
                      mx: 'auto',
                      p: 2.5,
                      textAlign: 'center',
                      borderRadius: 3,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                      border: '1px solid',
                      borderColor: 'divider',
                      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                  <Box>
                    <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
                      {feature.icon}
                    </div>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1.5, fontSize: '1rem' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4, fontSize: '0.85rem' }}>
                      {feature.description}
                    </Typography>
                  </Box>
                  </Card>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* About Section */}
      <Box 
        id="about"
        sx={{ 
          py: 10, 
          bgcolor: 'background.paper',
          position: 'relative',
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.has('about')} timeout={400}>
            <Box sx={{ textAlign: 'center', mb: 8 }} data-animate id="about">
              <Typography variant="h4" color="primary.main" sx={{ mb: 2, fontWeight: 'bold' }}>
                About Our Company
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
                Trusted by 1,200+ Companies Worldwide
              </Typography>
            </Box>
          </Fade>
            <Grid container spacing={6} justifyContent="center" sx={{ mb: 8 }}>
              <Grid item xs={12} sm={4}>
                <Slide direction="up" in={visibleSections.has('about')} timeout={500}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Shield sx={{ color: 'primary.main', fontSize: 60 }} />
                  </Box>
                </Slide>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Slide direction="up" in={visibleSections.has('about')} timeout={600}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Security sx={{ color: 'primary.main', fontSize: 60 }} />
                  </Box>
                </Slide>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Slide direction="up" in={visibleSections.has('about')} timeout={700}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <CheckCircle sx={{ color: 'primary.main', fontSize: 60 }} />
                  </Box>
                </Slide>
              </Grid>
            </Grid>
            
            <Grid container spacing={4} justifyContent="center" sx={{ maxWidth: '800px', mx: 'auto' }}>
              {stats.map((stat, index) => (
                <Grid item xs={6} sm={3} key={index}>
                  <Slide direction="up" in={visibleSections.has('about')} timeout={800 + index * 100}>
                    <Box sx={{ textAlign: 'center', p: 2 }}>
                      <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>
                        {stat.number}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Slide>
                </Grid>
              ))}
            </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Box 
        id="services"
        sx={{ py: 10, bgcolor: 'grey.50' }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.has('services')} timeout={400}>
            <Box sx={{ textAlign: 'center', mb: 6 }} data-animate id="services">
              <Typography variant="h4" color="primary.main" sx={{ mb: 2, fontWeight: 'bold' }}>
                Our Services
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
                Comprehensive Solutions for Every Business
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
                Comprehensive license management services designed to meet the unique needs 
                of modern organizations.
              </Typography>
            </Box>
          </Fade>
          
          <Grid container spacing={3} justifyContent="center">
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Slide 
                  direction="up" 
                  in={visibleSections.has('services')} 
                  timeout={300 + index * 100}
                >
                  <Card
                    sx={{
                      height: '220px',
                      width: '100%',
                      maxWidth: '280px',
                      mx: 'auto',
                      p: 2.5,
                      textAlign: 'center',
                      borderRadius: 3,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                      border: '1px solid',
                      borderColor: 'divider',
                      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                  <Box>
                    <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
                      {service.icon}
                    </div>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1.5, fontSize: '1rem' }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4, fontSize: '0.85rem' }}>
                      {service.description}
                    </Typography>
                  </Box>
                </Card>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="xl">
          <Fade in={visibleSections.has('faq')} timeout={400}>
            <Box sx={{ textAlign: 'center', mb: 6 }} data-animate id="faq">
              <Typography variant="h4" color="primary.main" sx={{ mb: 2, fontWeight: 'bold' }}>
                Some Important FAQ's
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 4, color: 'text.primary' }}>
                Common Frequently Asked Questions
              </Typography>
            </Box>
          </Fade>
          
          <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
            {faqs.map((faq, index) => (
              <Slide direction="up" in={visibleSections.has('faq')} timeout={300 + index * 100} key={index}>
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
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                      {faq.question}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </Box>
                </Card>
              </Slide>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Team Section */}
      <Box sx={{ py: 10, bgcolor: 'grey.50' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h6" color="primary.main" sx={{ mb: 2 }}>
              Our Team
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
              Meet Our Expert Team Members
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
              Our experienced team of license management experts is dedicated to helping 
              you optimize your software investments.
            </Typography>
          </Box>
          
          <Grid container spacing={4} justifyContent="center">
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    border: '1px solid',
                    borderColor: 'divider',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 120,
                      height: 120,
                      mx: 'auto',
                      mb: 3,
                      bgcolor: 'primary.main',
                      fontSize: '2rem',
                    }}
                  >
                    {member.avatar}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.role}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h6" color="primary.main" sx={{ mb: 2 }}>
              Testimonial
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
              What Our Customers Are Saying
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
              Hear from our satisfied customers about their experience with LicenseFlow.
            </Typography>
          </Box>
          
          <Grid container spacing={4} justifyContent="center">
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card 
                  sx={{ 
                    p: 4, 
                    height: '100%',
                    maxWidth: '400px',
                    mx: 'auto',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    border: '1px solid',
                    borderColor: 'divider',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    textAlign: 'center',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} sx={{ color: 'warning.main', fontSize: 20 }} />
                    ))}
                  </Box>
                  <Typography variant="body1" sx={{ mb: 3, fontStyle: 'italic', lineHeight: 1.6 }}>
                    "{testimonial.content}"
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                      {testimonial.avatar}
                    </Avatar>
                    <Box sx={{ textAlign: 'left' }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {testimonial.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {testimonial.role}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 10,
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          color: 'white',
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3, color: 'white' }}>
              Ready to Transform Your License Management?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, color: 'white' }}>
              Join thousands of companies already using LicenseFlow
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/signup')}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                borderRadius: 2,
                px: 6,
                py: 2,
                fontSize: '1.1rem',
                '&:hover': {
                  bgcolor: 'grey.100',
                },
              }}
            >
              Get Started Free
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box 
        id="contact"
        sx={{ py: 10, bgcolor: 'primary.dark', color: 'white' }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={6}>
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Shield sx={{ color: 'white', fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white' }}>
                  LicenseFlow
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.6, color: 'white' }}>
                The most powerful and secure license management platform for modern enterprises. 
                Streamline your software investments with confidence.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: 'white' }}>
                Contact Info
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn sx={{ fontSize: 16 }} />
                  <Typography variant="body2" sx={{ color: 'white' }}>123 Business St, Suite 100, New York, NY 10001</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email sx={{ fontSize: 16 }} />
                  <Typography variant="body2" sx={{ color: 'white' }}>hello@licenseflow.com</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone sx={{ fontSize: 16 }} />
                  <Typography variant="body2" sx={{ color: 'white' }}>(555) 123-4567</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 4, bgcolor: 'rgba(255,255,255,0.2)' }} />
          
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" sx={{ opacity: 0.8, color: 'white' }}>
              © 2024 LicenseFlow. All rights reserved. Designed with ❤️ for modern enterprises.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;