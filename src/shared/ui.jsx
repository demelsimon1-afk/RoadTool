import React, { useState } from 'react';
import { Box, ChevronLeft, User, Car, Eye, EyeOff, Sun, Moon, Home } from 'lucide-react';
import { ThemeContext } from './contexts';
import { useTatbestaende, lookupTbnr } from './bkatLoader';

export const TrafficSign = ({ value, selected, onClick }) => {
    if (value === 'VB') {
        return (
            <button 
                onClick={onClick}
                title="Verkehrsberuhigter Bereich (intern 10 km/h)"
                className={`traffic-sign relative flex items-center justify-center w-12 h-12 rounded-lg bg-blue-600 border-2 border-white shadow-md transition-all duration-200 ${selected ? 'scale-110 ring-2 ring-blue-300 z-10' : 'scale-100 opacity-80 hover:opacity-100 hover:scale-105'}`}
            >
                <div className="relative w-full h-full">
                    <Home className="w-[18px] h-[18px] text-white absolute top-0.5 left-0.5" strokeWidth={2.5} />
                    <User className="w-3.5 h-3.5 text-white absolute top-1.5 right-1" strokeWidth={2.5} />
                    <Car className="w-[18px] h-[18px] text-white absolute bottom-1 right-0.5" strokeWidth={2.5} />
                    <div className="w-2.5 h-2.5 bg-white rounded-full absolute bottom-1.5 left-1.5 flex items-center justify-center">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                    </div>
                </div>
            </button>
        );
    }
    
    return (
        <button 
            onClick={onClick}
            className={`traffic-sign relative flex items-center justify-center w-12 h-12 rounded-full border-4 bg-white shadow-md transition-all duration-200 ${selected ? 'border-red-600 scale-110 ring-2 ring-red-200 z-10' : 'border-red-600/80 scale-100 opacity-70 hover:opacity-100 hover:scale-105'}`}
        >
            <span className="font-black text-slate-900 text-sm tracking-tighter">{value}</span>
        </button>
    );
};

export const HeaderLogo = ({ compact = false }) => {
  const { isDarkMode, toggleDarkMode } = React.useContext(ThemeContext);
  return (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'} shrink-0 no-print`}>
        <button 
            onClick={toggleDarkMode}
            className={`${compact ? 'p-1' : 'p-1.5'} rounded-full bg-white/20 hover:bg-white/30 transition-colors border border-white/10 shadow-sm`}
            title="Nachtmodus"
        >
            {isDarkMode ? <Sun className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-yellow-300`} /> : <Moon className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-white`} />}
        </button>
        <span className={`${compact ? 'text-xs px-2 py-0.5' : 'text-base px-3 py-1'} font-black text-white/85 bg-white/10 tracking-wider italic select-none border border-white/35 rounded-md backdrop-blur-sm shadow-sm`}>
            Demel
        </span>
    </div>
  );
};

// Einheitlicher Zurück-Button für die Kopfzeile aller Module
export const HeaderBackButton = ({ onClick, title = "Zurück" }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    className="p-2 -ml-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition-all border border-white/15 flex items-center justify-center shrink-0 shadow-sm"
  >
    <ChevronLeft className="w-5 h-5 text-white" />
  </button>
);

export const AppVersionFooter = () => (
    <div className="text-center text-[10px] text-slate-300 font-mono py-2 select-none no-print">
        Version 4.3
    </div>
);

export const FormulaFraction = ({ numerator, denominator, label, equals, className = "" }) => (
  <div className={`flex items-center justify-center gap-2 font-mono text-sm ${className}`}>
    {label && <span className="font-bold mr-1">{label}</span>}
    {equals && <span className="mr-1">{equals}</span>}
    <div className="flex flex-col items-center text-center">
      <div className="border-b border-slate-400 pb-1 px-1 whitespace-nowrap">{numerator}</div>
      <div className="pt-1 px-1 whitespace-nowrap">{denominator}</div>
    </div>
  </div>
);

export const CalculationToggle = ({ children, label = "Rechenweg anzeigen", forceOpen = false }) => {
    const [isOpen, setIsOpen] = useState(forceOpen);
    return (
        <div className="mt-4">
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 hover:text-indigo-600 transition-colors mx-auto no-print"
            >
                {isOpen ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {label}
            </button>
            {isOpen && <div className="animate-in fade-in slide-in-from-top-2 duration-300">{children}</div>}
        </div>
    );
};

export const InputWithIcon = ({ icon: Icon, label, value, onChange, placeholder = '0', type = 'number' }) => (
    <div>
        {label && (
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1 truncate">
                {label}
            </label>
        )}
        <div className="relative">
            {Icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Icon className="w-4 h-4" />
                </div>
            )}
            <input
                type={type}
                inputMode={type === 'number' ? 'decimal' : undefined}
                step={type === 'number' ? 'any' : undefined}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all`}
            />
        </div>
    </div>
);

// Einheitliches Design für BKat-Einträge & Tatbestände (lädt Bußgeld & Punkte automatisch aus Tatbestaende.json)
export const BkatRow = ({ title, fines }) => {
    // Nur wenn mindestens eine echte 6-stellige BKat-TBNR angezeigt wird, Tatbestaende.json bei Bedarf nachladen
    const hasStandardBkat = fines.some((fine) => {
        if (fine.overrideCost) return false;
        const clean = String(fine.tbnr ?? '').trim();
        return /^\d{6}$/.test(clean) && clean !== '000000';
    });
    const { isLoading } = useTatbestaende(hasStandardBkat);

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-b border-slate-200/60 last:border-0 gap-2">
            <span className="text-xs font-bold text-slate-700 leading-tight flex-1">{title}</span>
            <div className="flex flex-row flex-wrap gap-1.5 shrink-0">
                {fines.map((fine, idx) => {
                    const resolved = !fine.overrideCost
                        ? lookupTbnr(fine.tbnr, {
                            fallbackCost: isLoading ? 'lädt...' : (fine.cost ?? '—'),
                            fallbackPoints: fine.points ?? '',
                            zeroPointsLabel: '',
                            pointsSuffix: 'Pkt.'
                        })
                        : { cost: fine.cost ?? '—', points: fine.points ?? '' };

                    const displayCost = resolved.cost;
                    const displayPoints = resolved.points;

                    return (
                        <div key={idx} className="flex flex-col bg-white border border-slate-200 text-slate-600 rounded shadow-sm overflow-hidden">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono px-2 py-1">
                                {fine.role && <span className="font-bold text-slate-400 uppercase">{fine.role}</span>}
                                <span>{fine.tbnr}</span>
                                <span>- <strong className={`${displayCost === 'Straftat' ? 'text-purple-600' : 'text-red-600'}`}>{displayCost}</strong></span>
                                {displayPoints && displayPoints !== '' && displayPoints !== '-' && displayPoints !== '0' && (
                                    <span className="text-[9px] font-bold text-amber-500 uppercase ml-0.5">{displayPoints}</span>
                                )}
                            </div>
                            {fine.note && (
                                <div className="bg-slate-50 px-2 py-1 text-[9px] text-slate-500 border-t border-slate-100 leading-tight max-w-[200px] whitespace-normal">
                                    {fine.note}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// Kompakte Inline-Box für einzelne BKat-Hinweise in der Wissensdatenbank
export const BkatInlineBox = ({ tbnr, title, className = '' }) => {
    const cleanTbnr = String(tbnr ?? '').trim();
    const isStandardBkat = /^\d{6}$/.test(cleanTbnr) && cleanTbnr !== '000000';
    const { isLoading } = useTatbestaende(isStandardBkat);

    const resolved = lookupTbnr(tbnr, {
        fallbackCost: isLoading ? 'lädt...' : '—',
        fallbackPoints: '',
        zeroPointsLabel: '',
        pointsSuffix: 'Pkt.'
    });
    const details = [resolved.cost, resolved.points].filter(Boolean).join(', ');
    return (
        <div className={`bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800 ${className}`}>
            <span className="font-bold">TBNR {tbnr}:</span> {title} ({details})
        </div>
    );
};
