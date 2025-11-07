// // Generic API Response type
// export interface ApiResponse<T = any> {
//   success: boolean; // Indicates whether the API call was successful
//   data?: T; // The data returned by the API call
//   error?: string; // Error message if the API call failed
// }

// // Specific response types for various API endpoints

// // Login Response type
// export interface LoginResponse {
//   success: boolean; // Indicates whether the login was successful
//   project_groups: string[]; // User's project groups
//   user_role: 'admin' | 'basic'; // User's role
// }

// // Example Resource type
// export interface Resource {
//   id: string;
//   name: string;
//   type: string;
// }

// // Example User Profile type
// export interface UserProfile {
//   id: string;
//   email: string;
//   name: string;
//   projectGroups: string[];
//   userRole: 'admin' | 'basic';
//   employeeCode?: string;
// }

// // Example FMS Data type
// export interface FMSData {
//   id: string;
//   name: string;
//   details: string;
//   allocationDate: string;
// }

// // Example API Error type
// export interface ApiError {
//   error: string; // Error message
//   code?: number; // Error code (optional)
// }

// // Fetch Resources response type
// export interface FetchResourcesResponse {
//   success: boolean; // Indicates whether the fetch resources call was successful
//   resources: Resource[]; // List of resources
// }

// // Fetch FMS Data response type
// export interface FetchFMSDataResponse {
//   success: boolean; // Indicates whether the fetch FMS Data call was successful
//   data: FMSData[]; // List of FMS Data
// }


export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Example Resource type
export interface Resource {
  id: string;
  name: string;
  type: string;
  projectCode: string;
  cost: number;
  status: 'active' | 'inactive';
  region?: string;
  createdAt: string;
  updatedAt: string;
}

// Example FMS Project type
export interface FMSProject {
  projectCode: string;
  projectName: string;
  allocation?: number;
  status?: string;
}

// Fetch Resources response type
export interface FetchResourcesResponse {
  success: boolean;
  resources: Resource[];
}

// Fetch FMS Data response type
export interface FetchFMSDataResponse {
  success: boolean;
  data: FMSProject[];
}