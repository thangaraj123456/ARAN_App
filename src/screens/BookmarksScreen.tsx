import React from 'react';
import { Bookmark, Trash2, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';
import { ExpandableLegalCard } from '../components/ExpandableLegalCard';

export const BookmarksScreen: React.FC = () => {
  const { bookmarks, deleteBookmark, navigate, language } = useApp();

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
          {t('bookmarksTitle', language)}
        </h2>
      </div>

      {bookmarks.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs font-medium space-y-2">
          <Bookmark className="w-10 h-10 mx-auto text-slate-300" />
          <p>{t('noBookmarks', language)}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map((item) => (
            <div key={item.id} className="relative group">
              <div className="flex justify-between items-center px-2 py-1 text-[11px] text-slate-400 font-semibold">
                <span>{language === 'ta' ? item.titleTa : item.title}</span>
                <button
                  onClick={() => deleteBookmark(item.id)}
                  className="text-red-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>

              {item.details ? (
                <ExpandableLegalCard data={item.details as any} />
              ) : (
                <div className="p-4 bg-white rounded-2xl border border-slate-200 text-xs">
                  <p className="font-bold text-slate-900">{language === 'ta' ? item.titleTa : item.title}</p>
                  <p className="text-slate-600 mt-1">{language === 'ta' ? item.subtitleTa : item.subtitle}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
