import React from 'react';
import { Download, FileText, File, Book } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProgress } from '../context/ProgressContext';

interface DownloadResourceProps {
  title: string;
  description: string;
  type: 'pdf' | 'template' | 'guide';
  filename: string;
}

export const DownloadResource: React.FC<DownloadResourceProps> = ({
  title,
  description,
  type,
  filename,
}) => {
  const { addDownload } = useProgress();

  const handleDownload = () => {
    addDownload(filename);
    // In a real implementation, this would trigger an actual download
    // For now, we'll just show an alert
    alert(`In a production environment, "${filename}" would download now. This is a demonstration.`);
  };

  const getIcon = () => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-6 h-6" />;
      case 'template':
        return <File className="w-6 h-6" />;
      case 'guide':
        return <Book className="w-6 h-6" />;
    }
  };

  const getColor = () => {
    switch (type) {
      case 'pdf':
        return 'text-red-600 bg-red-50';
      case 'template':
        return 'text-blue-600 bg-blue-50';
      case 'guide':
        return 'text-green-600 bg-green-50';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex items-start gap-4 p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
      onClick={handleDownload}
    >
      <div className={`p-3 rounded-lg ${getColor()}`}>{getIcon()}</div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
        <p className="text-sm text-gray-600 mb-2">{description}</p>
        <div className="flex items-center gap-2 text-primary-600 text-sm font-medium">
          <Download className="w-4 h-4" />
          <span>Download {type.toUpperCase()}</span>
        </div>
      </div>
    </motion.div>
  );
};
