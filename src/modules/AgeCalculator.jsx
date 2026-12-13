import React, { useState, useEffect } from 'react';
import { Clock, Calendar, UserPlus, Home } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { HeaderLogo, HeaderBackButton, AppVersionFooter, InputWithIcon } from '../shared/ui';

function AgeCalculator({ onBack }) {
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
            </div>
            <AppVersionFooter />
        </div>
    );
}
export default AgeCalculator;
