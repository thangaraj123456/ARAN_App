import React, { useState } from 'react';
import { User, Phone, MapPin, Plus, Trash2, ShieldCheck, Heart, Save, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const ProfileSetupScreen: React.FC = () => {
  const { userProfile, updateProfile, addEmergencyContact, deleteEmergencyContact, navigate, language } =
    useApp();

  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [locationEnabled, setLocationEnabled] = useState(userProfile.locationEnabled);

  // Contact form
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cRel, setCRel] = useState('Family');

  // Medical Info form
  const [bloodGroup, setBloodGroup] = useState(userProfile.medicalInfo.bloodGroup);
  const [allergies, setAllergies] = useState(userProfile.medicalInfo.allergies);
  const [medication, setMedication] = useState(userProfile.medicalInfo.medication);
  const [notes, setNotes] = useState(userProfile.medicalInfo.notes);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddContact = () => {
    if (cName.trim() && cPhone.trim()) {
      addEmergencyContact({
        name: cName,
        phone: cPhone,
        relationship: cRel,
        isPrimary: userProfile.emergencyContacts.length === 0,
      });
      setCName('');
      setCPhone('');
    }
  };

  const handleSave = () => {
    updateProfile({
      name,
      phone,
      locationEnabled,
      medicalInfo: {
        bloodGroup,
        allergies,
        medication,
        notes,
      },
    });
    setSavedSuccess(true);
    setTimeout(() => {
      navigate('home');
    }, 1000);
  };

  return (
    <div className="p-4 space-y-6 bg-[#F8FAFC] pb-24 text-slate-900">
      <div className="bg-[#102A43] text-white p-5 rounded-3xl shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">{t('profileSetupTitle', language)}</h2>
          <p className="text-xs text-teal-200 mt-0.5">
            {language === 'ta'
              ? 'உங்கள் அவசர பாதுகாப்பு மற்றும் சட்ட உதவிகளுக்கான சுயவிவரம்.'
              : 'Setup emergency profile and contact preferences.'}
          </p>
        </div>
        <User className="w-8 h-8 text-teal-300" />
      </div>

      {/* User Info Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-[#102A43] flex items-center gap-2">
          <User className="w-4 h-4 text-[#0F766E]" />
          <span>{t('profileTitle', language)}</span>
        </h3>

        <div className="space-y-3 text-xs">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">{t('fullName', language)}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0F766E] outline-none font-medium"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-600 block mb-1">{t('email', language)}</label>
            <input
              type="email"
              value={userProfile.email}
              disabled
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 font-medium cursor-not-allowed"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-600 block mb-1">{t('phone', language)}</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0F766E] outline-none font-medium"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              {t('locationPermission', language)}
            </span>
            <input
              type="checkbox"
              checked={locationEnabled}
              onChange={(e) => setLocationEnabled(e.target.checked)}
              className="w-5 h-5 accent-[#0F766E] rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Emergency Contacts Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-[#102A43] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-red-600" />
          <span>{t('emergencyContacts', language)}</span>
        </h3>

        <div className="space-y-2">
          {userProfile.emergencyContacts.map((c) => (
            <div
              key={c.id}
              className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-slate-900">{c.name}</p>
                <p className="text-slate-500">{c.phone} • {c.relationship}</p>
              </div>
              <button
                onClick={() => deleteEmergencyContact(c.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Contact Form */}
        <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
          <input
            type="text"
            placeholder="Contact Name (e.g. Spouse / Brother)"
            value={cName}
            onChange={(e) => setCName(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200"
          />
          <div className="flex gap-2">
            <input
              type="tel"
              placeholder="+91 Phone Number"
              value={cPhone}
              onChange={(e) => setCPhone(e.target.value)}
              className="flex-1 p-2.5 rounded-xl border border-slate-200"
            />
            <button
              onClick={handleAddContact}
              className="px-4 py-2.5 bg-[#0F766E] text-white font-bold rounded-xl flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              {t('addContact', language)}
            </button>
          </div>
        </div>
      </div>

      {/* Optional Medical Info Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-[#102A43] flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-500" />
          <span>{t('medicalInfoOptional', language)}</span>
        </h3>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">{t('bloodGroup', language)}</label>
            <input
              type="text"
              placeholder="e.g. O+"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">{t('allergies', language)}</label>
            <input
              type="text"
              placeholder="e.g. Penicillin"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>
        </div>

        <div className="text-xs space-y-2">
          <input
            type="text"
            placeholder="Important Medication"
            value={medication}
            onChange={(e) => setMedication(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200"
          />
          <textarea
            placeholder="Medical Notes / Emergency Instructions"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 h-20 resize-none"
          />
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full py-4 bg-[#102A43] hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-98"
      >
        {savedSuccess ? (
          <>
            <Check className="w-5 h-5 text-emerald-400" />
            <span>Profile Saved!</span>
          </>
        ) : (
          <>
            <Save className="w-5 h-5" />
            <span>{t('saveProfile', language)}</span>
          </>
        )}
      </button>
    </div>
  );
};
