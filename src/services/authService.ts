import axios, { AxiosInstance } from 'axios';
import { LoginResponse, UserPermissions } from '../types/auth';
import { ApiResponse } from '../types/api';

class AuthService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL, // Use environment variable for API base URL
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth header
    this.api.interceptors.request.use(
      (config) => {
        // The token will be added by the component making the request
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for handling errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid - handled by auth provider
          console.error('Authentication failed:', error.response.data);
        }
        return Promise.reject(error);
      }
    );
  }

  async login(accessToken: string): Promise<UserPermissions> {
    try {
      const response = await this.api.post<LoginResponse>(
        '/auth/login',
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.error || 'Login failed');
      }

      return {
        projectGroups: response.data.project_groups,
        userRole: response.data.user_role,
      };
    } catch (error: any) {
      console.error('Login service error:', error);
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Login failed'
      );
    }
  }

  async fetchResources(accessToken: string, projectGroups: string[]): Promise<any[]> {
    try {
      const response = await this.api.get('/resources', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          project_groups: JSON.stringify(projectGroups),
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to fetch resources');
      }

      return response.data.resources || [];
    } catch (error: any) {
      console.error('Fetch resources error:', error);
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Failed to fetch resources'
      );
    }
  }

  async getUserProfile(accessToken: string): Promise<any> {
    try {
      const response = await this.api.get('/auth/profile', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to fetch profile');
      }

      return response.data.data;
    } catch (error: any) {
      console.error('Get profile error:', error);
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Failed to fetch profile'
      );
    }
  }

  async getUserData(accessToken: string): Promise<any> {
    try {
      const response = await this.api.get('/resources/user-data', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to fetch User data');
      }

      return response.data.data;
    } catch (error: any) {
      console.error('Get user data error:', error);
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Failed to fetch user data'
      );
    }
  }

  // Added method to get current account information
  getCurrentAccount() {
    // Implementation to get current account (example: from MSAL instance)
    // Placeholder method, replace with actual implementation
    return null; // Return current account information or null if not authenticated
  }

  // Added method to authenticate with backend
  async authenticateWithBackend(): Promise<UserPermissions> {
    // Implementation to authenticate user with backend (example: calling API endpoint)
    // Placeholder method, replace with actual implementation
    return {
      projectGroups: [],
      userRole: 'basic',
    };
  }

  // Added method for logout
  async logout(): Promise<void> {
    // Implementation to perform logout (example: clearing tokens, calling backend)
    // Placeholder method, replace with actual implementation
  }
}

export const authService = new AuthService();