import React, { useState } from 'react';
import { ArrowLeft, Heart, Save, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const MedicalInfoScreen: React.FC = () => {
  const { userProfile, updateProfile, navigate, language } = useApp();

  const [bloodGroup, setBloodGroup] = useState(userProfile.medicalInfo.bloodGroup);
  const [allergies, setAllergies] = useState(userProfile.medicalInfo.allergies);
  const [medication, setMedication] = useState(userProfile.medicalInfo.medication);
  const [notes, setNotes] = useState(userProfile.medicalInfo.notes);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateProfile({
      medicalInfo: { bloodGroup, allergies, medication, notes },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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
          {t('medicalInfoOptional', language)}
        </h2>
      </div>

      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs">
        <div>
          <label className="font-bold text-slate-700 block mb-1">{t('bloodGroup', language)}</label>
          <input
            type="text"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200"
            placeholder="e.g. O+"
          />
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">{t('allergies', language)}</label>
          <input
            type="text"
            value={allergies}
            onChange={(e) => setAllergies(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200"
            placeholder="e.g. None / Penicillin"
          />
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">Medication</label>
          <input
            type="text"
            value={medication}
            onChange={(e) => setMedication(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200"
            placeholder="Ongoing treatments or medicines"
          />
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">Emergency Medical Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 h-28 resize-none"
            placeholder="Special instructions for emergency responders..."
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-[#102A43] text-white font-bold rounded-2xl flex items-center justify-center gap-2"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Saved!' : 'Save Medical Info'}</span>
        </button>
      </div>
    </div>
  );
};
