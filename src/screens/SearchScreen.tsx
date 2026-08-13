import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';
import { VERIFIED_LEGAL_DATABASE, searchVerifiedDatabase } from '../data/legalDatabase';
import { ExpandableLegalCard } from '../components/ExpandableLegalCard';

export const SearchScreen: React.FC = () => {
  const { language, navigate } = useApp();
  const [query, setQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const rawResults = searchVerifiedDatabase(query);
  const filteredResults =
    selectedCategory === 'all'
      ? rawResults
      : rawResults.filter((r) => r.category === selectedCategory);

  const categories = [
    { id: 'all', label: language === 'ta' ? 'அனைத்தும்' : 'All Laws' },
    { id: 'traffic', label: t('catTraffic', language) },
    { id: 'criminal', label: t('catCriminal', language) },
    { id: 'women_safety', label: t('catWomen', language) },
    { id: 'cyber_crime', label: t('catCyber', language) },
    { id: 'consumer', label: t('catConsumer', language) },
    { id: 'child_protection', label: t('catChild', language) },
  ];

  return (
    <div className="p-4 space-y-4 bg-[#F8FAFC] pb-24 text-slate-900">
      {/* Header */}
      <div className="bg-[#102A43] text-white p-4 rounded-3xl shadow-md">
        <h2 className="text-lg font-bold mb-1">{t('searchLaws', language)}</h2>
        <p className="text-xs text-teal-200 mb-3">
          {language === 'ta'
            ? 'இயற்கையான மொழியில் உங்கள் கேள்வியைக் கேளுங்கள் (எ.கா: ஹெல்மெட் அபராதம்)'
            : 'Search by section number, act name, or natural question.'}
        </p>

        {/* Search Input Bar */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder', language)}
            className="w-full py-3.5 pl-10 pr-4 bg-white text-slate-900 rounded-2xl text-xs font-semibold focus:outline-none shadow-inner"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-[#0F766E] text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 font-bold px-1">
          <span>{t('searchResults', language)} ({filteredResults.length})</span>
          <span className="flex items-center gap-1 text-[#0F766E]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Sources
          </span>
        </div>

        {filteredResults.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs font-medium space-y-2">
            <p>{t('noResults', language)}</p>
            <button
              onClick={() => navigate('chat')}
              className="text-xs font-bold text-[#0F766E] hover:underline inline-flex items-center gap-1 pt-2"
            >
              <span>Ask ARAN AI Assistant directly</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          filteredResults.map((law) => (
            <div key={law.id}>
              <ExpandableLegalCard data={law} />
              <button
                onClick={() => navigate('law_details', { lawId: law.id })}
                className="w-full text-right text-xs font-bold text-[#0F766E] hover:underline pr-2 pb-2"
              >
                View Full Official Legal Text →
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
