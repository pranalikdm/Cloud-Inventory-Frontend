import { useEffect, useState } from 'react';
import { msalInstance } from '../services/msalConfig';

export const useMsal = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const checkAuth = async () => {
      const accounts = msalInstance.getAllAccounts();
      if (accounts.length > 0) {
        const request = {
          scopes: ["User.Read"],
          account: accounts[0],
        };
        try {
          const response = await msalInstance.acquireTokenSilent(request);
          setAccessToken(response.accessToken);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Token acquisition failed:', error);
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  return { isAuthenticated, accessToken, msalInstance };
};