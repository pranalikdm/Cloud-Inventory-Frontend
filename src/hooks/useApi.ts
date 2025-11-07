import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { Resource, ApiResponse } from '../types/api';
import { useMsal } from './useMsal';

export const useApi = (endpoint: string, params = {}) => {
  const [data, setData] = useState<ApiResponse<Resource[]>>({ success: false });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { getAccessToken } = useMsal();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = await getAccessToken();
        if (!token) {
          setError('Authentication token not found');
          setLoading(false);
          return;
        }
        const response = await authService.api.get(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params,
        });
        setData(response.data);
      } catch (err: any) {
        setError(err.message || 'Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, params, getAccessToken]);

  return { data, error, loading };
};