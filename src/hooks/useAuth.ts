import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { AuthContextType, AuthUser, UserPermissions } from '../types/auth';

export const useAuth = (): AuthContextType => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const account = authService.getCurrentAccount();
        if (account) {
          setUser({ id: account.id, email: account.username, name: account.name, roles: account.roles || [] });
          const permissions = await authService.authenticateWithBackend();
          setUserPermissions(permissions);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async () => {
    try {
      await authService.login();
      const account = authService.getCurrentAccount();
      setUser({ id: account.id, email: account.username, name: account.name, roles: account.roles || [] });
      const permissions = await authService.authenticateWithBackend();
      setUserPermissions(permissions);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Login failed');
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setUserPermissions(null);
    setIsAuthenticated(false);
  };

  const getAccessToken = async () => {
    const account = authService.getCurrentAccount();
    if (account) {
      return account.accessToken;
    }
    return null;
  };

  return { user, userPermissions, isAuthenticated, isLoading, login, logout, getAccessToken };
};