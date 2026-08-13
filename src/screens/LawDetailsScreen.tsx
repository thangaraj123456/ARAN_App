import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Volume2, Bookmark, Copy, Share2, ShieldCheck, ExternalLink, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { findLawById } from '../data/legalDatabase';
import { t } from '../data/localization';

export const LawDetailsScreen: React.FC = () => {
  const { selectedLawId, navigate, language, toggleBookmark, bookmarks } = useApp();
  const [activeTab, setActiveTab] = useState<'simple' | 'official'>('simple');
  const [copied, setCopied] = useState<boolean>(false);

  const law = selectedLawId ? findLawById(selectedLawId) : undefined;

  if (!law) {
    return (
      <div className="p-6 text-center space-y-4">
        <p className="text-sm font-semibold text-slate-600">Law record not found.</p>
        <button
          onClick={() => navigate('search')}
          className="px-4 py-2 bg-[#102A43] text-white text-xs font-bold rounded-xl"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const actName = language === 'ta' ? law.actNameTa : law.actName;
  const sectionTitle = language === 'ta' ? law.sectionTitleTa : law.sectionTitle;
  const simpleExplanation = language === 'ta' ? law.simpleExplanationTa : law.simpleExplanation;
  const officialText = language === 'ta' ? law.officialTextTa : law.officialText;
  const crimeType = language === 'ta' ? law.crimeTypeTa : law.crimeType;
  const punishment = language === 'ta' ? law.punishmentTa : law.punishment;
  const fine = language === 'ta' ? law.fineTa : law.fine;
  const imprisonment = language === 'ta' ? law.imprisonmentTa : law.imprisonment;
  const bailInfo = language === 'ta' ? law.bailInfoTa : law.bailInfo;
  const cognizableInfo = language === 'ta' ? law.cognizableInfoTa : law.cognizableInfo;
  const whatToDo = language === 'ta' ? law.whatToDoTa : law.whatToDo;

  const isBookmarked = bookmarks.some((b) => b.title.includes(law.sectionNumber));

  const handleCopy = () => {
    navigator.clipboard.writeText(`${actName} ${law.sectionNumber}\n${sectionTitle}\n${simpleExplanation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 space-y-4 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('search')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('searchLaws', language)}</span>
        </button>

        <button
          onClick={() =>
            toggleBookmark({
              type: 'law',
              title: `${law.actName} ${law.sectionNumber}`,
              titleTa: `${law.actNameTa} ${law.sectionNumber}`,
              subtitle: law.sectionTitle,
              subtitleTa: law.sectionTitleTa,
              details: law,
            })
          }
          className={`p-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
            isBookmarked ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-600' : ''}`} />
          <span>{t('bookmark', language)}</span>
        </button>
      </div>

      {/* Main Law Banner */}
      <div className="bg-[#102A43] text-white p-5 rounded-3xl shadow-lg space-y-2">
        <span className="text-xs font-semibold text-teal-300 uppercase tracking-wider block">
          {actName}
        </span>
        <h2 className="text-xl font-bold">{law.sectionNumber}: {sectionTitle}</h2>
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
            {crimeType}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900">
            {bailInfo}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-900">
            {cognizableInfo}
          </span>
        </div>
      </div>

      {/* Toggle View Tabs (Simple Explanation vs Official Legal Text) */}
      <div className="flex bg-slate-200 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab('simple')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'simple' ? 'bg-white text-[#102A43] shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t('simpleExplanationTab', language)}
        </button>
        <button
          onClick={() => setActiveTab('official')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'official' ? 'bg-white text-[#102A43] shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t('officialLegalText', language)}
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        {activeTab === 'simple' ? (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('simpleExplanation', language)}
            </h3>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {simpleExplanation}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('officialLegalText', language)}
            </h3>
            <p className="text-xs font-mono text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed italic">
              "{officialText}"
            </p>
          </div>
        )}

        {/* Legal Penalties Grid */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl text-xs border border-slate-200">
          <div>
            <span className="text-slate-500 font-semibold block">{t('punishment', language)}</span>
            <span className="font-bold text-slate-900">{punishment}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block">{t('fine', language)}</span>
            <span className="font-bold text-emerald-700">{fine}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block">{t('imprisonment', language)}</span>
            <span className="font-medium text-slate-800">{imprisonment}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block">{t('bailInfo', language)}</span>
            <span className="font-medium text-slate-800">{bailInfo}</span>
          </div>
        </div>

        {/* Lawful Action Steps */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
            {t('whatShouldIDo', language)}
          </h4>
          <ul className="list-disc list-inside text-xs text-slate-800 space-y-1">
            {whatToDo.map((step, idx) => (
              <li key={idx} className="leading-snug">{step}</li>
            ))}
          </ul>
        </div>

        {/* Source info */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <ExternalLink className="w-3.5 h-3.5" />
            {law.officialSource}
          </span>
          <span>Verified: {law.lastVerifiedDate}</span>
        </div>
      </div>
    </div>
  );
};
