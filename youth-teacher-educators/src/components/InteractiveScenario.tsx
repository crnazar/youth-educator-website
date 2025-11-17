import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { Card } from './Card';
import type { InteractiveScenario as ScenarioType } from '../types';

interface InteractiveScenarioProps {
  scenario: ScenarioType;
}

export const InteractiveScenario: React.FC<InteractiveScenarioProps> = ({ scenario }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  return (
    <Card className="bg-gradient-to-br from-primary-50 to-blue-50">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{scenario.title}</h3>
        <p className="text-gray-700">{scenario.description}</p>
      </div>

      <div className="space-y-3">
        {scenario.options.map((option, index) => (
          <div key={index}>
            <button
              onClick={() => setSelectedOption(index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedOption === index
                  ? option.isRecommended
                    ? 'border-green-500 bg-green-50'
                    : 'border-yellow-500 bg-yellow-50'
                  : 'border-gray-200 bg-white hover:border-primary-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {selectedOption === index && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                      {option.isRecommended ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-yellow-600" />
                      )}
                    </motion.div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{option.text}</div>
                  <AnimatePresence>
                    {selectedOption === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 text-sm"
                      >
                        <div
                          className={`p-3 rounded-md ${
                            option.isRecommended
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {option.feedback}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
};
