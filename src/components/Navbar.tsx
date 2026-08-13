import React from 'react';
import { ShieldAlert, Globe, Smartphone, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const Navbar: React.FC = () => {
  const { language, setLanguage, theme, setTheme, isMobileFrame, toggleMobileFrame, navigate, activateSos } =
    useApp();

  return (
    <header className="bg-[#102A43] text-white px-4 py-3 shadow-md sticky top-0 z-40 flex items-center justify-between">
      {/* Brand Logo & Name */}
      <button
        onClick={() => navigate('home')}
        className="flex items-center space-x-2 text-left group focus:outline-none"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#102A43] flex items-center justify-center font-bold text-white text-lg border border-teal-400/30 shadow-inner">
          அ
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors flex items-center gap-1.5">
            <span>அரண்</span>
            <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-teal-800/80 text-teal-200">
              ARAN
            </span>
          </h1>
          <p className="text-[10px] text-slate-300 tracking-wide font-medium">
            {t('subtitle', language)}
          </p>
        </div>
      </button>

      {/* Action Controls */}
      <div className="flex items-center space-x-2">
        {/* Emergency SOS Pill */}
        <button
          onClick={activateSos}
          className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 animate-pulse"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>SOS</span>
        </button>

        {/* Language Switcher */}
        <button
          onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
          className="bg-slate-800/80 hover:bg-slate-700 text-teal-300 text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1 transition-colors"
          title="Switch Language / மொழி மாற்றுக"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{language === 'ta' ? 'தமிழ்' : 'EN'}</span>
        </button>

        {/* Frame Toggle */}
        <button
          onClick={toggleMobileFrame}
          className={`p-1.5 rounded-lg border text-xs font-medium transition-colors ${
            isMobileFrame
              ? 'bg-teal-900/60 border-teal-500/50 text-teal-300'
              : 'bg-slate-800 border-slate-700 text-slate-300'
          }`}
          title={isMobileFrame ? 'Switch to Full Screen View' : 'Switch to Android Mobile View'}
        >
          <Smartphone className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
