import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Volume2,
  Copy,
  Bookmark,
  Share2,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Check,
} from 'lucide-react';
import { LegalAnalysis, LegalLaw } from '../types';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

interface ExpandableLegalCardProps {
  data: LegalAnalysis | LegalLaw;
  onExplainMore?: () => void;
  onRecheck?: () => void;
}

export const ExpandableLegalCard: React.FC<ExpandableLegalCardProps> = ({
  data,
  onExplainMore,
  onRecheck,
}) => {
  const { language, toggleBookmark, bookmarks } = useApp();
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Normalize data fields between LegalAnalysis and LegalLaw
  const summary = 'summary' in data ? (language === 'ta' ? data.summaryTa : data.summary) : (language === 'ta' ? data.simpleExplanationTa : data.simpleExplanation);
  const actName = 'relevantLaw' in data ? (language === 'ta' ? data.relevantLawTa : data.relevantLaw) : (language === 'ta' ? data.actNameTa : data.actName);
  const section = 'section' in data ? data.section : data.sectionNumber;
  const crimeType = 'crimeType' in data ? (language === 'ta' ? data.crimeTypeTa : data.crimeType) : (language === 'ta' ? data.crimeTypeTa : data.crimeType);
  const explanation = 'simpleExplanation' in data ? (language === 'ta' ? data.simpleExplanationTa : data.simpleExplanation) : (language === 'ta' ? data.simpleExplanationTa : data.simpleExplanation);
  const punishment = 'punishment' in data ? (language === 'ta' ? data.punishmentTa : data.punishment) : (language === 'ta' ? data.punishmentTa : data.punishment);
  const fine = 'fine' in data ? (language === 'ta' ? data.fineTa : data.fine) : (language === 'ta' ? data.fineTa : data.fine);
  const imprisonment = 'imprisonment' in data ? (language === 'ta' ? data.imprisonmentTa : data.imprisonment) : (language === 'ta' ? data.imprisonmentTa : data.imprisonment);
  const bailInfo = 'bailInfo' in data ? (language === 'ta' ? data.bailInfoTa : data.bailInfo) : (language === 'ta' ? data.bailInfoTa : data.bailInfo);
  const cognizableInfo = 'cognizableInfo' in data ? (language === 'ta' ? data.cognizableInfoTa : data.cognizableInfo) : (language === 'ta' ? data.cognizableInfoTa : data.cognizableInfo);
  const whatToDo = 'whatToDo' in data ? (language === 'ta' ? data.whatToDoTa : data.whatToDo) : (language === 'ta' ? data.whatToDoTa : data.whatToDo);
  const relatedSections = data.relatedSections || [];
  const officialSource = data.officialSource || 'Legislative Department, Ministry of Law and Justice, Govt of India';
  const lastVerified = 'lastVerifiedDate' in data ? data.lastVerifiedDate : '2025-02-01';

  const isBookmarked = bookmarks.some(
    (b) => b.title === section || b.subtitle === summary.slice(0, 30)
  );

  const handleCopy = () => {
    const textToCopy = `${actName} - ${section}\nSummary: ${summary}\nExplanation: ${explanation}\nPunishment: ${punishment}\nFine: ${fine}\nWhat To Do: ${whatToDo.join(', ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeech = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const textToRead = `${actName}, ${section}. ${explanation}. ${t('whatShouldIDo', language)}: ${whatToDo.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleBookmark = () => {
    toggleBookmark({
      type: 'law',
      title: `${actName} ${section}`,
      titleTa: `${actName} ${section}`,
      subtitle: summary,
      subtitleTa: summary,
      details: data,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all my-3">
      {/* Header Banner */}
      <div className="bg-[#102A43] text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#0F766E]" />
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-300 block">
              {actName}
            </span>
            <h3 className="text-lg font-bold text-white">{section}</h3>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-full hover:bg-slate-800/60 transition-colors text-slate-300"
          aria-label="Toggle details"
        >
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Summary Row */}
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <p className="text-sm font-semibold text-slate-800 leading-relaxed">{summary}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            {crimeType}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            bailInfo.toLowerCase().includes('non-bailable') ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
          }`}>
            {bailInfo}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {cognizableInfo}
          </span>
        </div>
      </div>

      {/* Expandable Body */}
      {isExpanded && (
        <div className="p-4 space-y-4 text-sm text-slate-700">
          {/* Simple Explanation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              {t('simpleExplanation', language)}
            </h4>
            <p className="text-slate-800 leading-relaxed">{explanation}</p>
          </div>

          {/* Punishment & Fine Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-100/70 p-3 rounded-xl">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">{t('punishment', language)}</span>
              <span className="font-bold text-slate-900">{punishment}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block">{t('fine', language)}</span>
              <span className="font-bold text-emerald-700">{fine}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block">{t('imprisonment', language)}</span>
              <span className="font-medium text-slate-800">{imprisonment}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block">{t('bailInfo', language)}</span>
              <span className="font-medium text-slate-800">{bailInfo}</span>
            </div>
          </div>

          {/* What Should I Do? */}
          {whatToDo && whatToDo.length > 0 && (
            <div className="bg-teal-50/70 border border-teal-100 p-3.5 rounded-xl">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5 mb-2">
                <FileText className="w-4 h-4" />
                {t('whatShouldIDo', language)}
              </h4>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-800">
                {whatToDo.map((step, idx) => (
                  <li key={idx} className="leading-snug">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Related Sections & Official Source */}
          <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 space-y-1">
            {relatedSections.length > 0 && (
              <p>
                <span className="font-semibold">{t('relatedLaws', language)}:</span>{' '}
                {relatedSections.join(', ')}
              </p>
            )}
            <div className="flex items-center justify-between text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <ExternalLink className="w-3.5 h-3.5" /> {officialSource}
              </span>
              <span className="text-slate-400">Verified: {lastVerified}</span>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="p-2.5 bg-amber-50 rounded-lg text-amber-900 text-xs flex gap-2 items-start">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-tight">{t('disclaimer', language)}</p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1">
              <button
                onClick={handleSpeech}
                className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  isSpeaking ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                {t('listen', language)}
              </button>

              <button
                onClick={handleCopy}
                className="p-2 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                {copied ? t('copiedMsg', language) : t('copy', language)}
              </button>

              <button
                onClick={handleBookmark}
                className={`p-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isBookmarked ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-600 text-amber-600' : ''}`} />
                {t('bookmark', language)}
              </button>
            </div>

            {onExplainMore && (
              <button
                onClick={onExplainMore}
                className="text-xs font-bold text-[#0F766E] hover:underline flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {t('explainMore', language)}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
