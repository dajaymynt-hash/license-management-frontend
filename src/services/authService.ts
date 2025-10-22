import { apiClient, type LoginRequest, type SignupRequest, type AuthResponse } from './api';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/slices/authSlice';
import type { AppDispatch } from '../store';

export const authService = {
  async login(credentials: LoginRequest, dispatch: AppDispatch): Promise<void> {
    dispatch(loginStart());
    
    try {
      const response: AuthResponse = await apiClient.login(credentials);
      apiClient.setToken(response.token);
      dispatch(loginSuccess({
        user: response.user,
        token: response.token,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      dispatch(loginFailure(errorMessage));
      throw error;
    }
  },

  async signup(userData: SignupRequest, dispatch: AppDispatch): Promise<void> {
    dispatch(loginStart());
    
    try {
      const response: AuthResponse = await apiClient.signup(userData);
      apiClient.setToken(response.token);
      dispatch(loginSuccess({
        user: response.user,
        token: response.token,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Signup failed';
      dispatch(loginFailure(errorMessage));
      throw error;
    }
  },

  async logout(dispatch: AppDispatch): Promise<void> {
    try {
      await apiClient.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      dispatch(logout());
    }
  },

  async getProfile(): Promise<any> {
    try {
      return await apiClient.getProfile();
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  // Initialize auth state from stored token
  async initializeAuth(dispatch: AppDispatch): Promise<void> {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        apiClient.setToken(token);
        const user = await apiClient.getProfile();
        dispatch(loginSuccess({
          user,
          token,
        }));
      } catch (error) {
        // Token is invalid, remove it
        localStorage.removeItem('token');
        apiClient.setToken(null);
      }
    }
  },
};



