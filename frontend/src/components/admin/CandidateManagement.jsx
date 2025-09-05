import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, UserCheck, UserX } from 'lucide-react';
import Button from '../ui/Button';
import Modal from '../common/Modal';
import Loading from '../common/Loading';
import Input from '../ui/Input';

const CandidateManagement = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    party: '',
    constituency: '',
    status: 'pending'
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCandidates([
        {
          id: 1,
          name: 'John Smith',
          party: 'Student Progress Party',
          constituency: 'University Campus',
          status: 'approved',
          votes: 1250
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          party: 'Campus Unity Alliance',
          constituency: 'University Campus',
          status: 'approved',
          votes: 980
        },
        {
          id: 3,
          name: 'Michael Chen',
          party: 'Academic Excellence Party',
          constituency: 'University Campus',
          status: 'pending',
          votes: 0
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setShowModal(false);
    setEditingCandidate(null);
    setFormData({
      name: '',
      party: '',
      constituency: '',
      status: 'pending'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (candidate) => {
    setEditingCandidate(candidate);
    setFormData({
      name: candidate.name,
      party: candidate.party,
      constituency: candidate.constituency,
      status: candidate.status
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    // Handle delete
    setCandidates(candidates.filter(c => c.id !== id));
  };

  const toggleStatus = (id, currentStatus) => {
    // Handle status change
    setCandidates(candidates.map(c =>
      c.id === id ? {...c, status: currentStatus === 'approved' ? 'pending' : 'approved'} : c
    ));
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
          Candidate Management
        </motion.h1>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Candidate
        </Button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Party
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Constituency
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Votes
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {candidates.map((candidate, index) => (
              <motion.tr
                key={candidate.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{candidate.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{candidate.party}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{candidate.constituency}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    candidate.status === 'approved'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {candidate.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {candidate.votes}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => toggleStatus(candidate.id, candidate.status)}
                    className={`p-1 rounded ${
                      candidate.status === 'approved'
                        ? 'text-red-600 hover:text-red-900'
                        : 'text-green-600 hover:text-green-900'
                    }`}
                  >
                    {candidate.status === 'approved' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => handleEdit(candidate)}
                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(candidate.id)}
                    className="text-red-600 hover:text-red-900 p-1 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingCandidate(null);
          setFormData({
            name: '',
            party: '',
            constituency: '',
            status: 'pending'
          });
        }}
        title={editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}
      >
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <Input
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              label="Party"
              name="party"
              value={formData.party}
              onChange={handleChange}
              required
            />
            <Input
              label="Constituency"
              name="constituency"
              value={formData.constituency}
              onChange={handleChange}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingCandidate(null);
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingCandidate ? 'Update' : 'Create'} Candidate
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CandidateManagement;
