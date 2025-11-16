
import React, { useState } from 'react';
// FIX: Changed 'import type' to allow 'Page' enum to be used as a value.
import { Page, type User } from '../types';
import SideMenu from './SideMenu';
import { MenuIcon, SearchIcon } from './Icons';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onNavigate: (page: Page) => void;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onNavigate, title }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-pink-50 text-red-900">
      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onNavigate={onNavigate} />
      
      <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center justify-between">
          <button onClick={() => setIsMenuOpen(true)}>
            <MenuIcon className="h-6 w-6 text-red-800" />
          </button>
          <div className="relative flex-grow mx-4">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-red-400" />
            <input 
              type="text" 
              placeholder={title || 'Search...'}
              className="w-full bg-white rounded-full py-2 pl-10 pr-4 text-sm text-red-900 placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
          <button onClick={() => onNavigate(Page.Profile)}>
            <img src={user.avatar} alt="User" className="h-8 w-8 rounded-full border-2 border-white" />
          </button>
        </div>
      </header>
      
      <main className="p-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;