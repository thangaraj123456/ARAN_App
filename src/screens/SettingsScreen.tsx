import React, { useState } from 'react';
import { ArrowLeft, Globe, Bell, MapPin, Trash2, ShieldAlert, Lock, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const SettingsScreen: React.FC = () => {
  const { language, setLanguage, userProfile, updateProfile, clearChatHistory, deleteAccount, navigate } =
    useApp();

  const [notifications, setNotifications] = useState<boolean>(true);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('profile')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('profileTitle', language)}</span>
        </button>

        <h2 className="text-base font-bold text-[#102A43]">
          {t('settingsTitle', language)}
        </h2>
      </div>

      {/* Settings Options */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 space-y-4 text-xs">
        {/* Language */}
        <div className="flex items-center justify-between py-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#0F766E]" />
            <span className="font-bold text-slate-900">{t('preferredLang', language)}</span>
          </div>
          <button
            onClick={() => setLanguage(language === 'ta' ? 'en' : 'ta')}
            className="px-3 py-1.5 bg-slate-100 font-bold rounded-xl text-[#0F766E]"
          >
            {language === 'ta' ? 'தமிழ்' : 'English'}
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between py-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-600" />
            <span className="font-bold text-slate-900">{t('notifications', language)}</span>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-[#0F766E] rounded cursor-pointer"
          />
        </div>

        {/* Location Status */}
        <div className="flex items-center justify-between py-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span className="font-bold text-slate-900">{t('locationPermission', language)}</span>
          </div>
          <span className="font-semibold text-emerald-700">
            {userProfile.locationEnabled ? 'Granted' : 'Disabled'}
          </span>
        </div>

        {/* Clear Chat History */}
        <button
          onClick={() => {
            clearChatHistory();
            alert('Chat history cleared!');
          }}
          className="w-full py-3 bg-slate-50 hover:bg-slate-100 rounded-2xl font-bold text-slate-700 text-left px-3 flex items-center justify-between"
        >
          <span>{t('clearHistory', language)}</span>
          <Trash2 className="w-4 h-4 text-slate-400" />
        </button>

        {/* Delete Account Button */}
        <button
          onClick={() => setShowDeleteModal(true)}
          className="w-full py-3 bg-red-50 hover:bg-red-100 rounded-2xl font-bold text-red-600 text-left px-3 flex items-center justify-between"
        >
          <span>{t('deleteAccount', language)}</span>
          <ShieldAlert className="w-4 h-4 text-red-500" />
        </button>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center shadow-2xl border border-slate-100 space-y-4">
            <ShieldAlert className="w-12 h-12 text-red-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">{t('deleteAccount', language)}</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete your account? All emergency contacts, bookmarks, and chat history will be permanently erased.
            </p>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteAccount();
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
