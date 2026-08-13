import React from 'react';
import { ShieldAlert, PhoneCall, MapPin, Building2, AlertTriangle, ArrowRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const EmergencyModeScreen: React.FC = () => {
  const { language, activateSos, userProfile, navigate } = useApp();

  const emergencyHelplines = [
    { name: 'National Emergency', number: '112', color: 'bg-red-600' },
    { name: 'Police Control', number: '100', color: 'bg-blue-600' },
    { name: 'Women Helpline', number: '1091', color: 'bg-rose-600' },
    { name: 'Cyber Crime', number: '1930', color: 'bg-amber-600' },
    { name: 'Childline', number: '1098', color: 'bg-[#0F766E]' },
  ];

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Safety Header */}
      <div className="bg-red-600 text-white p-5 rounded-3xl shadow-lg text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center animate-pulse">
          <ShieldAlert className="w-10 h-10 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold uppercase tracking-wide">
            {t('emergencyModeTitle', language)}
          </h2>
          <p className="text-xs text-red-100 mt-1 max-w-xs mx-auto">
            {t('emergencySubtitle', language)}
          </p>
        </div>

        {/* Massive SOS Trigger Button */}
        <button
          onClick={activateSos}
          className="w-full py-4 bg-white text-red-700 font-black text-lg rounded-2xl shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-2 border-2 border-red-200"
        >
          <ShieldAlert className="w-6 h-6 text-red-600 animate-bounce" />
          <span>{t('sosTitle', language)}</span>
        </button>
      </div>

      {/* Direct Helplines Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-[#102A43] uppercase tracking-wider px-1">
          Direct Helplines
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          {emergencyHelplines.map((h) => (
            <a
              key={h.number}
              href={`tel:${h.number}`}
              className={`${h.color} text-white p-3.5 rounded-2xl shadow-sm flex items-center justify-between font-bold hover:opacity-90 active:scale-98 transition-all`}
            >
              <div>
                <p className="text-[11px] opacity-90">{h.name}</p>
                <p className="text-lg font-black">{h.number}</p>
              </div>
              <PhoneCall className="w-5 h-5 opacity-90" />
            </a>
          ))}
        </div>
      </div>

      {/* Emergency Contacts List */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">
            {t('emergencyContacts', language)}
          </h3>
          <button
            onClick={() => navigate('emergency_contacts')}
            className="text-[11px] font-bold text-[#0F766E]"
          >
            Manage Contacts
          </button>
        </div>

        <div className="space-y-2">
          {userProfile.emergencyContacts.map((c) => (
            <div
              key={c.id}
              className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-slate-900">{c.name}</p>
                <p className="text-[11px] text-slate-500">{c.phone}</p>
              </div>
              <a
                href={`tel:${c.phone}`}
                className="p-2 bg-emerald-600 text-white rounded-xl flex items-center gap-1 text-xs font-bold"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Nearby Services */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href="https://maps.google.com/?q=police+station+near+me"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 shadow-sm hover:border-slate-300"
        >
          <Building2 className="w-5 h-5 text-blue-600 shrink-0" />
          <span>{t('nearbyPolice', language)}</span>
        </a>

        <a
          href="https://maps.google.com/?q=hospital+near+me"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 shadow-sm hover:border-slate-300"
        >
          <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{t('nearbyHospital', language)}</span>
        </a>
      </div>
    </div>
  );
};
