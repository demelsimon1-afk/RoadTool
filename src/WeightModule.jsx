import React, { useState, useEffect } from 'react';
import {
  Scale, AlertTriangle, Box, Truck, ShieldCheck, Trees, Ruler, Clock, CheckSquare, Droplets, Weight, Edit3, Calculator, RotateCw, RotateCcw, Eye, EyeOff, Download, Home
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

  // Prüft, ob im Holzgewichtsrechner Werte eingetragen oder geändert wurden
  const hasValues = Boolean(
    allowedWeight || emptyWeight || tractorWeight || trailerWeight ||
    length || width || height || length2 || width2 || height2 ||
    woodType !== 'Akazie ganz frisch'
  );

  const resetForm = () => {
    setAllowedWeight('');
    setEmptyWeight('');
    setTractorWeight('');
    setTrailerWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setLength2('');
    setWidth2('');
    setHeight2('');
    setWoodType('Akazie ganz frisch');
  };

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
                <button onClick={onSwitch} className="flex-1 py-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all rounded-lg flex flex-col items-center gap-1">
                    <Scale className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Überladung</span>
                </button>
                <button className="flex-1 py-2 bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200 rounded-lg flex flex-col items-center gap-1 cursor-default">
                    <Trees className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Holzgewicht</span>
                </button>
            </div>
        )}

        {/* Werte zurücksetzen Button (oben) */}
        <button
            type="button"
            onClick={resetForm}
            disabled={!hasValues}
            className={`w-full py-2.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                hasValues
                    ? 'bg-white border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 shadow-sm active:scale-[0.99] cursor-pointer'
                    : 'bg-slate-100/70 border-slate-200/80 text-slate-400 cursor-not-allowed'
            }`}
        >
            <RotateCcw className="w-4 h-4" />
            <span>Werte zurücksetzen</span>
        </button>

        {/* Screen Content (Inputs etc.) */}
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
            <button onClick={() => setVehicleType('semi')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${vehicleType === 'semi' ? 'bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <WoodTruckIcon className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase">Sattelzug</span>
            </button>
            <button onClick={() => setVehicleType('train')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${vehicleType === 'train' ? 'bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <WoodTrainIcon className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase">LKW + Anhänger</span>
            </button>
        </div>

        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
           <div className="grid grid-cols-2 gap-2 mb-2">
               <InputWithIcon icon={Truck} label={vehicleType === 'semi' ? "Leergewicht Zugm. (kg)" : "Leergewicht LKW (kg)"} value={tractorWeight} onChange={(e) => setTractorWeight(e.target.value)} placeholder="0" />
               <InputWithIcon icon={Box} label={vehicleType === 'semi' ? "Leergewicht Aufl. (kg)" : "Leergewicht Anhänger (kg)"} value={trailerWeight} onChange={(e) => setTrailerWeight(e.target.value)} placeholder="0" />
           </div>
           <InputWithIcon icon={Scale} label="zGM (kg)" value={allowedWeight} onChange={(e) => setAllowedWeight(e.target.value)} placeholder="0" />
           <div className="flex gap-2 mt-2">
               <button onClick={() => setAllowedWeight('40000')} className="flex-1 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent transition-all">Standard 40t</button>
               <button onClick={() => setAllowedWeight('44000')} className="flex-1 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent transition-all">Ausnahme 44t</button>
           </div>
        </div>
        
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
           <div className="text-xs font-bold text-slate-400 uppercase mb-2 pl-1 flex items-center gap-2"><Ruler className="w-4 h-4" />{vehicleType === 'train' ? 'Maße Ladung LKW' : 'Maße Ladung'}</div>
           <div className="grid grid-cols-3 gap-2"><InputWithIcon icon={Ruler} label="L (m)" value={length} onChange={(e) => setLength(e.target.value)} /><InputWithIcon icon={Ruler} label="B (m)" value={width} onChange={(e) => setWidth(e.target.value)} /><InputWithIcon icon={Ruler} label="H (m)" value={height} onChange={(e) => setHeight(e.target.value)} /></div>
        </div>

        {vehicleType === 'train' && (
             <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 animate-in slide-in-from-top-2">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2 pl-1 flex items-center gap-2"><Ruler className="w-4 h-4" />Maße Ladung Anhänger</div>
                <div className="grid grid-cols-3 gap-2"><InputWithIcon icon={Ruler} label="L (m)" value={length2} onChange={(e) => setLength2(e.target.value)} /><InputWithIcon icon={Ruler} label="B (m)" value={width2} onChange={(e) => setWidth2(e.target.value)} /><InputWithIcon icon={Ruler} label="H (m)" value={height2} onChange={(e) => setHeight2(e.target.value)} /></div>
             </div>
        )}

        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
            <label className="flex items-center gap-1.5 text-sm font-black text-emerald-700 uppercase tracking-wide mb-2"><Trees className="w-5 h-5" />Art des Holzes</label>
            <select value={woodType} onChange={(e) => setWoodType(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none font-medium text-slate-700 shadow-sm">{woodTypes.map((wood) => (<option key={wood.name} value={wood.name}>{wood.name} ({wood.density} kg/m³)</option>))}</select>
            <div className="mt-3 bg-emerald-50/50 border border-emerald-100 rounded-xl p-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 mb-1.5 font-bold text-emerald-700"><Droplets className="w-4 h-4"/> Feuchtigkeitsinfos:</div>
                <div className="grid grid-cols-2 gap-1">
                    <div>Ganz frisch: &gt; 30%</div>
                    <div>Waldtrocken: 25-30%</div>
                    <div>Lufttrocken: 15%</div>
                    <div>Darr-Gewicht: 0%</div>
                </div>
            </div>
        </div>
        {calculatedLoadWeight > 0 && (
            <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-500">
                <div className={`rounded-2xl p-4 text-white shadow-xl transition-colors duration-500 ${isOverloaded ? 'bg-gradient-to-br from-red-600 to-red-700' : 'bg-gradient-to-br from-emerald-600 to-teal-700'}`}>
                    <div className="space-y-4 text-center">
                        <div>
                            <p className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Berechnetes Holzgewicht</p>
                            <div className="text-5xl font-black tracking-tighter">{calculatedLoadWeight.toLocaleString('de-DE')} kg</div>
                        </div>
                        
                        <div className="w-full h-px bg-white/20"></div>

                        <div>
                            <p className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Fahrzeuggewicht (Gesamt)</p>
                            <div className="text-4xl font-black tracking-tighter">{totalWeight.toLocaleString('de-DE')} kg</div>
                        </div>
                    </div>

                    {isOverloaded && (
                        <div className="mt-4 bg-white/20 rounded-xl py-2 px-3 text-sm font-bold flex items-center justify-center gap-2 animate-pulse border border-white/30 shadow-sm">
                            <AlertTriangle className="w-5 h-5" />
                            <span>Verdacht auf Überladung</span>
                        </div>
                    )}
                </div>

                <WoodFormulaDisplay values={{ totalVol: totalVol.toFixed(2), factor: solidFactor, solidVol: solidVolume.toFixed(2), density: currentDensity, weight: calculatedLoadWeight }} />
            </div>
        )}
        
        <PrintButton />
      </div>
      <AppVersionFooter />
    </div>
  );
}

// --- OVERLOAD CALCULATOR ---
// Kompakte TBNR-Stufen für Überladung ([Schwellenwert %, TBNR]) – Bußgeld & Punkte kommen dynamisch aus Tatbestaende.json
const OVERLOAD_TBNR_TABLES = {
    standard: {
        driver: {
            comb_gt7500:    [[30, '334725'], [25, '334724'], [20, '334723'], [15, '334722'], [10, '334721'], [5, '334720'], [2, '334220']],
            comb_le7500:    [[30, '334746'], [25, '334745'], [20, '334744'], [15, '334246'], [10, '334245'], [5, '334244']],
            trailer_le2000: [[30, '334698'], [25, '334697'], [20, '334696'], [15, '334198'], [10, '334197'], [5, '334196']],
            trailer_gt2000: [[30, '334641'], [25, '334640'], [20, '334639'], [15, '334638'], [10, '334637'], [5, '334636'], [2, '334136']],
            kfz_le7500:     [[30, '334662'], [25, '334661'], [20, '334660'], [15, '334162'], [10, '334161'], [5, '334160']],
            kfz_gt7500:     [[30, '334605'], [25, '334604'], [20, '334603'], [15, '334602'], [10, '334601'], [5, '334600'], [2, '334100']]
        },
        owner: {
            comb_gt7500:    [[25, '331896'], [20, '331895'], [15, '331894'], [10, '331893'], [5, '331892'], [2, '331248']],
            comb_le7500:    [[30, '331918'], [25, '331917'], [20, '331916'], [15, '331274'], [10, '331273'], [5, '331272']],
            trailer_le2000: [[30, '331870'], [25, '331869'], [20, '331868'], [15, '331228'], [10, '331227'], [5, '331226']],
            trailer_gt2000: [[25, '331824'], [20, '331823'], [15, '331822'], [10, '331821'], [5, '331820'], [2, '331166']],
            kfz_le7500:     [[30, '331846'], [25, '331845'], [20, '331844'], [15, '331192'], [10, '331191'], [5, '331190']],
            kfz_gt7500:     [[25, '331788'], [20, '331787'], [15, '331786'], [10, '331785'], [5, '331784'], [2, '331130']]
        }
    },
    hazmat: {
        driver: {
            comb_gt7500:    [[30, '334725'], [25, '334724'], [20, '334723'], [15, '334722'], [10, '334721'], [5, '334720'], [2, '334220']],
            comb_le7500:    [[30, '334752'], [25, '334751'], [20, '334750'], [15, '334246'], [10, '334245'], [5, '334244']],
            trailer_le2000: [[30, '334704'], [25, '334703'], [20, '334702'], [15, '334198'], [10, '334197'], [5, '334196']],
            trailer_gt2000: [[30, '334647'], [25, '334646'], [20, '334645'], [15, '334644'], [10, '334643'], [5, '334642'], [2, '334136']],
            kfz_le7500:     [[30, '334668'], [25, '334667'], [20, '334666'], [15, '334162'], [10, '334161'], [5, '334160']],
            kfz_gt7500:     [[30, '334611'], [25, '334610'], [20, '334609'], [15, '334608'], [10, '334607'], [5, '334606'], [2, '334100']]
        },
        owner: {
            comb_gt7500:    [[25, '331902'], [20, '331901'], [15, '331900'], [10, '331899'], [5, '331898'], [2, '331248']],
            comb_le7500:    [[30, '331924'], [25, '331923'], [20, '331922'], [15, '331274'], [10, '331273'], [5, '331272']],
            trailer_le2000: [[30, '331876'], [25, '331875'], [20, '331874'], [15, '331228'], [10, '331227'], [5, '331226']],
            trailer_gt2000: [[25, '334830'], [20, '334829'], [15, '334828'], [10, '331827'], [5, '331826'], [2, '331166']],
            kfz_le7500:     [[30, '331850'], [25, '331849'], [20, '331848'], [15, '331192'], [10, '331191'], [5, '331190']],
            kfz_gt7500:     [[25, '331794'], [20, '331793'], [15, '331792'], [10, '331791'], [5, '331790'], [2, '331130']]
        }
    }
};

const getOverloadFineData = (percentage, allowed, isTrailer, isCombination, role, isHazmat = false) => {
    if (percentage < 2) return null; // Toleranzbereich

    const group = isHazmat ? OVERLOAD_TBNR_TABLES.hazmat : OVERLOAD_TBNR_TABLES.standard;
    const roleTables = group[role];
    if (!roleTables) return null;

    const key = isCombination
        ? (allowed > 7500 ? 'comb_gt7500' : 'comb_le7500')
        : isTrailer
            ? (allowed > 2000 ? 'trailer_gt2000' : 'trailer_le2000')
            : (allowed > 7500 ? 'kfz_gt7500' : 'kfz_le7500');

    const tiers = roleTables[key];
    if (!tiers) return null;

    const match = tiers.find(([threshold]) => (threshold === 2 ? percentage >= 2 : percentage > threshold));
    if (!match) return null;

    const resolved = lookupTbnr(match[1], {
        fallbackCost: '—',
        fallbackPoints: '—',
        zeroPointsLabel: '0',
        pointsSuffix: ''
    });

    return {
        cost: resolved.cost,
        points: resolved.points,
        ban: '',
        tbnr: resolved.tbnr,
        fromJson: resolved.fromJson,
        missingFromJson: resolved.missingFromJson
    };
};

// Komponente für den Ausdruck des Rechenwegs (robust gegen fehlende Daten)
const PrintFormulaDisplay = ({ result }) => {
    if (!result || typeof result.actual === 'undefined' || isNaN(result.actual)) return null;
    
    const isOk = !result.isOverloaded;
    const diffColor = isOk ? '#16a34a' : '#dc2626'; 
    const diffText = isOk ? (result.difference < 0 ? 'Unterladung' : 'Differenz') : 'Überladung';
    const diffSign = result.difference > 0 ? '+' : '';

    return (
        <div style={{ 
            marginTop: '10px', 
            marginBottom: '10px', 
            paddingLeft: '10px', 
            borderLeft: `3px solid ${diffColor}`, 
            fontSize: '12px',
            fontFamily: 'monospace'
        }}>
            <strong style={{ fontFamily: 'sans-serif', fontSize: '13px' }}>Rechenweg:</strong><br />
            <table style={{ borderCollapse: 'collapse', marginTop: '4px' }}>
                <tbody>
                    <tr>
                        <td style={{ paddingRight: '15px' }}>Gewogen (Ist):</td>
                        <td style={{ textAlign: 'right' }}>{Number(result.actual || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', borderBottom: '1px solid #000' }}>- Toleranz:</td>
                        <td style={{ textAlign: 'right', borderBottom: '1px solid #000' }}>{Number(result.tolerance || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', fontWeight: 'bold' }}>= Vorwerfbar (Netto):</td>
                        <td style={{ textAlign: 'right', fontWeight: 'bold' }}>{Number(result.netWeight || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', borderBottom: '1px solid #000' }}>- Zulässiges Gewicht (zGM):</td>
                        <td style={{ textAlign: 'right', borderBottom: '1px solid #000' }}>{Number(result.allowed || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', fontWeight: 'bold', color: diffColor }}>= {diffText}:</td>
                        <td style={{ textAlign: 'right', fontWeight: 'bold', color: diffColor }}>{diffSign}{Number(result.difference || 0).toLocaleString()} kg</td>
                    </tr>
                </tbody>
            </table>
            {result.isOverloaded && result.allowed > 0 && (
                <div style={{ marginTop: '6px', fontSize: '11px' }}>
                    <strong>Prozentuale Formel:</strong><br />
                    ({Number(result.difference || 0).toLocaleString()} kg / {Number(result.allowed || 0).toLocaleString()} kg) × 100 = <strong>{Number(result.percentage || 0).toFixed(2)} %</strong>
                </div>
            )}
        </div>
    );
};

// Simple display component for print (non-interactive)
const PrintFineDisplay = ({ result, isTrailer, isCombination, isHazmat = false }) => {
    // Abonniert Cache-Updates, löst aber selbst keinen Download aus (erst beim PDF-Klick)
    useTatbestaende(false);
    if (!result || !result.isOverloaded || result.percentage < 2) return null;
    const driverFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'driver', isHazmat);
    const ownerFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'owner', isHazmat);
 
    return (
        <div style={{ marginTop: '10px' }}>
            {driverFine && (
               <div style={{ marginBottom: '5px' }}>
                   <strong>Fahrer{isHazmat ? ' (Gefahrgut)' : ''}:</strong> {driverFine.cost}, {driverFine.points} Pkt (TBNR: {driverFine.tbnr})
               </div>
            )}
            {ownerFine && (
                <div>
                   <strong>Halter{isHazmat ? ' (Gefahrgut)' : ''}:</strong> {ownerFine.cost}, {ownerFine.points} Pkt (TBNR: {ownerFine.tbnr})
               </div>
            )}
        </div>
    );
};
 
const FineDisplay = ({ result, isTrailer, isCombination, isHazmat = false }) => {
    const [showDriver, setShowDriver] = useState(false);
    const [showOwner, setShowOwner] = useState(false);
    // Tatbestaende.json erst nachladen, wenn Fahrer- oder Halter-Tatbestand tatsächlich aufgeklappt wird
    const { isLoading: isBkatLoading } = useTatbestaende(showDriver || showOwner);
 
    if (!result || !result.isOverloaded || result.percentage < 2) return null;
 
    const driverFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'driver', isHazmat);
    const ownerFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'owner', isHazmat);
 
    return (
        <div className="mt-4 space-y-2 no-print">
            <button onClick={() => setShowDriver(!showDriver)} className="w-full flex justify-between items-center px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold uppercase transition-colors">
               <span>Tatbestand Fahrer{isHazmat ? ' (Gefahrgut)' : ''}</span>
               {showDriver ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
           </button>
           {showDriver && (
               isBkatLoading ? (
                   <div className="bg-slate-800 text-slate-200 p-3 rounded-lg text-xs flex items-center gap-2">
                       <RotateCw className="w-4 h-4 animate-spin text-amber-400" />
                       <span>Tatbestandsdaten werden geladen...</span>
                   </div>
               ) : driverFine ? (
                   <div className="bg-slate-800 text-white p-3 rounded-lg text-xs">
                        <div className="grid grid-cols-2 gap-2">
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld (Fahrer)</div><div className="text-xl font-black text-amber-400">{driverFine.cost}</div></div>
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-lg font-bold">{driverFine.points}</div></div>
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-xs font-mono bg-slate-700 px-1 py-0.5 rounded inline-block">{driverFine.tbnr}</div></div>
                           {driverFine.ban && (
                               <div><div className="text-[10px] text-slate-400 uppercase font-bold">Fahrverbot</div><div className="text-sm font-bold text-red-400">{driverFine.ban}</div></div>
                           )}
                        </div>
                        {driverFine.missingFromJson && (
                            <div className="mt-2 pt-2 border-t border-slate-700 text-[10px] text-slate-300">
                                Bußgeld &amp; Punkte werden automatisch aus <span className="font-mono">Tatbestaende.json</span> geladen.
                            </div>
                        )}
                   </div>
               ) : (
                   <div className="bg-slate-50 border border-slate-200 text-slate-600 p-2.5 rounded-lg text-[11px] font-medium">
                       Kein Tatbestand in diesem Überladungsbereich.
                   </div>
               )
            )}
            <button onClick={() => setShowOwner(!showOwner)} className="w-full flex justify-between items-center px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold uppercase transition-colors">
               <span>Tatbestand Halter{isHazmat ? ' (Gefahrgut)' : ''}</span>
                {showOwner ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
           </button>
            {showOwner && (
               isBkatLoading ? (
                   <div className="bg-slate-700 text-slate-200 p-3 rounded-lg text-xs flex items-center gap-2">
                       <RotateCw className="w-4 h-4 animate-spin text-amber-400" />
                       <span>Tatbestandsdaten werden geladen...</span>
                   </div>
               ) : ownerFine ? (
                   <div className="bg-slate-700 text-white p-3 rounded-lg text-xs">
                        <div className="grid grid-cols-2 gap-2">
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld (Halter)</div><div className="text-xl font-black text-amber-400">{ownerFine.cost}</div></div>
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-lg font-bold">{ownerFine.points}</div></div>
                           <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-xs font-mono bg-slate-600 px-1 py-0.5 rounded inline-block">{ownerFine.tbnr}</div></div>
                           {ownerFine.ban && (
                               <div><div className="text-[10px] text-slate-400 uppercase font-bold">Fahrverbot</div><div className="text-sm font-bold text-red-400">{ownerFine.ban}</div></div>
                           )}
                        </div>
                        {ownerFine.missingFromJson && (
                            <div className="mt-2 pt-2 border-t border-slate-600 text-[10px] text-slate-300">
                                Bußgeld &amp; Punkte werden automatisch aus <span className="font-mono">Tatbestaende.json</span> geladen.
                            </div>
                        )}
                    </div>
               ) : (
                   <div className="bg-slate-50 border border-slate-200 text-slate-600 p-2.5 rounded-lg text-[11px] font-medium">
                       Kein Tatbestand in diesem Überladungsbereich.
                   </div>
               )
            )}
        </div>
    );
}
 
function OverloadCalculator({ onSwitch, onBack }) {
  const [mode, setMode] = useState('single'); 
  const [isCommercial, setIsCommercial] = useState(false);
  const [isHazmat, setIsHazmat] = useState(false);
  const [useCustomTolerance, setUseCustomTolerance] = useState(false); 
  
  const [allowedWeight1, setAllowedWeight1] = useState('');
  const [actualWeight1, setActualWeight1] = useState('');
  const [customTol1, setCustomTol1] = useState(''); 
 
  const [allowedWeight2, setAllowedWeight2] = useState('');
  const [actualWeight2, setActualWeight2] = useState('');
  const [customTol2, setCustomTol2] = useState(''); 
  
  const [totalAllowed, setTotalAllowed] = useState('');
  const [result, setResult] = useState(null);
  
  const dateTime = typeof useDateTime === 'function' ? useDateTime() : new Date().toLocaleDateString();
 
  const standardTotalWeights = [
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Leichte Fahrzeugkombination (z.B. PKW)', val: '7500', detail: '7,5 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Fahrzeugkombination unter 4 Achsen', val: '28000', detail: '28,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: '4 Achsen (Zugmaschine bis 25 t)', val: '35000', detail: '35,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: '4 Achsen (Regelfall)', val: '36000', detail: '36,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Fahrzeugkombination ab 5 Achsen', val: '40000', detail: '40,0 t' },
      { group: 'Kombinierter Verkehr', label: '2-Achs-Zugm. + 3-Achs-Anhänger', val: '42000', detail: '42,0 t' },
      { group: 'Kombinierter Verkehr', label: '3-Achs-Zugm. + 2/3-Achs-Anhänger', val: '44000', detail: '44,0 t' }
  ];
 
  useEffect(() => {
    setResult(null); setAllowedWeight2(''); setActualWeight2(''); setTotalAllowed('');
    setCustomTol2(''); 
  }, [mode]);
 
  useEffect(() => {
    if (mode === 'single') { if (!actualWeight1) { setResult(null); return; } } 
    else { if (!actualWeight1 || !actualWeight2) { setResult(null); return; } }
 
    const calculateForVehicle = (allowedStr, actualStr, customTolStr) => {
        const allowed = parseFloat(allowedStr);
        const actual = parseFloat(actualStr);
        if (isNaN(actual)) return null;
 
        let tolerance = 0;
        if (useCustomTolerance) {
             tolerance = parseFloat(customTolStr) || 0;
        } else {
             if (actual <= 10000) tolerance = 20;
             else if (actual <= 40000) tolerance = 40;
             else tolerance = 60;
        }
 
        let netWeightRaw = actual - tolerance;
        let netWeight = (allowed > 0 && allowed <= 3500) ? Math.floor(netWeightRaw) : Math.ceil(netWeightRaw);
        if (isNaN(allowed) || allowed === 0) netWeight = Math.ceil(netWeightRaw);
        
        let difference = isNaN(allowed) || allowed === 0 ? 0 : netWeight - allowed;
        let percentage = (difference > 0 && allowed > 0) ? (difference / allowed) * 100 : 0;
        
        return {
            actual, allowed, tolerance, netWeight, difference, percentage, 
            isOverloaded: allowed > 0 && difference > 0, isValidInput: !isNaN(actual) 
        };
    };
 
    const res1 = calculateForVehicle(allowedWeight1, actualWeight1, customTol1);
    let res2 = null;
    let resTotal = null;
 
    if (mode === 'combination') {
        res2 = calculateForVehicle(allowedWeight2, actualWeight2, customTol2);
        
        if (res1 && res2) {
            const sumNet = res1.netWeight + res2.netWeight;
            const limit = parseFloat(totalAllowed);
 
            let diff = (!isNaN(limit) && limit > 0) ? sumNet - limit : 0;
            let perc = (diff > 0 && limit > 0) ? (diff / limit) * 100 : 0;
 
            resTotal = {
               actual: res1.actual + res2.actual, 
               allowed: limit,
               tolerance: res1.tolerance + res2.tolerance,
               netWeight: sumNet,
               difference: diff,
               percentage: perc,
               isOverloaded: limit > 0 && diff > 0,
               isValidInput: !isNaN(limit) && limit > 0
            };
        }
    }
    setResult({ vehicle1: res1, vehicle2: res2, total: resTotal });
  }, [allowedWeight1, actualWeight1, allowedWeight2, actualWeight2, totalAllowed, mode, customTol1, customTol2, useCustomTolerance]);

  // Prüft, ob im Überladungsrechner Eingaben oder Optionen aktiv sind
  const hasValues = Boolean(
    isCommercial || isHazmat || useCustomTolerance ||
    allowedWeight1 || actualWeight1 || customTol1 ||
    allowedWeight2 || actualWeight2 || customTol2 ||
    totalAllowed || result
  );
 
  const resetForm = () => { 
      setIsCommercial(false); setIsHazmat(false);
      setAllowedWeight1(''); setActualWeight1(''); setAllowedWeight2('');
      setActualWeight2(''); setTotalAllowed(''); setCustomTol1('');
      setCustomTol2(''); setUseCustomTolerance(false); setResult(null); 
  };
 
  const checkConfiscation = (res) => {
      if (!res || !isCommercial || !res.isOverloaded) return false;
      if (res.allowed > 3500 && res.percentage >= 15) return true;
      if (res.allowed > 0 && res.allowed <= 3500 && res.percentage >= 20) return true;
      return false;
  };
 
  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      
      {/* PRINT VIEW ONLY */}
      <style>
        {`
          @media print {
            @page { 
              size: A4; 
              margin: 1.2cm; 
            }
            .print-section { 
              page-break-after: avoid !important; 
              break-after: avoid !important; 
              margin-bottom: 5px !important;
            }
            .print-result-box { 
              page-break-inside: avoid !important; 
              break-inside: avoid !important; 
            }
            .print-table th, .print-table td {
              padding: 4px 6px !important;
              font-size: 10.5px !important;
            }
          }
        `}
      </style>
      <div className="print-only print-container">
        <h1 className="print-title">Gewichts-Protokoll</h1>
        <div className="print-meta">Erstellt am: {dateTime}</div>
 
        <h2 className="print-section">Fahrzeugdaten & Messwerte</h2>
        <table className="print-table">
           <thead>
               <tr>
                   <th>Fahrzeugteil</th>
                   <th>Zul. Gesamt (zGM)</th>
                   <th>Gewogen (Ist)</th>
                   <th>Toleranz{useCustomTolerance && ' (Manuell)'}</th>
                   <th>Vorwerfbar (Netto)</th>
              </tr>
           </thead>
           <tbody>
               <tr>
                   <td>{mode === 'single' ? 'Einzelfahrzeug' : 'Zugmaschine'}</td>
                   <td>{allowedWeight1 || 0} kg</td>
                   <td>{actualWeight1 || 0} kg</td>
                   <td>-{result?.vehicle1?.tolerance || 0} kg</td>
                   <td><strong>{result?.vehicle1?.netWeight?.toLocaleString() || 0} kg</strong></td>
               </tr>
                {mode === 'combination' && (
              <tr>
                   <td>Anhänger</td>
                   <td>{allowedWeight2 || 0} kg</td>
                   <td>{actualWeight2 || 0} kg</td>
                   <td>-{result?.vehicle2?.tolerance || 0} kg</td>
                   <td><strong>{result?.vehicle2?.netWeight?.toLocaleString() || 0} kg</strong></td>
               </tr>
                )}
           </tbody>
        </table>
 
        <h2 className="print-section">Ergebnis & Auswertung</h2>
        {result && (
        <>
            {/* RESULTS VEHICLE 1 */}
            <div className="print-result-box">
               <div className="print-result-header">{mode === 'single' ? 'Fahrzeug' : 'Zugmaschine'}</div>
               <div>Status: {result.vehicle1?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.vehicle1?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.vehicle1} />
 
               {checkConfiscation(result.vehicle1) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.vehicle1} isTrailer={false} isCombination={false} isHazmat={isHazmat} />
           </div>
 
            {/* RESULTS VEHICLE 2 */}
            {mode === 'combination' && result.vehicle2 && (
            <div className="print-result-box">
               <div className="print-result-header">Anhänger</div>
               <div>Status: {result.vehicle2?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.vehicle2?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.vehicle2} />
 
               {checkConfiscation(result.vehicle2) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.vehicle2} isTrailer={true} isCombination={false} isHazmat={isHazmat} />
           </div>
            )}
 
            {/* RESULTS TOTAL */}
            {mode === 'combination' && result.total && (
            <div className="print-result-box">
               <div className="print-result-header">Gesamtzug</div>
               <table className="print-table" style={{marginBottom: 5}}>
                    <tbody>
                       <tr><th>Zul. Gesamtgewicht Zug</th><td>{totalAllowed || 0} kg</td></tr>
                       <tr><th>Summe Netto-Gewichte</th><td>{result.total?.netWeight?.toLocaleString()} kg</td></tr>
                   </tbody>
               </table>
               <div>Status: {result.total?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.total?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.total} />
 
               {checkConfiscation(result.total) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.total} isTrailer={false} isCombination={true} isHazmat={isHazmat} />
           </div>
            )}
        </>
        )}
      </div>

      <div className="bg-blue-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-blue-900/10 no-print">
       <div className="flex items-center gap-2 min-w-0">
         {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
         <div className="min-w-0">
           <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Scale className="w-5 h-5 shrink-0" /><span className="truncate">Überladungsrechner</span></h1>
           <p className="text-blue-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
         </div>
       </div>
        {typeof HeaderLogo !== 'undefined' && <HeaderLogo />}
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

        {/* Werte zurücksetzen Button (oben) */}
        <button
            type="button"
            onClick={resetForm}
            disabled={!hasValues}
            className={`w-full py-2.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                hasValues
                    ? 'bg-white border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 shadow-sm active:scale-[0.99] cursor-pointer'
                    : 'bg-slate-100/70 border-slate-200/80 text-slate-400 cursor-not-allowed'
            }`}
        >
            <RotateCcw className="w-4 h-4" />
            <span>Werte zurücksetzen</span>
        </button>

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
