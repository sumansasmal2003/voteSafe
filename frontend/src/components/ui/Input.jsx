import { useState } from 'react';
import { motion } from 'framer-motion';

const Input = ({
  label,
  error,
  icon,
  onIconClick,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={className}>
      {label && (
        <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <motion.div
        className={`relative rounded-md shadow-sm ${error ? 'animate-shake' : ''}`}
        animate={{
          boxShadow: isFocused
            ? '0 0 0 3px rgba(99, 102, 241, 0.1)'
            : '0 0 0 0px rgba(99, 102, 241, 0.1)'
        }}
        transition={{ duration: 0.2 }}
      >
        {icon && (
          <div
            className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${onIconClick ? 'pointer-events-auto cursor-pointer' : ''}`}
            onClick={onIconClick}
          >
            {icon}
          </div>
        )}
        <input
          className={`block w-full ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border ${error ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500'} rounded-md focus:outline-none sm:text-sm`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </motion.div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;
