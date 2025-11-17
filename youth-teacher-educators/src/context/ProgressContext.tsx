import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { UserProgress } from '../types';

interface ProgressContextType {
  progress: UserProgress;
  markTabVisited: (tabId: string) => void;
  markTabCompleted: (tabId: string) => void;
  toggleBookmark: (tabId: string) => void;
  saveReflection: (key: string, content: string) => void;
  addDownload: (resource: string) => void;
}

const defaultProgress: UserProgress = {
  tabs: {},
  reflections: {},
  downloads: [],
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('youthEducatorProgress');
    return saved ? JSON.parse(saved) : defaultProgress;
  });

  useEffect(() => {
    localStorage.setItem('youthEducatorProgress', JSON.stringify(progress));
  }, [progress]);

  const markTabVisited = (tabId: string) => {
    setProgress(prev => ({
      ...prev,
      tabs: {
        ...prev.tabs,
        [tabId]: {
          ...prev.tabs[tabId],
          visited: true,
        },
      },
    }));
  };

  const markTabCompleted = (tabId: string) => {
    setProgress(prev => ({
      ...prev,
      tabs: {
        ...prev.tabs,
        [tabId]: {
          ...prev.tabs[tabId],
          visited: true,
          completed: true,
        },
      },
    }));
  };

  const toggleBookmark = (tabId: string) => {
    setProgress(prev => ({
      ...prev,
      tabs: {
        ...prev.tabs,
        [tabId]: {
          ...prev.tabs[tabId],
          bookmark: !prev.tabs[tabId]?.bookmark,
        },
      },
    }));
  };

  const saveReflection = (key: string, content: string) => {
    setProgress(prev => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [key]: content,
      },
    }));
  };

  const addDownload = (resource: string) => {
    setProgress(prev => ({
      ...prev,
      downloads: [...new Set([...prev.downloads, resource])],
    }));
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markTabVisited,
        markTabCompleted,
        toggleBookmark,
        saveReflection,
        addDownload,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};
