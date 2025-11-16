
import React from 'react';

interface ConfirmationScreenProps {
  onDone: () => void;
}

const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ onDone }) => {
  return (
    <div className="h-screen flex items-center justify-center bg-red-800 p-8">
      <div className="bg-pink-100 p-12 rounded-2xl shadow-2xl text-center max-w-sm">
        <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-red-900 mb-8">Done!</h2>
        <button 
          onClick={onDone}
          className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
