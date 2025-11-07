// export interface AuthUser {
//   id: string;
//   email: string;
//   name: string;
//   roles: string[];
// }

// export interface UserPermissions {
//   projectGroups: string[];
//   userRole: 'admin' | 'basic';
// }

// export interface AuthContextType {
//   user: AuthUser | null;
//   userPermissions: UserPermissions | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: () => Promise<void>;
//   logout: () => Promise<void>;
//   getAccessToken: () => Promise<string | null>;
// }

// export interface LoginResponse {
//   success: boolean;
//   project_groups: string[];
//   user_role: 'admin' | 'basic';
//   error?: string;
// }

// // src/types/api.ts
// export interface ApiResponse<T = any> {
//   success: boolean;
//   data?: T;
//   error?: string;
//   message?: string;
// }

// export interface FMSProject {
//   projectCode: string;
//   projectName: string;
//   allocation?: number;
//   status?: string;
// }

// export interface ResourceData {
//   id: string;
//   name: string;
//   type: string;
//   projectCode: string;
//   cost: number;
//   status: 'active' | 'inactive';
//   region?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface UserProfile {
//   employeeId: string;
//   email: string;
//   name: string;
//   department?: string;
//   projects: FMSProject[];
// }

// // src/types/index.ts
// export * from './auth';
// export * from './api';


export interface AuthUser {
  id: string;
  email: string;
  name: string;
  roles: string[];
}

export interface UserPermissions {
  projectGroups: string[];
  userRole: 'admin' | 'basic';
}

export interface AuthContextType {
  user: AuthUser | null;
  userPermissions: UserPermissions | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
}

export interface LoginResponse {
  success: boolean;
  project_groups: string[];
  user_role: 'admin' | 'basic';
  error?: string;
}

export interface UserProfile {
  employeeId: string;
  email: string;
  name: string;
  department?: string;
  projects: FMSProject[];
}