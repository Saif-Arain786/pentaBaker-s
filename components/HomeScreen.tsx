
import React, { useState } from 'react';
// FIX: Changed 'import type' to 'import' to allow 'Page' enum to be used as a value.
import { Page } from '../types';
import { MOCK_USER, TOP_CHOICES } from '../constants';
import Layout from './Layout';
import CakeBuilderAI from './CakeBuilderAI';

interface HomeScreenProps {
  onNavigate: (page: Page) => void;
  onStartBuild: (cakeConfig?: Partial<any>) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, onStartBuild }) => {
  const [showAIBuilder, setShowAIBuilder] = useState(false);

  return (
    <Layout user={MOCK_USER} onNavigate={onNavigate} title="PentaBaker's">
      {showAIBuilder && <CakeBuilderAI onGenerate={onStartBuild} onClose={() => setShowAIBuilder(false)} />}
      <div className="p-4 space-y-8">
        <div className="rounded-2xl shadow-lg overflow-hidden relative text-center p-8 bg-white">
          <img src="https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Cake banner" className="absolute inset-0 w-full h-full object-cover opacity-50"/>
          <div className="relative z-10">
              <h2 className="text-2xl font-bold text-red-800">Too busy to make a cake?</h2>
              <p className="text-red-700 mt-2 mb-4">Design your own cake in a few minutes...</p>
              <button 
                onClick={() => onNavigate(Page.CakeList)}
                className="bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-md hover:bg-red-600 transition-all"
              >
                Design your own
              </button>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-red-900 mb-4">Top choice for you...</h3>
          <div className="grid grid-cols-3 gap-4">
            {TOP_CHOICES.map((cake, index) => (
              <div key={index} className="text-center">
                <div className="rounded-2xl shadow-md overflow-hidden aspect-square">
                  <img src={cake.image} alt={cake.name} className="w-full h-full object-cover" />
                </div>
                <p className="mt-2 text-sm font-semibold text-red-800">{cake.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 p-4 bg-pink-50/80 backdrop-blur-sm">
        <button 
          onClick={() => setShowAIBuilder(true)}
          className="w-full bg-red-500 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105 flex items-center justify-center"
        >
          Design with AI ✨
        </button>
      </div>
    </Layout>
  );
};

export default HomeScreen;