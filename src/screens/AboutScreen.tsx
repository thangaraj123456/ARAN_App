import React from 'react';
import { ArrowLeft, ShieldCheck, Scale, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const AboutScreen: React.FC = () => {
  const { navigate, language } = useApp();

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('profile')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('profileTitle', language)}</span>
        </button>

        <h2 className="text-base font-bold text-[#102A43]">
          {t('aboutAran', language)}
        </h2>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-4 text-xs">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#102A43] text-teal-300 p-4 flex items-center justify-center shadow-lg">
          <span className="font-black text-3xl">அ</span>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-[#102A43]">அரண் ARAN</h3>
          <p className="text-slate-500 font-semibold mt-0.5">
            AI Legal Awareness & Personal Safety Assistant
          </p>
          <span className="inline-block mt-2 px-3 py-1 bg-teal-50 text-[#0F766E] font-bold rounded-full text-[11px] border border-teal-200">
            Version 1.0.0 (Production Release)
          </span>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl text-left space-y-2 border border-slate-200 text-slate-700 leading-relaxed">
          <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-[#0F766E]" />
            Purpose & Verification
          </h4>
          <p>
            ARAN helps ordinary citizens understand Indian legal rights in Tamil and English, with verified datasets covering Motor Vehicles Act (MVA), Bharatiya Nyaya Sanhita (BNS), IT Act, Consumer Protection, and Women Safety laws.
          </p>
        </div>

        <div className="p-4 bg-amber-50 rounded-2xl text-left border border-amber-200 text-amber-900 leading-relaxed">
          <p className="font-bold mb-1">Legal Disclaimer:</p>
          <p>{t('disclaimer', language)}</p>
        </div>

        <div className="pt-2 text-slate-400 text-[10px] space-y-1">
          <p>Verified Source: Legislative Department, Ministry of Law and Justice, Govt of India</p>
          <p>© 2025 ARAN Safety Initiative. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
