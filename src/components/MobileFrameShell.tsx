import React from 'react';
import { useApp } from '../context/AppContext';
import { Wifi, Battery, Signal } from 'lucide-react';

export const MobileFrameShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobileFrame } = useApp();

  if (!isMobileFrame) {
    return <div className="min-h-screen bg-[#F8FAFC] text-slate-900">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-900 py-4 px-2 flex flex-col items-center justify-center font-sans">
      {/* Android Device Mockup */}
      <div className="w-full max-w-[420px] bg-slate-950 rounded-[44px] p-3 shadow-2xl border-4 border-slate-800 relative flex flex-col h-[880px] max-h-[95vh] overflow-hidden">
        {/* Device Camera Punch Hole */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-50 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
        </div>

        {/* Android Status Bar */}
        <div className="bg-[#102A43] text-white px-6 pt-3 pb-1 flex items-center justify-between text-[11px] font-semibold z-40 select-none rounded-t-[32px]">
          <span>09:41</span>
          <div className="flex items-center space-x-1.5 opacity-90">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Device Screen Canvas */}
        <div className="flex-1 bg-[#F8FAFC] overflow-y-auto relative flex flex-col scrollbar-thin scrollbar-thumb-slate-300">
          {children}
        </div>

        {/* Android Gesture Navigation Bar */}
        <div className="bg-white py-1.5 flex justify-center items-center z-40 rounded-b-[32px] border-t border-slate-100">
          <div className="w-32 h-1 bg-slate-400 rounded-full" />
        </div>
      </div>
    </div>
  );
};
