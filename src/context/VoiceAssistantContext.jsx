import React, { createContext, useState, useContext, useRef, useCallback } from 'react';
import { useLanguage } from './LanguageContext';
import { analyzeIntent } from '../services/claudeApi';
import { useNavigate } from 'react-router-dom';

const VoiceAssistantContext = createContext();

export const VoiceAssistantProvider = ({ children }) => {
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [intentData, setIntentData] = useState(null);
  const recognitionRef = useRef(null);
  
  const { currentLanguage } = useLanguage();
  
  // Dummy user data
  const userName = "Rajesh Kumar";
  const accountBalance = 24850;

  const speak = useCallback((text, langCode = currentLanguage.code) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      // Make it slightly slower and clearer for elderly users
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentLanguage]);

  const initRecognition = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return null;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = currentLanguage.code;
    
    recognition.onresult = (event) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(currentTranscript);
    };
    
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };
    
    return recognition;
  }, [currentLanguage]);

  const startListening = () => {
    const recognition = initRecognition();
    if (!recognition) return;
    
    recognitionRef.current = recognition;
    setTranscript('');
    setIntentData(null);
    setIsListening(true);
    
    recognition.onend = async () => {
      setIsListening(false);
      if (recognitionRef.current && recognitionRef.current.finalTranscript) {
         // handle final in callback
      } else {
         // Process what we got
         processTranscript(transcript);
      }
    };
    
    recognition.start();
    speak(currentLanguage.code === 'en-IN' ? "I am listening." : "मैं सुन रही हूँ।", currentLanguage.code);
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const processTranscript = async (finalText) => {
    if (!finalText.trim()) return;
    
    setIsThinking(true);
    const data = await analyzeIntent(finalText, currentLanguage, userName, accountBalance);
    setIsThinking(false);
    
    setIntentData(data);
    
    if (data && data.confirmation_prompt_in_language) {
      speak(data.confirmation_prompt_in_language, currentLanguage.code);
    }
  };

  return (
    <VoiceAssistantContext.Provider value={{
      isListening,
      isThinking,
      transcript,
      intentData,
      startListening,
      stopListening,
      speak
    }}>
      {children}
    </VoiceAssistantContext.Provider>
  );
};

export const useVoiceAssistant = () => useContext(VoiceAssistantContext);
