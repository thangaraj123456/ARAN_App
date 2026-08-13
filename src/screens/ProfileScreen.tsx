import React from 'react';
import { User, ShieldCheck, Phone, MapPin, Heart, Settings, Info, LogOut, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const ProfileScreen: React.FC = () => {
  const { userProfile, navigate, language } = useApp();

  const menuItems = [
    {
      title: t('profileSetupTitle', language),
      desc: 'Edit name, phone and language',
      icon: User,
      route: 'profile_setup' as const,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      title: t('emergencyContacts', language),
      desc: `${userProfile.emergencyContacts.length} contacts configured`,
      icon: ShieldCheck,
      route: 'emergency_contacts' as const,
      color: 'text-red-600 bg-red-50',
    },
    {
      title: t('medicalInfoOptional', language),
      desc: `Blood group: ${userProfile.medicalInfo.bloodGroup || 'Not specified'}`,
      icon: Heart,
      route: 'medical_info' as const,
      color: 'text-rose-600 bg-rose-50',
    },
    {
      title: t('settingsTitle', language),
      desc: 'Language, notifications & privacy',
      icon: Settings,
      route: 'settings' as const,
      color: 'text-slate-700 bg-slate-100',
    },
    {
      title: t('privacyAndSecurity', language),
      desc: 'Permissions & data isolation',
      icon: ShieldCheck,
      route: 'privacy_security' as const,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      title: t('aboutAran', language),
      desc: 'App version & legal disclaimer',
      icon: Info,
      route: 'about' as const,
      color: 'text-[#0F766E] bg-teal-50',
    },
  ];

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* User Header */}
      <div className="bg-[#102A43] text-white p-5 rounded-3xl shadow-lg flex items-center space-x-4">
        <img
          src={userProfile.photoUrl}
          alt={userProfile.name}
          className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-400/50 shadow-md"
        />
        <div className="space-y-0.5">
          <h2 className="text-lg font-bold">{userProfile.name}</h2>
          <p className="text-xs text-teal-200">{userProfile.email}</p>
          <p className="text-[11px] text-slate-300 font-medium">{userProfile.phone}</p>
        </div>
      </div>

      {/* Navigation Options */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={() => navigate(item.route)}
              className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2.5 rounded-xl ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{item.title}</p>
                  <p className="text-[11px] text-slate-500">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
