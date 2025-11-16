
import React, { useState } from 'react';

interface WelcomeScreenProps {
  onNavigate: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate }) => {
  const [isSignUpActive, setIsSignUpActive] = useState(false);

  const Form = ({ title, fields, buttonText, onSubmit, isSignIn = false }: { title: string; fields: string[]; buttonText: string; onSubmit: () => void; isSignIn?: boolean; }) => (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="bg-white flex flex-col items-center justify-center px-12 h-full text-center">
      <h1 className="text-3xl font-bold text-red-900 mb-6">{title}</h1>
      {fields.map(field => (
        <input
          key={field}
          type={field.toLowerCase() === 'password' ? 'password' : field.toLowerCase() === 'email' ? 'email' : 'text'}
          placeholder={field}
          aria-label={field}
          className="bg-pink-100/50 border-none p-3 my-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
        />
      ))}
      {isSignIn && <a href="#" className="text-sm my-4 text-gray-500 hover:underline">Forgot your password?</a>}
      <button
        type="submit"
        className="w-48 mt-4 bg-red-500 text-white font-bold py-3 px-4 rounded-full shadow-lg hover:bg-red-600 transition-transform transform hover:scale-105 uppercase tracking-wider"
      >
        {buttonText}
      </button>
    </form>
  );

  const containerClasses = [
    'relative',
    'bg-white',
    'rounded-2xl',
    'shadow-2xl',
    'w-full',
    'max-w-3xl',
    'min-h-[480px]',
    'overflow-hidden'
  ].join(' ');

  return (
    <div className="h-screen flex items-center justify-center bg-pink-100 p-4 font-sans">
      <div className={containerClasses}>
        
        {/* Sign Up Form Container */}
        <div className={`absolute top-0 h-full left-0 w-1/2 transition-all duration-600 ease-in-out ${
          isSignUpActive ? 'transform translate-x-full opacity-100 z-50' : 'opacity-0 z-10'
        }`}>
          <Form title="Create Account" fields={['Name', 'Email', 'Password']} buttonText="Sign Up" onSubmit={onNavigate} />
        </div>

        {/* Sign In Form Container */}
        <div className={`absolute top-0 h-full left-0 w-1/2 transition-all duration-600 ease-in-out ${
          isSignUpActive ? 'transform translate-x-full' : 'z-20'
        }`}>
          <Form title="Sign In" fields={['Email', 'Password']} buttonText="Sign In" onSubmit={onNavigate} isSignIn />
        </div>

        {/* Overlay Container */}
        <div className={`absolute top-0 left-1/2 w-1/2 h-full overflow-hidden z-40 transition-transform duration-600 ease-in-out ${
          isSignUpActive ? 'transform -translate-x-full' : ''
        }`}>
          <div className={`bg-gradient-to-r from-red-500 to-pink-500 text-white relative -left-full h-full w-[200%] transform transition-transform duration-600 ease-in-out ${
            isSignUpActive ? 'transform translate-x-1/2' : 'transform translate-x-0'
          }`}>
            
            {/* Overlay Left Panel (for Sign In) */}
            <div className="absolute flex items-center justify-center flex-col px-10 text-center top-0 h-full w-1/2 transform transition-transform duration-600 ease-in-out">
                 <h1 className="text-3xl font-bold text-white mb-4">Welcome Back!</h1>
                 <p className="text-lg leading-tight mb-6 text-white">To keep connected with us please login with your personal info</p>
                 <button
                     onClick={() => setIsSignUpActive(false)}
                     className="w-48 bg-transparent border-2 border-white text-white font-bold py-3 px-4 rounded-full shadow-lg hover:bg-white hover:text-red-500 transition-all transform hover:scale-105 uppercase tracking-wider"
                     aria-label="Switch to Sign In"
                 >
                     Sign In
                 </button>
            </div>
            
            {/* Overlay Right Panel (for Sign up) */}
            <div className="absolute flex items-center justify-center flex-col px-10 text-center top-0 right-0 h-full w-1/2 transform transition-transform duration-600 ease-in-out">
                 <h1 className="text-3xl font-bold text-white mb-4">Hello, Friend!</h1>
                 <p className="text-lg leading-tight mb-6 text-white">Enter your personal details and start your journey with us</p>
                 <button
                     onClick={() => setIsSignUpActive(true)}
                     className="w-48 bg-transparent border-2 border-white text-white font-bold py-3 px-4 rounded-full shadow-lg hover:bg-white hover:text-red-500 transition-all transform hover:scale-105 uppercase tracking-wider"
                     aria-label="Switch to Sign Up"
                 >
                     Sign Up
                 </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
