
import { toast } from "sonner";

// Define API base URL
const API_URL = "https://api.example.com";

// Define types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

// Error handling
const handleError = (error: unknown, fallbackMessage: string): never => {
  console.error("API Error:", error);
  
  let errorMessage = fallbackMessage;
  if (error instanceof Error) {
    errorMessage = error.message;
  }
  
  toast.error(errorMessage);
  throw new Error(errorMessage);
};

// Generic fetch function with error handling
async function fetchWithErrorHandling<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return {
      data,
      status: response.status,
      message: "success",
    };
  } catch (error) {
    return handleError(error, "Failed to fetch data");
  }
}

// API functions
export const api = {
  // AWS Resources
  async getAwsResources(tags: Record<string, string>) {
    return fetchWithErrorHandling("/aws/resources", {
      method: "POST",
      body: JSON.stringify({ tags }),
    });
  },

  // GCP Resources
  async getGcpResources(tags: Record<string, string>) {
    return fetchWithErrorHandling("/gcp/resources", {
      method: "POST",
      body: JSON.stringify({ tags }),
    });
  },

  // Azure Resources
  async getAzureResources(tags: Record<string, string>) {
    return fetchWithErrorHandling("/azure/resources", {
      method: "POST",
      body: JSON.stringify({ tags }),
    });
  },

  // Cost data
  async getCostData(projectCode?: string, dateRange?: { start: string; end: string }) {
    return fetchWithErrorHandling("/costs", {
      method: "POST",
      body: JSON.stringify({ projectCode, dateRange }),
    });
  },

  // VMs data from Server Inventory Tool
  async getVMsData(projectCode?: string) {
    return fetchWithErrorHandling("/vms", {
      method: "GET",
      headers: projectCode ? { "X-Project-Code": projectCode } : {},
    });
  },

  // Network data from CIDR Tool
  async getNetworkData(projectCode?: string) {
    return fetchWithErrorHandling("/network", {
      method: "GET",
      headers: projectCode ? { "X-Project-Code": projectCode } : {},
    });
  },

  // User profile
  async getUserProfile() {
    return fetchWithErrorHandling("/user/profile");
  },

  // Update settings
  async updateSettings(settings: Record<string, unknown>) {
    return fetchWithErrorHandling("/settings", {
      method: "PUT",
      body: JSON.stringify(settings),
    });
  },
};
