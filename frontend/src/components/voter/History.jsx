import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Vote, CheckCircle, XCircle } from 'lucide-react';
import Loading from '../common/Loading';

const History = () => {
  const [votingHistory, setVotingHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setVotingHistory([
        {
          id: 1,
          election: 'Student Union Election 2023',
          date: '2023-10-18',
          constituency: 'University Campus',
          candidate: 'John Smith',
          party: 'Student Progress Party',
          status: 'voted'
        },
        {
          id: 2,
          election: 'Local Body Elections',
          date: '2023-09-03',
          constituency: 'City Area',
          candidate: 'Sarah Johnson',
          party: 'Campus Unity Alliance',
          status: 'voted'
        },
        {
          id: 3,
          election: 'State Assembly Elections 2022',
          date: '2022-11-08',
          constituency: 'District 12',
          candidate: null,
          party: null,
          status: 'not_voted'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        className="text-3xl font-bold text-gray-900 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Voting History
      </motion.h1>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Election
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Constituency
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Candidate
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {votingHistory.map((record, index) => (
              <motion.tr
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{record.election}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{new Date(record.date).toLocaleDateString()}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-1" />
                    {record.constituency}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {record.candidate ? (
                    <div>
                      <div className="text-sm font-medium text-gray-900">{record.candidate}</div>
                      <div className="text-sm text-gray-500">{record.party}</div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {record.status === 'voted' ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Voted
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      <XCircle className="h-4 w-4 mr-1" />
                      Not Voted
                    </span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {votingHistory.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Vote className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No voting history</h3>
          <p className="text-gray-500">Your voting history will appear here once you participate in elections.</p>
        </div>
      )}
    </div>
  );
};

export default History;
