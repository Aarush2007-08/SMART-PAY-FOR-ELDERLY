import React from 'react';
import { Home, ClipboardList, ShieldCheck, User, Mic } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isListening, startListening } = useVoiceAssistant();

  const handleMicClick = () => {
    if (location.pathname !== '/assistant') {
      navigate('/assistant');
    }
    // slight delay to let route transition before starting mic
    setTimeout(() => {
      startListening();
    }, 100);
  };

  return (
    <nav className="fixed bottom-0 w-full h-[80px] bg-dark-800 border-t border-gray-800 flex justify-around items-center px-2 z-50">
      <button onClick={() => navigate('/')} className="tap-target flex flex-col items-center gap-1 text-gray-400 focus:text-primary">
        <Home size={28} className={location.pathname === '/' ? 'text-primary' : ''} />
        <span className="text-sm">Home</span>
      </button>

      <button onClick={() => navigate('/history')} className={`tap-target flex flex-col items-center gap-1 focus:text-primary ${location.pathname === '/history' ? 'text-primary' : 'text-gray-400'}`}>
        <ClipboardList size={28} />
        <span className="text-sm">History</span>
      </button>

      {/* Center Floating Mic */}
      <div className="relative -top-6 flex justify-center items-center">
        <button 
          onClick={handleMicClick}
          className={`h-[72px] w-[72px] rounded-full flex items-center justify-center shadow-lg transform transition-transform active:scale-95 ${isListening ? 'bg-red-500 animate-pulse' : 'bg-primary'}`}
          aria-label="Speak to Voice Assistant"
        >
          <Mic size={36} color="white" />
        </button>
      </div>

      <button onClick={() => navigate('/security')} className={`tap-target flex flex-col items-center gap-1 focus:text-primary ${location.pathname === '/security' ? 'text-primary' : 'text-gray-400'}`}>
        <ShieldCheck size={28} />
        <span className="text-sm">Security</span>
      </button>

      <button onClick={() => navigate('/profile')} className={`tap-target flex flex-col items-center gap-1 focus:text-primary ${location.pathname === '/profile' ? 'text-primary' : 'text-gray-400'}`}>
        <User size={28} />
        <span className="text-sm">Profile</span>
      </button>
    </nav>
  );
}
