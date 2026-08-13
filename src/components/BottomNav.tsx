import React from 'react';
import { Home, Search, MessageSquare, ShieldAlert, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const BottomNav: React.FC = () => {
  const { activeTab, navigate, language } = useApp();

  const navItems = [
    {
      id: 'home',
      label: t('navHome', language),
      icon: Home,
      route: 'home' as const,
    },
    {
      id: 'search',
      label: t('navSearch', language),
      icon: Search,
      route: 'search' as const,
    },
    {
      id: 'chat',
      label: t('navChat', language),
      icon: MessageSquare,
      route: 'chat' as const,
    },
    {
      id: 'sos',
      label: t('navSos', language),
      icon: ShieldAlert,
      route: 'emergency_mode' as const,
      isEmergency: true,
    },
    {
      id: 'profile',
      label: t('navProfile', language),
      icon: User,
      route: 'profile' as const,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg px-2 py-1 max-w-md mx-auto sm:max-w-none">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.isEmergency) {
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.route)}
                className="flex flex-col items-center justify-center -mt-4"
              >
                <div className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg ring-4 ring-white transition-transform active:scale-95">
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>
                <span className="text-[10px] font-bold text-red-600 mt-0.5">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.route)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-[#102A43] font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className={`p-1 rounded-full ${isActive ? 'bg-teal-50 text-[#0F766E]' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
