import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, BookOpen, Users, Lightbulb, Wrench, FolderOpen } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface Tab {
  id: string;
  path: string;
  label: string;
  icon: React.ReactNode;
}

const tabs: Tab[] = [
  {
    id: 'frameworks',
    path: '/',
    label: 'Theoretical Frameworks',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    id: 'youth-educators',
    path: '/youth-educators',
    label: 'Youth as Teacher Educators',
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: 'engineering-place',
    path: '/engineering-place',
    label: 'Engaging Engineering in Place',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    id: 'practice-based',
    path: '/practice-based',
    label: 'Practice-Based Approaches',
    icon: <Wrench className="w-5 h-5" />,
  },
  {
    id: 'resources',
    path: '/resources',
    label: 'Resources & Reflection',
    icon: <FolderOpen className="w-5 h-5" />,
  },
];

export const TabNavigation: React.FC = () => {
  const location = useLocation();
  const { progress } = useProgress();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            const isCompleted = progress.tabs[tab.id]?.completed;

            return (
              <Link
                key={tab.id}
                to={tab.path}
                className="relative flex-shrink-0"
              >
                <div
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-primary-700'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden md:inline">{tab.label}</span>
                  {isCompleted && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary-600"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
