import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // In a real app, this would be an actual API call
        // const response = await fetch(url, {
        //   ...options,
        //   headers: {
        //     'Authorization': `Bearer ${user.token}`,
        //     'Content-Type': 'application/json',
        //     ...options.headers,
        //   },
        // });

        // const result = await response.json();
        // setData(result);

        // Simulate API call delay
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [url, user, options]);

  return { data, loading, error };
};

export default useApi;
