import React, { useState } from 'react';
import { BookOpen, ShieldAlert, Scale, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/localization';

export const OnboardingScreen: React.FC = () => {
  const { navigate, language } = useApp();
  const [currentStep, setCurrentStep] = useState<number>(0);

  const slides = [
    {
      title: t('onboarding1Title', language),
      desc: t('onboarding1Desc', language),
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-700',
    },
    {
      title: t('onboarding2Title', language),
      desc: t('onboarding2Desc', language),
      icon: ShieldAlert,
      color: 'from-teal-600 to-emerald-700',
    },
    {
      title: t('onboarding3Title', language),
      desc: t('onboarding3Desc', language),
      icon: Scale,
      color: 'from-amber-600 to-orange-700',
    },
  ];

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('language_selection');
    }
  };

  const currentSlide = slides[currentStep];
  const Icon = currentSlide.icon;

  return (
    <div className="min-h-[85vh] flex flex-col justify-between p-6 bg-white text-slate-900">
      {/* Top Bar */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-bold text-slate-400">
          {currentStep + 1} / {slides.length}
        </span>
        <button
          onClick={() => navigate('language_selection')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800"
        >
          {t('skip', language)}
        </button>
      </div>

      {/* Main Illustration & Text */}
      <div className="my-auto text-center space-y-6 px-2">
        <div
          className={`w-28 h-28 mx-auto rounded-3xl bg-gradient-to-br ${currentSlide.color} text-white flex items-center justify-center shadow-xl ring-8 ring-slate-100 transition-all duration-300 transform scale-105`}
        >
          <Icon className="w-14 h-14" />
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#102A43] leading-snug">
            {currentSlide.title}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
            {currentSlide.desc}
          </p>
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 pt-4">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentStep ? 'w-8 bg-[#0F766E]' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-6 pb-2">
        <button
          onClick={handleNext}
          className="w-full py-3.5 bg-[#102A43] hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-98"
        >
          <span>
            {currentStep === slides.length - 1
              ? t('getStarted', language)
              : t('next', language)}
          </span>
          {currentStep === slides.length - 1 ? (
            <Check className="w-4 h-4" />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
