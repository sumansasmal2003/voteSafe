import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Calendar, MapPin } from 'lucide-react';
import Button from '../ui/Button';
import Modal from '../common/Modal';
import Loading from '../common/Loading';
import Input from '../ui/Input';

const ElectionManagement = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingElection, setEditingElection] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'state',
    constituency: '',
    startDate: '',
    endDate: '',
    status: 'upcoming'
  });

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
          voters: 2500,
          turnout: 65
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
          voters: 150000,
          turnout: 0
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
          voters: 50000,
          turnout: 72
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setShowModal(false);
    setEditingElection(null);
    setFormData({
      title: '',
      description: '',
      type: 'state',
      constituency: '',
      startDate: '',
      endDate: '',
      status: 'upcoming'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (election) => {
    setEditingElection(election);
    setFormData({
      title: election.title,
      description: election.description,
      type: election.type,
      constituency: election.constituency,
      startDate: election.startDate,
      endDate: election.endDate,
      status: election.status
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    // Handle delete
    setElections(elections.filter(e => e.id !== id));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <motion.h1
          className="text-3xl font-bold text-gray-900"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Election Management
        </motion.h1>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Election
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(election.status)}`}>
                  {election.status}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{election.description}</p>

              <div className="flex items-center text-sm text-gray-500 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                {election.constituency}
              </div>

              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(election.startDate).toLocaleDateString()} - {new Date(election.endDate).toLocaleDateString()}
              </div>

              <div className="flex justify-between text-sm mb-4">
                <div>
                  <span className="font-medium">Voters:</span> {election.voters.toLocaleString()}
                </div>
                <div>
                  <span className="font-medium">Turnout:</span> {election.turnout}%
                </div>
              </div>

              <div className="flex justify-between space-x-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleEdit(election)}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleDelete(election.id)}
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingElection(null);
          setFormData({
            title: '',
            description: '',
            type: 'state',
            constituency: '',
            startDate: '',
            endDate: '',
            status: 'upcoming'
          });
        }}
        title={editingElection ? 'Edit Election' : 'Create New Election'}
      >
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="state">State</option>
                <option value="national">National</option>
                <option value="local">Local</option>
                <option value="student">Student</option>
              </select>
            </div>

            <Input
              label="Constituency"
              name="constituency"
              value={formData.constituency}
              onChange={handleChange}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Date"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
              <Input
                label="End Date"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingElection(null);
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingElection ? 'Update' : 'Create'} Election
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ElectionManagement;
