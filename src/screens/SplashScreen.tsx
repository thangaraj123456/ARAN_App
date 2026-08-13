import React, { useEffect } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const SplashScreen: React.FC = () => {
  const { navigate, language, isAuthenticated } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(isAuthenticated ? 'onboarding' : 'login');
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-between p-6 bg-gradient-to-b from-[#102A43] via-[#0F766E]/90 to-[#102A43] text-white text-center animate-fade-in">
      <div />

      {/* Center Logo */}
      <div className="space-y-4 my-auto">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-4 flex items-center justify-center shadow-2xl ring-4 ring-white/10 animate-pulse">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F766E] to-teal-300 text-[#102A43] font-extrabold text-4xl flex items-center justify-center shadow-inner">
            அ
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-1">
            அரண்
          </h1>
          <h2 className="text-2xl font-bold tracking-widest text-teal-200 uppercase">
            ARAN
          </h2>
          <p className="text-xs font-semibold text-slate-200 mt-1 uppercase tracking-wider">
            {t('subtitle', language)}
          </p>
        </div>

        <p className="text-sm font-medium text-teal-100 max-w-xs mx-auto leading-relaxed pt-2">
          {t('tagline', language)}
        </p>
      </div>

      {/* Footer info & manual skip */}
      <div className="w-full space-y-3 pb-4">
        <button
          onClick={() => navigate(isAuthenticated ? 'onboarding' : 'login')}
          className="w-full py-3 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
        >
          <span>{t('continue', language)}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-[10px] text-slate-300">
          Public Legal Awareness Project • Ministry of Law Verified
        </p>
      </div>
    </div>
  );
};
