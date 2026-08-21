import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

interface DexFloatingButtonProps {
  onClick: () => void;
  active: boolean;
}

export const DexFloatingButton: React.FC<DexFloatingButtonProps> = ({ onClick, active }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        id="btn-dex-floating-assistant"
        onClick={onClick}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 text-slate-950 font-bold text-xs pixel-shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
        title="Open Dex AI Coding Tutor"
      >
        <span className="text-xl group-hover:rotate-12 transition-transform">🧙‍♂️</span>
        <div className="text-left hidden sm:block">
          <div className="font-pixel text-[10px] text-slate-950 font-extrabold leading-none">DEX AI</div>
          <div className="text-[10px] text-slate-900 font-semibold opacity-90">Tutor & Hints</div>
        </div>
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-slate-950" />
        </span>
      </button>
    </div>
  );
};
