import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Share2, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';
import { useLanguage } from '../context/LanguageContext';

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentLanguage } = useLanguage();
  const { speak } = useVoiceAssistant();

  const amount = location.state?.amount || 1250;
  const biller = location.state?.biller || "Electricity Board";

  useEffect(() => {
    const message = currentLanguage.code === 'en-IN' 
       ? `Payment of ${amount} rupees to ${biller} was successful.` 
       : `${biller} को ${amount} रुपये का भुगतान सफल रहा।`;
       
    speak(message);
  }, []);

  return (
    <div className="flex flex-col h-full bg-dark-900 justify-center px-4 py-8">
       <motion.div 
         initial={{ scale: 0.5, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ type: 'spring', delay: 0.2 }}
         className="flex flex-col items-center text-center space-y-6"
       >
         <div className="w-32 h-32 rounded-full bg-success/20 flex items-center justify-center mb-4">
            <CheckCircle className="text-success w-20 h-20" />
         </div>
         
         <h1 className="text-4xl font-bold text-white">Payment Successful!</h1>
         
         <div className="bg-dark-800 w-full p-8 rounded-3xl border border-gray-700 mt-8 mb-12">
            <p className="text-gray-400 text-xl mb-2">Paid to</p>
            <p className="text-3xl font-bold text-white mb-6">{biller}</p>
            
            <p className="text-gray-400 text-xl mb-2">Amount</p>
            <p className="text-5xl font-extrabold text-success mb-6 border-b border-gray-700 pb-6">₹ {amount}</p>
            
            <p className="text-gray-500 text-lg">Transaction ID: UBN{Math.floor(Math.random()*1000000000)}</p>
            <p className="text-gray-500 text-lg">{new Date().toLocaleString()}</p>
         </div>

         <div className="w-full space-y-4">
           <button className="w-full tap-target bg-dark-800 border border-gray-600 rounded-2xl flex items-center justify-center gap-3 text-2xl font-bold py-5 active:bg-dark-700">
              <Share2 size={28} />
              Share Receipt
           </button>
           
           <button 
             onClick={() => navigate('/')}
             className="w-full tap-target bg-primary rounded-2xl flex items-center justify-center gap-3 text-2xl font-bold py-5 text-white active:scale-95"
           >
              <Home size={28} />
              Back to Home
           </button>
         </div>

       </motion.div>
    </div>
  );
}
