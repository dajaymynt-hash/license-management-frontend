import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { Provider, useDispatch } from 'react-redux';
import { store, type AppDispatch } from './store';
import { lightTheme, darkTheme } from './theme';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { authService } from './services/authService';

// Layout Components
import CustomerLayout from './components/customer/CustomerLayout';
import AdminLayout from './components/admin/AdminLayout';

// Customer Pages
import LandingPage from './pages/customer/LandingPage';
import LoginPage from './pages/customer/LoginPage';
import SignupPage from './pages/customer/SignupPage';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerProfile from './pages/customer/CustomerProfile';
import MySubscriptions from './pages/customer/MySubscriptions';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import CustomerManagement from './pages/admin/CustomerManagement';
import SubscriptionPackManagement from './pages/admin/SubscriptionPackManagement';
import SubscriptionManagement from './pages/admin/SubscriptionManagement';

// Common Pages
import PrivacyPolicy from './pages/common/PrivacyPolicy';
import TermsOfService from './pages/common/TermsOfService';
import Support from './pages/common/Support';

// Protected Route Component
import ProtectedRoute from './components/common/ProtectedRoute';

function AppContent() {
  const { isDarkMode } = useTheme();
  const theme = isDarkMode ? darkTheme : lightTheme;
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Initialize authentication state
    authService.initializeAuth(dispatch);
  }, [dispatch]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ minHeight: '100vh' }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            
            {/* Common Pages */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/support" element={<Support />} />

            {/* Customer Protected Routes */}
            <Route
              path="/customer/*"
              element={
                <ProtectedRoute>
                  <CustomerLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<CustomerDashboard />} />
              <Route path="subscriptions" element={<MySubscriptions />} />
              <Route path="profile" element={<CustomerProfile />} />
              <Route path="" element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Admin Protected Routes */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute adminOnly>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="customers" element={<CustomerManagement />} />
              <Route path="packs" element={<SubscriptionPackManagement />} />
              <Route path="subscriptions" element={<SubscriptionManagement />} />
              <Route path="" element={<Navigate to="dashboard" replace />} />
            </Route>

            {/* Fallback Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </Router>
    </MuiThemeProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}

export default App;