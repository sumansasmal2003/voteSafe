import { useState, useEffect } from 'react';
import { electionService } from '../services/elections';

const useElections = (params = {}) => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchElections = async () => {
      try {
        setLoading(true);
        // In a real app, this would be an actual API call
        // const response = await electionService.getElections(params);
        // setElections(response.data);

        // Simulate API call delay
        setTimeout(() => {
          setElections([
            {
              id: 1,
              title: 'Student Union Election 2023',
              description: 'Election for the student union president and representatives',
              type: 'student',
              constituency: 'University Campus',
              startDate: '2023-10-15',
              endDate: '2023-10-20',
              status: 'active'
            },
            {
              id: 2,
              title: 'State Assembly Elections',
              description: 'Elections for state assembly representatives',
              type: 'state',
              constituency: 'District 12',
              startDate: '2023-11-05',
              endDate: '2023-11-10',
              status: 'upcoming'
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchElections();
  }, [params]);

  return { elections, loading, error };
};

export default useElections;
