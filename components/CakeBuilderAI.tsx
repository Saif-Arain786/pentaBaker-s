
import React, { useState } from 'react';
import { generateCakeFromPrompt } from '../services/geminiService';
import { SparklesIcon } from './Icons';

interface CakeBuilderAIProps {
  onGenerate: (config: Partial<any>) => void;
  onClose: () => void;
}

const CakeBuilderAI: React.FC<CakeBuilderAIProps> = ({ onGenerate, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for your cake.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const config = await generateCakeFromPrompt(prompt);
      if (config) {
        onGenerate(config);
        onClose();
      } else {
        setError('Could not generate a cake design. Please try a different description.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center transform transition-all animate-in slide-in-from-bottom-10">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-red-100 rounded-full">
            <SparklesIcon className="w-8 h-8 text-red-500" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-red-900 mb-2">Design Your Dream Cake!</h2>
        <p className="text-red-800 mb-4">Describe the cake you want, and our AI will create a starting design for you.</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A chocolate cake for a 5-year-old's birthday who loves dinosaurs and space."
          className="w-full h-28 p-3 border-2 border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 text-red-900 placeholder-red-400"
          disabled={isLoading}
        />
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <div className="mt-4 space-y-3">
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-red-600 transition-all disabled:bg-red-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : 'Generate Cake'}
          </button>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-all disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CakeBuilderAI;
