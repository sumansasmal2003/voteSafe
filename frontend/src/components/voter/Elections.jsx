import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Vote, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Loading from '../common/Loading';

const Elections = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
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
          status: 'active',
          voted: false
        },
        {
          id: 2,
          title: 'State Assembly Elections',
          description: 'Elections for state assembly representatives',
          type: 'state',
          constituency: 'District 12',
          startDate: '2023-11-05',
          endDate: '2023-11-10',
          status: 'upcoming',
          voted: false
        },
        {
          id: 3,
          title: 'Local Body Elections',
          description: 'Elections for municipal corporation',
          type: 'local',
          constituency: 'City Area',
          startDate: '2023-09-01',
          endDate: '2023-09-05',
          status: 'completed',
          voted: true
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Vote className="h-5 w-5" />;
      case 'upcoming': return <Clock className="h-5 w-5" />;
      case 'completed': return <CheckCircle className="h-5 w-5" />;
      default: return <Clock className="h-5 w-5" />;
    }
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
        Available Elections
      </motion.h1>

      <div className="grid grid-cols-1 gap-6">
        {elections.map((election, index) => (
          <motion.div
            key={election.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{election.title}</h3>
                <span className={`px-3 py-1 text-sm font-medium rounded-full flex items-center ${getStatusColor(election.status)}`}>
                  {getStatusIcon(election.status)}
                  <span className="ml-1 capitalize">{election.status}</span>
                </span>
              </div>
              <p className="text-gray-600 mb-4">{election.description}</p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="h-4 w-4 mr-1" />
                  {election.constituency}
                </div>

                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(election.startDate).toLocaleDateString()} - {new Date(election.endDate).toLocaleDateString()}
                </div>
              </div>

              <div className="flex justify-between items-center">
                {election.voted && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    You've voted in this election
                  </span>
                )}

                {election.status === 'active' && !election.voted && (
                  <Link to={`/voter/voting/${election.id}`}>
                    <Button>
                      <Vote className="h-4 w-4 mr-2" />
                      Vote Now
                    </Button>
                  </Link>
                )}

                {election.status === 'upcoming' && (
                  <Button variant="outline" disabled>
                    <Clock className="h-4 w-4 mr-2" />
                    Coming Soon
                  </Button>
                )}

                {election.status === 'completed' && !election.voted && (
                  <span className="text-sm text-gray-500">
                    You didn't vote in this election
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Elections;
