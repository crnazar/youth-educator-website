import React from 'react';
import { GraduationCap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          <GraduationCap className="w-10 h-10" />
          <div>
            <h1 className="text-3xl font-bold">Youth as Teacher Educators</h1>
            <p className="text-primary-100 mt-1">
              Learning to Teach with Youth Science & Engineering Practices
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
