import React, { useState } from 'react';
import {
  Search,
  Mic,
  Image as ImageIcon,
  FileText,
  ShieldAlert,
  ShieldCheck,
  Scale,
  Sparkles,
  ArrowRight,
  Bookmark,
  History,
  Car,
  Users,
  Lock,
  Home as HomeIcon,
  ShoppingBag,
  Baby,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';
import { LegalCategory } from '../types';
import { VoiceRecorderModal } from '../components/VoiceRecorderModal';

export const HomeScreen: React.FC = () => {
  const { userProfile, navigate, language, addChatMessage } = useApp();
  const [questionInput, setQuestionInput] = useState<string>('');
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);

  const categories: { id: LegalCategory; name: string; icon: any; color: string }[] = [
    { id: 'criminal', name: t('catCriminal', language), icon: Scale, color: 'bg-red-50 text-red-700 border-red-200' },
    { id: 'women_safety', name: t('catWomen', language), icon: Users, color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { id: 'cyber_crime', name: t('catCyber', language), icon: Lock, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { id: 'traffic', name: t('catTraffic', language), icon: Car, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'property', name: t('catProperty', language), icon: HomeIcon, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'consumer', name: t('catConsumer', language), icon: ShoppingBag, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: 'child_protection', name: t('catChild', language), icon: Baby, color: 'bg-[#0F766E]/10 text-[#0F766E] border-teal-200' },
  ];

  const handleAskQuestion = (text: string) => {
    if (!text.trim()) return;
    addChatMessage(text, 'user');
    navigate('chat');
  };

  const handleVoiceTranscript = (transcript: string) => {
    setQuestionInput(transcript);
    handleAskQuestion(transcript);
  };

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Welcome Banner */}
      <div className="bg-[#102A43] text-white p-5 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] opacity-10 pointer-events-none">
          <ShieldCheck className="w-40 h-40" />
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs font-semibold text-teal-300">
              {t('welcomeGreeting', language)}
            </p>
            <h2 className="text-xl font-extrabold text-white">{userProfile.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('bookmarks')}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10"
              title={t('bookmarksTitle', language)}
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('history')}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10"
              title={t('historyTitle', language)}
            >
              <History className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-900/80 border border-teal-500/40 text-[11px] font-semibold text-teal-200">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
          <span>{t('verifiedBadge', language)}</span>
        </div>
      </div>

      {/* Main Legal Question Input Box */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-md space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#102A43]">
          <Sparkles className="w-4 h-4 text-[#0F766E]" />
          <span>{t('homeAskQuestion', language)}</span>
        </div>

        <div className="relative">
          <textarea
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder={
              language === 'ta'
                ? 'எ.கா: ஹெல்மெட் இல்லையென்றால் அபராதம் என்ன? / Bike-la over speed pona enna penalty?'
                : 'e.g. What is the penalty for driving without helmet or over speeding?'
            }
            className="w-full p-3.5 pr-10 text-xs font-medium rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0F766E] outline-none h-24 resize-none leading-relaxed text-slate-800"
          />
          <button
            onClick={() => handleAskQuestion(questionInput)}
            disabled={!questionInput.trim()}
            className="absolute bottom-3 right-3 p-2 bg-[#102A43] text-white rounded-xl disabled:opacity-40 hover:bg-slate-800 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Input Triggers (Voice, Image, PDF) */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <button
            onClick={() => setIsVoiceOpen(true)}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Mic className="w-4 h-4 text-red-600" />
            <span className="truncate">{t('voiceInput', language)}</span>
          </button>

          <button
            onClick={() => navigate('doc_analysis')}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <ImageIcon className="w-4 h-4 text-blue-600" />
            <span className="truncate">{t('uploadImage', language)}</span>
          </button>

          <button
            onClick={() => navigate('doc_analysis')}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span className="truncate">{t('uploadPdf', language)}</span>
          </button>
        </div>
      </div>

      {/* Emergency SOS Quick Launch */}
      <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white p-4 rounded-3xl shadow-md flex items-center justify-between">
        <div className="space-y-0.5">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-200">
            {t('emergencyModeTitle', language)}
          </span>
          <h3 className="text-base font-bold">{t('emergencySubtitle', language)}</h3>
        </div>
        <button
          onClick={() => navigate('emergency_mode')}
          className="px-4 py-2 bg-white text-red-700 font-extrabold text-xs rounded-xl shadow hover:bg-red-50 flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <ShieldAlert className="w-4 h-4 text-red-600" />
          <span>SOS</span>
        </button>
      </div>

      {/* Legal Categories Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#102A43]">
            {t('quickCategories', language)}
          </h3>
          <button
            onClick={() => navigate('search')}
            className="text-xs font-bold text-[#0F766E] hover:underline"
          >
            {t('searchLaws', language)}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => navigate('search')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between h-24 shadow-sm hover:shadow transition-all ${cat.color}`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-bold leading-tight">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Voice Recorder Modal */}
      <VoiceRecorderModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onTranscript={handleVoiceTranscript}
      />
    </div>
  );
};
