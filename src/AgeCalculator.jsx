import React, { useState, useEffect } from 'react';
import {
  Clock, Calendar, UserPlus, Home
} from 'lucide-react';
import {
  useDateTime, HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter
} from './shared.jsx';

export default function AgeCalculator({ onBack }) {
    const [birthDate, setBirthDate] = useState('');
    const [ageInfo, setAgeInfo] = useState(null);
    const dateTime = useDateTime();

    useEffect(() => {
        if (!birthDate) { setAgeInfo(null); return; }
        const parts = birthDate.split('-').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) { setAgeInfo(null); return; }
        const [bYear, bMonth, bDay] = parts;
        const birth = new Date(bYear, bMonth - 1, bDay);
        if (isNaN(birth.getTime())) return;
        const today = new Date();
        let years = today.getFullYear() - bYear;
        let months = (today.getMonth() + 1) - bMonth;
        let days = today.getDate() - bDay;
        if (days < 0) { months--; const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0); days += prevMonth.getDate(); }
        if (months < 0) { years--; months += 12; }
        setAgeInfo({ years, months, days, birthDate: birth });
    }, [birthDate]);

    return (
        <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
             <div className="bg-purple-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-purple-900/10 no-print">
                <div className="flex items-center gap-2 min-w-0">
                    {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Calendar className="w-5 h-5 shrink-0" /><span className="truncate">Altersrechner</span></h1>
                        <p className="text-purple-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
                    </div>
                </div>
                <HeaderLogo />
            </div>
            <div className="p-2 space-y-2 mt-4 no-print">
                 <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                     <div className="flex items-center gap-2 mb-2 text-purple-700"><UserPlus className="w-5 h-5" /><span className="text-sm font-black uppercase tracking-wide">Personendaten</span></div>
                     <InputWithIcon icon={Calendar} label="Geburtsdatum" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
                 </div>
                 {ageInfo && (
                     <div className="space-y-3">
                         <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-4 text-center text-white shadow-xl">
                             <p className="text-sm font-bold opacity-70 uppercase tracking-wider mb-1">Berechnetes Alter</p>
                             <div className="text-6xl font-black tracking-tighter">{ageInfo.years} <span className="text-2xl font-medium opacity-80">Jahre</span></div>
                         </div>
                         <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center text-sm font-mono text-slate-600">
                             <span>Detailgenau:</span>
                             <span className="font-bold text-purple-700">{ageInfo.years} Jahre, {ageInfo.months} Monate, {ageInfo.days} Tage</span>
                         </div>
                     </div>
                 )}
                 <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                     <svg viewBox="0 0 240 160" className="w-48 h-32" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lustige Geburtstagstorte mit vielen Kerzen">
                         {/* Konfetti im Hintergrund */}
                         <circle cx="32" cy="30" r="4" fill="#a855f7" />
                         <circle cx="208" cy="34" r="4" fill="#f59e0b" />
                         <rect x="48" y="18" width="8" height="4" rx="2" fill="#ec4899" transform="rotate(-25 48 18)" />
                         <rect x="184" y="22" width="8" height="4" rx="2" fill="#3b82f6" transform="rotate(20 184 22)" />
                         <circle cx="25" cy="72" r="3" fill="#10b981" />
                         <circle cx="216" cy="78" r="3" fill="#ec4899" />

                         {/* Tortenplatte */}
                         <ellipse cx="120" cy="142" rx="76" ry="10" fill="#e2e8f0" />

                         {/* Tortenboden */}
                         <rect x="64" y="84" width="112" height="54" rx="14" fill="#c084fc" />
                         {/* Zuckerguss */}
                         <path d="M64 96 Q78 112 92 96 Q106 112 120 96 Q134 112 148 96 Q162 112 176 96 L176 88 Q176 80 166 80 L74 80 Q64 80 64 88 Z" fill="#fae8ff" />

                         {/* Lustiges Gesicht mit Kulleraugen */}
                         <circle cx="102" cy="113" r="8" fill="#ffffff" />
                         <circle cx="138" cy="113" r="8" fill="#ffffff" />
                         <circle cx="104" cy="111" r="3.5" fill="#1e1b4b" />
                         <circle cx="136" cy="115" r="3.5" fill="#1e1b4b" />
                         {/* Überraschter / grinsender Mund */}
                         <path d="M111 124 Q120 134 129 124" stroke="#1e1b4b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                         {/* Rote Bäckchen */}
                         <ellipse cx="89" cy="120" rx="5" ry="3" fill="#f472b6" opacity="0.7" />
                         <ellipse cx="151" cy="120" rx="5" ry="3" fill="#f472b6" opacity="0.7" />

                         {/* Zu viele Kerzen */}
                         <rect x="78" y="54" width="7" height="28" rx="3" fill="#fbbf24" />
                         <rect x="96" y="48" width="7" height="34" rx="3" fill="#f472b6" />
                         <rect x="116" y="42" width="8" height="40" rx="3" fill="#60a5fa" />
                         <rect x="137" y="48" width="7" height="34" rx="3" fill="#34d399" />
                         <rect x="155" y="54" width="7" height="28" rx="3" fill="#fb7185" />

                         {/* Flammen */}
                         <path d="M81.5 40 Q87 48 81.5 54 Q76 48 81.5 40 Z" fill="#f97316" />
                         <path d="M99.5 34 Q105 42 99.5 48 Q94 42 99.5 34 Z" fill="#f59e0b" />
                         <path d="M120 26 Q127 36 120 42 Q113 36 120 26 Z" fill="#ef4444" />
                         <path d="M140.5 34 Q146 42 140.5 48 Q135 42 140.5 34 Z" fill="#f59e0b" />
                         <path d="M158.5 40 Q164 48 158.5 54 Q153 48 158.5 40 Z" fill="#f97316" />
                     </svg>
                     <p className="text-xs font-semibold text-slate-500 mt-1">
                         Alter ist nur eine Zahl – aber ab gewissen Kerzenmengen lieber die Feuerwehr vorwarnen!
                     </p>
                 </div>
            </div>
            <AppVersionFooter />
        </div>
    );
}