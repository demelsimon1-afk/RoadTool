import React, { useState, useEffect } from 'react';
import {
  Scale, AlertTriangle, Box, Truck, ShieldCheck, Trees, Ruler, Clock, CheckSquare, Droplets, Weight, Edit3, Calculator, RotateCw, RotateCcw, Eye, EyeOff, Download, Home
} from 'lucide-react';
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  InputWithIcon, AppVersionFooter, FormulaFraction, CalculationToggle
} from './shared.jsx';
// ... existing code ...
  const totalWeight = (parseFloat(emptyWeight) || 0) + calculatedLoadWeight;
  const difference = totalWeight - maxWeight;
  const isOverloaded = maxWeight > 0 && difference > 0;

  // Prüft, ob im Holzgewichtsrechner bereits Eingaben vorhanden sind
  const hasValues = Boolean(
    tractorWeight ||
    trailerWeight ||
    allowedWeight ||
    length ||
    width ||
    height ||
    length2 ||
    width2 ||
    height2 ||
    woodType !== 'Akazie ganz frisch'
  );

  // Setzt alle Eingabewerte im Holzgewichtsrechner zurück (Fahrzeugtyp bleibt erhalten)
  const resetForm = () => {
    setAllowedWeight('');
    setTractorWeight('');
    setTrailerWeight('');
    setEmptyWeight('');
    setLength('');
    setWidth('');
    setHeight('');
    setLength2('');
    setWidth2('');
    setHeight2('');
    setWoodType('Akazie ganz frisch');
  };

  return (
// ... existing code ...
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

        {/* Zurücksetzen-Button analog zum restlichen App-Design */}
        <button
          type="button"
          onClick={resetForm}
          disabled={!hasValues}
          className={`w-full py-3.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            hasValues
              ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.99] shadow-sm cursor-pointer'
              : 'bg-slate-100/60 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Werte zurücksetzen</span>
        </button>

        {calculatedLoadWeight > 0 && (
// ... existing code ...
  // Prüft, ob im Überladungsrechner bereits Eingaben oder Optionen gesetzt sind
  const hasValues = Boolean(
      isCommercial || isHazmat || useCustomTolerance ||
      allowedWeight1 || actualWeight1 || customTol1 ||
      allowedWeight2 || actualWeight2 || customTol2 ||
      totalAllowed
  );

  // Setzt alle Eingabewerte und Checkbox-Optionen zurück (Fahrzeugmodus bleibt erhalten)
  const resetForm = () => {
      setIsCommercial(false); setIsHazmat(false); setUseCustomTolerance(false);
      setAllowedWeight1(''); setActualWeight1(''); setAllowedWeight2('');
      setActualWeight2(''); setTotalAllowed(''); setCustomTol1('');
      setCustomTol2(''); setResult(null);
  };
 
  const checkConfiscation = (res) => {
// ... existing code ...
               <div className="space-y-2">
                    {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM Gesamtzug Manuell (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)}/> : <input className="w-full border rounded p-2 text-sm" placeholder="Manuell zGM (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)} />}
               </div>
           </div>
        )}

        {/* Zurücksetzen-Button direkt unterhalb der Eingabekarten */}
        <button
          type="button"
          onClick={resetForm}
          disabled={!hasValues}
          className={`w-full py-3.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            hasValues
              ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.99] shadow-sm cursor-pointer'
              : 'bg-slate-100/60 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Werte zurücksetzen</span>
        </button>
      </div>
 
      {result && (
// ... existing code ...
                   {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.total.actual, tolerance: result.total.tolerance, net: result.total.netWeight, allowed: result.total.allowed, diff: result.total.difference, percent: result.total.percentage }} isTotal={true} />}
                   <FineDisplay result={result.total} isTrailer={false} isCombination={true} isHazmat={isHazmat} />
               </div>
            )}
          
         {typeof PrintButton !== 'undefined' && <PrintButton needsBkat={true} />}
// ... existing code ...
