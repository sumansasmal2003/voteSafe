import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Users,
  Vote,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  User,
  Calendar,
  History
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();

  const adminItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: Home },
    { name: 'Voters', path: '/admin/voters', icon: Users },
    { name: 'Candidates', path: '/admin/candidates', icon: User },
    { name: 'Elections', path: '/admin/elections', icon: Vote },
    { name: 'Results', path: '/admin/results', icon: BarChart3 },
  ];

  const candidateItems = [
    { name: 'Dashboard', path: '/candidate/dashboard', icon: Home },
    { name: 'Profile', path: '/candidate/profile', icon: User },
  ];

  const voterItems = [
    { name: 'Dashboard', path: '/voter/dashboard', icon: Home },
    { name: 'Elections', path: '/voter/elections', icon: Vote },
    { name: 'Voting History', path: '/voter/history', icon: History },
  ];

  const getMenuItems = () => {
    if (user.role === 'admin' || user.role === 'super_admin') {
      return adminItems;
    } else if (user.role === 'candidate') {
      return candidateItems;
    } else {
      return voterItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <motion.div
      initial={{ width: isOpen ? 256 : 64 }}
      animate={{ width: isOpen ? 256 : 64 }}
      className="bg-gray-900 text-white h-screen flex flex-col"
    >
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center"
            >
              <Vote className="h-8 w-8 text-indigo-400" />
              <span className="ml-2 text-xl font-bold">VoteSecure</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 rounded hover:bg-gray-800"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${!isOpen && 'rotate-180'}`} />
        </button>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center p-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-indigo-700 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-3"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="flex items-center p-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white w-full"
        >
          <LogOut className="h-5 w-5" />
          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="ml-3"
              >
                Sign out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
