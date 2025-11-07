import { msalInstance } from '../config/authConfig';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

class ApiService {
  private async getAccessToken(): Promise<string | null> {
    const accounts = msalInstance.getAllAccounts();
    if (accounts.length === 0) {
      throw new Error('No authenticated account found');
    }

    try {
      const response = await msalInstance.acquireTokenSilent({
        scopes: ['User.Read'],
        account: accounts[0],
      });
      return response.accessToken;
    } catch (error) {
      console.error('Failed to acquire token silently:', error);
      return null;
    }
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = await this.getAccessToken();
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Authentication endpoints
  async login(): Promise<LoginResponse> {
    return this.makeRequest<LoginResponse>('/api/auth/login', {
      method: 'POST',
    });
  }

  async fetchAllResources(projectGroups?: string[]): Promise<ResourcesResponse> {
    const params = new URLSearchParams();
    if (projectGroups && projectGroups.length > 0) {
      params.append('project_groups', JSON.stringify(projectGroups));
    }

    return this.makeRequest<ResourcesResponse>(
      `/api/auth/fetchallresources?${params.toString()}`
    );
  }

  async getUserProfile(): Promise<UserProfile> {
    return this.makeRequest<UserProfile>('/api/auth/profile');
  }

  // Add other API endpoints as needed
  async getDashboardData(): Promise<DashboardData> {
    return this.makeRequest<DashboardData>('/api/dashboard');
  }

  async getVirtualMachines(): Promise<VirtualMachine[]> {
    return this.makeRequest<VirtualMachine[]>('/api/vms');
  }

  async getNetworkResources(): Promise<NetworkResource[]> {
    return this.makeRequest<NetworkResource[]>('/api/network');
  }
}

// Type definitions
export interface LoginResponse {
  success: boolean;
  project_groups: string[];
  user_role: 'admin' | 'basic';
  error?: string;
}

export interface ResourcesResponse {
  success: boolean;
  resources: Resource[];
  error?: string;
}

export interface Resource {
  id: number;
  name: string;
  project_code: string;
  type?: string;
  cost?: number;
  region?: string;
  status?: string;
}

export interface UserProfile {
  email: string;
  name: string;
  user_id: string;
  roles: string[];
  project_groups: string[];
  user_role: 'admin' | 'basic';
}

export interface DashboardData {
  totalCost: number;
  resourceCount: number;
  projectCount: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  cost?: number;
}

export interface VirtualMachine {
  id: string;
  name: string;
  status: string;
  size: string;
  region: string;
  cost: number;
  project_code: string;
}

export interface NetworkResource {
  id: string;
  name: string;
  type: string;
  region: string;
  cost: number;
  project_code: string;
}

// Create and export singleton instance
export const apiService = new ApiService();