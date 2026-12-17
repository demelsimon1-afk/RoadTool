import React, { useState, useEffect } from 'react';
import {
  AlertTriangle, Info, Truck, Trees, Ruler, Clock, Gavel, User, Calculator, Gauge, Car, Sun, Moon, Home, RotateCcw
} from 'lucide-react';
import {
  useDateTime, useTatbestaende, lookupTbnr, isTatbestaendeAuszugLoaded,
  loadTatbestaendeAuszug, HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

const CarWithTrailerIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 10H8" /> 
        <path d="M2 10H1a1 1 0 0 0-1 1v3" />
        <path d="M8 15H1" />
        <circle cx="3.5" cy="16" r="1.5" />
        <path d="M2 10l1.2-2.4A1 1 0 0 1 4 7h3a1 1 0 0 1 .9.6l.7 1.4" />
        <line x1="9" y1="14" x2="15" y2="14" strokeWidth="1.5" />
        <circle cx="15" cy="14" r="0.5" fill="currentColor" />
        <rect x="15" y="9" width="8" height="6" rx="1" />
        <circle cx="19" cy="16" r="1.5" />
    </svg>
);

const AutobahnIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 22 10 2" />
        <path d="M20 22 14 2" />
        <path d="M6 12h12" />
        <path d="M5 16h14" />
    </svg>
);

const TrafficSign = ({ value, selected, onClick }) => {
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

export default function SpeedCalculator({ onBack }) {
    const [mode, setMode] = useState('laser'); 
    const [location, setLocation] = useState('autobahn'); // NEU: 'igo' (Innerorts), 'ago' (Außerorts) oder 'autobahn' (Autobahn)
    const [vehicleType, setVehicleType] = useState('pkw'); 
    const [allowedSpeed, setAllowedSpeed] = useState('');
    const [measuredSpeedRaw, setMeasuredSpeedRaw] = useState('');
    const [followDistance, setFollowDistance] = useState('');
    const [followGap, setFollowGap] = useState('');
    const [followLighting, setFollowLighting] = useState('day'); // 'day' | 'night'
    const [nightChecks, setNightChecks] = useState({
        lightingConditions: false,
        lightingConditionsText: '',
        distanceIlluminated: false,
        distanceIlluminatedText: '',
        orientationPoints: false,
        orientationPointsText: '',
        contoursVisible: false,
        contoursVisibleText: ''
    });
    const [result, setResult] = useState(null);
    const dateTime = useDateTime();
    const { version: bkatVersion } = useTatbestaende(false);

    const NIGHT_CHECK_ITEMS = [
        {
            key: 'lightingConditions',
            textKey: 'lightingConditionsText',
            title: 'Beleuchtungsverhältnisse konkret dokumentiert',
            hint: 'Wie war die Strecke beleuchtet? (z. B. Straßenlaternen, Tunnel-/Baustellenbeleuchtung, Fremdverkehr)',
            placeholder: 'z. B. durchgehende Straßenbeleuchtung / Baustelle beleuchtet / unbeleuchtete Außerortsstrecke...'
        },
        {
            key: 'distanceIlluminated',
            textKey: 'distanceIlluminatedText',
            title: 'Abstand durch Scheinwerfer / Lichtquellen aufgehellt',
            hint: 'Fahrbahn und Zwischenraum bis zum vorausfahrenden Fahrzeug waren ausgeleuchtet, sodass der Abstand sicher geschätzt werden konnte.',
            placeholder: 'z. B. Abblend-/Fernlicht erreichte das vorausfahrende Fzg., Zwischenraum zusätzlich durch Laternen hell...'
        },
        {
            key: 'orientationPoints',
            textKey: 'orientationPointsText',
            title: 'Orientierungspunkte trotz Dunkelheit erkennbar',
            hint: 'Feste Bezugspunkte am Fahrbahnrand zur Kontrolle des gleichbleibenden Abstands.',
            placeholder: 'z. B. Leitpfosten (50 m), Schutzplanken, Fahrbahnmarkierungen, Lichtmasten...'
        },
        {
            key: 'contoursVisible',
            textKey: 'contoursVisibleText',
            title: 'Fahrzeugumrisse erkennbar (nicht nur Rücklichter)',
            hint: 'Umrisse/Silhouette des vorausfahrenden Fahrzeugs waren deutlich erkennbar.',
            placeholder: 'z. B. gesamtes Heck, Seitenkontur und Reifen im Scheinwerferkegel / Fremdlicht klar erkennbar...'
        }
    ];

    const toggleNightCheck = (key) => {
        setNightChecks((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const updateNightCheckText = (textKey, value) => {
        setNightChecks((prev) => ({ ...prev, [textKey]: value }));
    };

    const allNightChecksComplete =
        nightChecks.lightingConditions &&
        nightChecks.distanceIlluminated &&
        nightChecks.orientationPoints &&
        nightChecks.contoursVisible;

    const hasValuesToReset =
        allowedSpeed !== '' ||
        measuredSpeedRaw !== '' ||
        followDistance !== '' ||
        followGap !== '' ||
        followLighting !== 'day' ||
        Object.values(nightChecks).some(Boolean);

    const handleReset = () => {
        setAllowedSpeed('');
        setMeasuredSpeedRaw('');
        setFollowDistance('');
        setFollowGap('');
        setFollowLighting('day');
        setNightChecks({
            lightingConditions: false,
            lightingConditionsText: '',
            distanceIlluminated: false,
            distanceIlluminatedText: '',
            orientationPoints: false,
            orientationPointsText: '',
            contoursVisible: false,
            contoursVisibleText: ''
        });
        setResult(null);
    };

    // Zuordnung: [maxÜberschreitung, TBNR, Fahrverbot] – Bußgeld & Punkte kommen aus Tatbestaende.json
    const resolveSpeedRule = (exceedance, rules) => {
        const match = rules.find(([max]) => exceedance <= max);
        if (!match) return null;
        const [, id, ban = '-'] = match;
        const resolved = lookupTbnr(id, { fallbackCost: '—', fallbackPoints: '—', zeroPointsLabel: '-', pointsSuffix: '' });
        return { id, cost: resolved.cost, points: resolved.points, ban, missingFromJson: resolved.missingFromJson };
    };

    const getViolation = (exceedance, type, loc, allowedSpeedVal) => {
        if (exceedance <= 0) return null;

        if (loc === 'igo') {
            if (type === 'pkw_trailer') {
                return resolveSpeedRule(exceedance, [
                    [10, '141224'], [15, '141664'], [20, '141665'], [25, '141666'],
                    [30, '141667', '1 M'], [40, '141668', '1 M'], [50, '141669', '2 M'],
                    [60, '141670', '3 M'], [Infinity, '141671', '3 M']
                ]);
            }
            if (allowedSpeedVal === '10') { // Verkehrsberuhigter Bereich
                return resolveSpeedRule(exceedance, [
                    [10, '142130'], [15, '142131'], [20, '142629'], [25, '142630'], [30, '142631'],
                    [40, '142632', '1 M'], [50, '142633', '1 M'], [60, '142634', '2 M'],
                    [70, '142635', '3 M'], [Infinity, '142636', '3 M']
                ]);
            }
            // Normal innerorts
            return resolveSpeedRule(exceedance, [
                [10, '141236'], [15, '141237'], [20, '141711'], [25, '141712'], [30, '141713'],
                [40, '141714', '1 M'], [50, '141715', '1 M'], [60, '141716', '2 M'],
                [70, '141717', '3 M'], [Infinity, '141718', '3 M']
            ]);
        }

        if (type === 'pkw_trailer') {
            if (loc === 'ago') {
                return resolveSpeedRule(exceedance, [
                    [10, '141227'], [15, '141228'], [20, '141677'], [25, '141678'], [30, '141679'],
                    [40, '141680', '1 M'], [50, '141681', '1 M'], [60, '141682', '2 M'],
                    [Infinity, '141683', '3 M']
                ]);
            }
            if (loc === 'autobahn') {
                return resolveSpeedRule(exceedance, [
                    [10, '118160'], [15, '118161'], [20, '118632'], [25, '118633'], [30, '118634'],
                    [40, '118635', '1 M'], [50, '118636', '1 M'], [60, '118637', '2 M'],
                    [Infinity, '118638', '3 M']
                ]);
            }
        }

        // Für PKW (loc ist hier 'ago' oder 'autobahn')
        if (exceedance < 16) return null;
        return resolveSpeedRule(exceedance, [
            [20, '141720'], [25, '141721'], [30, '141722'], [40, '141723'],
            [50, '141724', '1 M'], [60, '141725', '1 M'], [70, '141726', '2 M'],
            [Infinity, '141727', '3 M']
        ]);
    };

    useEffect(() => {
        const measured = parseFloat(measuredSpeedRaw);
        const allowed = parseFloat(allowedSpeed);
        if (!measured || !allowed) { setResult(null); return; }
        let netSpeed = 0, tolerance = 0, formula = '';
        let calcDetails = [];
        if (mode === 'laser') {
            if (measured <= 100) {
                tolerance = 3;
                netSpeed = Math.max(0, measured - tolerance);
                calcDetails.push({ label: 'Bruttowert', value: `${measured} km/h` });
                calcDetails.push({ label: 'Toleranzabzug (pauschal)', value: `- 3 km/h` });
                calcDetails.push({ label: 'Vorwerfbar (Netto)', value: `= ${netSpeed} km/h`, isBold: true });
            } else {
                tolerance = Math.ceil(measured * 0.03);
                netSpeed = Math.max(0, measured - tolerance);
                const tolRaw = (measured * 0.03).toFixed(2).replace('.', ',');
                calcDetails.push({ label: 'Bruttowert', value: `${measured} km/h` });
                calcDetails.push({ label: `Toleranz (3% von ${measured})`, value: `${tolRaw} ➔ - ${tolerance} km/h` });
                calcDetails.push({ label: 'Vorwerfbar (Netto)', value: `= ${netSpeed} km/h`, isBold: true });
            }
            formula = `${measured} - ${tolerance} (Tol.) = ${netSpeed}`;
        } else {
            // 20-%-Sicherheitsabschlag bei ungeeichtem Tacho (OLG Hamm 5 RBs 220/17; OLG Karlsruhe 3 Rb 33 Ss 75/21)
            const tolRaw = measured * 0.20;
            const netRaw = Math.max(0, measured - tolRaw);
            netSpeed = Math.floor(netRaw);
            tolerance = measured - netSpeed;

            calcDetails.push({ label: 'Abgelesener Tacho-Wert', value: `${measured} km/h` });
            calcDetails.push({ label: 'Sicherheitsabschlag (20%)', value: `- ${tolRaw.toFixed(2).replace('.', ',')} km/h` });
            calcDetails.push({ label: 'Vorwerfbar (abgerundet)', value: `= ${netSpeed} km/h`, isBold: true });

            formula = `${measured} - 20% = ${netRaw.toFixed(2).replace('.', ',')} -> ${netSpeed} km/h`;
        }
        const exceedance = Math.max(0, netSpeed - allowed);
        // Nur den kleinen BKat-Auszug nachladen, wenn tatsächlich eine Geschwindigkeitsüberschreitung vorliegt
        if (exceedance > 0 && !isTatbestaendeAuszugLoaded()) {
            loadTatbestaendeAuszug();
        }
        const violation = getViolation(exceedance, vehicleType, location, allowedSpeed);
        
        // Gauge Logik (Für den visuellen Tacho)
        const gaugeMax = allowed * 1.6; // Skala geht bis 160% der erlaubten Geschwindigkeit
        const gaugePercentNet = Math.max(0, Math.min(100, (netSpeed / gaugeMax) * 100));
        const gaugePercentAllowed = Math.max(0, Math.min(100, (allowed / gaugeMax) * 100));
        
        setResult({ netSpeed: Math.round(netSpeed), tolerance: tolerance, exceedance: Math.round(exceedance), violation: violation, formula: formula, gaugePercentNet, gaugePercentAllowed, calcDetails });
    }, [mode, location, allowedSpeed, measuredSpeedRaw, vehicleType, bkatVersion]);

    const locationLabel = location === 'igo' ? 'Innerorts' : location === 'ago' ? 'Außerorts' : 'Autobahn';
    const vehicleLabel = vehicleType === 'pkw' ? 'PKW' : 'LKW / PKW mit Anhänger';
    const allowedLabel = allowedSpeed === '10' && location === 'igo' ? 'Verkehrsberuhigter Bereich (10 km/h)' : `${allowedSpeed || '-'} km/h`;

    return (
        <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
            {/* VERSTECKTER PDF-PROTOKOLL-CONTAINER (NUR FÜR HINTERHERFAHREN) */}
            {mode === 'follow' && result && (
                <div className="print-only print-container">
                    <h1 className="print-title">Nachfahr-Protokoll (Geschwindigkeitsmessung)</h1>
                    <div className="print-meta">Erstellt am: {dateTime}</div>

                    <h2 className="print-section">1. Messdaten &amp; Rahmenbedingungen</h2>
                    <table className="print-table">
                        <tbody>
                            <tr><th>Messort</th><td>{locationLabel}</td></tr>
                            <tr><th>Fahrzeugtyp</th><td>{vehicleLabel}</td></tr>
                            <tr><th>Zulässige Höchstgeschwindigkeit</th><td>{allowedLabel}</td></tr>
                            <tr><th>Abgelesener Tacho-Wert (ungeeicht)</th><td><strong>{measuredSpeedRaw} km/h</strong></td></tr>
                            <tr><th>Nachfahrstrecke (ca.)</th><td>{followDistance ? `${followDistance} m` : 'Nicht angegeben'}</td></tr>
                            <tr><th>Abstand zum Betroffenen</th><td>{followGap ? `${followGap} m` : 'Nicht angegeben'}</td></tr>
                            <tr>
                                <th>Sicht- &amp; Lichtverhältnisse</th>
                                <td><strong>{followLighting === 'day' ? 'Tag / Gute Sichtverhältnisse' : 'Nachtzeit / Dunkelheit'}</strong></td>
                            </tr>
                        </tbody>
                    </table>

                    {followLighting === 'night' && (
                        <>
                            <h2 className="print-section">2. Feststellungen zur Nachtzeit (OLG Hamm, 5 RBs 220/17)</h2>
                            <table className="print-table">
                                <thead>
                                    <tr>
                                        <th>Prüfpunkt</th>
                                        <th>Status</th>
                                        <th>Konkretisierung / Feststellung</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {NIGHT_CHECK_ITEMS.map((item) => {
                                        const isChecked = nightChecks[item.key];
                                        const noteText = (nightChecks[item.textKey] || '').trim();
                                        return (
                                            <tr key={item.key}>
                                                <td><strong>{item.title}</strong></td>
                                                <td className={!isChecked ? 'print-warning' : ''} style={isChecked ? { color: '#16a34a' } : undefined}>
                                                    <strong>{isChecked ? 'Bestätigt' : 'Fehlt'}</strong>
                                                </td>
                                                <td>
                                                    {isChecked
                                                        ? (noteText || 'Ohne ergänzende Freitextangabe')
                                                        : 'Nicht dokumentiert'}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </>
                    )}

                    <h2 className="print-section">{followLighting === 'night' ? '3.' : '2.'} Toleranzberechnung &amp; Ergebnis</h2>
                    <table className="print-table">
                        <tbody>
                            {result.calcDetails.map((step, idx) => (
                                <tr key={idx}>
                                    <th>{step.label}</th>
                                    <td>{step.isBold ? <strong>{step.value}</strong> : step.value}</td>
                                </tr>
                            ))}
                            <tr>
                                <th>Vorwerfbare Überschreitung</th>
                                <td className={result.exceedance > 0 ? 'print-warning' : ''}>
                                    <strong>+{result.exceedance} km/h</strong>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="print-result-box">
                        <div className="print-result-header">Mögliche Rechtsfolgen (BKat)</div>
                        {result.violation ? (
                            <table className="print-table">
                                <tbody>
                                    <tr><th>TBNR</th><td><strong>{result.violation.id}</strong></td></tr>
                                    <tr><th>Regelsatz (Bußgeld)</th><td><strong>{result.violation.cost}</strong></td></tr>
                                    <tr><th>Punkte</th><td>{result.violation.points}</td></tr>
                                    <tr><th>Fahrverbot</th><td>{result.violation.ban}</td></tr>
                                </tbody>
                            </table>
                        ) : (
                            <div>Keine Maßnahmen im hinterlegten Bereich.</div>
                        )}
                    </div>

                    <h2 className="print-section">{followLighting === 'night' ? '4.' : '3.'} Berechnungs- &amp; Rechtsprechungshinweis</h2>
                    <div className="print-result-box">
                        <div><strong>Angewandte Formel:</strong> {result.formula} (pauschaler 20-%-Sicherheitsabschlag bei ungeeichtem Tacho, zugunsten des Betroffenen auf volle km/h abgerundet).</div>
                        <div><strong>Rechtsprechung:</strong> OLG Hamm, Beschl. v. 18.12.2017 – 5 RBs 220/17 (20-%-Abschlag bei guten Sichtverhältnissen; erweiterte Feststellungspflichten zur Nachtzeit) sowie OLG Karlsruhe, Beschl. v. 11.03.2021 – 3 Rb 33 Ss 75/21. Unverbindliche Rechenhilfe.</div>
                    </div>
                </div>
            )}

            <div className="bg-amber-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-amber-900/10 no-print">
                <div className="flex items-center gap-2 min-w-0">
                    {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Gauge className="w-5 h-5 shrink-0" /><span className="truncate">Geschwindigkeitsrechner</span></h1>
                        <p className="text-amber-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
                    </div>
                </div>
                <HeaderLogo />
            </div>

            <div className="p-2 space-y-2 no-print">
                <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
                    <button onClick={() => setMode('laser')} className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${mode === 'laser' ? 'bg-amber-100 text-amber-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Laser</button>
                    <button onClick={() => setMode('follow')} className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${mode === 'follow' ? 'bg-amber-100 text-amber-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Hinterherfahren</button>
                </div>

                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                    <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Ort der Messung</label>
                        <div className="flex gap-2">
                            <button onClick={() => { setLocation('igo'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'igo' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><Home className="w-4 h-4" /><span className="text-[10px] font-bold">Innerorts</span></button>
                            <button onClick={() => { setLocation('ago'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'ago' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><Trees className="w-4 h-4" /><span className="text-[10px] font-bold">Außerorts</span></button>
                            <button onClick={() => { setLocation('autobahn'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'autobahn' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><AutobahnIcon className="w-4 h-4" /><span className="text-[10px] font-bold">Autobahn</span></button>
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Fahrzeugtyp</label>
                        <div className="flex gap-2">
                            <button onClick={() => { setVehicleType('pkw'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${vehicleType === 'pkw' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                                <Car className="w-6 h-6" />
                                <span className="text-[10px] font-bold">PKW</span>
                            </button>
                            <button onClick={() => { setVehicleType('pkw_trailer'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${vehicleType === 'pkw_trailer' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                                <div className="flex items-center gap-1.5 h-8">
                                    <Truck className="w-6 h-6" />
                                    <span className="text-slate-300 text-[10px] font-black">/</span>
                                    <CarWithTrailerIcon className="w-8 h-8" />
                                </div>
                                <span className="text-[10px] font-bold text-center">LKW / PKW<br/>mit Anhänger</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4 mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-0.5 ml-1">Zulässige Höchstgeschwindigkeit</label>
                        <div className="flex flex-wrap justify-center gap-2 px-1">
                            {(location === 'igo' ? ['VB', 20, 30, 40, 50] : location === 'ago' ? (vehicleType === 'pkw_trailer' ? [50, 60, 70, 80] : [50, 60, 70, 80, 100, 120]) : (vehicleType === 'pkw_trailer' ? [60, 70, 80, 100] : [60, 70, 80, 100, 120, 130])).map(v => (<TrafficSign key={v} value={v} selected={allowedSpeed == (v === 'VB' ? '10' : v)} onClick={() => setAllowedSpeed(v === 'VB' ? '10' : v.toString())} />))}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <InputWithIcon icon={Gauge} label={mode === 'laser' ? "Gemessener Wert (Brutto)" : "Abgelesener Tacho-Wert"} value={measuredSpeedRaw} onChange={(e) => setMeasuredSpeedRaw(e.target.value)} placeholder="0" />
                        {mode === 'follow' && (
                            <>
                                <InputWithIcon icon={Ruler} label="Nachfahrstrecke (ca. Meter)" value={followDistance} onChange={(e) => setFollowDistance(e.target.value)} placeholder="z.B. 500" />
                                <InputWithIcon icon={Car} label="Abstand zum Betroffenen (von - bis in m)" type="text" value={followGap} onChange={(e) => setFollowGap(e.target.value)} placeholder="z.B. 50 - 80" />

                                {/* Sicht- & Lichtverhältnisse (Tag vs. Nachtzeit nach OLG Hamm 5 RBs 220/17) */}
                                <div className="pt-2 border-t border-slate-100">
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Sicht- &amp; Lichtverhältnisse</label>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setFollowLighting('day')}
                                            className={`flex-1 p-2.5 rounded-xl border-2 flex items-center justify-center gap-1.5 transition-all ${followLighting === 'day' ? 'border-amber-500 bg-amber-50 text-amber-800 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}
                                        >
                                            <Sun className="w-4 h-4 shrink-0" />
                                            <span className="text-[11px] font-bold">Tag / Gute Sicht</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFollowLighting('night')}
                                            className={`flex-1 p-2.5 rounded-xl border-2 flex items-center justify-center gap-1.5 transition-all ${followLighting === 'night' ? 'border-indigo-500 bg-indigo-50 text-indigo-800 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}
                                        >
                                            <Moon className="w-4 h-4 shrink-0" />
                                            <span className="text-[11px] font-bold">Nachtzeit / Dunkelheit</span>
                                        </button>
                                    </div>

                                    {followLighting === 'night' && (
                                        <div className="mt-3 p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5 animate-in fade-in">
                                            <div className="flex items-start gap-2 text-indigo-900">
                                                <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600" />
                                                <div className="text-[11px] leading-snug">
                                                    <strong className="uppercase tracking-wide block">Erforderliche Feststellungen zur Nachtzeit</strong>
                                                    <span className="text-indigo-800/90">OLG Hamm (5 RBs 220/17): Punkte anhaken und jeweils konkret im Freitext beschreiben.</span>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                {NIGHT_CHECK_ITEMS.map((item) => {
                                                    const checked = nightChecks[item.key];
                                                    return (
                                                        <div
                                                            key={item.key}
                                                            className={`rounded-xl border p-2.5 transition-all ${checked ? 'bg-white border-indigo-300 shadow-sm' : 'bg-white/70 border-slate-200'}`}
                                                        >
                                                            <label className="flex items-start gap-2.5 cursor-pointer select-none">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={checked}
                                                                    onChange={() => toggleNightCheck(item.key)}
                                                                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0"
                                                                />
                                                                <div className="min-w-0 flex-1">
                                                                    <div className="text-xs font-bold text-slate-800 leading-snug">{item.title}</div>
                                                                    <div className="text-[10px] text-slate-500 leading-snug mt-0.5">{item.hint}</div>
                                                                </div>
                                                            </label>

                                                            {checked && (
                                                                <div className="mt-2 pt-2 border-t border-slate-100 animate-in fade-in slide-in-from-top-1">
                                                                    <textarea
                                                                        rows={2}
                                                                        value={nightChecks[item.textKey]}
                                                                        onChange={(e) => updateNightCheckText(item.textKey, e.target.value)}
                                                                        placeholder={item.placeholder}
                                                                        className="w-full text-xs p-2 rounded-lg border border-indigo-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-y"
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {!allNightChecksComplete && (
                                                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-medium flex items-start gap-2">
                                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                                                    <span>Ohne vollständige und konkrete Feststellungen zu Beleuchtung, Abstandsschätzung und Fahrzeugumrissen droht zur Nachtzeit die Aufhebung im Rechtsbeschwerdeverfahren (OLG Hamm, 5 RBs 220/17).</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleReset}
                    disabled={!hasValuesToReset}
                    className={`w-full py-2.5 px-4 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        hasValuesToReset
                            ? 'bg-white border-slate-300 text-slate-700 shadow-sm hover:bg-amber-50 hover:border-amber-300 hover:text-amber-700 active:scale-[0.99] cursor-pointer'
                            : 'bg-slate-100/60 border-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>Werte zurücksetzen</span>
                </button>

                {result && (
                    <div className="space-y-3">
                        <div className="bg-white border-2 border-amber-100 rounded-2xl p-4 shadow-xl relative overflow-hidden">
                            
                            {/* DYNAMISCHER TACHO (UX Upgrade) */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
                                <div className="absolute top-0 left-0 h-full bg-amber-500 transition-all duration-1000 ease-out" style={{ width: `${result.gaugePercentNet}%` }}></div>
                                <div className="absolute top-0 h-full w-1 bg-red-600 shadow-[0_0_5px_rgba(220,38,38,0.8)] z-10" style={{ left: `${result.gaugePercentAllowed}%` }}></div>
                            </div>

                            <div className="flex justify-between items-center mb-2 border-b border-slate-50 pb-2 mt-1">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Vorwerfbar</span>
                                <span className="text-3xl font-black text-amber-600">{result.netSpeed} <span className="text-sm text-slate-400">km/h</span></span>
                            </div>
                            
                            <div className="bg-slate-50 rounded-xl p-3 mb-3 text-xs text-slate-600 border border-slate-100">
                                <div className="font-bold text-slate-400 uppercase mb-2 text-[10px] flex items-center gap-1.5"><Calculator className="w-3 h-3"/> Detaillierte Toleranzberechnung</div>
                                <div className="space-y-1.5 font-mono">
                                    {result.calcDetails.map((step, idx) => (
                                        <div key={idx} className={`flex justify-between items-center ${step.isBold ? 'pt-1.5 mt-1.5 border-t border-slate-200 font-bold text-slate-800' : ''}`}>
                                            <span>{step.label}:</span>
                                            <span className="text-right">{step.value}</span>
                                        </div>
                                    ))}
                                </div>
                                {mode === 'follow' && (
                                    <div className="mt-2 pt-2 border-t border-slate-200/80 text-[10px] text-slate-500 font-sans">
                                        20-%-Sicherheitsabschlag bei ungeeichtem Tacho (OLG Hamm, 5 RBs 220/17; OLG Karlsruhe, 3 Rb 33 Ss 75/21).
                                    </div>
                                )}
                            </div>
                            
                            <div className="flex items-center justify-between bg-red-50 p-3 rounded-xl border border-red-100 mt-2">
                                <span className="text-xs font-bold text-red-400 uppercase">Überschreitung</span>
                                <span className="text-xl font-black text-red-600">+{result.exceedance} km/h</span>
                            </div>
                        </div>
                        {result.violation ? (
                            <div className="bg-slate-800 text-white p-4 rounded-2xl shadow-lg">
                                <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2"><Gavel className="w-5 h-5 text-amber-400" /><h3 className="font-bold uppercase tracking-wide text-sm">Folgen des Verstoßes</h3></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld</div><div className="text-2xl font-black text-amber-400">{result.violation.cost}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-xl font-bold flex items-center gap-1.5">{result.violation.points} {result.violation.fap && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded uppercase tracking-widest shadow-sm">FaP {result.violation.fap}</span>}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Fahrverbot</div><div className="text-xl font-bold">{result.violation.ban}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-sm font-mono bg-slate-700 px-2 py-0.5 rounded inline-block mt-0.5">{result.violation.id}</div></div>
                                </div>
                                {result.violation.missingFromJson && (
                                    <div className="mt-3 pt-2 border-t border-slate-700 text-[10px] text-slate-300">
                                        Bußgeld &amp; Punkte werden automatisch aus <span className="font-mono">Tatbestaende.json</span> geladen.
                                    </div>
                                )}
                            </div>
                        ) : (<div className="bg-green-50 text-green-700 p-3 rounded-xl text-center text-xs font-bold border border-green-200">{location === 'igo' ? 'Keine Maßnahmen im hinterlegten Bereich' : 'Keine Maßnahmen im hinterlegten Bereich (< 16 km/h)'}</div>)}
                        {mode === 'follow' && <PrintButton needsBkat={true} />}
                    </div>
                )}
            </div>
            <AppVersionFooter />
        </div>
    );
}
