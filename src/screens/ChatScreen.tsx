import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Sparkles, Trash2, Bot, User, ShieldAlert, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';
import { ExpandableLegalCard } from '../components/ExpandableLegalCard';
import { VoiceRecorderModal } from '../components/VoiceRecorderModal';

export const ChatScreen: React.FC = () => {
  const { messages, addChatMessage, clearChatHistory, language, navigate, userProfile } = useApp();
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    setInput('');
    addChatMessage(query, 'user');
    setLoading(true);

    try {
      const res = await fetch('https://aran-app-1sla.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language,
          conversationId: 'c1',
        }),
      });

      const data = await res.json();

      if (data.isEmergency) {
        addChatMessage(
          language === 'ta'
            ? 'அவசர நிலை கண்டறியப்பட்டது! உடனடி பாதுகாப்பிற்காக SOS முறையைப் பயன்படுத்தவும்.'
            : 'Emergency situation detected! Please activate SOS immediately for safety dispatch.',
          'aran',
          data.data,
          true
        );
      } else if (data.data) {
        addChatMessage(
          data.data.summary || data.data.simpleExplanation,
          'aran',
          data.data,
          false
        );
      }
    } catch (err) {
      console.error(err);
      addChatMessage(
        t('generalError', language),
        'aran'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[82vh] bg-[#F8FAFC] text-slate-900 pb-20">
      {/* Header */}
      <div className="bg-[#102A43] text-white p-3.5 px-4 shadow-md flex items-center justify-between z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-[#0F766E] flex items-center justify-center font-bold text-white text-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold">{t('chatHeader', language)}</h2>
            <p className="text-[10px] text-teal-300">Verified Legislative Database</p>
          </div>
        </div>

        <button
          onClick={clearChatHistory}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-medium flex items-center gap-1"
          title="Clear chat"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-1.5 mb-1 px-1">
                <span className="text-[10px] font-bold text-slate-400">
                  {isUser ? userProfile.name : 'ARAN AI'}
                </span>
                <span className="text-[9px] text-slate-400">{msg.timestamp}</span>
              </div>

              {/* User Bubble */}
              {isUser ? (
                <div className="bg-[#102A43] text-white p-3.5 rounded-2xl rounded-tr-none max-w-[85%] text-xs font-medium shadow-sm leading-relaxed">
                  {msg.text}
                </div>
              ) : (
                /* ARAN AI Response */
                <div className="w-full max-w-md">
                  {msg.isEmergency && (
                    <div className="p-3 bg-red-600 text-white rounded-2xl mb-2 flex items-center justify-between shadow-md animate-pulse">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5" />
                        <span className="text-xs font-bold">EMERGENCY DETECTED</span>
                      </div>
                      <button
                        onClick={() => navigate('emergency_mode')}
                        className="px-3 py-1 bg-white text-red-700 font-extrabold text-xs rounded-xl shadow"
                      >
                        LAUNCH SOS
                      </button>
                    </div>
                  )}

                  {msg.expandableDetails ? (
                    <ExpandableLegalCard
                      data={msg.expandableDetails}
                      onExplainMore={() => handleSend('Can you explain this law with a simple example?')}
                      onRecheck={() => handleSend('Please verify official source for this section.')}
                    />
                  ) : (
                    <div className="bg-white text-slate-800 p-3.5 rounded-2xl rounded-tl-none border border-slate-200 text-xs font-medium shadow-sm leading-relaxed">
                      {msg.text}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] p-3 bg-white rounded-2xl border border-slate-200 w-48 shadow-sm">
            <RefreshCw className="w-4 h-4 animate-spin text-[#0F766E]" />
            <span>Analyzing Indian Laws...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <button
          onClick={() => setIsVoiceOpen(true)}
          className="p-3 bg-slate-100 hover:bg-slate-200 text-red-600 rounded-2xl transition-colors shrink-0"
          title="Voice Question"
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={t('chatPlaceholder', language)}
          className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:bg-white focus:border-[#0F766E] outline-none"
        />

        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          className="p-3 bg-[#102A43] hover:bg-slate-800 text-white rounded-2xl disabled:opacity-40 transition-colors shrink-0"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      <VoiceRecorderModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onTranscript={(txt) => handleSend(txt)}
      />
    </div>
  );
};
