import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mic, FileText, Send, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const { currentLanguage, languages, setLanguage } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="space-y-6 fade-in px-2">
      <header className="pt-4">
        <p className="text-gray-400 text-lg">Good morning,</p>
        <h1 className="text-3xl font-bold tracking-tight">Rajesh Kumar</h1>
      </header>

      {/* Account Balance Card */}
      <section className="bg-gradient-to-br from-cyan-800 to-emerald-900 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <p className="text-emerald-100 text-lg mb-1 font-medium">Account Balance</p>
        <h2 className="text-5xl font-bold text-white tracking-tight mb-3">₹ 24,850</h2>
        <p className="text-emerald-200 text-base">SBI Savings &bull;&bull;&bull;&bull; 4312</p>
      </section>

      {/* Language Toggles */}
      <div className="flex justify-between items-center bg-dark-800 p-2 rounded-xl">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`flex-1 py-3 px-2 text-center rounded-lg text-lg transition-colors ${currentLanguage.code === lang.code ? 'bg-primary text-white font-medium' : 'text-gray-400 hover:text-white'}`}
          >
            {lang.label}
          </button>
        ))}
      </div>

      <p className="text-gray-400 text-lg font-medium pt-2">Quick Actions</p>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4 pb-10">
        <button 
          onClick={() => navigate('/assistant')}
          className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 active:scale-95 transition-transform"
        >
          <div className="w-16 h-16 rounded-full bg-blue-900/50 flex items-center justify-center">
            <Mic className="text-blue-400" size={32} />
          </div>
          <span className="text-xl font-medium text-center leading-tight">Speak to<br/>Assistant</span>
        </button>

        <button 
          onClick={() => navigate('/pay-bills')}
          className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 active:scale-95 transition-transform"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-900/50 flex items-center justify-center">
            <FileText className="text-emerald-400" size={32} />
          </div>
          <span className="text-xl font-medium text-center">Pay Bills</span>
        </button>

        <button className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 active:scale-95 transition-transform">
          <div className="w-16 h-16 rounded-full bg-amber-900/50 flex items-center justify-center">
            <Send className="text-amber-400" size={32} />
          </div>
          <span className="text-xl font-medium text-center">Send Money</span>
        </button>

        <button className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 active:scale-95 transition-transform">
          <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center">
            <CreditCard className="text-purple-400" size={32} />
          </div>
          <span className="text-xl font-medium text-center">Check Balance</span>
        </button>
      </div>

    </div>
  );
}
