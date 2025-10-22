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

const TermsOfService: React.FC = () => {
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
              Terms of Service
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
                1. Acceptance of Terms
              </Typography>
              <Typography variant="body1" color="text.secondary">
                By accessing and using LicenseFlow, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please 
                do not use this service.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                2. Use License
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Permission is granted to temporarily download one copy of LicenseFlow for personal, 
                non-commercial transitory viewing only. This is the grant of a license, not a transfer 
                of title, and under this license you may not modify or copy the materials.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                3. Service Availability
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We strive to maintain high service availability, but we do not guarantee uninterrupted 
                access to our services. We reserve the right to modify, suspend, or discontinue any 
                part of our service at any time without notice.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                4. User Accounts
              </Typography>
              <Typography variant="body1" color="text.secondary">
                You are responsible for maintaining the confidentiality of your account and password. 
                You agree to accept responsibility for all activities that occur under your account 
                or password.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                5. Prohibited Uses
              </Typography>
              <Typography variant="body1" color="text.secondary">
                You may not use our service for any unlawful purpose or to solicit others to perform 
                unlawful acts. You may not violate any international, federal, provincial, or state 
                regulations, rules, laws, or local ordinances.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                6. Payment Terms
              </Typography>
              <Typography variant="body1" color="text.secondary">
                All fees are non-refundable unless otherwise stated. We reserve the right to change 
                our pricing with 30 days notice. You are responsible for all applicable taxes.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                7. Limitation of Liability
              </Typography>
              <Typography variant="body1" color="text.secondary">
                In no event shall LicenseFlow or its suppliers be liable for any damages arising out 
                of the use or inability to use the materials on LicenseFlow, even if LicenseFlow or 
                an authorized representative has been notified orally or in writing of the possibility 
                of such damage.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                8. Termination
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We may terminate or suspend your account and bar access to the service immediately, 
                without prior notice or liability, under our sole discretion, for any reason whatsoever 
                and without limitation.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                9. Changes to Terms
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We reserve the right to modify these terms at any time. We will notify users of any 
                material changes via email or through our service. Your continued use of the service 
                after such modifications constitutes acceptance of the updated terms.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                10. Contact Information
              </Typography>
              <Typography variant="body1" color="text.secondary">
                If you have any questions about these Terms of Service, please contact us at:
              </Typography>
              <Box sx={{ mt: 2, p: 3, backgroundColor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  Email: legal@licenseflow.com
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

export default TermsOfService;


