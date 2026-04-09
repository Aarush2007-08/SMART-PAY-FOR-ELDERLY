import React from 'react';
import { User, Phone, Briefcase, HelpCircle, LogOut } from 'lucide-react';

export default function Profile() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto fade-in">
      <header className="flex flex-col items-center gap-4 py-6">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center text-primary">
          <User size={48} />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold">Kamesh</h1>
          <p className="text-xl text-gray-400">+91 98765 43210</p>
        </div>
      </header>

      <div className="flex flex-col gap-4 mt-2">
        <div className="card flex items-center gap-4 text-left">
          <div aria-hidden="true" className="w-12 h-12 rounded-full bg-dark-700 flex items-center justify-center">
            <Briefcase size={24} className="text-gray-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-semibold">State Bank of India</span>
            <span className="text-md text-gray-400">A/c ending in 5678</span>
          </div>
        </div>

        <button className="card flex items-center gap-4 tap-target focus:ring focus:ring-primary text-left">
          <div aria-hidden="true" className="w-12 h-12 rounded-full bg-dark-700 flex items-center justify-center">
            <HelpCircle size={24} className="text-gray-300" />
          </div>
          <span className="text-xl font-semibold flex-1">Help & Support</span>
        </button>

        <button className="card flex items-center gap-4 tap-target text-left border border-red-500/20 mt-4 text-red-500 focus:ring focus:ring-red-500">
          <div aria-hidden="true" className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
            <LogOut size={24} />
          </div>
          <span className="text-xl font-semibold">Log Out</span>
        </button>
      </div>
    </div>
  );
}
