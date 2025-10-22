const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

// API Response interface
interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// User interface
interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  role: 'admin' | 'customer';
  created_at?: string;
}

// Account Statistics interface
interface AccountStats {
  active_subscriptions: number;
  total_licenses: number;
  near_expire: number;
  total_spent: number;
  total_subscriptions: number;
  expiring_soon: number;
}

// Auth interfaces
interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

// Subscription interfaces
interface SubscriptionPack {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  validity_months: number;
  status: string;
  created_at: string;
  updated_at?: string;
  subscription_count?: number;
}

interface Subscription {
  id: number;
  user_id: number;
  pack_id: number;
  status: 'requested' | 'approved' | 'active' | 'inactive' | 'rejected' | 'expired';
  requested_at: string;
  approved_at?: string;
  assigned_at?: string;
  expires_at?: string;
  deactivated_at?: string;
  user_name?: string;
  user_email?: string;
  user_phone?: string;
  pack_name?: string;
  pack_sku?: string;
  pack_price?: number;
  pack_description?: string;
  pack_validity_months?: number;
}

interface SubscriptionRequest {
  pack_id: number;
}

interface License {
  id: number;
  subscription_id: number;
  user_id: number;
  pack_id: number;
  license_key: string;
  api_key: string;
  status: string;
  created_at: string;
  updated_at: string;
  user_name?: string;
  user_email?: string;
  pack_name?: string;
  pack_sku?: string;
}

// Customer interface
interface Customer {
  id: number;
  email: string;
  name: string;
  phone: string;
  role: string;
  created_at: string;
  subscription_count: number;
}

// API Client class
class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    console.log('🌐 Making request to:', url);
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
      console.log('🔑 Using token for authentication');
    } else {
      console.log('⚠️ No token found for authentication');
    }

    try {
      console.log('📡 Fetching data...');
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();
      console.log('📊 Response status:', response.status);
      console.log('📊 Response data:', data);

      if (!response.ok) {
        console.error('❌ Request failed with status:', response.status);
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('❌ API request failed:', error);
      throw error;
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Generic HTTP methods
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // Auth methods
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response.data!;
  }

  async signup(userData: SignupRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response.data!;
  }

  async getProfile(): Promise<User> {
    const response = await this.request<User>('/auth/profile');
    return response.data!;
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', { method: 'POST' });
    this.setToken(null);
  }

  // Subscription pack methods
  async getSubscriptionPacks(): Promise<SubscriptionPack[]> {
    console.log('🔗 Making API call to /subscription-packs');
    const response = await this.request<SubscriptionPack[]>('/subscription-packs');
    console.log('📦 API response:', response);
    return response.data || [];
  }

  // Customer subscription methods
  async requestSubscription(request: SubscriptionRequest): Promise<any> {
    const response = await this.request('/customer/subscriptions', {
      method: 'POST',
      body: JSON.stringify(request),
    });
    return response.data;
  }

  async getUserSubscriptions(): Promise<Subscription[]> {
    const response = await this.request<Subscription[]>('/customer/subscriptions');
    return response.data || [];
  }

  async deactivateSubscription(subscriptionId: number): Promise<void> {
    await this.request(`/customer/subscriptions/${subscriptionId}`, {
      method: 'DELETE',
    });
  }

  // Admin methods
  async getCustomers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<{ customers: Customer[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);

    const queryString = searchParams.toString();
    const endpoint = `/admin/customers${queryString ? `?${queryString}` : ''}`;
    
    const response = await this.request<{ customers: Customer[]; pagination: any }>(endpoint);
    return response.data!;
  }

  async createCustomer(customer: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<Customer> {
    const response = await this.request<Customer>('/admin/customers', {
      method: 'POST',
      body: JSON.stringify(customer),
    });
    return response.data!;
  }

  async getCustomer(customerId: number): Promise<Customer> {
    const response = await this.request<Customer>(`/admin/customers/${customerId}`);
    return response.data!;
  }

  async updateCustomer(customerId: number, data: Partial<Customer>): Promise<void> {
    await this.request(`/admin/customers/${customerId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteCustomer(customerId: number): Promise<void> {
    await this.request(`/admin/customers/${customerId}`, {
      method: 'DELETE',
    });
  }

  async enableCustomer(customerId: number): Promise<void> {
    await this.request(`/admin/customers/${customerId}/enable`, {
      method: 'PUT',
    });
  }

  async createSubscriptionPack(pack: Omit<SubscriptionPack, 'id' | 'created_at'>): Promise<SubscriptionPack> {
    const response = await this.request<SubscriptionPack>('/admin/subscription-packs', {
      method: 'POST',
      body: JSON.stringify(pack),
    });
    return response.data!;
  }

  async getAllSubscriptions(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<{ subscriptions: Subscription[]; pagination: any }> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);

    const queryString = searchParams.toString();
    const endpoint = `/admin/subscriptions${queryString ? `?${queryString}` : ''}`;
    
    const response = await this.request<{ subscriptions: Subscription[]; pagination: any }>(endpoint);
    return response.data!;
  }

  async approveSubscription(subscriptionId: number): Promise<void> {
    await this.request(`/admin/subscriptions/${subscriptionId}/approve`, {
      method: 'PUT',
    });
  }

  async rejectSubscription(subscriptionId: number): Promise<void> {
    await this.request(`/admin/subscriptions/${subscriptionId}/reject`, {
      method: 'PUT',
    });
  }

  async deactivateSubscriptionAdmin(subscriptionId: number): Promise<void> {
    await this.request(`/admin/subscriptions/${subscriptionId}`, {
      method: 'DELETE',
    });
  }

  async enableSubscription(subscriptionId: number): Promise<void> {
    await this.request(`/admin/subscriptions/${subscriptionId}/enable`, {
      method: 'PUT',
    });
  }

  // User profile methods
  async updateUserProfile(profileData: Partial<User>): Promise<User> {
    const response = await this.request<User>('/customer/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
      }),
    });
    return response.data!;
  }

  // Account statistics methods
  async getAccountStats(): Promise<AccountStats> {
    const response = await this.request<AccountStats>('/customer/stats');
    return response.data!;
  }

  // License methods
  async getUserLicenses(): Promise<License[]> {
    const response = await this.request<License[]>('/customer/licenses');
    return response.data || [];
  }

  async validateApiKey(apiKey: string): Promise<License> {
    const response = await this.request<License>('/validate-api-key', {
      method: 'GET',
      headers: {
        'X-API-Key': apiKey,
      },
    });
    return response.data!;
  }

  // Admin methods for subscription pack management
  async updateSubscriptionPackStatus(packId: number, status: string): Promise<void> {
    await this.request(`/admin/subscription-packs/${packId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }
}

// Create and export API client instance
export const apiClient = new ApiClient(API_BASE_URL);
export const api = apiClient; // Alias for backward compatibility

// Export types
export type {
  ApiResponse,
  User,
  AccountStats,
  LoginRequest,
  SignupRequest,
  AuthResponse,
  SubscriptionPack,
  Subscription,
  SubscriptionRequest,
  License,
  Customer,
};

