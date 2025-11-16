
import React from 'react';
// FIX: Changed 'import type' to 'import' to allow 'Page' enum to be used as a value.
import { Page } from '../types';
import { BackIcon, HomeIcon, CakeIcon, BuildIcon, ProfileIcon, HelpIcon } from './Icons';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: Page) => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const handleNavigate = (page: Page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <div 
        className={`fixed top-0 left-0 h-full w-72 bg-pink-100 text-red-900 shadow-lg z-30 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-4 bg-red-200">
          <button onClick={onClose} className="flex items-center text-lg font-semibold">
            <BackIcon className="h-6 w-6 mr-2" /> Back
          </button>
        </div>
        <nav className="p-4">
          <ul>
            <li className="mb-4">
              <button onClick={() => handleNavigate(Page.Home)} className="flex items-center w-full text-left text-lg p-2 rounded-lg hover:bg-red-200 transition-colors">
                <HomeIcon className="h-6 w-6 mr-4" /> Home
              </button>
            </li>
            <li className="mb-4">
              <button onClick={() => handleNavigate(Page.CakeList)} className="flex items-center w-full text-left text-lg p-2 rounded-lg hover:bg-red-200 transition-colors">
                <CakeIcon className="h-6 w-6 mr-4" /> Cake Types
              </button>
            </li>
            <li className="mb-4">
              <button onClick={() => handleNavigate(Page.BuildCake)} className="flex items-center w-full text-left text-lg p-2 rounded-lg hover:bg-red-200 transition-colors">
                <BuildIcon className="h-6 w-6 mr-4" /> Build your own
              </button>
            </li>
            <li className="mb-4">
              <button onClick={() => handleNavigate(Page.Profile)} className="flex items-center w-full text-left text-lg p-2 rounded-lg hover:bg-red-200 transition-colors">
                <ProfileIcon className="h-6 w-6 mr-4" /> My Profile
              </button>
            </li>
            <li className="mb-4">
              <button className="flex items-center w-full text-left text-lg p-2 rounded-lg hover:bg-red-200 transition-colors">
                <HelpIcon className="h-6 w-6 mr-4" /> Help
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default SideMenu;