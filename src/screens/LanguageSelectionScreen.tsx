import React from 'react';
import { Globe, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserLanguage } from '../types';
import { t } from '../data/localization';

export const LanguageSelectionScreen: React.FC = () => {
  const { language, setLanguage, navigate, isAuthenticated } = useApp();

  const handleSelect = (lang: UserLanguage) => {
    setLanguage(lang);
  };

  const handleContinue = () => {
    navigate(isAuthenticated ? 'profile_setup' : 'login');
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-between p-6 bg-white text-slate-900">
      <div className="pt-4 text-center space-y-2">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mb-4 border border-teal-100">
          <Globe className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-[#102A43]">
          {t('selectLanguage', language)}
        </h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">
          {t('languageSubtitle', language)}
        </p>
      </div>

      {/* Language Options */}
      <div className="my-auto space-y-4 max-w-sm mx-auto w-full">
        <button
          onClick={() => handleSelect('ta')}
          className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
            language === 'ta'
              ? 'border-[#0F766E] bg-teal-50/60 shadow-sm'
              : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center space-x-3 text-left">
            <span className="w-10 h-10 rounded-xl bg-[#102A43] text-white flex items-center justify-center font-bold text-lg">
              அ
            </span>
            <div>
              <p className="text-base font-bold text-slate-900">தமிழ்</p>
              <p className="text-xs text-slate-500">Tamil Language Support</p>
            </div>
          </div>
          {language === 'ta' && (
            <div className="w-6 h-6 rounded-full bg-[#0F766E] text-white flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
          )}
        </button>

        <button
          onClick={() => handleSelect('en')}
          className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
            language === 'en'
              ? 'border-[#0F766E] bg-teal-50/60 shadow-sm'
              : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center space-x-3 text-left">
            <span className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-lg">
              E
            </span>
            <div>
              <p className="text-base font-bold text-slate-900">English</p>
              <p className="text-xs text-slate-500">English Legal Explanations</p>
            </div>
          </div>
          {language === 'en' && (
            <div className="w-6 h-6 rounded-full bg-[#0F766E] text-white flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
          )}
        </button>
      </div>

      <div className="pb-4">
        <button
          onClick={handleContinue}
          className="w-full py-3.5 bg-[#102A43] hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-lg transition-transform active:scale-98"
        >
          {t('continue', language)}
        </button>
      </div>
    </div>
  );
};
