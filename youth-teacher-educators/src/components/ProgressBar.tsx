import React from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '../context/ProgressContext';

export const ProgressBar: React.FC = () => {
  const { progress } = useProgress();

  const totalTabs = 5;
  const completedTabs = Object.values(progress.tabs).filter(
    (tab) => tab.completed
  ).length;
  const percentage = (completedTabs / totalTabs) * 100;

  return (
    <div className="bg-white border-b border-gray-200 py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-gray-600 whitespace-nowrap">
            Overall Progress:
          </div>
          <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <div className="text-sm font-bold text-gray-700 whitespace-nowrap">
            {completedTabs} / {totalTabs} Completed
          </div>
        </div>
      </div>
    </div>
  );
};
