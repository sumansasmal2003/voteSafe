import { motion } from 'framer-motion';

const Chart = ({ data }) => {
  const maxVotes = Math.max(...data.map(item => item.votes));

  return (
    <div className="w-full h-64 flex items-end justify-between px-4 pb-4">
      {data.map((item, index) => (
        <motion.div
          key={index}
          initial={{ height: 0 }}
          animate={{ height: `${(item.votes / maxVotes) * 90}%` }}
          transition={{ duration: 1, delay: index * 0.2 }}
          className="flex flex-col items-center w-16"
        >
          <div className="w-12 bg-indigo-500 rounded-t relative group">
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded">
              {item.votes} votes ({item.percentage}%)
            </div>
          </div>
          <div className="text-xs mt-2 text-center font-medium text-gray-700 truncate w-full">
            {item.candidate}
          </div>
          <div className="text-xs text-gray-500 truncate w-full text-center">
            {item.party}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Chart;
