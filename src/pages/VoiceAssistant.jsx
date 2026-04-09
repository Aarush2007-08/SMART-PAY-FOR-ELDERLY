import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Waveform from '../components/Waveform';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function VoiceAssistant() {
  const { isListening, isThinking, transcript, intentData, startListening, stopListening } = useVoiceAssistant();
  const { currentLanguage } = useLanguage();
  const navigate = useNavigate();

  // Helper strings based on language
  const getHelperText = () => {
    switch(currentLanguage.code) {
      case 'ta-IN': return 'நான் எப்படி உதவ முடியும்?';
      case 'hi-IN': return 'मैं आपकी क्या मदद कर सकती हूँ?';
      case 'te-IN': return 'నేను ఎలా సహాయం చేయగలను?';
      default: return 'How can I help you today?';
    }
  };

  useEffect(() => {
    // If intent is payment, wait a beat for speech synthesis then redirect
    if (intentData?.next_action === 'route_to_payment') {
       const timer = setTimeout(() => {
         navigate('/pay-bills', { state: { billDetails: intentData } });
       }, 3000); // Gives time for the voice to read the confirmation prompt
       return () => clearTimeout(timer);
    }
  }, [intentData, navigate]);

  return (
    <div className="flex flex-col h-full bg-dark-900 py-10 px-4">
       <div className="flex-1 flex flex-col items-center justify-center space-y-12">
          
          <AnimatePresence>
            {!transcript && !isThinking && !intentData && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                 <h2 className="text-3xl font-bold text-gray-200">{getHelperText()}</h2>
                 <p className="text-xl text-gray-500">"Pay my electricity bill"</p>
              </motion.div>
            )}
          </AnimatePresence>

          {(transcript || isThinking) && (
            <div className="text-center bg-dark-800 p-8 rounded-3xl w-full min-h-[160px] border border-gray-700 mx-4">
              {transcript && (
                <p className="text-3xl text-gray-100 font-medium leading-relaxed">"{transcript}"</p>
              )}
              {isThinking && (
                 <p className="text-xl text-primary mt-4 animate-pulse">Processing...</p>
              )}
            </div>
          )}

          {intentData && intentData.confirmation_prompt_in_language && !isThinking && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="bg-primary/20 border border-primary/50 p-6 rounded-2xl mx-4 text-center"
             >
               <p className="text-2xl text-primary font-bold">{intentData.confirmation_prompt_in_language}</p>
             </motion.div>
          )}

       </div>

       <div className="mb-20">
          <Waveform active={isListening} />
          
          <div className="mt-8 flex justify-center gap-4">
            {!isListening ? (
              <button 
                onClick={startListening}
                className="tap-target bg-primary text-white rounded-full px-8 py-4 text-xl font-bold"
              >
                Start Listening
              </button>
            ) : (
              <button 
                onClick={stopListening}
                className="tap-target bg-red-500 text-white rounded-full px-8 py-4 text-xl font-bold"
              >
                Stop
              </button>
            )}
          </div>
       </div>
    </div>
  );
}
