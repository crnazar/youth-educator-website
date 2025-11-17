import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { Card } from './Card';
import { useProgress } from '../context/ProgressContext';

interface ReflectionPromptProps {
  id: string;
  prompt: string;
  placeholder?: string;
}

export const ReflectionPrompt: React.FC<ReflectionPromptProps> = ({
  id,
  prompt,
  placeholder = 'Type your reflection here...',
}) => {
  const { progress, saveReflection } = useProgress();
  const [text, setText] = useState('');

  useEffect(() => {
    if (progress.reflections[id]) {
      setText(progress.reflections[id]);
    }
  }, [id, progress.reflections]);

  const handleChange = (value: string) => {
    setText(value);
    saveReflection(id, value);
  };

  return (
    <Card className="bg-accent-50 border-l-4 border-accent-500">
      <div className="flex items-start gap-3 mb-3">
        <MessageSquare className="w-5 h-5 text-accent-600 flex-shrink-0 mt-1" />
        <div>
          <h4 className="font-bold text-gray-800 mb-2">Pause & Reflect</h4>
          <p className="text-gray-700 text-sm">{prompt}</p>
        </div>
      </div>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-y min-h-[100px]"
      />
      {text && (
        <p className="text-xs text-gray-500 mt-2">
          Your reflection is automatically saved to your browser.
        </p>
      )}
    </Card>
  );
};
