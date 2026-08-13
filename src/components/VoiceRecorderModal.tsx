import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Check, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

interface VoiceRecorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTranscript: (text: string) => void;
}

export const VoiceRecorderModal: React.FC<VoiceRecorderModalProps> = ({
  isOpen,
  onClose,
  onTranscript,
}) => {
  const { language } = useApp();
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
        const SpeechRecognition =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recog = new SpeechRecognition();
        recog.continuous = false;
        recog.interimResults = true;
        recog.lang = language === 'ta' ? 'ta-IN' : 'en-IN';

        recog.onresult = (event: any) => {
          let current = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            current += event.results[i][0].transcript;
          }
          setTranscript(current);
        };

        recog.onend = () => {
          setIsListening(false);
        };

        setRecognition(recog);
        try {
          recog.start();
          setIsListening(true);
        } catch (e) {
          console.error(e);
        }
      } else {
        // Fallback simulation text if browser Web Speech API is restricted in iframe
        setTranscript(
          language === 'ta'
            ? 'ஹெல்மெட் இல்லாம வண்டி ஓட்டுனா என்ன அபராதம்?'
            : 'What is the penalty for driving without helmet?'
        );
      }
    } else {
      if (recognition) {
        try {
          recognition.stop();
        } catch (e) {}
      }
      setIsListening(false);
      setTranscript('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (transcript.trim()) {
      onTranscript(transcript);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-900 mb-1">
          {t('voiceInput', language)}
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          {language === 'ta'
            ? 'உங்கள் சட்டக் கேள்வியை தமிழில் தெளிவாக பேசவும்...'
            : 'Speak your legal doubt clearly in your language...'}
        </p>

        {/* Mic Pulse Animation */}
        <div className="relative inline-flex items-center justify-center mb-6">
          {isListening && (
            <span className="absolute w-24 h-24 rounded-full bg-teal-500/30 animate-ping" />
          )}
          <button
            onClick={() => {
              if (isListening && recognition) {
                recognition.stop();
                setIsListening(false);
              } else if (recognition) {
                recognition.start();
                setIsListening(true);
              }
            }}
            className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 ${
              isListening ? 'bg-red-600' : 'bg-[#102A43]'
            }`}
          >
            {isListening ? <Mic className="w-9 h-9 animate-bounce" /> : <MicOff className="w-9 h-9" />}
          </button>
        </div>

        {/* Live Transcript Display */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 min-h-[80px] flex items-center justify-center text-sm font-medium text-slate-800 mb-6">
          {transcript ? (
            <p className="leading-snug">"{transcript}"</p>
          ) : (
            <p className="text-slate-400 text-xs italic">
              {isListening
                ? language === 'ta'
                  ? 'பேசுங்கள், குரல் பதிவு செய்யப்படுகிறது...'
                  : 'Listening... speak now'
                : language === 'ta'
                ? 'மைக் பட்டனை அழுத்தவும்'
                : 'Tap mic to start'}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
          >
            {t('cancelSos', language)}
          </button>
          <button
            onClick={handleConfirm}
            disabled={!transcript.trim()}
            className="flex-1 py-3 bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            {t('continue', language)}
          </button>
        </div>
      </div>
    </div>
  );
};
