// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { 
//   PublicClientApplication, 
//   AccountInfo, 
//   AuthenticationResult,
//   InteractionStatus
// } from '@azure/msal-browser';
// import { MsalProvider, useMsal, useIsAuthenticated } from '@azure/msal-react';
// import { msalConfig, loginRequest } from '../../services/msalConfig';
// import { AuthUser, AuthContextType } from '../../types/auth';
// import { authService } from '../../services/authService';

// // Create MSAL instance
// export const msalInstance = new PublicClientApplication(msalConfig);

// // Initialize MSAL
// msalInstance.initialize().then(() => {
//   // Check if there are already accounts in the browser session
//   const accounts = msalInstance.getAllAccounts();
//   if (accounts.length > 0) {
//     msalInstance.setActiveAccount(accounts[0]);
//   }
// });

// // Auth Context
// const AuthContext = createContext<AuthContextType | null>(null);

// // Auth Provider Component
// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   return (
//     <MsalProvider instance={msalInstance}>
//       <AuthProviderInner>{children}</AuthProviderInner>
//     </MsalProvider>
//   );
// };

// const AuthProviderInner: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { instance, accounts, inProgress } = useMsal();
//   const isAuthenticated = useIsAuthenticated();
//   const [user, setUser] = useState<AuthUser | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [userPermissions, setUserPermissions] = useState<{
//     projectGroups: string[];
//     userRole: 'admin' | 'basic';
//   } | null>(null);

//   useEffect(() => {
//     if (inProgress === InteractionStatus.None) {
//       if (isAuthenticated && accounts.length > 0) {
//         handleAuthSuccess(accounts[0]);
//       } else {
//         setIsLoading(false);
//       }
//     }
//   }, [isAuthenticated, accounts, inProgress]);

//   const handleAuthSuccess = async (account: AccountInfo) => {
//     try {
//       setIsLoading(true);
      
//       // Check if email domain is allowed
//       if (!account.username.endsWith('@fractal.ai')) {
//         await logout();
//         throw new Error('Access restricted to @fractal.ai email addresses only');
//       }

//       // Get access token
//       const tokenResponse = await instance.acquireTokenSilent({
//         ...loginRequest,
//         account: account,
//       });

//       // Create user object
//       const authUser: AuthUser = {
//         id: account.homeAccountId,
//         email: account.username,
//         name: account.name || '',
//         roles: [],
//       };

//       setUser(authUser);

//       // Call backend login endpoint to get user permissions
//       const permissions = await authService.login(tokenResponse.accessToken);
//       setUserPermissions(permissions);

//     } catch (error) {
//       console.error('Error during authentication:', error);
//       await logout();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const login = async () => {
//     try {
//       setIsLoading(true);
//       const response: AuthenticationResult = await instance.loginRedirect(loginRequest);
//       // The redirect will handle the rest
//     } catch (error) {
//       console.error('Login error:', error);
//       setIsLoading(false);
//       throw error;
//     }
//   };

//   const logout = async () => {
//     try {
//       setUser(null);
//       setUserPermissions(null);
//       await instance.logoutRedirect({
//         postLogoutRedirectUri: window.location.origin,
//       });
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//   };

//   const getAccessToken = async (): Promise<string | null> => {
//     try {
//       if (!accounts[0]) return null;
      
//       const tokenResponse = await instance.acquireTokenSilent({
//         ...loginRequest,
//         account: accounts[0],
//       });
      
//       return tokenResponse.accessToken;
//     } catch (error) {
//       console.error('Error getting access token:', error);
//       return null;
//     }
//   };

//   const contextValue: AuthContextType = {
//     user,
//     userPermissions,
//     isAuthenticated,
//     isLoading,
//     login,
//     logout,
//     getAccessToken,
//   };

//   return (
//     <AuthContext.Provider value={contextValue}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Custom hook to use auth context
// export const useAuth = (): AuthContextType => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };


import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  PublicClientApplication, 
  AccountInfo, 
  AuthenticationResult,
  InteractionStatus
} from '@azure/msal-browser';
import { MsalProvider, useMsal, useIsAuthenticated } from '@azure/msal-react';
import { msalConfig, loginRequest } from '../../services/msalConfig';
import { AuthUser, AuthContextType } from '../../types/auth';
import { authService } from '../../services/authService';

// Create MSAL instance
export const msalInstance = new PublicClientApplication(msalConfig);

// Initialize MSAL instance
msalInstance.initialize().then(() => {
  const accounts = msalInstance.getAllAccounts();
  if (accounts.length > 0) {
    msalInstance.setActiveAccount(accounts[0]);
  }
});

// Auth Context
const AuthContext = createContext<AuthContextType | null>(null);

// Auth Provider Component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <MsalProvider instance={msalInstance}>
      <AuthProviderInner>{children}</AuthProviderInner>
    </MsalProvider>
  );
};

const AuthProviderInner: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { instance, accounts, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);

  useEffect(() => {
    if (inProgress === InteractionStatus.None) {
      if (isAuthenticated && accounts.length > 0) {
        handleAuthSuccess(accounts[0]);
      } else {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, accounts, inProgress]);

  const handleAuthSuccess = async (account: AccountInfo) => {
    try {
      setIsLoading(true);
      
      // Check if email domain is allowed
      if (!account.username.endsWith('@fractal.ai')) {
        await logout();
        throw new Error('Access restricted to @fractal.ai email addresses only');
      }

      // Get access token
      const tokenResponse = await instance.acquireTokenSilent({
        ...loginRequest,
        account: account,
      });

      // Create user object
      const authUser: AuthUser = {
        id: account.homeAccountId,
        email: account.username,
        name: account.name || '',
        roles: [], // Add logic to fetch roles if applicable
      };

      setUser(authUser);

      // Call backend login endpoint to get user permissions
      const permissions = await authService.login(tokenResponse.accessToken);
      setUserPermissions(permissions);

    } catch (error) {
      console.error('Error during authentication:', error);
      await logout();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async () => {
    try {
      setIsLoading(true);
      await instance.loginRedirect(loginRequest);
      // Redirect will handle the rest
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setUserPermissions(null);
      await instance.logoutRedirect({
        postLogoutRedirectUri: window.location.origin,
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getAccessToken = async (): Promise<string | null> => {
    try {
      if (!accounts[0]) return null;
      
      const tokenResponse = await instance.acquireTokenSilent({
        ...loginRequest,
        account: accounts[0],
      });
      
      return tokenResponse.accessToken;
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  };

  const contextValue: AuthContextType = {
    user,
    userPermissions,
    isAuthenticated,
    isLoading,
    login,
    logout,
    getAccessToken,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};