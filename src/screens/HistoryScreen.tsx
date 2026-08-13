import React from 'react';
import { History, Trash2, ArrowLeft, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const HistoryScreen: React.FC = () => {
  const { history, deleteHistoryItem, deleteAllHistory, navigate, language } = useApp();

  return (
    <div className="p-4 space-y-4 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('home')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('navHome', language)}</span>
        </button>

        <h2 className="text-base font-bold text-[#102A43]">
          {t('historyTitle', language)}
        </h2>

        {history.length > 0 && (
          <button
            onClick={deleteAllHistory}
            className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t('deleteAll', language)}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs font-medium space-y-2">
          <History className="w-10 h-10 mx-auto text-slate-300" />
          <p>{t('noHistory', language)}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#102A43] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#0F766E]" />
                  "{item.query}"
                </span>
                <button
                  onClick={() => deleteHistoryItem(item.id)}
                  className="p-1 text-slate-400 hover:text-red-600 rounded-lg"
                  title="Delete record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl">
                {item.answerSummary}
              </p>

              <div className="text-[10px] text-slate-400 text-right">
                {item.date}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
