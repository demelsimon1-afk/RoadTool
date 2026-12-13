import React from 'react';
import { Clock, Heart, Home } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { HeaderLogo, HeaderBackButton, AppVersionFooter } from '../shared/ui';

// --- DONATE VIEW (NEU) ---
function DonateView({ onBack }) {
  const dateTime = useDateTime();

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      <div className="bg-pink-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-pink-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Heart className="w-5 h-5 shrink-0" /><span className="truncate">Spenden</span></h1>
            <p className="text-pink-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>
      <div className="p-4 animate-in fade-in duration-300 pb-24 no-print">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                <Heart className="w-10 h-10 fill-current" />
            </div>
            <h3 className="font-black uppercase tracking-wide text-slate-800 mb-3 text-lg">Unterstützen Sie das Projekt</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Diese Webseite wurde mit viel Herzblut entwickelt und wird kostenlos zur Verfügung gestellt. 
                Wenn Ihnen das Tool im Alltag hilft, würde ich mich riesig über einen kleinen Obolus für die Teekasse freuen!
            </p>
            <a 
                href="https://www.paypal.com/donate/?business=simondemel@gmx.de&currency_code=EUR" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full py-4 bg-[#0070BA] text-white font-bold rounded-xl shadow-lg hover:bg-[#003087] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
                <span className="fill-white"><svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M7.076 21.337l.486-3.08c.133-.84.852-1.464 1.703-1.464h1.725c3.55 0 6.315-1.44 7.15-5.698.417-2.126-.41-4.144-2.85-5.228-2.073-.92-4.947-.64-7.98 1.285l-.57-.027c-.89 0-1.666.626-1.83 1.503L2.83 19.34c-.08.43.25.823.69.823h2.95c.345 0 .64-.236.696-.576l.006-.03z"/></svg></span>
                <span className="text-lg">Spende per PayPal</span>
            </a>
            <p className="text-[11px] text-slate-400 font-medium mt-3 mb-6">Sie werden sicher zu PayPal weitergeleitet.</p>
            
            <div className="pt-5 border-t border-slate-100">
                <p className="text-xs text-slate-500 font-medium mb-2">Alternativ (Manuelle Eingabe bei PayPal):</p>
                <div className="inline-block bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold text-slate-700 select-all cursor-text shadow-sm">
                    simondemel@gmx.de
                </div>
            </div>
        </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}
export default DonateView;
