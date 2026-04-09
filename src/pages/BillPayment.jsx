import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';

export default function BillPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentLanguage } = useLanguage();
  const { speak } = useVoiceAssistant();
  
  const billDetails = location.state?.billDetails || {
     biller: 'Electricity Board',
     amount: 1250,
     intent: 'pay_bill'
  };

  const [step, setStep] = useState(1); // 1 = Review, 2 = Auth, 3 = Pin Pad
  const [pin, setPin] = useState('');

  const handleConfirm = () => {
    speak(currentLanguage.code === 'en-IN' ? "Please authenticate to secure this payment." : "कृपया इस भुगतान को सुरक्षित करने के लिए प्रमाणित करें।");
    setStep(2);
    // Simulate automatic face id then to pin
    setTimeout(() => {
      setStep(3);
    }, 2500);
  };

  const handlePinInput = (num) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      if (pin.length === 3) { // This is the 4th digit
        // Mock processing payment
        setTimeout(() => {
          navigate('/success', { state: { amount: billDetails.amount, biller: billDetails.biller } });
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-dark-900 px-2 py-4">
      {/* Step Indicator */}
      <div className="flex justify-between items-center mb-10 px-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold z-10 ${step >= s ? 'bg-primary text-white' : 'bg-dark-700 text-gray-500'}`}>
              {s}
            </div>
            {s < 3 && <div className={`h-1 absolute w-1/3 mt-5 ${step > s ? 'bg-primary' : 'bg-dark-700'} -z-0`} style={{ marginLeft: '100%' }}></div>}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="flex-1 flex flex-col">
          <h2 className="text-3xl font-bold mb-6 text-center">Confirm Payment</h2>
          
          <div className="bg-dark-800 rounded-3xl p-8 shadow-lg border border-gray-700 flex-1 mx-2 flex flex-col justify-center gap-6">
            <div className="bg-dark-900 p-6 rounded-2xl flex flex-col items-center text-center">
               <span className="text-gray-400 text-xl block mb-2">To Biller</span>
               <span className="text-3xl font-bold text-white">{billDetails.biller}</span>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-900/40 to-cyan-900/40 border border-emerald-800 p-6 rounded-2xl flex flex-col items-center text-center">
               <span className="text-emerald-200 text-xl block mb-2">Total Amount</span>
               <span className="text-6xl font-extrabold text-white">₹ {billDetails.amount}</span>
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            className="mt-8 mx-2 tap-target bg-success text-white rounded-2xl text-2xl font-bold py-6 cursor-pointer active:scale-95 transition-transform"
          >
            CONFIRM AND PAY
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col items-center justify-center">
           <Lock size={80} className="text-primary mb-8 animate-pulse" />
           <h2 className="text-3xl font-bold text-center">Authenticating...</h2>
           <p className="text-xl text-gray-400 mt-4 text-center">Looking for face...</p>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col items-center justify-center -translate-y-8">
           <h2 className="text-3xl font-bold mb-8">Enter UPI PIN</h2>
           
           <div className="flex gap-4 mb-12">
             {[0, 1, 2, 3].map(i => (
               <div key={i} className="w-6 h-6 rounded-full bg-dark-700 flex items-center justify-center border border-gray-600">
                  {pin.length > i && <div className="w-4 h-4 rounded-full bg-white"></div>}
               </div>
             ))}
           </div>

           <div className="grid grid-cols-3 gap-6 max-w-sm w-full mx-auto pb-20">
             {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <button 
                  key={num} 
                  onClick={() => handlePinInput(num.toString())}
                  className="bg-dark-800 rounded-full w-20 h-20 flex items-center justify-center text-4xl font-bold active:bg-primary shadow-lg"
                >
                  {num}
                </button>
             ))}
             <div className="col-start-2">
                <button 
                  onClick={() => handlePinInput('0')}
                  className="bg-dark-800 rounded-full w-20 h-20 flex items-center justify-center text-4xl font-bold active:bg-primary shadow-lg mx-auto"
                >
                  0
                </button>
             </div>
           </div>
        </div>
      )}

    </div>
  );
}
