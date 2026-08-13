import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Plus, Trash2, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const EmergencyContactsScreen: React.FC = () => {
  const { userProfile, addEmergencyContact, deleteEmergencyContact, navigate, language } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Family');

  const handleAdd = () => {
    if (name.trim() && phone.trim()) {
      addEmergencyContact({
        name,
        phone,
        relationship,
        isPrimary: userProfile.emergencyContacts.length === 0,
      });
      setName('');
      setPhone('');
    }
  };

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
          {t('emergencyContacts', language)}
        </h2>
      </div>

      {/* Add New Contact */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-xs">
        <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-[#0F766E]" />
          {t('addContact', language)}
        </h3>

        <input
          type="text"
          placeholder="Contact Name (e.g. Sister / Advocate)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-xl border border-slate-200"
        />

        <div className="grid grid-cols-2 gap-2">
          <input
            type="tel"
            placeholder="+91 Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200"
          />
          <select
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 bg-white"
          >
            <option value="Family">Family</option>
            <option value="Spouse">Spouse</option>
            <option value="Friend">Friend</option>
            <option value="Advocate">Advocate</option>
            <option value="Neighbor">Neighbor</option>
          </select>
        </div>

        <button
          onClick={handleAdd}
          className="w-full py-3 bg-[#0F766E] text-white font-bold rounded-xl shadow"
        >
          {t('addContact', language)}
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {userProfile.emergencyContacts.map((c) => (
          <div
            key={c.id}
            className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between text-xs"
          >
            <div>
              <p className="font-bold text-slate-900 text-sm">{c.name}</p>
              <p className="text-slate-500">{c.phone} • {c.relationship}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`tel:${c.phone}`}
                className="p-2 bg-emerald-100 text-emerald-800 rounded-xl font-bold"
              >
                <PhoneCall className="w-4 h-4" />
              </a>
              <button
                onClick={() => deleteEmergencyContact(c.id)}
                className="p-2 bg-red-50 text-red-600 rounded-xl"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
