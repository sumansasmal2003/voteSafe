import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Download, Filter } from 'lucide-react';
import Button from '../ui/Button';
import Loading from '../common/Loading';
import Chart from '../ui/Chart';

const Results = () => {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setElections([
        {
          id: 1,
          title: 'Student Union Election 2023',
          date: '2023-10-20',
          totalVotes: 1625,
          turnout: 65
        },
        {
          id: 2,
          title: 'Local Body Elections',
          date: '2023-09-05',
          totalVotes: 36000,
          turnout: 72
        }
      ]);

      setResults([
        {
          candidate: 'John Smith',
          party: 'Student Progress Party',
          votes: 850,
          percentage: 52.3
        },
        {
          candidate: 'Sarah Johnson',
          party: 'Campus Unity Alliance',
          votes: 620,
          percentage: 38.2
        },
        {
          candidate: 'Michael Chen',
          party: 'Academic Excellence Party',
          votes: 155,
          percentage: 9.5
        }
      ]);

      setSelectedElection(1);
      setLoading(false);
    }, 1000);
  }, []);

  const handleElectionChange = (electionId) => {
    setSelectedElection(electionId);
    // In a real app, you would fetch results for the selected election
  };

  const exportResults = () => {
    // Handle export functionality
    console.log('Exporting results...');
  };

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
        Election Results
      </motion.h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="flex items-center mb-4 md:mb-0">
            <Filter className="h-5 w-5 text-gray-400 mr-2" />
            <select
              value={selectedElection}
              onChange={(e) => handleElectionChange(parseInt(e.target.value))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              {elections.map(election => (
                <option key={election.id} value={election.id}>
                  {election.title} ({new Date(election.date).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>
          <Button onClick={exportResults}>
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
        </div>

        {selectedElection && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-indigo-800 mb-2">Total Votes</h3>
                <p className="text-3xl font-bold text-indigo-900">
                  {elections.find(e => e.id === selectedElection)?.totalVotes.toLocaleString()}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-2">Voter Turnout</h3>
                <p className="text-3xl font-bold text-green-900">
                  {elections.find(e => e.id === selectedElection)?.turnout}%
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-800 mb-2">Candidates</h3>
                <p className="text-3xl font-bold text-purple-900">{results.length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Results Overview
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <Chart data={results} />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Results</h3>
                <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Candidate</th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Party</th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Votes</th>
                        <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Percentage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {results.map((result, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900">{result.candidate}</td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{result.party}</td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900">{result.votes.toLocaleString()}</td>
                          <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900">{result.percentage}%</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Results;
