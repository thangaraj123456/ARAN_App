import React from 'react';
import { ArrowLeft, Lock, ShieldCheck, Database, Key } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const PrivacySecurityScreen: React.FC = () => {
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
          {t('privacyAndSecurity', language)}
        </h2>
      </div>

      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs leading-relaxed">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-3 rounded-2xl bg-teal-50 text-[#0F766E]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Data Isolation Architecture</h3>
            <p className="text-slate-500">Your personal data is encrypted & protected.</p>
          </div>
        </div>

        <div className="space-y-3 text-slate-700">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-amber-600" />
              API Key & AI Gateway Security
            </h4>
            <p>
              All Gemini AI calls are strictly executed via server-side endpoints. No API keys or credentials are ever exposed to client-side browsers.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-blue-600" />
              Firestore Security Rules
            </h4>
            <p>
              Firebase Auth and Firestore security rules restrict data access strictly to authenticated users. Nobody can access another user's emergency contacts or chat logs.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-600" />
              Verified Legal Database
            </h4>
            <p>
              ARAN uses verified legal datasets directly maintained from official Ministry of Law and Justice gazettes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
