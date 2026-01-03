
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-emerald-900 text-white py-6 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <div className="bg-emerald-500 p-2 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold brand-font tracking-tight">AgroGuard AI</h1>
            <p className="text-emerald-300 text-xs uppercase tracking-widest font-semibold">Smart Farming Assistant</p>
          </div>
        </div>
        <nav className="hidden md:block">
          <ul className="flex space-x-8 text-sm font-medium">
            <li className="hover:text-emerald-400 cursor-pointer transition">Home</li>
            <li className="hover:text-emerald-400 cursor-pointer transition">Diagnosis</li>
            <li className="hover:text-emerald-400 cursor-pointer transition">Field Guides</li>
            <li className="hover:text-emerald-400 cursor-pointer transition">Community</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
