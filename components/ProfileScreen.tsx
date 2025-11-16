import React from 'react';
import type { User } from '../types';
import { Page } from '../types';
import { BackIcon, ChevronRightIcon } from './Icons';

interface ProfileScreenProps {
  user: User;
  onBack: () => void;
  onNavigate: (page: Page) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onBack, onNavigate }) => {
  return (
    <div className="bg-pink-100 min-h-screen text-red-900">
      <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center justify-between">
            <button onClick={onBack} className="flex items-center font-semibold">
                <BackIcon className="h-6 w-6 mr-2" /> My Profile
            </button>
            <button className="bg-white text-red-500 font-semibold py-1 px-4 rounded-full text-sm shadow-sm hover:bg-red-50">
                Edit Profile
            </button>
        </div>
      </header>
      
      <main className="p-8 flex flex-col items-center">
        <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full mb-8 shadow-lg border-4 border-white" />
        
        <div className="w-full space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <label className="text-xs text-red-400">Name</label>
            <p className="font-semibold text-lg">{user.name}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <label className="text-xs text-red-400">Mobile</label>
            <p className="font-semibold text-lg">{user.mobile}</p>
          </div>
           <div className="bg-white p-4 rounded-xl shadow-md text-left">
                <label className="text-xs text-red-400">Order Histories</label>
                <p className="font-semibold text-lg mb-3">Check the status of recent orders and view past purchases.</p>
                <button
                    onClick={() => onNavigate(Page.OrderHistory)}
                    className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-red-600 transition-colors"
                >
                    View Past Orders
                </button>
            </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <label className="text-xs text-red-400">Address</label>
            <p className="font-semibold text-lg">{user.address}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfileScreen;