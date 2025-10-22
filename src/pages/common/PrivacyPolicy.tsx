import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        {/* Back Button */}
        <Box sx={{ mb: 3 }}>
          <Button
            onClick={() => navigate(-1)}
            startIcon={<ArrowBack />}
            sx={{
              color: 'text.secondary',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            }}
          >
            Back
          </Button>
        </Box>

        <Card
          sx={{
            borderRadius: 3,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            overflow: 'hidden',
          }}
        >
          <CardContent sx={{ p: { xs: 4, sm: 6 } }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                mb: 3,
                textAlign: 'center',
              }}
            >
              Privacy Policy
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 4, textAlign: 'center' }}
            >
              Last updated: {new Date().toLocaleDateString()}
            </Typography>

            <Box sx={{ '& > *': { mb: 3 } }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                1. Information We Collect
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We collect information you provide directly to us, such as when you create an account, 
                use our services, or contact us for support. This may include your name, email address, 
                phone number, and company information.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                2. How We Use Your Information
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We use the information we collect to provide, maintain, and improve our services, 
                process transactions, send you technical notices and support messages, and respond 
                to your comments and questions.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                3. Information Sharing
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We do not sell, trade, or otherwise transfer your personal information to third parties 
                without your consent, except as described in this policy. We may share your information 
                with service providers who assist us in operating our platform.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                4. Data Security
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. However, no method of 
                transmission over the internet is 100% secure.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                5. Your Rights
              </Typography>
              <Typography variant="body1" color="text.secondary">
                You have the right to access, update, or delete your personal information. You may also 
                opt out of certain communications from us. To exercise these rights, please contact us 
                using the information provided below.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                6. Contact Us
              </Typography>
              <Typography variant="body1" color="text.secondary">
                If you have any questions about this Privacy Policy, please contact us at:
              </Typography>
              <Box sx={{ mt: 2, p: 3, backgroundColor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  Email: privacy@licenseflow.com
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  Phone: +1 (555) 123-4567
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  Address: 123 Business St, Suite 100, City, State 12345
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default PrivacyPolicy;
