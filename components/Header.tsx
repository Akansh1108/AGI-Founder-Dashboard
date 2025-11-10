
import React from 'react';
import { TargetIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <TargetIcon className="w-8 h-8 text-indigo-400"/>
          <div>
            <h1 className="text-xl font-bold text-white">AGI Founder Dashboard</h1>
            <p className="text-sm text-slate-400">Your AI-Powered Strategic Co-Pilot</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
