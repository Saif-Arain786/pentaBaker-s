
import React from 'react';
import { MOCK_USER, PREDEFINED_CAKES } from '../constants';
import type { Page } from '../types';
import Layout from './Layout';
import { BackIcon } from './Icons';

interface CakeListScreenProps {
  onBack: () => void;
  onStartBuild: (cakeConfig?: Partial<any>) => void;
}

const CakeListScreen: React.FC<CakeListScreenProps> = ({ onBack, onStartBuild }) => {
  return (
    <div className="bg-pink-50 min-h-screen">
       <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center">
            <button onClick={onBack} className="text-red-800">
                <BackIcon className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-bold text-red-900 text-center flex-grow">Design Your Own Cake</h1>
            <img src={MOCK_USER.avatar} alt="User" className="h-8 w-8 rounded-full border-2 border-white" />
        </div>
      </header>
      <main className="p-4 space-y-4">
        {PREDEFINED_CAKES.map(cake => (
          <div key={cake.id} className="bg-red-100 p-4 rounded-2xl shadow-md flex items-start space-x-4">
            <img src={cake.image} alt={cake.name} className="w-24 h-24 rounded-lg object-cover" />
            <div className="flex-1">
              <h3 className="font-bold text-lg text-red-900">{cake.name}</h3>
              <p className="text-sm text-red-800 mt-1">{cake.description}</p>
            </div>
            <button onClick={() => onStartBuild({ baseName: cake.name })} className="self-end bg-red-500 text-white p-2 rounded-full shadow-sm hover:bg-red-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L9.414 11H13a1 1 0 100-2H9.414l1.293-1.293z" clipRule="evenodd" />
                </svg>
            </button>
          </div>
        ))}
      </main>
    </div>
  );
};

export default CakeListScreen;
