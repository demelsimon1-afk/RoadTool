import React, { useState, useEffect } from 'react';
import {
  Clock, X, Server, BookOpen, Home, Search, CreditCard, RotateCcw
} from 'lucide-react';
import {
  useDateTime, HeaderLogo, HeaderBackButton, AppVersionFooter,
  FEV_CLASSES, FEV_KEYS, matchesFevKey
} from './shared.jsx';

export default function DriverLicenseModule({ onBack, deepLink }) {
  const [subTab, setSubTab] = useState('keys'); // 'keys', 'classes'
  const [searchQuery, setSearchQuery] = useState('');
  const dateTime = useDateTime();

  // Reagiert auf Direktsprünge aus der globalen Startseiten-Suche
  useEffect(() => {
    if (!deepLink) return;
    if (deepLink.subTab) setSubTab(deepLink.subTab);
    if (typeof deepLink.query === 'string') setSearchQuery(deepLink.query);
  }, [deepLink]);

  const handleSearchChange = (e) => {
    // Erlaubt nur Zahlen und Punkte
    const val = e.target.value.replace(/[^0-9.]/g, '');
    setSearchQuery(val);
  };

  // Setzt die Eingabe im Suchfeld zurück
  const handleReset = () => {
    setSearchQuery('');
  };

  // Gefilterte Keys werden NUR berechnet, wenn auch ein Suchbegriff vorhanden ist
  const filteredKeys = searchQuery 
    ? FEV_KEYS.filter(k => matchesFevKey(k.k, searchQuery))
    : [];

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      <div className="bg-sky-700/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-sky-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><CreditCard className="w-5 h-5 shrink-0" /><span className="truncate">Führerschein</span></h1>
            <p className="text-sky-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" /> {dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>

      <div className="p-2 space-y-2 pb-24 no-print">
        {/* Navigation */}
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-200 mb-2 gap-1 overflow-x-auto custom-scrollbar">
            <button onClick={() => { setSubTab('keys'); setSearchQuery(''); }} className={`flex-1 min-w-[90px] py-2.5 rounded-lg transition-all flex flex-col items-center gap-1 ${subTab === 'keys' ? 'bg-sky-50 text-sky-800 shadow-sm ring-1 ring-sky-200' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                <Search className="w-5 h-5" /><span className="text-[10px] font-bold uppercase tracking-wider">Schlüsselzahlen</span>
            </button>
            <button onClick={() => setSubTab('classes')} className={`flex-1 min-w-[90px] py-2.5 rounded-lg transition-all flex flex-col items-center gap-1 ${subTab === 'classes' ? 'bg-sky-50 text-sky-800 shadow-sm ring-1 ring-sky-200' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                <BookOpen className="w-5 h-5" /><span className="text-[10px] font-bold uppercase tracking-wider">Klassen (§ 6 FeV)</span>
            </button>
        </div>

        {subTab === 'keys' && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 mb-3 sticky top-[80px] z-10">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  inputMode="decimal"
                  placeholder="Suche nach Schlüsselzahl (z. B. 01.01 oder 1.01)..." 
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-600 focus:outline-none placeholder:text-slate-400"
                />
                {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3 p-0.5 rounded-full hover:bg-slate-200 transition-colors"><X className="w-4 h-4 text-slate-500" /></button>}
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              disabled={!searchQuery}
              className={`w-full py-3 px-4 mb-3 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                searchQuery
                  ? 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200 hover:text-slate-800 active:scale-[0.98] shadow-sm cursor-pointer'
                  : 'bg-slate-100/60 border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Werte zurücksetzen</span>
            </button>

            <div className="space-y-2">
              {!searchQuery ? (
                 <div className="text-center p-8 mt-4 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-400 text-sm flex flex-col items-center gap-3">
                     <Server className="w-8 h-8 opacity-40 text-sky-600" />
                     <div className="space-y-1">
                         <p className="text-slate-700 font-bold uppercase tracking-wide text-xs"></p>
                         <p className="text-xs">Bitte geben Sie die zu überprüfende<br/>Schlüsselzahl in das Suchfeld ein.</p>
                     </div>
                 </div>
              ) : filteredKeys.length > 0 ? (
                 filteredKeys.map((item) => (
                   <div key={item.k} className={`bg-white p-4 rounded-xl shadow-sm flex flex-col animate-in fade-in zoom-in-95 duration-200 border-y border-r border-l-4 ${item.o ? 'border-r-red-100 border-y-red-100 border-l-red-600 bg-red-50/20' : 'border-r-slate-200 border-y-slate-200 border-l-slate-700'}`}>
                     <div className="flex items-center gap-3 mb-2 pb-2 border-b border-slate-100 flex-wrap">
                       <span className={`font-mono font-bold text-sm px-2 py-0.5 rounded shadow-sm shrink-0 border ${item.o ? 'bg-red-50 text-red-800 border-red-200' : 'bg-slate-100 text-slate-800 border-slate-300'}`}>{item.k}</span>
                       <span className={`font-bold text-sm tracking-wide ${item.o ? 'text-red-800' : 'text-slate-800'}`}>{item.t}</span>
                       {item.o && (
                         <span className="ml-auto bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm tracking-widest shrink-0">
                           Außer Kraft / Entfallen
                         </span>
                       )}
                     </div>
                     <span className={`text-xs leading-relaxed text-justify ${item.o ? 'text-red-900 font-medium' : 'text-slate-600'}`}>{item.d}</span>
                   </div>
                 ))
              ) : (
                 <div className="text-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-500 text-sm font-medium">Kein Eintrag im Register gefunden.</div>
              )}
            </div>
          </div>
        )}

        {subTab === 'classes' && (
          <div className="animate-in fade-in duration-300 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {FEV_CLASSES.map((cls, idx) => (
              <div key={cls.c} className={`p-4 flex gap-4 ${idx !== FEV_CLASSES.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="w-12 h-12 shrink-0 bg-slate-800 text-white rounded-lg flex items-center justify-center font-black text-lg shadow-sm">
                  {cls.c}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">{cls.t}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed text-justify">{cls.d}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <AppVersionFooter />
    </div>
  );
}
