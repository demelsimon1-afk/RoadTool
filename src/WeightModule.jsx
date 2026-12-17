import React, { useState, useEffect } from 'react';
import {
  Scale, AlertTriangle, Box, Truck, ShieldCheck, Trees, Ruler, Clock, CheckSquare, Droplets, Weight, Edit3, Calculator, RotateCw, Eye, EyeOff, Download, Home
} from 'lucide-react';
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  InputWithIcon, AppVersionFooter, FormulaFraction, CalculationToggle
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

const TruckTrailerIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M1 17V9a1 1 0 0 1 1-1h2l2 3v6" /> 
    <rect x="6.5" y="8" width="4.5" height="9" rx="1" /> 
    <circle cx="3.5" cy="18" r="1.5" /> 
    <circle cx="9" cy="18" r="1.5" /> 
    <line x1="11" y1="16" x2="15.5" y2="16" strokeWidth="1.5" />
    <circle cx="15.5" cy="16" r="0.5" fill="currentColor" /> 
    <rect x="16" y="8" width="7" height="9" rx="1" /> 
    <circle cx="18" cy="18" r="1.5" /> 
    <circle cx="21" cy="18" r="1.5" /> 
    <path d="M1 18h10" strokeOpacity="0.2" />
    <path d="M16 18h7" strokeOpacity="0.2" />
  </svg>
);

const WoodTruckIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 17V9a2 2 0 0 1 2-2h3l2 4v6" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="16" cy="18" r="2" />
      <circle cx="20" cy="18" r="2" />
      <path d="M2 17h10" />
      <path d="M12 17h10" />
      <g stroke="#8B4513" opacity="0.9">
        <line x1="12" y1="14" x2="22" y2="14" strokeWidth="2.5" />
        <line x1="12" y1="11" x2="22" y2="11" strokeWidth="2.5" />
        <line x1="13" y1="8" x2="21" y2="8" strokeWidth="2.5" />
      </g>
    </svg>
);

const WoodTrainIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1 17V9a1 1 0 0 1 1-1h2v9" /> 
      <path d="M4 17h6" /> 
      <circle cx="3" cy="18" r="1.5" />
      <circle cx="8" cy="18" r="1.5" />
      <g stroke="#8B4513">
         <line x1="4.5" y1="13" x2="9.5" y2="13" strokeWidth="2.5" />
         <line x1="4.5" y1="10" x2="9.5" y2="10" strokeWidth="2.5" />
      </g>
      <line x1="10" y1="16" x2="15" y2="16" strokeWidth="1.5" />
      <circle cx="15" cy="16" r="0.5" fill="currentColor" />
      <path d="M15 17h8" /> 
      <circle cx="17" cy="18" r="1.5" />
      <circle cx="21" cy="18" r="1.5" />
      <g stroke="#8B4513">
        <line x1="15.5" y1="13" x2="22" y2="13" strokeWidth="2.5" />
        <line x1="15.5" y1="10" x2="22" y2="10" strokeWidth="2.5" />
      </g>
    </svg>
);

const WoodFormulaDisplay = ({ values }) => {
    if (!values) return null;
    const { totalVol, factor, solidVol, density, weight } = values;
    return (
    <CalculationToggle>
        <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2 mb-2 font-bold text-slate-500 uppercase text-[10px]"><Calculator className="w-3 h-3" /><span>Berechnungsformel (Holzgewicht)</span></div>
            <div className="grid grid-cols-1 gap-3">
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>1. Raummaß (Gesamt)</span><span>V1 + V2</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center text-emerald-800">Summe = <strong>{totalVol} m³</strong></div></div>
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>2. Festmeter</span><span>Raummaß · Faktor</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center text-emerald-800">{totalVol} m³ · {factor} = <strong>{solidVol} m³</strong></div></div>
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>3. Gewicht</span><span>Festmeter · Dichte</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center font-bold text-emerald-700 text-sm">{solidVol} m³ · {density} kg/m³ ≈ {weight.toLocaleString()} kg</div></div>
            </div>
        </div>
    </CalculationToggle>
    );
};

const OverloadFormulaDisplay = ({ values, isTotal = false }) => {
    if (!values) return null;
    const { actual, tolerance, net, allowed, diff, percent } = values;
    const isOver = allowed > 0 && diff > 0;
    return (
        <CalculationToggle>
            <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-2 mb-2 font-bold text-slate-500 uppercase text-[10px]">
                    <Calculator className="w-3 h-3" />
                    <span>Rechenweg {isTotal ? '(Gesamtzug)' : ''}</span>
                </div>
                <div className="space-y-1 font-mono bg-white border border-slate-100 p-2 rounded">
                    <div className="flex justify-between">
                        <span>Gewogen (Ist):</span>
                        <span>{Number(actual || 0).toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-1">
                        <span>- Toleranz:</span>
                        <span>{Number(tolerance || 0).toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-800">
                        <span>= Vorwerfbar (Netto):</span>
                        <span>{Number(net || 0).toLocaleString()} kg</span>
                    </div>
                    {allowed > 0 && (
                        <>
                            <div className="flex justify-between border-b border-slate-200 pb-1">
                                <span>- Zul. Gesamt (zGM):</span>
                                <span>{Number(allowed || 0).toLocaleString()} kg</span>
                            </div>
                            <div className={`flex justify-between font-bold ${isOver ? 'text-red-600' : 'text-emerald-600'}`}>
                                <span>= {isOver ? 'Überladung:' : 'Differenz:'}</span>
                                <span>{diff > 0 ? '+' : ''}{Number(diff || 0).toLocaleString()} kg</span>
                            </div>
                        </>
                    )}
                </div>
                {isOver && allowed > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-200">
                        <FormulaFraction
                            label="%"
                            equals="="
                            numerator={`${Number(diff || 0).toLocaleString()} kg · 100`}
                            denominator={`${Number(allowed || 0).toLocaleString()} kg`}
                        />
                        <div className="text-center font-mono font-bold text-red-600 mt-1">
                            = {Number(percent || 0).toFixed(2).replace('.', ',')} %
                        </div>
                    </div>
                )}
            </div>
        </CalculationToggle>
    );
};

function WoodCalculator({ onSwitch, onBack }) {
  const [vehicleType, setVehicleType] = useState('semi'); 
  const [allowedWeight, setAllowedWeight] = useState('');
  const [emptyWeight, setEmptyWeight] = useState('');
  const [tractorWeight, setTractorWeight] = useState('');
  const [trailerWeight, setTrailerWeight] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [length2, setLength2] = useState('');
  const [width2, setWidth2] = useState('');
  const [height2, setHeight2] = useState('');
  const [woodType, setWoodType] = useState('Akazie ganz frisch'); 
  const dateTime = useDateTime();

  useEffect(() => {
    const tractor = parseFloat(tractorWeight) || 0;
    const trailer = parseFloat(trailerWeight) || 0;
    const total = tractor + trailer;
    setEmptyWeight(total > 0 ? total.toString() : '');
  }, [tractorWeight, trailerWeight]);

  const woodTypes = [
    { name: 'Akazie ganz frisch', density: 950 },
    { name: 'Akazie waldtrocken', density: 800 },
    { name: 'Akazie lufttrocken', density: 750 },
    { name: 'Akazie Darr-Gewicht', density: 700 },
    { name: 'Apfelbaum ganz frisch', density: 980 },
    { name: 'Apfelbaum waldtrocken', density: 830 },
    { name: 'Apfelbaum lufttrocken', density: 750 },
    { name: 'Apfelbaum Darr-Gewicht', density: 700 },
    { name: 'Aspe ganz frisch', density: 800 },
    { name: 'Aspe waldtrocken', density: 650 },
    { name: 'Aspe lufttrocken', density: 500 },
    { name: 'Aspe Darr-Gewicht', density: 400 },
    { name: 'Bergahorn ganz frisch', density: 950 },
    { name: 'Bergahorn waldtrocken', density: 800 },
    { name: 'Bergahorn lufttrocken', density: 660 },
    { name: 'Bergahorn Darr-Gewicht', density: 600 },
    { name: 'Birke ganz frisch', density: 900 },
    { name: 'Birke waldtrocken', density: 800 },
    { name: 'Birke lufttrocken', density: 650 },
    { name: 'Birke Darr-Gewicht', density: 575 },
    { name: 'Birnbaum ganz frisch', density: 950 },
    { name: 'Birnbaum waldtrocken', density: 820 },
    { name: 'Birnbaum lufttrocken', density: 750 },
    { name: 'Birnbaum Darr-Gewicht', density: 700 },
    { name: 'Edelkastanie ganz frisch', density: 850 },
    { name: 'Edelkastanie waldtrocken', density: 700 },
    { name: 'Edelkastanie lufttrocken', density: 625 },
    { name: 'Edelkastanie Darr-Gewicht', density: 575 },
    { name: 'Eibe ganz frisch', density: 1000 },
    { name: 'Eibe waldtrocken', density: 850 },
    { name: 'Eibe lufttrocken', density: 750 },
    { name: 'Eibe Darr-Gewicht', density: 650 },
    { name: 'Eiche ganz frisch', density: 1150 },
    { name: 'Eiche waldtrocken', density: 1000 },
    { name: 'Eiche lufttrocken', density: 800 },
    { name: 'Eiche Darr-Gewicht', density: 680 },
    { name: 'Esche ganz frisch', density: 900 },
    { name: 'Esche waldtrocken', density: 800 },
    { name: 'Esche lufttrocken', density: 725 },
    { name: 'Esche Darr-Gewicht', density: 650 },
    { name: 'Feldahorn ganz frisch', density: 1000 },
    { name: 'Feldahorn waldtrocken', density: 850 },
    { name: 'Feldahorn lufttrocken', density: 725 },
    { name: 'Feldahorn Darr-Gewicht', density: 650 },
    { name: 'Fichte ganz frisch', density: 800 },
    { name: 'Fichte waldtrocken', density: 675 },
    { name: 'Fichte lufttrocken', density: 500 },
    { name: 'Fichte Darr-Gewicht', density: 420 },
    { name: 'Gemeine Kiefer ganz frisch', density: 800 },
    { name: 'Gemeine Kiefer waldtrocken', density: 680 },
    { name: 'Gemeine Kiefer lufttrocken', density: 575 },
    { name: 'Gemeine Kiefer Darr-Gewicht', density: 500 },
    { name: 'Kirsche ganz frisch', density: 800 },
    { name: 'Kirsche waldtrocken', density: 675 },
    { name: 'Kirsche lufttrocken', density: 600 },
    { name: 'Kirsche Darr-Gewicht', density: 560 },
    { name: 'Lärche ganz frisch', density: 875 },
    { name: 'Lärche waldtrocken', density: 750 },
    { name: 'Lärche lufttrocken', density: 600 },
    { name: 'Lärche Darr-Gewicht', density: 560 },
    { name: 'Linde ganz frisch', density: 750 },
    { name: 'Linde waldtrocken', density: 600 },
    { name: 'Linde lufttrocken', density: 450 },
    { name: 'Linde Darr-Gewicht', density: 400 },
    { name: 'Nussbaum ganz frisch', density: 850 },
    { name: 'Nussbaum waldtrocken', density: 700 },
    { name: 'Nussbaum lufttrocken', density: 675 },
    { name: 'Nussbaum Darr-Gewicht', density: 625 },
    { name: 'Pappel ganz frisch', density: 750 },
    { name: 'Pappel waldtrocken', density: 600 },
    { name: 'Pappel lufttrocken', density: 475 },
    { name: 'Pappel Darr-Gewicht', density: 400 },
    { name: 'Platane ganz frisch', density: 850 },
    { name: 'Platane waldtrocken', density: 680 },
    { name: 'Platane lufttrocken', density: 625 },
    { name: 'Platane Darr-Gewicht', density: 550 },
    { name: 'Rosskastanie ganz frisch', density: 750 },
    { name: 'Rosskastanie waldtrocken', density: 600 },
    { name: 'Rosskastanie lufttrocken', density: 550 },
    { name: 'Rosskastanie Darr-Gewicht', density: 500 },
    { name: 'Rotbuche ganz frisch', density: 1100 },
    { name: 'Rotbuche waldtrocken', density: 900 },
    { name: 'Rotbuche lufttrocken', density: 750 },
    { name: 'Rotbuche Darr-Gewicht', density: 700 },
    { name: 'Roterle ganz frisch', density: 850 },
    { name: 'Roterle waldtrocken', density: 700 },
    { name: 'Roterle lufttrocken', density: 550 },
    { name: 'Roterle Darr-Gewicht', density: 475 },
    { name: 'Schwarzkiefer ganz frisch', density: 1000 },
    { name: 'Schwarzkiefer waldtrocken', density: 750 },
    { name: 'Schwarzkiefer lufttrocken', density: 650 },
    { name: 'Schwarzkiefer Darr-Gewicht', density: 600 },
    { name: 'Spitzahorn ganz frisch', density: 950 },
    { name: 'Spitzahorn waldtrocken', density: 820 },
    { name: 'Spitzahorn lufttrocken', density: 670 },
    { name: 'Spitzahorn Darr-Gewicht', density: 625 },
    { name: 'Tanne ganz frisch', density: 900 },
    { name: 'Tanne waldtrocken', density: 700 },
    { name: 'Tanne lufttrocken', density: 490 },
    { name: 'Tanne Darr-Gewicht', density: 410 },
    { name: 'Ulme ganz frisch', density: 900 },
    { name: 'Ulme waldtrocken', density: 750 },
    { name: 'Ulme lufttrocken', density: 675 },
    { name: 'Ulme Darr-Gewicht', density: 600 },
    { name: 'Weide ganz frisch', density: 800 },
    { name: 'Weide waldtrocken', density: 650 },
    { name: 'Weide lufttrocken', density: 475 },
    { name: 'Weide Darr-Gewicht', density: 400 },
    { name: 'Weym.-Kiefer ganz frisch', density: 720 },
    { name: 'Weym.-Kiefer waldtrocken', density: 475 },
    { name: 'Weym.-Kiefer lufttrocken', density: 400 },
    { name: 'Weym.-Kiefer Darr-Gewicht', density: 375 },
    { name: 'Weißbuche ganz frisch', density: 1000 },
    { name: 'Weißbuche waldtrocken', density: 850 },
    { name: 'Weißbuche lufttrocken', density: 820 },
    { name: 'Weißbuche Darr-Gewicht', density: 750 },
    { name: 'Weißerle ganz frisch', density: 900 },
    { name: 'Weißerle waldtrocken', density: 700 },
    { name: 'Weißerle lufttrocken', density: 550 },
    { name: 'Weißerle Darr-Gewicht', density: 500 }
  ];

  const vol1 = (parseFloat(length) || 0) * (parseFloat(width) || 0) * (parseFloat(height) || 0);
  const vol2 = vehicleType === 'train' ? (parseFloat(length2) || 0) * (parseFloat(width2) || 0) * (parseFloat(height2) || 0) : 0;
  const totalVol = vol1 + vol2;
  const solidFactor = 0.70;
  const solidVolume = totalVol * solidFactor;
  const selectedWood = woodTypes.find(w => w.name === woodType);
  const currentDensity = selectedWood ? selectedWood.density : 800;
  const rawWeight = solidVolume * currentDensity;
  const maxWeight = parseFloat(allowedWeight) || 0;
  const calculatedLoadWeight = (!maxWeight || maxWeight <= 3500) ? Math.floor(rawWeight) : Math.ceil(rawWeight);
  const totalWeight = (parseFloat(emptyWeight) || 0) + calculatedLoadWeight;
  const difference = totalWeight - maxWeight;
  const isOverloaded = maxWeight > 0 && difference > 0;

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      
      {/* PRINT VIEW ONLY */}
      <div className="print-only print-container">
        <h1 className="print-title">Holzgewichts-Protokoll</h1>
        <div className="print-meta">Erstellt am: {dateTime}</div>

        <h2 className="print-section">Eingabeparameter</h2>
        <table className="print-table">
            <tbody>
                <tr><th>Fahrzeugtyp</th><td>{vehicleType === 'semi' ? 'Sattelzug' : 'LKW + Anhänger'}</td></tr>
                <tr><th>Holzart</th><td>{woodType}</td></tr>
                <tr><th>Dichte</th><td>{currentDensity} kg/m³</td></tr>
                <tr><th>Leergewicht (Zugm./LKW)</th><td>{tractorWeight || '0'} kg</td></tr>
                <tr><th>Leergewicht (Aufl./Anh.)</th><td>{trailerWeight || '0'} kg</td></tr>
                <tr><th>Zul. Gesamtgewicht</th><td>{allowedWeight || '0'} kg</td></tr>
            </tbody>
        </table>

        <h2 className="print-section">Abmessungen Ladung</h2>
        <table className="print-table">
            <thead>
                <tr><th>Einheit</th><th>Länge</th><th>Breite</th><th>Höhe</th><th>Volumen</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Ladeeinheit 1</td>
                    <td>{length || 0} m</td>
                    <td>{width || 0} m</td>
                    <td>{height || 0} m</td>
                    <td>{vol1.toFixed(2)} m³</td>
                </tr>
                {vehicleType === 'train' && (
                <tr>
                    <td>Ladeeinheit 2</td>
                    <td>{length2 || 0} m</td>
                    <td>{width2 || 0} m</td>
                    <td>{height2 || 0} m</td>
                    <td>{vol2.toFixed(2)} m³</td>
                </tr>
                )}
            </tbody>
        </table>

        <h2 className="print-section">Berechnungsergebnisse</h2>
        <table className="print-table">
            <tbody>
                <tr><th>Raummaß Gesamt</th><td>{totalVol.toFixed(2)} m³</td></tr>
                <tr><th>Umrechnungsfaktor</th><td>{solidFactor.toFixed(2)}</td></tr>
                <tr><th>Festmeter</th><td>{solidVolume.toFixed(2)} m³</td></tr>
                <tr><th>Berechnetes Holzgewicht</th><td><strong>{calculatedLoadWeight.toLocaleString()} kg</strong></td></tr>
                <tr><th>Berechnetes Gesamtgewicht</th><td>{totalWeight.toLocaleString()} kg</td></tr>
                {isOverloaded && (
                <tr><th>Status</th><td className="print-warning"><strong>Verdacht auf Überladung (+{difference.toLocaleString()} kg)</strong></td></tr>
                )}
            </tbody>
        </table>
      </div>

      <div className="bg-emerald-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-emerald-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Trees className="w-5 h-5 shrink-0" /><span className="truncate">Holzgewichtsrechner</span></h1>
            <p className="text-emerald-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>
      <div className="p-2 space-y-2 no-print">
        {/* Haupt-Reiter Toggle (Gewicht) */}
        {onSwitch && (
            <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
                <button className="flex-1 py-2 bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200 rounded-lg flex flex-col items-center gap-1 cursor-default">
                    <Scale className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Überladung</span>
                </button>
                <button onClick={onSwitch} className="flex-1 py-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all rounded-lg flex flex-col items-center gap-1">
                    <Trees className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Holzgewicht</span>
                </button>
            </div>
        )}

        <div className="grid grid-cols-2 gap-2 mb-2">
            <label className={`flex items-start gap-2.5 bg-white p-3 rounded-xl shadow-sm border transition-colors cursor-pointer group ${isCommercial ? 'border-blue-300 bg-blue-50/30' : 'border-slate-100'}`}>
                <div className={`w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${isCommercial ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-slate-50'}`}>
                   {isCommercial && <CheckSquare className="w-4 h-4 text-white" />}
               </div>
                <input type="checkbox" checked={isCommercial} onChange={(e) => setIsCommercial(e.target.checked)} className="hidden" />
                <div className="flex flex-col min-w-0">
                   <span className={`text-xs font-bold uppercase tracking-wide leading-tight transition-colors ${isCommercial ? 'text-blue-800' : 'text-slate-600'}`}>Gewerblicher Transport</span>
                   <span className="text-[10px] text-slate-400 leading-tight mt-0.5">Prüfung auf Einziehung</span>
               </div>
            </label>

            <label className={`flex items-start gap-2.5 bg-white p-3 rounded-xl shadow-sm border transition-colors cursor-pointer group ${isHazmat ? 'border-orange-300 bg-orange-50/40' : 'border-slate-100'}`}>
                <div className={`w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${isHazmat ? 'bg-orange-600 border-orange-600' : 'border-slate-300 bg-slate-50'}`}>
                   {isHazmat && <CheckSquare className="w-4 h-4 text-white" />}
               </div>
                <input type="checkbox" checked={isHazmat} onChange={(e) => setIsHazmat(e.target.checked)} className="hidden" />
                <div className="flex flex-col min-w-0">
                   <span className={`text-xs font-bold uppercase tracking-wide leading-tight transition-colors ${isHazmat ? 'text-orange-800' : 'text-slate-600'}`}>Gefahrgut geladen</span>
                   <span className="text-[10px] text-slate-400 leading-tight mt-0.5">Abweichende Tatbestände</span>
               </div>
            </label>
        </div>
 
        {/* Dezente Checkbox für manuelle Toleranz */}
        <div className="px-2 mb-3 flex items-center justify-end">
             <label className="flex items-center gap-1.5 cursor-pointer group">
               <input type="checkbox" checked={useCustomTolerance} onChange={(e) => setUseCustomTolerance(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 text-slate-600 focus:ring-slate-500 transition-colors" />
               <span className="text-[10px] font-bold uppercase text-slate-400 group-hover:text-slate-600 transition-colors">Eigene Wiegetoleranz (kg) eingeben, sonst Standard-Wiegetoleranzen (20 / 40 / 60 kg)</span>
            </label>
        </div>
 
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
            <button onClick={() => setMode('single')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${mode === 'single' ? 'bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <Truck className="w-6 h-6" />
               <span className="text-[10px] font-bold uppercase">Einzelfahrzeug</span>
            </button>
            <button onClick={() => setMode('combination')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${mode === 'combination' ? 'bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <Truck className="w-8 h-8" />
               <span className="text-[10px] font-bold uppercase">Fahrzeugkombination</span>
           </button>
        </div>
 
        <div className="grid grid-cols-2 gap-2">
            <div className={`bg-white p-3 rounded-2xl shadow-sm border border-slate-100 ${mode === 'single' ? 'col-span-2' : 'col-span-1'}`}>
               <div className="flex items-center gap-2 mb-2 text-blue-700">
                  <Truck className="w-4 h-4" />
                   <span className="text-xs font-black uppercase tracking-wide">
                       {mode === 'single' ? "Fahrzeug" : "Zugmaschine"}
                   </span>
               </div>
              <div className="space-y-2">
                   {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM (kg)" value={allowedWeight1} onChange={(e) => setAllowedWeight1(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="zGM (kg)" value={allowedWeight1} onChange={(e) => setAllowedWeight1(e.target.value)} />}
                   {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Scale} label="Ist (kg)" value={actualWeight1} onChange={(e) => setActualWeight1(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="Ist (kg)" value={actualWeight1} onChange={(e) => setActualWeight1(e.target.value)} />}
                   
                   {useCustomTolerance && (
                       <div className="pt-2 border-t border-slate-50 mt-2 animate-in fade-in">
                           {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Edit3} label="Toleranzabzug (kg)" value={customTol1} onChange={(e) => setCustomTol1(e.target.value)} placeholder="0" /> : <input className="w-full border rounded p-2 text-sm" placeholder="Toleranz (kg)" value={customTol1} onChange={(e) => setCustomTol1(e.target.value)} />}
                       </div>
                    )}
               </div>
           </div>
 
            {mode === 'combination' && (
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 col-span-1 animate-in slide-in-from-right-2">
                   <div className="flex items-center gap-2 mb-2 text-blue-700">
                       <Box className="w-4 h-4" />
                       <span className="text-xs font-black uppercase tracking-wide">Anhänger</span>
                   </div>
                   <div className="space-y-2">
                       {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM (kg)" value={allowedWeight2} onChange={(e) => setAllowedWeight2(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="zGM (kg)" value={allowedWeight2} onChange={(e) => setAllowedWeight2(e.target.value)} />}
                       {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Scale} label="Ist (kg)" value={actualWeight2} onChange={(e) => setActualWeight2(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="Ist (kg)" value={actualWeight2} onChange={(e) => setActualWeight2(e.target.value)} />}
                       
                       {useCustomTolerance && (
                           <div className="pt-2 border-t border-slate-50 mt-2 animate-in fade-in">
                               {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Edit3} label="Toleranzabzug (kg)" value={customTol2} onChange={(e) => setCustomTol2(e.target.value)} placeholder="0" /> : <input className="w-full border rounded p-2 text-sm" placeholder="Toleranz (kg)" value={customTol2} onChange={(e) => setCustomTol2(e.target.value)} />}
                           </div>
                       )}
                   </div>
               </div>
            )}
        </div>
 
        {mode === 'combination' && (
             <div className="bg-slate-50 p-3 rounded-2xl shadow-inner border border-slate-200 animate-in slide-in-from-top-2">
               <div className="flex items-center gap-2 mb-2 text-slate-600">
                   <Weight className="w-5 h-5" />
                   <span className="text-sm font-black uppercase tracking-wide">Gesamter Zug</span>
               </div>
                
               <div className="mb-3">
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Gesetzliche Normwerte (zGM Gesamtzug)</label>
                  <select 
                       className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
                       onChange={(e) => {
                           if (e.target.value !== 'custom') setTotalAllowed(e.target.value);
                      }}
                       value={standardTotalWeights.find(opt => opt.val === totalAllowed) ? totalAllowed : (totalAllowed ? "custom" : "")}
                  >
                      <option value="" disabled>Bitte gesetzlichen Wert wählen...</option>
                      <optgroup label="Allgemeine Kombinationen (§ 34 StVZO)">
                          {standardTotalWeights.filter(opt => opt.group.includes('Allgemein')).map((opt) => (
                               <option key={opt.val} value={opt.val}>{opt.detail} - {opt.label}</option>
                          ))}
                      </optgroup>
                      <optgroup label="Kombinierter Verkehr">
                          {standardTotalWeights.filter(opt => opt.group.includes('Kombiniert')).map((opt) => (
                               <option key={opt.val} value={opt.val}>{opt.detail} - {opt.label}</option>
                          ))}
                      </optgroup>
                      <optgroup label="Abweichende Gewichte">
                          <option value="custom">Eigener Wert (manuell unten eingegeben)</option>
                      </optgroup>
                  </select>
               </div>
 
               <div className="space-y-2">
                    {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM Gesamtzug Manuell (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)}/> : <input className="w-full border rounded p-2 text-sm" placeholder="Manuell zGM (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)} />}
               </div>
           </div>
        )}
      </div>
 
      {result && (
        <div className="bg-slate-100 border-t border-slate-200 p-2 animate-in slide-in-from-bottom-4 duration-500 pb-20 no-print">
          <div className={`grid gap-2 ${mode === 'combination' ? 'grid-cols-2' : 'grid-cols-1'}`}>
             
             {result.vehicle1 && result.vehicle1.isValidInput && (
                <div className={`p-3 rounded-2xl border-2 shadow-sm transition-all flex flex-col justify-between ${result.vehicle1.isOverloaded ? 'bg-white border-red-200' : 'bg-white border-slate-200'}`}>
                   <div>
                       <div className="flex justify-between items-center mb-1.5">
                           <span className="font-bold text-slate-700 flex items-center gap-1.5 text-xs">
                                <Truck className="w-3 h-3 text-slate-400"/> {mode === 'single' ? 'Fahrzeug' : 'Zugm.'}
                           </span>
                           <span className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${result.vehicle1.isOverloaded ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{result.vehicle1.isOverloaded ? 'Überladen' : 'OK'}</span>
                       </div>
                       {result.vehicle1.isOverloaded ? (
                           <div className="text-center py-2">
                                <div className="text-2xl font-black text-red-600 tracking-tighter">
                                   {result.vehicle1.percentage.toFixed(2)} <span className="text-sm">%</span>
                                </div>
                                <div className="inline-block bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-xs font-bold border border-red-100 mt-1">
                                    + {result.vehicle1.difference.toLocaleString()} kg
                                </div>
                           </div>
                       ) : (
                           <div className="flex justify-between items-end mb-1"><span className="text-[10px] text-slate-500">Netto:</span><span className="text-sm font-black text-slate-800">{result.vehicle1.netWeight.toLocaleString()} kg</span></div>
                       )}
                   </div>
 
                    <div>
                        {checkConfiscation(result.vehicle1) && (
                            <div className="mt-2 bg-red-100 border border-red-300 text-red-800 px-2 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 animate-pulse uppercase tracking-wide shadow-sm">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                 <span>⚠️ Einziehung möglich!</span>
                            </div>
                        )}
 
                        {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.vehicle1.actual, tolerance: result.vehicle1.tolerance, net: result.vehicle1.netWeight, allowed: result.vehicle1.allowed, diff: result.vehicle1.difference, percent: result.vehicle1.percentage }} />}
                        <FineDisplay result={result.vehicle1} isTrailer={false} isCombination={false} isHazmat={isHazmat} />
                    </div>
                </div>
             )}
             
            {result.vehicle2 && result.vehicle2.isValidInput && (
                <div className={`p-3 rounded-2xl border-2 shadow-sm transition-all flex flex-col justify-between ${result.vehicle2.isOverloaded ? 'bg-white border-red-200' : 'bg-white border-slate-200'}`}>
                   <div>
                       <div className="flex justify-between items-center mb-1.5"><span className="font-bold text-slate-700 flex items-center gap-1.5 text-xs"><Box className="w-3 h-3 text-slate-400"/> Anhänger</span><span className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${result.vehicle2.isOverloaded ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{result.vehicle2.isOverloaded ? 'Überladen' : 'OK'}</span></div>
                       {result.vehicle2.isOverloaded ? (
                           <div className="text-center py-2">
                                <div className="text-2xl font-black text-red-600 tracking-tighter">
                                   {result.vehicle2.percentage.toFixed(2)} <span className="text-sm">%</span>
                                </div>
                                <div className="inline-block bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-xs font-bold border border-red-100 mt-1">
                                    + {result.vehicle2.difference.toLocaleString()} kg
                                </div>
                           </div>
                       ) : (
                           <div className="flex justify-between items-end mb-1"><span className="text-[10px] text-slate-500">Netto:</span><span className="text-sm font-black text-slate-800">{result.vehicle2.netWeight.toLocaleString()} kg</span></div>
                    )}
                   </div>
                     
                    <div>
                        {checkConfiscation(result.vehicle2) && (
                            <div className="mt-2 bg-red-100 border border-red-300 text-red-800 px-2 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 animate-pulse uppercase tracking-wide shadow-sm">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                 <span>⚠️ Einziehung möglich!</span>
                            </div>
                        )}
 
                        {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.vehicle2.actual, tolerance: result.vehicle2.tolerance, net: result.vehicle2.netWeight, allowed: result.vehicle2.allowed, diff: result.vehicle2.difference, percent: result.vehicle2.percentage }} />}
                        <FineDisplay result={result.vehicle2} isTrailer={true} isCombination={false} isHazmat={isHazmat} />
                    </div>
                 </div>
             )}
          </div>
 
         {result.total && result.total.isValidInput && (
              <div className={`mt-2 p-3 rounded-2xl border-4 shadow-xl transition-all ${result.total.isOverloaded ? 'bg-red-50 border-red-600' : 'bg-slate-50 border-slate-400'}`}>
               <div className="flex justify-between items-center mb-1.5">
                   <span className="font-black text-slate-800 flex items-center gap-1.5 text-base uppercase tracking-wider">
                       <Truck className="w-6 h-6"/> Gesamter Zug
                   </span>
                   <span className={`px-3 py-1 rounded-lg text-sm font-black uppercase ${result.total.isOverloaded ? 'bg-red-600 text-white' : 'bg-slate-600 text-white'}`}>{result.total.isOverloaded ? 'ZUG ÜBERLADEN' : 'ZUG OK'}</span>
               </div>
                   {result.total.isOverloaded ? (
                   <div className="text-center py-4">
                       <div className="text-5xl font-black text-red-600 tracking-tighter drop-shadow-sm">
                           {result.total.percentage.toFixed(2)} <span className="text-2xl">%</span>
                       </div>
                        <div className="text-sm font-bold uppercase text-red-400 mb-2">Gesamt-Überladung</div>
                       <div className="inline-block bg-white text-red-700 px-3 py-1 rounded-lg text-base font-black border border-red-100 shadow-sm">
                            + {result.total.difference.toLocaleString()} kg
                       </div>
                   </div>
                    ) : (
                       <>
                       <div className="flex justify-between items-end mb-2 mt-2">
                           <span className="text-xs font-bold text-slate-500 uppercase">Gewicht (Vorwerfbar):</span>
                           <span className="text-2xl font-black text-slate-900">{result.total.netWeight.toLocaleString()} kg</span>
                          </div>
                       <div className="relative h-4 bg-white rounded-full overflow-hidden border border-slate-300">
                           <div className={`h-full transition-all duration-500 ${result.total.isOverloaded ? 'bg-red-600' : 'bg-slate-600'}`} style={{ width: `${Math.min(100, (result.total.netWeight / result.total.allowed) * 100)}%` }}></div>
                       </div>
                       <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1 uppercase">
                           <span>0 kg</span>
                           <span>Max: {parseFloat(result.total.allowed).toLocaleString()} kg</span>
                       </div>
                       </>
                    )}
 
                    {checkConfiscation(result.total) && (
                        <div className="mt-4 bg-red-100 border border-red-400 text-red-800 px-3 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 animate-pulse uppercase tracking-widest shadow-inner">
                            <AlertTriangle className="w-5 h-5 shrink-0" />
                            <span>⚠️ Einziehung möglich!</span>
                        </div>
                    )}
 
                   {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.total.actual, tolerance: result.total.tolerance, net: result.total.netWeight, allowed: result.total.allowed, diff: result.total.difference, percent: result.total.percentage }} isTotal={true} />}
                   <FineDisplay result={result.total} isTrailer={false} isCombination={true} isHazmat={isHazmat} />
               </div>
            )}
          <button onClick={resetForm} className="mt-6 w-full py-2.5 text-slate-400 text-sm hover:text-slate-600 font-bold tracking-wide uppercase transition-colors">Alle Eingaben löschen</button>
          
         {typeof PrintButton !== 'undefined' && <PrintButton needsBkat={true} />}
        </div>
      )}
     {typeof AppVersionFooter !== 'undefined' && <AppVersionFooter />}
    </div>
  );
}
 
// --- WEIGHT MODULE (COMBINED) ---
export default function WeightModule({ onBack }) {
  const [subTab, setSubTab] = useState('overload');
  return subTab === 'overload' ? (
      <OverloadCalculator onSwitch={() => setSubTab('wood')} onBack={onBack} />
  ) : (
      typeof WoodCalculator !== 'undefined' ? <WoodCalculator onSwitch={() => setSubTab('overload')} onBack={onBack} /> : <div>WoodCalculator nicht geladen</div>
  );
}
