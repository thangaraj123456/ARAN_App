import React, { useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, AlertTriangle, CheckCircle, ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';
import { DocumentAnalysisResult } from '../types';

export const DocAnalysisScreen: React.FC = () => {
  const { language, navigate, addChatMessage, toggleBookmark } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<DocumentAnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      analyzeFile(selected);
    }
  };

  const analyzeFile = async (f: File) => {
    setAnalyzing(true);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;

      try {
        const res = await fetch('/api/analyze-doc', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileData: base64,
            fileName: f.name,
            fileType: f.type.includes('pdf') ? 'pdf' : 'image',
            language,
          }),
        });

        const data = await res.json();
        if (data.data) {
          setResult(data.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setAnalyzing(false);
      }
    };

    reader.readAsDataURL(f);
  };

  const handleAskAboutDoc = () => {
    if (result) {
      addChatMessage(
        `Regarding uploaded document (${result.fileName}): ${result.summary}`,
        'user'
      );
      navigate('chat');
    }
  };

  return (
    <div className="p-4 space-y-5 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Header */}
      <div className="bg-[#102A43] text-white p-5 rounded-3xl shadow-md space-y-1">
        <h2 className="text-lg font-bold">{t('docAnalysisTitle', language)}</h2>
        <p className="text-xs text-teal-200">{t('docAnalysisDesc', language)}</p>
      </div>

      {/* Upload Zone */}
      <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-slate-300 hover:border-[#0F766E] text-center space-y-3 transition-colors relative cursor-pointer">
        <input
          type="file"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center">
          <UploadCloud className="w-8 h-8" />
        </div>

        <div>
          <p className="text-xs font-bold text-slate-900">{t('dropFilesHere', language)}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">{t('supportedFormats', language)}</p>
        </div>

        {file && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-xs font-semibold text-slate-700">
            <FileText className="w-4 h-4 text-emerald-600" />
            <span className="truncate max-w-xs">{file.name}</span>
          </div>
        )}
      </div>

      {/* Analyzing Spinner */}
      {analyzing && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shadow-sm">
          <RefreshCw className="w-8 h-8 text-[#0F766E] animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-800">{t('analyzingDoc', language)}</p>
        </div>
      )}

      {/* Results view */}
      {result && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-[#102A43] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
              Analysis Result
            </span>
            <span className="text-[10px] text-slate-400">{result.dateAnalyzed}</span>
          </div>

          {/* Document Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Summary
            </h4>
            <p className="text-xs font-semibold text-slate-800 leading-relaxed">
              {language === 'ta' ? result.summaryTa || result.summary : result.summary}
            </p>
          </div>

          {/* Extracted Info */}
          <div className="bg-slate-50 p-3 rounded-2xl space-y-1 text-xs">
            <h4 className="font-bold text-slate-700 mb-1">{t('extractedInfo', language)}</h4>
            <ul className="space-y-1">
              {(language === 'ta' ? result.extractedInfoTa || result.extractedInfo : result.extractedInfo)?.map(
                (info, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-slate-800">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{info}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Risks & Deadlines */}
          {result.risksAndDeadlines && result.risksAndDeadlines.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-xs space-y-1">
              <h4 className="font-bold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                {t('risksAndDeadlines', language)}
              </h4>
              <ul className="list-disc list-inside text-amber-950 font-medium">
                {(language === 'ta' ? result.risksAndDeadlinesTa || result.risksAndDeadlines : result.risksAndDeadlines).map(
                  (risk, idx) => (
                    <li key={idx}>{risk}</li>
                  )
                )}
              </ul>
            </div>
          )}

          {/* Recommended Next Steps */}
          <div className="bg-teal-50 border border-teal-100 p-3 rounded-2xl text-xs space-y-1">
            <h4 className="font-bold text-[#0F766E]">
              {t('recommendedNextSteps', language)}
            </h4>
            <ol className="list-decimal list-inside text-slate-800 font-medium space-y-1">
              {(language === 'ta' ? result.whatToDoTa || result.whatToDo : result.whatToDo)?.map(
                (action, idx) => (
                  <li key={idx}>{action}</li>
                )
              )}
            </ol>
          </div>

          {/* Ask ARAN about doc button */}
          <button
            onClick={handleAskAboutDoc}
            className="w-full py-3 bg-[#102A43] hover:bg-slate-800 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow"
          >
            <span>Ask ARAN AI follow-up question</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
