import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Mail, Phone, MapPin } from 'lucide-react';
import Button from '../ui/Button';
import Modal from '../common/Modal';
import Loading from '../common/Loading';
import Input from '../ui/Input';

const VoterManagement = () => {
  const [voters, setVoters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingVoter, setEditingVoter] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    voterId: '',
    status: 'active'
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setVoters([
        {
          id: 1,
          name: 'Alice Johnson',
          email: 'alice@example.com',
          phone: '+1 234-567-8901',
          address: '123 Main St, City, State',
          voterId: 'VID123456',
          status: 'active',
          voted: true
        },
        {
          id: 2,
          name: 'Bob Smith',
          email: 'bob@example.com',
          phone: '+1 345-678-9012',
          address: '456 Oak Ave, City, State',
          voterId: 'VID234567',
          status: 'active',
          voted: false
        },
        {
          id: 3,
          name: 'Carol Williams',
          email: 'carol@example.com',
          phone: '+1 456-789-0123',
          address: '789 Pine Rd, City, State',
          voterId: 'VID345678',
          status: 'inactive',
          voted: false
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setShowModal(false);
    setEditingVoter(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      voterId: '',
      status: 'active'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (voter) => {
    setEditingVoter(voter);
    setFormData({
      name: voter.name,
      email: voter.email,
      phone: voter.phone,
      address: voter.address,
      voterId: voter.voterId,
      status: voter.status
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    // Handle delete
    setVoters(voters.filter(v => v.id !== id));
  };

  const toggleStatus = (id, currentStatus) => {
    // Handle status change
    setVoters(voters.map(v =>
      v.id === id ? {...v, status: currentStatus === 'active' ? 'inactive' : 'active'} : v
    ));
  };

  const generateVoterId = () => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return `VID${randomNum}${Date.now().toString().slice(-4)}`;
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
          Voter Management
        </motion.h1>
        <Button onClick={() => {
          setFormData({
            ...formData,
            voterId: generateVoterId()
          });
          setShowModal(true);
        }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Voter
        </Button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Voter
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Voter ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Voted
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {voters.map((voter, index) => (
              <motion.tr
                key={voter.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{voter.name}</div>
                  <div className="text-sm text-gray-500">{voter.address}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900 mb-1">
                    <Mail className="h-4 w-4 mr-1" />
                    {voter.email}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Phone className="h-4 w-4 mr-1" />
                    {voter.phone}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {voter.voterId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    voter.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {voter.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    voter.voted
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {voter.voted ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => toggleStatus(voter.id, voter.status)}
                    className={`p-1 rounded ${
                      voter.status === 'active'
                        ? 'text-red-600 hover:text-red-900'
                        : 'text-green-600 hover:text-green-900'
                    }`}
                  >
                    {voter.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleEdit(voter)}
                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(voter.id)}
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
          setEditingVoter(null);
          setFormData({
            name: '',
            email: '',
            phone: '',
            address: '',
            voterId: '',
            status: 'active'
          });
        }}
        title={editingVoter ? 'Edit Voter' : 'Add New Voter'}
      >
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <Input
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <Input
              label="Voter ID"
              name="voterId"
              value={formData.voterId}
              onChange={handleChange}
              disabled={!!editingVoter}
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
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingVoter(null);
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingVoter ? 'Update' : 'Create'} Voter
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default VoterManagement;
