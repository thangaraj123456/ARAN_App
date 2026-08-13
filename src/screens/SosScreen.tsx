import React from 'react';
import { ShieldAlert, PhoneCall, MapPin, X, AlertOctagon, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const SosScreen: React.FC = () => {
  const { language, cancelSos, userProfile, navigate } = useApp();

  return (
    <div className="min-h-[85vh] bg-red-600 text-white p-6 flex flex-col justify-between text-center animate-fade-in">
      {/* Top Banner */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-bold uppercase tracking-widest text-red-200">
          EMERGENCY DISPATCH ACTIVE
        </span>
        <button
          onClick={cancelSos}
          className="p-2 rounded-full bg-red-800 hover:bg-red-900 text-white"
          title={t('cancelSos', language)}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Pulse Graphic */}
      <div className="my-auto space-y-6">
        <div className="relative inline-flex items-center justify-center">
          <span className="absolute w-40 h-40 rounded-full bg-white/20 animate-ping" />
          <span className="absolute w-32 h-32 rounded-full bg-white/30 animate-pulse" />
          <div className="relative w-24 h-24 rounded-full bg-white text-red-600 flex items-center justify-center shadow-2xl">
            <ShieldAlert className="w-12 h-12 text-red-600" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black uppercase tracking-wider">{t('sosActive', language)}</h2>
          <p className="text-xs text-red-100 max-w-xs mx-auto leading-relaxed">
            {t('locationSharingActive', language)}
          </p>
        </div>

        {/* Live Status Indicators */}
        <div className="bg-red-700/80 p-4 rounded-3xl border border-red-500/50 space-y-2 text-xs font-semibold text-left max-w-sm mx-auto">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>GPS Location captured: 13.0827° N, 80.2707° E</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>SMS Alert dispatched to {userProfile.emergencyContacts.length} emergency contacts</span>
          </div>
          <div className="flex items-center gap-2 text-teal-200">
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>{t('callingEmergency', language)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3 pb-4">
        <a
          href="tel:112"
          className="w-full py-4 bg-white text-red-700 font-extrabold text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2"
        >
          <PhoneCall className="w-5 h-5" />
          <span>Call National Helpline 112 Immediately</span>
        </a>

        <button
          onClick={cancelSos}
          className="w-full py-3 bg-red-800 hover:bg-red-900 border border-red-500 text-white font-bold text-xs rounded-2xl"
        >
          {t('cancelSos', language)}
        </button>
      </div>
    </div>
  );
};
