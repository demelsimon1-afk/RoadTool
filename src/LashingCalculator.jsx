import React, { useState, useEffect, useRef } from 'react';
import {
  Scale, AlertTriangle, CheckCircle, Info, Box, Truck, ShieldCheck, Clock, Settings, ChevronRight, ChevronDown, Gavel, X, Calculator, Smartphone, RotateCw, RotateCcw, Car, Eye, EyeOff, BookOpen, Home
} from 'lucide-react';
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  InputWithIcon, AppVersionFooter, FormulaFraction, CalculationToggle,
  BkatRow, LashingStrapIcon, SpiritLevelIcon
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

const DiagonalLashingIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <path d="M2 2l4 4" />
    <path d="M22 2l-4 4" />
    <path d="M2 22l4-4" />
    <path d="M22 22l-4-4" />
  </svg>
);

// --- FAHRZEUGAUFBAU GRAFIKEN (NIEDERZURREN) ---
const VanBoxSvg = ({ className = "w-28 h-12" }) => (
  <svg viewBox="0 0 190 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="95" cy="70" rx="80" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Kastenaufbau / Karosserie Sprinter */}
    <path
      d="M14 56 V20 C14 15 17 12 22 12 H108 C116 12 122 15 128 22 L146 37 L169 41 C173 42 175 45 175 49 V56 C175 59 173 61 170 61 H156 C156 51 138 51 138 61 H54 C54 51 36 51 36 61 H19 C16 61 14 59 14 56 Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Dachsicke & Seitenlinie */}
    <line x1="20" y1="17" x2="111" y2="17" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
    <line x1="16" y1="44" x2="140" y2="44" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
    {/* Trennlinie Fahrerhaus */}
    <line x1="112" y1="13" x2="112" y2="60" stroke="currentColor" strokeWidth="1.8" />
    {/* Seitenfenster Fahrerhaus */}
    <path
      d="M117 19 H126 L141 36 H117 Z"
      fill="#ffffff"
      fillOpacity="0.9"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Schiebetür-Kontur */}
    <rect x="72" y="20" width="35" height="37" rx="1.5" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.55" />
    <line x1="76" y1="39" x2="81" y2="39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="169" y="45" width="5" height="6" rx="1" fill="#f59e0b" />
    <rect x="14" y="44" width="3.5" height="9" rx="1" fill="#ef4444" />
    {/* Räder */}
    <circle cx="45" cy="61" r="10" fill="#1e293b" stroke="currentColor" strokeWidth="2" />
    <circle cx="45" cy="61" r="4.2" fill="#cbd5e1" />
    <circle cx="147" cy="61" r="10" fill="#1e293b" stroke="currentColor" strokeWidth="2" />
    <circle cx="147" cy="61" r="4.2" fill="#cbd5e1" />
  </svg>
);

const FlatbedConstructionTruckSvg = ({ className = "w-32 h-12" }) => (
  <svg viewBox="0 0 215 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="107" cy="70" rx="95" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Baustellen-Ladung (Paletten / Baustoffe auf der offenen Pritsche) */}
    <rect
      x="20"
      y="31"
      width="38"
      height="12"
      rx="1"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <line x1="20" y1="39" x2="58" y2="39" stroke="currentColor" strokeWidth="1.2" />
    <rect
      x="66"
      y="27"
      width="42"
      height="16"
      rx="1"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <line x1="66" y1="33" x2="108" y2="33" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
    <line x1="66" y1="39" x2="108" y2="39" stroke="currentColor" strokeWidth="1.2" />
    {/* Hohe Stirnwand / Kabinenschutzgitter direkt hinter dem Fahrerhaus */}
    <rect
      x="129"
      y="14"
      width="5"
      height="29"
      rx="1"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <line x1="129" y1="20" x2="134" y2="20" stroke="currentColor" strokeWidth="1.3" />
    <line x1="129" y1="26" x2="134" y2="26" stroke="currentColor" strokeWidth="1.3" />
    <line x1="129" y1="32" x2="134" y2="32" stroke="currentColor" strokeWidth="1.3" />
    <line x1="129" y1="38" x2="134" y2="38" stroke="currentColor" strokeWidth="1.3" />
    {/* Niedrige, offene Bordwände der Pritsche */}
    <rect
      x="10"
      y="43"
      width="124"
      height="13"
      rx="1"
      fill="currentColor"
      fillOpacity="0.32"
      stroke="currentColor"
      strokeWidth="2.1"
    />
    {/* Bordwand-Rungen / Verschlüsse */}
    <line x1="51" y1="43" x2="51" y2="56" stroke="currentColor" strokeWidth="1.8" />
    <line x1="93" y1="43" x2="93" y2="56" stroke="currentColor" strokeWidth="1.8" />
    {/* Rundumleuchte auf dem Fahrerhausdach */}
    <rect x="155" y="10" width="6" height="4" rx="1.5" fill="#f59e0b" />
    {/* LKW-Fahrerhaus (Baustellen-Pritschenwagen) */}
    <path
      d="M138 56 V20 C138 16 141 14 145 14 H174 C180 14 184 17 186 22 L192 36 L199 39 C201 40 202 42 202 46 V56 H138 Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Fenster LKW-Fahrerhaus */}
    <path
      d="M168 19 H182 L188 34 H168 Z"
      fill="#ffffff"
      fillOpacity="0.92"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="197" y="46" width="4.5" height="5.5" rx="1" fill="#f59e0b" />
    <rect x="10" y="48" width="3" height="5" rx="0.5" fill="#ef4444" />
    {/* LKW-Räder */}
    <circle cx="38" cy="61" r="9" fill="#1e293b" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="38" cy="61" r="3.6" fill="#cbd5e1" />
    <circle cx="176" cy="61" r="9" fill="#1e293b" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="176" cy="61" r="3.6" fill="#cbd5e1" />
  </svg>
);

const TautlinerSemiSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-32 h-12" }) => (
  <svg viewBox="0 0 225 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="112" cy="70" rx="102" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Sattelauflieger Schiebeplane (Tautliner) */}
    <rect
      x="8"
      y="9"
      width="148"
      height="44"
      rx="2"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2.3"
    />
    {/* Dachholm & Planen-Unterkante */}
    <line x1="8" y1="14" x2="156" y2="14" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.6" />
    <line x1="8" y1="48" x2="156" y2="48" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
    {/* Senkrechte Rungen */}
    <line x1="45" y1="9" x2="45" y2="53" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
    <line x1="82" y1="9" x2="82" y2="53" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
    <line x1="119" y1="9" x2="119" y2="53" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
    {/* Planenspanner / Schnallen unten */}
    {[16, 26, 36, 54, 64, 74, 90, 100, 110, 128, 138, 148].map((sx) => (
      <line key={sx} x1={sx} y1="48" x2={sx} y2="53" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
    ))}
    {/* Code-Badge auf der Plane */}
    <rect x="49" y="21" width="66" height="18" rx="3" fill={badgeColor} />
    <text x="82" y="33" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fontWeight="900" fill="#ffffff" letterSpacing="0.5">
      {codeLabel}
    </text>
    {/* Chassis Auflieger & Palettenkasten */}
    <line x1="8" y1="56" x2="158" y2="56" stroke="currentColor" strokeWidth="2.5" />
    <rect x="72" y="56" width="28" height="6" rx="1" fill="currentColor" fillOpacity="0.45" />
    {/* Sattelzugmaschine */}
    <path
      d="M160 56 V20 C160 16 163 14 167 14 H190 C195 14 198 17 200 22 L206 35 L213 38 C215 39 216 41 216 45 V56 H160 Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Fenster Zugmaschine */}
    <path
      d="M186 19 H197 L202 33 H186 Z"
      fill="#ffffff"
      fillOpacity="0.92"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="211" y="46" width="4.5" height="5.5" rx="1" fill="#f59e0b" />
    <rect x="8" y="48" width="3" height="5" rx="0.5" fill="#ef4444" />
    {/* 3 Auflieger-Achsen */}
    {[22, 38, 54].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
        <circle cx={cx} cy="62" r="3.2" fill="#cbd5e1" />
      </g>
    ))}
    {/* Zugmaschinen-Räder */}
    <circle cx="168" cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="168" cy="62" r="3.2" fill="#cbd5e1" />
    <circle cx="202" cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="202" cy="62" r="3.2" fill="#cbd5e1" />
  </svg>
);

const HamburgerVerdeckTruckSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-32 h-12" }) => (
  <svg viewBox="0 0 215 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="107" cy="70" rx="95" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Hamburger Verdeck: Eckiger Planenaufbau oben + hohe Bordwände */}
    <rect
      x="10"
      y="10"
      width="124"
      height="34"
      rx="1.5"
      fill="currentColor"
      fillOpacity="0.11"
      stroke="currentColor"
      strokeWidth="2.1"
    />
    {/* Obere Planenkante / Dachholm */}
    <line x1="10" y1="15" x2="134" y2="15" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
    {/* Senkrechte Spriegel / Planenstreben */}
    <line x1="41" y1="10" x2="41" y2="44" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" />
    <line x1="72" y1="10" x2="72" y2="44" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" />
    <line x1="103" y1="10" x2="103" y2="44" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" />
    {/* Zickzack-Zollschnur / Planenösen auf der Plane */}
    <path
      d="M14 40 L20 35 L26 40 L32 35 L38 40 M45 40 L51 35 L57 40 L63 35 L69 40 M76 40 L82 35 L88 40 L94 35 L100 40 M107 40 L113 35 L119 40 L125 35 L131 40"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeOpacity="0.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Code-L-Badge auf der Plane */}
    <rect x="44" y="17" width="56" height="15" rx="2.5" fill={badgeColor} />
    <text x="72" y="27.5" textAnchor="middle" fontSize="9" fontFamily="sans-serif" fontWeight="900" fill="#ffffff" letterSpacing="0.5">
      {codeLabel}
    </text>
    {/* Hohe feste Alubordwände (kennzeichnend für Hamburger Verdeck) */}
    <rect
      x="10"
      y="44"
      width="124"
      height="12"
      rx="1"
      fill="currentColor"
      fillOpacity="0.32"
      stroke="currentColor"
      strokeWidth="2.1"
    />
    {/* Bordwand-Rungen / Verschlüsse */}
    <line x1="51" y1="44" x2="51" y2="56" stroke="currentColor" strokeWidth="1.8" />
    <line x1="93" y1="44" x2="93" y2="56" stroke="currentColor" strokeWidth="1.8" />
    {/* LKW-Fahrerhaus (Verteiler-LKW 7,5t - 12t) */}
    <path
      d="M138 56 V20 C138 16 141 14 145 14 H174 C180 14 184 17 186 22 L192 36 L199 39 C201 40 202 42 202 46 V56 H138 Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Fenster LKW-Fahrerhaus */}
    <path
      d="M168 19 H182 L188 34 H168 Z"
      fill="#ffffff"
      fillOpacity="0.92"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="197" y="46" width="4.5" height="5.5" rx="1" fill="#f59e0b" />
    <rect x="10" y="48" width="3" height="5" rx="0.5" fill="#ef4444" />
    {/* LKW-Räder */}
    <circle cx="38" cy="61" r="9" fill="#1e293b" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="38" cy="61" r="3.6" fill="#cbd5e1" />
    <circle cx="176" cy="61" r="9" fill="#1e293b" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="176" cy="61" r="3.6" fill="#cbd5e1" />
  </svg>
);

const PolensprinterSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-28 h-12" }) => (
  <svg viewBox="0 0 190 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="95" cy="70" rx="82" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Planenaufbau (Polensprinter / 3,5t Pritsche-Plane) */}
    <rect
      x="12"
      y="11"
      width="100"
      height="36"
      rx="2"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    {/* Senkrechte Spriegel / Planenstreben */}
    <line x1="45" y1="11" x2="45" y2="47" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" />
    <line x1="78" y1="11" x2="78" y2="47" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" />
    {/* Code-L-Badge auf der Plane */}
    <rect x="35" y="21" width="54" height="16" rx="2.5" fill={badgeColor} />
    <text x="62" y="32" textAnchor="middle" fontSize="9" fontFamily="sans-serif" fontWeight="900" fill="#ffffff" letterSpacing="0.5">
      {codeLabel}
    </text>
    {/* Alubordwand unten */}
    <rect
      x="12"
      y="47"
      width="100"
      height="9"
      rx="1"
      fill="currentColor"
      fillOpacity="0.3"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Typischer Schlafkabinen-Dachspoiler auf Sprinter-Fahrerhaus */}
    <path
      d="M115 25 L115 11 C127 11 135 16 139 25 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Fahrerhaus Sprinter */}
    <path
      d="M115 56 V25 H139 L154 38 L172 42 C175 43 177 45 177 49 V56 H115 Z"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Fenster Fahrerhaus */}
    <path
      d="M120 28 H136 L149 39 H120 Z"
      fill="#ffffff"
      fillOpacity="0.92"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="172" y="45" width="4.5" height="5.5" rx="1" fill="#f59e0b" />
    <rect x="12" y="49" width="3" height="5" rx="0.5" fill="#ef4444" />
    {/* Räder */}
    <circle cx="39" cy="61" r="8.8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="39" cy="61" r="3.6" fill="#cbd5e1" />
    <circle cx="155" cy="61" r="8.8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="155" cy="61" r="3.6" fill="#cbd5e1" />
  </svg>
);

const BoxSemiSvg = ({ codeLabel = "CODE XL", badgeColor = "#059669", className = "w-32 h-12" }) => (
  <svg viewBox="0 0 225 78" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Schatten */}
    <ellipse cx="112" cy="70" rx="102" ry="3.5" fill="currentColor" fillOpacity="0.14" />
    {/* Fester Kofferaufbau (ohne Planenschnallen) */}
    <rect
      x="8"
      y="9"
      width="148"
      height="45"
      rx="1.5"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="2.4"
    />
    {/* Koffer-Sicken / Paneel-Linien */}
    <line x1="8" y1="15" x2="156" y2="15" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
    <line x1="8" y1="49" x2="156" y2="49" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
    <line x1="33" y1="9" x2="33" y2="54" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.3" />
    <line x1="131" y1="9" x2="131" y2="54" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.3" />
    {/* Code-Badge auf dem Koffer */}
    <rect x="49" y="21" width="66" height="18" rx="3" fill={badgeColor} />
    <text x="82" y="33" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fontWeight="900" fill="#ffffff" letterSpacing="0.5">
      {codeLabel}
    </text>
    {/* Chassis Auflieger & Unterfahrschutz */}
    <line x1="8" y1="56" x2="158" y2="56" stroke="currentColor" strokeWidth="2.5" />
    <rect x="72" y="56" width="28" height="6" rx="1" fill="currentColor" fillOpacity="0.45" />
    {/* Sattelzugmaschine */}
    <path
      d="M160 56 V20 C160 16 163 14 167 14 H190 C195 14 198 17 200 22 L206 35 L213 38 C215 39 216 41 216 45 V56 H160 Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Fenster Zugmaschine */}
    <path
      d="M186 19 H197 L202 33 H186 Z"
      fill="#ffffff"
      fillOpacity="0.92"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Scheinwerfer & Rücklicht */}
    <rect x="211" y="46" width="4.5" height="5.5" rx="1" fill="#f59e0b" />
    <rect x="8" y="48" width="3" height="5" rx="0.5" fill="#ef4444" />
    {/* 3 Auflieger-Achsen */}
    {[22, 38, 54].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
        <circle cx={cx} cy="62" r="3.2" fill="#cbd5e1" />
      </g>
    ))}
    {/* Zugmaschinen-Räder */}
    <circle cx="168" cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="168" cy="62" r="3.2" fill="#cbd5e1" />
    <circle cx="202" cy="62" r="8" fill="#1e293b" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="202" cy="62" r="3.2" fill="#cbd5e1" />
  </svg>
);

const LashingDetailTable = ({ data }) => (
  <div className="mt-4 border-t border-slate-200 pt-3">
    <div className="mb-2 text-[10px] text-slate-400 font-bold uppercase tracking-wide">Detaillierte Berechnungswerte</div>
    <table className="w-full text-xs text-left">
      <thead>
        <tr className="text-slate-400 border-b border-slate-100">
          <th className="pb-1 font-bold">Richtung</th>
          <th className="pb-1 font-bold hidden sm:table-cell">Gleit-Reib. µ</th>
          <th className="pb-1 font-bold">Beschl. c</th>
          <th className="pb-1 font-bold hidden sm:table-cell">Winkel α</th>
          <th className="pb-1 font-bold">Formschluss</th>
          <th className="pb-1 font-bold">F<sub>Form</sub> (daN)</th>
          <th className="pb-1 font-bold">f<sub>s</sub></th>
          <th className="pb-1 text-right font-black">Ergebnis</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-5">
        {data.map((row, i) => (
            <tr key={i} className="text-slate-700">
                <td className="py-1.5 font-bold">{row.label}</td>
                <td className="py-1.5 hidden sm:table-cell">{row.mu.toFixed(2).replace('.', ',')}</td>
                <td className="py-1.5">{row.c} g</td>
                <td className="py-1.5 hidden sm:table-cell">{row.angle}°</td>
                <td className="py-1.5">{row.hasFit ? <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Ja</span> : <span className="text-slate-400 text-[10px]">Nein</span>}</td>
                <td className="py-1.5">{row.force}</td>
                <td className="py-1.5 font-mono">{row.safetyFactor ? row.safetyFactor.toString().replace('.', ',') : '-'}</td>
                <td className="py-1.5 text-right font-black">{row.result} Gurte</td>
            </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const LashingFormulaDisplay = ({ values, details, weightClass }) => {
  if (!values) return null;
  const { weightForceN, c, formForceN, mu, alphaRad, stfNewton } = values;
  const isSpecial = !weightClass || weightClass <= 3500;
  const factor = isSpecial ? "1,8" : "2";

  return (
    <CalculationToggle>
        <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2 mb-2 font-bold text-slate-500 uppercase text-[10px]"><Calculator className="w-3 h-3" /><span>Berechnungsformel (Niederzurren)</span></div>
            <div className="mb-2 pb-3">
                <div className="text-[10px] text-slate-400 font-bold mb-1 text-center uppercase">
                    {isSpecial ? 'Berechnung nach Spezialformel (≤ 3,5t)' : 'Berechnung nach VDI 2700 / DIN EN 12195-1 (> 3,5t)'}
                </div>
                <FormulaFraction 
                    label={<span className="italic">n</span>} 
                    equals="=" 
                    numerator={<span>((F<sub>G</sub> · c) - F<sub>Form</sub> - (F<sub>G</sub> · µ)){!isSpecial && <span> · f<sub>s</sub></span>}</span>} 
                    denominator={<span>{factor} · µ · sin(α) · STF</span>} 
                />
                {!isSpecial && (
                    <div className="text-[10px] text-slate-500 text-center mt-2 bg-white py-1 px-2 rounded border border-slate-200 mx-auto w-max font-mono">
                        Sicherheitsbeiwert f<sub>s</sub>: Vorne = <strong>1,25</strong> | Seite & Hinten = <strong>1,1</strong>
                    </div>
                )}
            </div>
            {details && <LashingDetailTable data={details} />}
        </div>
    </CalculationToggle>
  );
};

const AnglePictogram = ({ highlight }) => (
    <svg viewBox="0 0 100 120" className="w-full h-32 mt-2 bg-white rounded-lg border border-indigo-100 p-2 shadow-inner print-safe">
        <defs>
            <marker id={`arrow-${highlight}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <polygon points="0 0, 6 3, 0 6" fill="#ef4444" />
            </marker>
            <marker id={`arrowRev-${highlight}`} markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
                <polygon points="6 0, 0 3, 6 6" fill="#ef4444" />
            </marker>
        </defs>
        <line x1="85" y1="10" x2="85" y2="110" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
        <text x="94" y="60" transform="rotate(90 94 60)" textAnchor="middle" className="text-[6px] fill-slate-400 font-bold uppercase">Fahrzeugseite</text>

        <rect x="10" y="20" width="35" height="40" rx="2" fill="#fcd34d" stroke="#f59e0b" strokeWidth="2" />
        <text x="27" y="42" textAnchor="middle" className="text-[7px] fill-amber-800 font-bold">LADUNG</text>

        <circle cx="45" cy="60" r="2.5" fill="#f59e0b" />
        <circle cx="85" cy="100" r="2.5" fill="#94a3b8" />

        <line x1="45" y1="60" x2="85" y2="100" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />

        <line x1="45" y1="60" x2="85" y2="60" stroke={highlight === 'Y' ? '#ef4444' : '#cbd5e1'} strokeWidth={highlight === 'Y' ? 2 : 1} strokeDasharray={highlight === 'Y' ? "none" : "2 2"} markerEnd={highlight === 'Y' ? `url(#arrow-${highlight})` : "none"} markerStart={highlight === 'Y' ? `url(#arrowRev-${highlight})` : "none"} />
        <line x1="85" y1="60" x2="85" y2="100" stroke={highlight === 'X' ? '#ef4444' : '#cbd5e1'} strokeWidth={highlight === 'X' ? 2 : 1} strokeDasharray={highlight === 'X' ? "none" : "2 2"} markerEnd={highlight === 'X' ? `url(#arrow-${highlight})` : "none"} markerStart={highlight === 'X' ? `url(#arrowRev-${highlight})` : "none"} />

        <path d="M85 85 A 15 15 0 0 0 74 89" fill="none" stroke="#4f46e5" strokeWidth="1" />
        <text x="79" y="83" className="text-[8px] fill-indigo-600 font-bold">β</text>

        {highlight === 'Y' && <text x="65" y="55" textAnchor="middle" className="text-[8px] fill-red-600 font-black">Y (Gegenkathete)</text>}
        {highlight === 'X' && <text x="78" y="80" transform="rotate(-90 78 80)" textAnchor="middle" className="text-[8px] fill-red-600 font-black">X (Ankathete)</text>}
    </svg>
);

// --- PKW TRANSPORTER HELPER COMPONENTS ---

const getRecommendedCarConfig = (car) => {
    const rec = { ...car, wheels: JSON.parse(JSON.stringify(car.wheels)) };
    const w = rec.weightClass;
    const a = rec.angle;
    
    const setWheels = (fl, fr, rl, rr) => {
        rec.wheels = { fl, fr, rl, rr };
    };

    if (rec.noChocks) {
        setWheels({ strap: true, chock: 'none' }, { strap: true, chock: 'none' }, { strap: true, chock: 'none' }, { strap: true, chock: 'none' });
        return rec;
    }

    if (rec.isLast || (w === '4500' && a === '10')) {
        // VB 5
        setWheels({ strap: true, chock: 'both' }, { strap: false, chock: 'none' }, { strap: true, chock: 'both' }, { strap: true, chock: 'both' });
        if (rec.orientation === 'backward') {
            setWheels({ strap: false, chock: 'none' }, { strap: true, chock: 'both' }, { strap: true, chock: 'both' }, { strap: true, chock: 'both' });
        }
    } else if (w === '3000') {
        // Grundsätzlich VB 6 empfehlen für Fahrzeuge > 2.000 - 3.000 kg, unabhängig vom Winkel
        setWheels({ strap: true, chock: 'front' }, { strap: false, chock: 'none' }, { strap: true, chock: 'both' }, { strap: true, chock: 'both' });
        if (rec.orientation === 'backward') {
            // Spiegelverkehrt: 1 Rad in FR mit 1 Keil, BEIDE Räder gegen FR mit Gurt & 2 Keilen
            setWheels({ strap: false, chock: 'none' }, { strap: true, chock: 'front' }, { strap: true, chock: 'both' }, { strap: true, chock: 'both' });
        }
    } else {
        // 2000 kg - Default
        // Grundsätzlich VB 1 empfehlen für Fahrzeuge bis 2.000 kg, unabhängig vom Winkel
        setWheels({ strap: true, chock: 'front' }, { strap: false, chock: 'none' }, { strap: false, chock: 'none' }, { strap: true, chock: 'both' });
        if (rec.orientation === 'backward') {
            // VB 1 spiegelverkehrt (1 Rad in FR mit 1 Keil, 1 Rad diag. gegen FR mit 2 Keilen)
            setWheels({ strap: false, chock: 'none' }, { strap: true, chock: 'front' }, { strap: true, chock: 'both' }, { strap: false, chock: 'none' });
        }
    }

    // Prüfen, ob die seitenverkehrte (gespiegelte) Variante besser zur Nutzereingabe passt (gilt nun für alle Gewichtsklassen)
    const mirRec = JSON.parse(JSON.stringify(rec));
    mirRec.wheels.fl = rec.wheels.fr;
    mirRec.wheels.fr = rec.wheels.fl;
    mirRec.wheels.rl = rec.wheels.rr;
    mirRec.wheels.rr = rec.wheels.rl;

    const calcMatchScore = (candidate) => {
        let s = 0;
        ['fl', 'fr', 'rl', 'rr'].forEach(w => {
            if (car.wheels[w].strap && candidate.wheels[w].strap) s += 2;
            const c1 = car.wheels[w].chock === 'none' ? 0 : (car.wheels[w].chock === 'both' || car.wheels[w].chock === 'mulde' ? 2 : 1);
            const c2 = candidate.wheels[w].chock === 'none' ? 0 : (candidate.wheels[w].chock === 'both' || candidate.wheels[w].chock === 'mulde' ? 2 : 1);
            if (c1 > 0 && c2 > 0) {
                s += (c1 === c2 ? 2 : 1);
            }
        });
        return s;
    };

    const finalRec = calcMatchScore(mirRec) > calcMatchScore(rec) ? mirRec : rec;

    // Nur die Darstellung von 2 Keilen ('both') als 'mulde' übernehmen, falls vom Nutzer so gewählt.
    // Zusätzliche Gurte oder Keile aus der Ist-Eingabe werden NICHT in das VDI-Soll-Bild übernommen!
    ['fl', 'fr', 'rl', 'rr'].forEach(w => {
        if (car.wheels[w].chock === 'mulde' && finalRec.wheels[w].chock === 'both') {
            finalRec.wheels[w].chock = 'mulde';
        }
    });

    return finalRec;
};

const validateCarSecuring = (car) => {
    if (car.exactAngle != null && Math.abs(car.exactAngle) > 25) {
        return { valid: false, msg: `Winkel zu steil (${car.exactAngle > 0 ? '+' : ''}${car.exactAngle}°). Maximal ±25° zulässig.` };
    }

    const { fl, fr, rl, rr } = car.wheels;
    const makeW = (w) => ({
        strap: w.strap,
        c: (w.chock === 'both' || w.chock === 'mulde') ? 2 : w.chock === 'none' ? 0 : 1,
        hasFrontChock: w.chock === 'front' || w.chock === 'both' || w.chock === 'mulde'
    });

    const w_fl = makeW(fl);
    const w_fr = makeW(fr);
    const w_rl = makeW(rl);
    const w_rr = makeW(rr);

    // Orientierungsunabhängige Prüfung: Wir definieren Achse 1 und Achse 2 anhand der Position auf dem LKW
    let axleDir = [w_fl, w_fr]; // Achse in Fahrtrichtung (vorne auf dem LKW)
    let axleOpp = [w_rl, w_rr]; // Achse gegen Fahrtrichtung (hinten auf dem LKW)

    // VB 1: 1 Gurt+Keil VOR dem Reifen in FR, 1 Gurt+2 Keile (diagonal) gegen FR
    const isVB1 = (
        (axleDir[0].strap && axleDir[0].hasFrontChock && axleOpp[1].strap && axleOpp[1].c >= 2) ||
        (axleDir[1].strap && axleDir[1].hasFrontChock && axleOpp[0].strap && axleOpp[0].c >= 2)
    );

    // VB 2: Achse in FR (mind. 1 Keil VOR dem Reifen). Achse gegen FR (2 Gurte + 1 Reifen beidseitig gekeilt).
    const isVB2 = (
        (axleDir[0].hasFrontChock || axleDir[1].hasFrontChock) &&
        (axleOpp[0].strap && axleOpp[1].strap) &&
        (axleOpp[0].c >= 2 || axleOpp[1].c >= 2)
    );

    // VB 3: Achsweise gegen FR (beide Räder Gurt+2 Keile gegen FR)
    const isVB3 = (axleOpp[0].strap && axleOpp[0].c >= 2 && axleOpp[1].strap && axleOpp[1].c >= 2);

    // VB 4: Flacher Winkel (Alle 4 Räder mit Gurt gesichert, Keile nicht zwingend)
    const isVB4 = (axleDir[0].strap && axleDir[1].strap && axleOpp[0].strap && axleOpp[1].strap);

    // VB 5: Maximale Sicherung (An 3 Rädern jeweils Gurt + 2 Keile beidseitig)
    const wheelsVB5Count = [w_fl, w_fr, w_rl, w_rr].filter(w => w.strap && w.c >= 2).length;
    const isVB5 = wheelsVB5Count >= 3;

    // VB 6: Schwere PKW (1 Gurt+Keil VOR dem Reifen in FR, beide Räder Gurt+2 Keile gegen FR)
    const isVB6 = ((axleDir[0].strap && axleDir[0].hasFrontChock) || (axleDir[1].strap && axleDir[1].hasFrontChock)) &&
                   (axleOpp[0].strap && axleOpp[0].c >= 2 && axleOpp[1].strap && axleOpp[1].c >= 2);

    const activeVBs = [];
    if (isVB1) activeVBs.push(1);
    if (isVB2) activeVBs.push(2);
    if (isVB3) activeVBs.push(3);
    if (isVB4) activeVBs.push(4);
    if (isVB5) activeVBs.push(5);
    if (isVB6) activeVBs.push(6);

    const allStrapped = w_fl.strap && w_fr.strap && w_rl.strap && w_rr.strap;

    if (car.noChocks) {
        if (car.weightClass === '2000') {
            if (allStrapped) return { valid: true, msg: "Sonderregel (Fußnote *): Keile durch weitere Gurte ersetzt (4 Gurte)." };
            return { valid: false, msg: "Ohne Keile müssen zwingend alle 4 Räder mit Gurten gesichert sein." };
        }
        return { valid: false, msg: "Sicherung gänzlich ohne Keile ist nur bei Fahrzeugen bis 2.000 kg zulässig." };
    }

    if (car.isLast) {
        if (car.weightClass === '4500') return { valid: false, msg: "Fahrzeuge > 3.000 kg am Ende des Zuges (Schwerpunkt hinten) laut Tabelle nicht definiert!" };
        if (isVB5) return { valid: true, msg: "Korrekt: Max. Sicherung (Schwerpunkt hinten) erfüllt (VB 5)." };
        return { valid: false, msg: "Schwerpunkt hinter letzter Achse: Zwingend mind. 3 Räder mit Gurt & 2 Keilen sichern (VB 5)!" };
    }

    const angle = car.angle || '25';
    
    const isVBAllowed = (vb) => {
        if (vb === 3 && car.orientation !== 'forward') return false;
        if (car.weightClass === '4500') {
            if (angle !== '10') return false;
            return vb === 5;
        }
        if (car.weightClass === '3000') {
            if (angle === '25') return vb === 6 || vb === 5;
            if (angle === '10_25') return vb === 3 || vb === 6 || vb === 5;
            if (angle === '10') return vb === 3 || vb === 6 || vb === 5; // Flacher Winkel = gleiche VBs wie 10_25 zulässig
        }
        if (car.weightClass === '2000') {
            // Ein stärkeres Verladebild deckt auch immer flachere Winkel ab
            if (angle === '25') return vb === 1 || vb === 5;
            if (angle === '10_25') return vb === 2 || vb === 3 || vb === 1 || vb === 5;
            if (angle === '10') return vb === 4 || vb === 2 || vb === 3 || vb === 1 || vb === 5;
        }
        return false;
    };

    const validVBs = activeVBs.filter(isVBAllowed);

    if (validVBs.length > 0) {
        const bestVb = Math.min(...validVBs); 
        return { valid: true, msg: `Korrekt gesichert (Anforderungen für VB ${bestVb} erfüllt).` };
    }

    if (allStrapped && !car.noChocks) {
        return { valid: false, msg: "Mangelhafte Sicherung. Nur okay, wenn keine Keile möglich." };
    }

    if (activeVBs.includes(3) && car.orientation === 'backward') {
        return { valid: false, msg: "Verladebild 3 darf nicht bei rückwärts verladenen Fahrzeugen angewendet werden!" };
    }

    if (car.weightClass === '4500' && angle !== '10') return { valid: false, msg: "Gewicht >3.000kg: Anstellwinkel über/unter 10° unzulässig!" };
    
    // Präzise Differenz-Auswertung (Ist vs. Soll)
    const getMissingMsg = () => {
        // getRecommendedCarConfig liefert nun bereits automatisch die optimal gespiegelte Variante
        const bestRec = getRecommendedCarConfig(car);

        let missing = [];
        const diffWheel = (curr, req, label) => {
            const currStrap = curr.strap;
            const reqStrap = req.strap;
            const currChocks = (curr.chock === 'both' || curr.chock === 'mulde') ? 2 : (curr.chock === 'none' ? 0 : 1);
            const reqChocks = (req.chock === 'both' || req.chock === 'mulde') ? 2 : (req.chock === 'none' ? 0 : 1);

            let m = [];
            if (!currStrap && reqStrap) m.push("+Gurt");
            if (req.chock === 'front') {
                if (curr.chock === 'back') {
                    m.push("Keil muss VOR den Reifen");
                } else if (curr.chock === 'none') {
                    m.push("+1 Keil (Vorne)");
                }
            } else if (currChocks < reqChocks) {
                const diff = reqChocks - currChocks;
                m.push(`+${diff} Keil${diff > 1 ? 'e' : ''}`);
            }

            if (m.length > 0) missing.push(`${label} (${m.join(', ')})`);
        };

        diffWheel(car.wheels.fl, bestRec.wheels.fl, "VL");
        diffWheel(car.wheels.fr, bestRec.wheels.fr, "VR");
        diffWheel(car.wheels.rl, bestRec.wheels.rl, "HL");
        diffWheel(car.wheels.rr, bestRec.wheels.rr, "HR");

        if (missing.length > 0) {
            return `Falsch gesichert! Es fehlt noch: ${missing.join(' | ')}`;
        }
        return "Falsch gesichert (Anforderungen nicht erfüllt).";
    };

    return { valid: false, msg: getMissingMsg() };
};

const PkwWheelConfig = ({ label, wheelData, onChange }) => (
    <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-200 flex flex-col gap-1.5">
        <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider text-center">{label}</span>
        
        <div className="flex gap-1">
            <button 
                onClick={() => onChange({ ...wheelData, strap: !wheelData.strap })}
                className={`flex-1 py-1 rounded-md text-[9px] font-bold transition-all border ${wheelData.strap ? 'bg-blue-500 text-white border-blue-600 shadow-sm' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-100'}`}
            >
                {wheelData.strap ? 'Gurt aktiv' : 'Kein Gurt'}
            </button>

            <select 
                value={wheelData.chock}
                onChange={(e) => onChange({ ...wheelData, chock: e.target.value })}
                className={`flex-1 w-full text-[9px] font-bold py-1 px-0.5 rounded-md border focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors appearance-none text-center ${wheelData.chock !== 'none' ? 'bg-yellow-200 border-yellow-400 text-yellow-900 shadow-sm' : 'bg-white border-slate-200 text-slate-500'}`}
            >
                <option value="none">Kein Keil</option>
                <option value="front">Vorne</option>
                <option value="back">Hinten</option>
                <option value="both">Beidseitig</option>
                <option value="mulde">Mulde</option>
            </select>
        </div>
    </div>
);

const PkwCarEditor = ({ car, index, onUpdate, onRemove, onMeasureAngle }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const updateWheel = (wheelId, data) => {
        onUpdate({ ...car, wheels: { ...car.wheels, [wheelId]: data } });
    };

    const isConfigComplete = car.weightClass !== '' && car.angle !== '' && car.orientation !== '';
    
    const validation = isConfigComplete 
        ? validateCarSecuring(car) 
        : { valid: false, msg: "Bitte Gewicht, Winkel und Richtung angeben." };

    return (
        <div className={`bg-white rounded-xl shadow-sm border-2 mb-2 transition-all duration-300 ${!isConfigComplete ? 'border-slate-200' : validation.valid ? 'border-emerald-300' : 'border-red-200'} ${isExpanded ? 'p-2.5' : 'p-0'}`}>
            
            {/* HEADER (Clickable) */}
            <div 
                className={`flex justify-between items-center cursor-pointer select-none transition-colors ${isExpanded ? 'mb-2 pb-1.5 border-b border-slate-100' : 'p-2.5 rounded-xl hover:bg-slate-50'}`}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    {/* Einklappsymbol jetzt ganz links, weit weg vom Löschen-Button */}
                    <div className="text-slate-400 shrink-0">
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                    <div className={`w-6 h-6 shrink-0 rounded-full text-white flex items-center justify-center text-xs font-black transition-colors ${!isConfigComplete ? 'bg-slate-400 shadow-slate-200' : validation.valid ? 'bg-emerald-500 shadow-emerald-200' : 'bg-red-500 shadow-red-200'} shadow-sm`}>
                        {!isConfigComplete ? index + 1 : validation.valid ? <CheckCircle className="w-4 h-4" /> : index + 1}
                    </div>
                    <div className="flex flex-col truncate">
                        <span className="font-bold text-slate-700 uppercase tracking-wide text-[11px] truncate">
                            PKW {index + 1} {isExpanded ? '' : <span className="text-slate-400 font-medium ml-1">• {!isConfigComplete ? 'Eingaben unvollständig' : `${car.weightClass === '2000' ? '≤ 2t' : car.weightClass === '3000' ? '> 2-3t' : '> 3-4,5t'} • ${car.exactAngle != null ? (car.exactAngle > 0 ? '+' : '') + car.exactAngle + '°' : (car.angle === '25' ? '±25°' : car.angle === '10_25' ? '+10°/-25°' : '±10°')} • ${car.orientation === 'forward' ? 'Vorwärts' : 'Rückwärts'}`}</span>}
                        </span>
                        {!isExpanded && isConfigComplete && !validation.valid && <span className="text-[9px] text-red-500 font-bold truncate">Fehlerhafte Sicherung!</span>}
                    </div>
                </div>
                
                {/* Löschen-Button bleibt ganz rechts isoliert */}
                <div className="flex items-center shrink-0 ml-2">
                    <button 
                        onClick={(e) => { e.stopPropagation(); onRemove(); }} 
                        className="text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors"
                        title="Fahrzeug löschen"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* CONTENT (Collapsible) */}
            {isExpanded && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-200">

                    {/* Compact Toolbar */}
                    <div className="flex flex-col gap-1.5 mb-2">
                        <div className="grid grid-cols-3 gap-1">
                            <select 
                                value={car.weightClass} 
                                onChange={(e) => onUpdate({ ...car, weightClass: e.target.value })}
                                className={`w-full border rounded-md py-1.5 text-[9px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none text-center appearance-none truncate ${car.weightClass === '' ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                            >
                                <option value="" disabled>Gewicht?</option>
                                <option value="2000">0 - 2.000 kg</option>
                                <option value="3000">&gt; 2.000 - 3.000 kg</option>
                                <option value="4500">&gt; 3.000 - 4.500 kg</option>
                            </select>
                            <select
                                value={car.orientation}
                                onChange={(e) => onUpdate({ ...car, orientation: e.target.value })}
                                className={`w-full border rounded-md py-1.5 text-[9px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none text-center appearance-none truncate ${car.orientation === '' ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                            >
                                <option value="" disabled>Richtung?</option>
                                <option value="forward">Vorwärts</option>
                                <option value="backward">Rückwärts</option>
                            </select>
                            <div className="flex gap-0.5">
                                <select 
                                    value={car.angle} 
                                    onChange={(e) => onUpdate({ ...car, angle: e.target.value, exactAngle: null })}
                                    className={`w-full border rounded-md py-1.5 text-[9px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none text-center appearance-none truncate ${car.angle === '' ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                                >
                                    <option value="" disabled>Winkel?</option>
                                    <option value="25">Winkel ±25°</option>
                                    <option value="10_25">Winkel +10°/-25°</option>
                                    <option value="10">Winkel ±10°</option>
                                </select>
                                <button 
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); if(car.orientation) onMeasureAngle(); }}
                                    disabled={!car.orientation}
                                    className={`rounded-md px-1.5 flex items-center justify-center transition-all border shrink-0 ${car.exactAngle != null ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm' : 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100'} ${!car.orientation ? 'opacity-50 cursor-not-allowed grayscale' : 'active:scale-95'}`}
                                    title={!car.orientation ? "Bitte zuerst Fahrtrichtung wählen" : "Winkel über Sensor messen"}
                                >
                                    {car.exactAngle != null ? (
                                        <span className="text-[9px] font-black w-4 text-center">{car.exactAngle > 0 ? '+' : ''}{car.exactAngle}°</span>
                                    ) : (
                                        <SpiritLevelIcon className="w-3.5 h-3.5" />
                                    )}
                                </button>
                            </div>
                        </div>
                        {isConfigComplete && (
                            <div className="grid grid-cols-2 gap-1 animate-in fade-in slide-in-from-top-2 duration-300">
                                <button
                                    onClick={() => onUpdate({ ...car, isLast: !car.isLast })}
                                    className={`w-full py-1.5 px-0.5 flex items-center justify-center text-[9px] font-bold rounded-md transition-all border truncate ${car.isLast ? 'bg-amber-100 text-amber-800 border-amber-300 shadow-sm' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                    title="Masseschwerpunkt hinter der letzten Achse des Transportfahrzeugs/Anhängers"
                                >
                                    Letztes Fahrzeug auf Ladefläche
                                </button>
                                <button
                                    onClick={() => onUpdate({ ...car, noChocks: !car.noChocks })}
                                    className={`w-full py-1.5 px-0.5 flex items-center justify-center text-[9px] font-bold rounded-md transition-all border truncate ${car.noChocks ? 'bg-red-100 text-red-800 border-red-300 shadow-sm' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                >
                                    Keine Keile möglich
                                </button>
                            </div>
                        )}
                    </div>

                    {isConfigComplete ? (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                            {/* Wheels 2x2 Grid */}
                            <div className="grid grid-cols-2 gap-1.5 mb-2">
                                <PkwWheelConfig label="Vorne Links" wheelData={car.wheels.fl} onChange={(d) => updateWheel('fl', d)} />
                                <PkwWheelConfig label="Vorne Rechts" wheelData={car.wheels.fr} onChange={(d) => updateWheel('fr', d)} />
                                <PkwWheelConfig label="Hinten Links" wheelData={car.wheels.rl} onChange={(d) => updateWheel('rl', d)} />
                                <PkwWheelConfig label="Hinten Rechts" wheelData={car.wheels.rr} onChange={(d) => updateWheel('rr', d)} />
                            </div>

                            {/* Validation */}
                            <div className={`p-1.5 rounded-lg text-[9px] leading-tight font-bold flex items-center gap-1.5 ${validation.valid ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                                {validation.valid ? <CheckCircle className="w-3.5 h-3.5 shrink-0" /> : <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
                                <span>{validation.msg}</span>
                            </div>
                        </div>
                    ) : (
                        <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-center mt-2 animate-in fade-in duration-300">
                            <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wide">
                                Bitte Gewicht, Winkel und Richtung wählen, um die Sicherung einzugeben.
                            </span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const SvgPkwTransporter = ({ deckName, cars, showOrientation = false }) => {
    const carHeight = 130;
    const padding = 20;
    const svgHeight = Math.max(200, cars.length * carHeight + 80);

    return (
        <div 
            className="flex justify-center bg-white p-4 rounded-xl border border-slate-200 shadow-inner mb-6"
            style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
        >
            <svg
                width="180"
                height={Math.round(svgHeight * (180 / 130))}
                viewBox={`0 0 130 ${svgHeight}`}
                className="w-full max-w-[220px] h-auto font-sans print-safe"
                style={{ overflow: 'visible', maxWidth: '100%', height: 'auto' }}
            >
                {/* Deck Title */}
                <text x="65" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#334155" className="uppercase tracking-widest">{deckName}</text>
                
                {/* Fahrtrichtung Indicator */}
                <g transform="translate(5, 25)">
                    <rect x="0" y="0" width="120" height="30" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" rx="2" strokeDasharray="2 2" />
                    <path d="M55 18 L60 8 L65 18" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="60" y1="8" x2="60" y2="22" stroke="#64748b" strokeWidth="2" />
                    <text x="60" y="27" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#64748b" className="uppercase tracking-widest">Fahrtrichtung</text>
                </g>

                {/* Truck Bed Outline */}
                <rect x="5" y="60" width="120" height={Math.max(100, cars.length * carHeight + 10)} fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />

                {/* Render Cars */}
                {cars.map((car, idx) => {
                    const yOffset = 70 + (idx * carHeight);

                    const renderWheelFeatures = (x, y, data, noChocks) => (
                        <g transform={`translate(${x}, ${y})`}>
                            <rect x="0" y="0" width="10" height="25" fill="#0f172a" rx="1" />
                            {!noChocks && data.chock === 'mulde' && <path d="M-4 -2 L-4 27 L14 27 L14 -2" fill="none" stroke="#94a3b8" strokeWidth="2" />}
                            {!noChocks && (data.chock === 'front' || data.chock === 'both') && <line x1="-6" y1="-2" x2="16" y2="-2" stroke="#fde047" strokeWidth="2.5" />}
                            {!noChocks && (data.chock === 'back' || data.chock === 'both') && <line x1="-6" y1="27" x2="16" y2="27" stroke="#fde047" strokeWidth="2.5" />}
                            {data.strap && <line x1="5" y1="-10" x2="5" y2="35" stroke="#3b82f6" strokeWidth="3" opacity="0.9" />}
                        </g>
                    );

                    return (
                        <g key={car.id} transform={`translate(15, ${yOffset})`}>
                            {/* Schwarzer Kasten ohne Windschutzscheibe / Richtungspfeile */}
                            <rect x="25" y="10" width="50" height="90" fill="#1e293b" rx="2" />

                            {/* Optionale Fahrtrichtungsanzeige auf dem PKW */}
                            {showOrientation && car.orientation === 'forward' && (
                                <path d="M50 75 L50 35 M42 45 L50 35 L58 45" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            )}
                            {showOrientation && car.orientation === 'backward' && (
                                <path d="M50 35 L50 75 M42 65 L50 75 L58 65" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            )}

                            {/* Wheels */}
                            {renderWheelFeatures(8, 10, car.wheels.fl, car.noChocks)}
                            {renderWheelFeatures(82, 10, car.wheels.fr, car.noChocks)}
                            {renderWheelFeatures(8, 65, car.wheels.rl, car.noChocks)}
                            {renderWheelFeatures(82, 65, car.wheels.rr, car.noChocks)}
                        </g>
                    );
                })}

                {/* Empty State Message */}
                {cars.length === 0 && (
                     <text x="65" y="110" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#cbd5e1">Keine Fahrzeuge</text>
                )}
            </svg>
        </div>
    );
};

// --- ANGLE MEASUREMENT MODAL ---
const AngleMeasureModal = ({ isOpen, onClose, onApply, activeField }) => {
    const [step, setStep] = useState(1); 
    const referenceBetaRef = useRef(null); 
    const [currentBeta, setCurrentBeta] = useState(0);
    const [measuredAngle, setMeasuredAngle] = useState(0);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        if (isOpen) { setStep(1); referenceBetaRef.current = null; setMeasuredAngle(0); setErrorMsg(''); }
    }, [isOpen]);

    const handleOrientation = (event) => {
        const beta = event.beta; 
        if (beta !== null) {
            setCurrentBeta(beta);
            if (referenceBetaRef.current !== null) {
                 let diff = beta - referenceBetaRef.current;
                 if (diff > 180) diff -= 360;
                 if (diff < -180) diff += 360;
                 // Vorzeichen für die Live-Vorschau und spätere Übernahme tauschen (-diff)
                 setMeasuredAngle(Math.round(-diff));
            }
        }
    };

    const requestAccess = async () => {
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            try {
                const response = await DeviceOrientationEvent.requestPermission();
                if (response === 'granted') { window.addEventListener('deviceorientation', handleOrientation); setStep(2); }
                else { setErrorMsg('Zugriff auf Sensoren verweigert.'); }
            } catch (e) { setErrorMsg('Fehler beim Anfordern der Sensoren: ' + e.message); }
        } else { window.addEventListener('deviceorientation', handleOrientation); setStep(2); }
    };

    const handleZero = () => { referenceBetaRef.current = currentBeta; setMeasuredAngle(0); setStep(3); };
    const stopSensors = () => { window.removeEventListener('deviceorientation', handleOrientation); };
    const handleClose = () => { stopSensors(); onClose(); };
    const handleApply = () => { stopSensors(); onApply(measuredAngle); };

    const isPkwMode = activeField && activeField.startsWith('pkw_');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-2xl">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                     <h3 className="font-black text-slate-800 flex items-center gap-2"><SpiritLevelIcon className="w-5 h-5 text-indigo-600" />Winkelmesser</h3>
                     <button onClick={handleClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><X className="w-4 h-4 text-slate-500" /></button>
                </div>
                {errorMsg && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold mb-4 flex items-start gap-2"><AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />{errorMsg}</div>}
                <div className="min-h-[200px] flex flex-col justify-center">
                    {step === 1 && (
                        <div className="text-center space-y-4">
                            <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-indigo-600"><SpiritLevelIcon className="w-8 h-8" /></div>
                            <div><h4 className="font-bold text-slate-700 text-lg">Kalibrierung starten</h4><p className="text-slate-500 text-sm mt-1">Nutzung der Smartphone-Sensoren zur Messung.</p></div>
                            <button onClick={requestAccess} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 active:scale-95 transition-all">Messung starten</button>
                        </div>
                    )}
                    {step === 2 && (
                          <div className="text-center space-y-6">
                             <div className="relative">
                                 <div className="w-full h-1 bg-slate-200 rounded absolute top-1/2 -translate-y-1/2"></div>
                                 <div className="w-full h-1 bg-indigo-500 rounded absolute top-1/2 -translate-y-1/2 transition-transform duration-300" style={{ transform: `rotate(${currentBeta}deg)` }}></div>
                                 <Smartphone className="w-12 h-12 text-slate-800 mx-auto relative z-10 bg-white p-1 rounded-lg border-2 border-slate-100" />
                             </div>
                             <div>
                                 <div className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide mb-2">Wichtig: {isPkwMode ? 'Fahrbahn nullen' : 'Referenz nullen'}</div>
                                 <h4 className="font-bold text-slate-700 text-lg">Sensor Nullen</h4>
                                 <p className="text-slate-500 text-sm mt-2 leading-relaxed">Gerät flach auf die <strong>{isPkwMode ? 'Fahrbahn / das Lochblech' : 'Ladefläche / den Boden'}</strong> bzw. waagerecht ausrichten, um die Neigung auszugleichen.</p>
                             </div>
                             <button onClick={handleZero} className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl shadow-lg hover:bg-slate-700 active:scale-95 transition-all">Jetzt Nullen (Referenz)</button>
                          </div>
                    )}
                    {step === 3 && (
                        <div className="text-center space-y-6">
                            <div className="py-4"><span className="text-6xl font-black text-indigo-600 tracking-tighter tabular-nums">{isPkwMode ? (measuredAngle > 0 ? '+' : '') + measuredAngle : Math.abs(measuredAngle)}°</span><p className="text-xs font-bold text-slate-400 uppercase mt-1 tracking-wide">Echtzeit (Genau)</p></div>
                            <div>
                                {isPkwMode ? (
                                    <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm leading-relaxed shadow-sm text-left">
                                        <strong className="block mb-1 text-center">WICHTIG:</strong>
                                        Lege das Smartphone flach auf die <strong>Fahrbahn / das Lochblech</strong>, auf der der PKW steht. Die obere Kante (Kamera) muss zwingend in <strong>Fahrtrichtung des LKW</strong> zeigen.
                                    </div>
                                ) : (
                                    <p className="text-slate-500 text-sm leading-relaxed">Gerät nun entlang des Zurrgurts auflegen.</p>
                                )}
                            </div>
                            <button onClick={handleApply} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 active:scale-95 transition-all flex items-center justify-center gap-2"><CheckCircle className="w-5 h-5" />Wert übernehmen</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- LASHING CALCULATOR ---
export default function LashingCalculator({ onOpenKnowledge, onBack }) {
  const [lashingType, setLashingType] = useState('nieder'); // Toggle zwischen 'nieder', 'diagonal', 'pkw'
  
  const [allowedWeight, setAllowedWeight] = useState('');
  const [emptyWeight, setEmptyWeight] = useState('');
  const [loadWeight, setLoadWeight] = useState('');
  const FRICTION_OPTIONS = [
    { id: '0.20_dirty', val: 0.20, label: '0,20 µ - Nicht besenrein (verschmutzt)' },
    { id: '0.20_metal', val: 0.20, label: '0,20 µ - Metall auf Metall' },
    { id: '0.20_Kunststoff', val: 0.20, label: '0,20 µ - Kunststoffpalette (glatt / nass) auf Siebdruckboden' },
    { id: '0.25_gitter', val: 0.25, label: '0,25 µ - Gitterbox auf Siebdruckboden' },
    { id: '0.25_kunststoff', val: 0.25, label: '0,25 µ - Kunststoffpalette (trocken) auf Siebdruckboden' },
    { id: '0.25_papier', val: 0.25, label: '0,25 µ - Papierrolle unverpackt auf Siebdruckboden' },
    { id: '0.30_papier_verpackt', val: 0.30, label: '0,30 µ - Papierrolle verpackt auf Siebdruckboden' },
    { id: '0.30_papier_verpacktm', val: 0.30, label: '0,30 µ - Papierrolle un-/verpackt auf Metallboden' },
    { id: '0.30_holz_mehrweg', val: 0.30, label: '0,30 µ - Holzpalette Mehrweg auf Siebdruckboden' },
    { id: '0.35_papier_joloda', val: 0.35, label: '0,35 µ - Papierrolle Siebdruckboden mit Joloda' },
    { id: '0.35_stroh', val: 0.35, label: '0,35 µ - Strohballen auf Siebdruckboden' },
    { id: '0.40_kantholz', val: 0.40, label: '0,40 µ - Kantholz auf Siebdruckboden' },
    { id: '0.45_holz_einweg', val: 0.45, label: '0,45 µ - Holzpalette Einweg auf Siebdruckboden' },
    { id: '0.45_stahlkiste', val: 0.45, label: '0,45 µ - Stahlkiste auf Siebdruckboden' },
    { id: '0.45_gummireifen', val: 0.45, label: '0,45 µ - Gummireifen auf Siebdruckboden' },
    { id: '0.55_betonware', val: 0.55, label: '0,55 µ - Betonware auf Siebdruckboden' },
    { id: '0.60_antirutsch', val: 0.60, label: '0,60 µ - Antirutschmatte' },
  ];
  
  const [selectedFrictionId, setSelectedFrictionId] = useState('0.30_holz_mehrweg');
  const [customFrictionVal, setCustomFrictionVal] = useState(''); 
  const [friction, setFriction] = useState(0.30);
  
  useEffect(() => {
    if (selectedFrictionId === 'CUSTOM') {
       const val = parseFloat(customFrictionVal);
       setFriction(isNaN(val) ? 0 : val);
    } else {
       const option = FRICTION_OPTIONS.find(o => o.id === selectedFrictionId);
       if (option) setFriction(option.val);
    }
  }, [selectedFrictionId, customFrictionVal]);
  
  const [stf, setStf] = useState('500');
  const [angle, setAngle] = useState('90');
  const [angleBeta, setAngleBeta] = useState('45');
  const [wallFront, setWallFront] = useState(''); 
  const [wallSide, setWallSide] = useState('');    
  const [wallRear, setWallRear] = useState('');    
  const [fitFront, setFitFront] = useState(false);
  const [fitSide, setFitSide] = useState(false);
  const [fitRear, setFitRear] = useState(false);
  const [isTippingHazard, setIsTippingHazard] = useState(false);
  const [bodyCert, setBodyCert] = useState('NONE'); 
  const [codeLType, setCodeLType] = useState('planenauflieger'); // 'planenauflieger' | 'hamburger'
  const [hasSlats, setHasSlats] = useState(true); // Einstecklatten bei Planenauflieger (true = 30%, false = 15%)
  const [fitBordwand, setFitBordwand] = useState(false); // Hamburger Verdeck: Formschluss Bordwand (24%)
  const [fitPlane, setFitPlane] = useState(false); // Hamburger Verdeck: Formschluss Planenaufbau (6%)
  const [lashingResult, setLashingResult] = useState(null);
  const [fineGroups, setFineGroups] = useState([]);
  
  // --- NEU: STATES FÜR KONTROLL-MODUS ---
  const [showUnsecuredCalc, setShowUnsecuredCalc] = useState(false);
  const [actualStraps, setActualStraps] = useState('');

  // State für die mathematische Berechnung von Winkel Beta
  const [distX, setDistX] = useState('');
  const [distY, setDistY] = useState('');
  const [showInfoX, setShowInfoX] = useState(false);
  const [showInfoY, setShowInfoY] = useState(false);
  const [showWeightInfo, setShowWeightInfo] = useState(false);
  const [showTippingInfo, setShowTippingInfo] = useState(false);
  
  // State für die Handy-Winkelmessung
  const [isMeasureModalOpen, setIsMeasureModalOpen] = useState(false);
  const [activeAngleField, setActiveAngleField] = useState(null); // 'alpha' oder 'beta'
  
  // State für PKW-Transporter
  const [carsTop, setCarsTop] = useState([]);
  const [carsBottom, setCarsBottom] = useState([]);

  // Visuelles Feedback nach dem Zurücksetzen
  const [resetFeedback, setResetFeedback] = useState(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  // Prüft, ob im aktuell gewählten Reiter vom Standard abweichende Eingaben vorliegen
  const hasModifiedValues =
    lashingType === 'pkw'
      ? carsTop.length > 0 || carsBottom.length > 0
      : lashingType === 'diagonal'
      ? loadWeight !== '' ||
        selectedFrictionId !== '0.30_holz_mehrweg' ||
        customFrictionVal !== '' ||
        angle !== '90' ||
        angleBeta !== '45' ||
        distX !== '' ||
        distY !== ''
      : bodyCert !== 'NONE' ||
        codeLType !== 'planenauflieger' ||
        !hasSlats ||
        fitBordwand ||
        fitPlane ||
        allowedWeight !== '' ||
        emptyWeight !== '' ||
        loadWeight !== '' ||
        isTippingHazard ||
        selectedFrictionId !== '0.30_holz_mehrweg' ||
        customFrictionVal !== '' ||
        angle !== '90' ||
        stf !== '500' ||
        fitFront ||
        fitSide ||
        fitRear ||
        (wallFront !== '' && wallFront !== '0') ||
        (wallSide !== '' && wallSide !== '0') ||
        (wallRear !== '' && wallRear !== '0') ||
        showUnsecuredCalc ||
        actualStraps !== '';

  // Setzt die Eingabewerte des aktiven Reiters auf ihre Ausgangswerte zurück
  const handleResetValues = () => {
    if (lashingType === 'pkw') {
      setCarsTop([]);
      setCarsBottom([]);
    } else {
      setAllowedWeight('');
      setEmptyWeight('');
      setLoadWeight('');
      setSelectedFrictionId('0.30_holz_mehrweg');
      setCustomFrictionVal('');
      setFriction(0.30);
      setStf('500');
      setAngle('90');
      setAngleBeta('45');
      setWallFront('0');
      setWallSide('0');
      setWallRear('0');
      setFitFront(false);
      setFitSide(false);
      setFitRear(false);
      setIsTippingHazard(false);
      setBodyCert('NONE');
      setCodeLType('planenauflieger');
      setHasSlats(true);
      setFitBordwand(false);
      setFitPlane(false);
      setShowUnsecuredCalc(false);
      setActualStraps('');
      setDistX('');
      setDistY('');
      setShowInfoX(false);
      setShowInfoY(false);
      setShowWeightInfo(false);
      setShowTippingInfo(false);
    }

    setResetFeedback(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setResetFeedback(false), 1800);
  };
  
  const createNewCar = () => ({
      id: Date.now() + Math.random(),
      weightClass: '',
      angle: '',
      exactAngle: null,
      orientation: '',
      isLast: false,
      noChocks: false,
      wheels: {
          fl: { strap: false, chock: 'none' },
          fr: { strap: false, chock: 'none' },
          rl: { strap: false, chock: 'none' },
          rr: { strap: false, chock: 'none' }
      }
  });
  
  const [showFines, setShowFines] = useState(true);
  const dateTime = useDateTime();
  // Tatbestaende.json erst nachladen, wenn tatsächlich eine Ladung oder ein PKW erfasst wurde
  const shouldLoadLasiBkat =
    (lashingType !== 'pkw' && parseFloat(loadWeight) > 0) ||
    (lashingType === 'pkw' && (carsTop.length > 0 || carsBottom.length > 0));
  const { version: bkatVersion } = useTatbestaende(shouldLoadLasiBkat);
  
  const handleBlur = (type, val, setter) => {
    let num = parseFloat(val);
    if (isNaN(num)) setter('0');
  };
  
  // Automatische Berechnung von Beta über Tangens
  useEffect(() => {
    const x = parseFloat(distX);
    const y = parseFloat(distY);
    if (!isNaN(x) && !isNaN(y)) {
        if (x === 0 && y > 0) {
           setAngleBeta('90');
        } else if (x > 0) {
           const betaRad = Math.atan(y / x);
           const betaDeg = Math.round(betaRad * (180 / Math.PI));
           setAngleBeta(betaDeg.toString());
        }
    }
  }, [distX, distY]);
  
  const getStandardForces = () => {
    const total = parseFloat(allowedWeight) || 0;
    const empty = parseFloat(emptyWeight) || 0;
    const payload = Math.max(0, total - empty);
    if (bodyCert === 'L') {
      let sideFactor = 0;
      if (codeLType === 'planenauflieger') {
        sideFactor = hasSlats ? 0.30 : 0.15;
      } else if (codeLType === 'hamburger') {
        sideFactor = (fitBordwand ? 0.24 : 0) + (fitPlane ? 0.06 : 0);
      }
      return { 
        front: Math.min(5000, Math.round(payload * 0.40)), 
        side: Math.round(payload * sideFactor), 
        rear: Math.min(3100, Math.round(payload * 0.25)) 
      };
    }
    if (bodyCert === 'XL') {
      return { 
        front: Math.round(payload * 0.50), 
        side: Math.round(payload * 0.40), 
        rear: Math.round(payload * 0.30) 
      };
    }
    return { front: 0, side: 0, rear: 0 };
  };
  
  useEffect(() => {
    const standards = getStandardForces();
    if (bodyCert === 'NONE' || bodyCert === null) {
       setWallFront('0'); setWallSide('0'); setWallRear('0');
    } else {
       setWallFront(standards.front.toString()); setWallSide(standards.side.toString()); setWallRear(standards.rear.toString());
    }
  }, [bodyCert, codeLType, hasSlats, fitBordwand, fitPlane, allowedWeight, emptyWeight]);

  // Automatische Synchronisation des seitlichen Formschlusses beim Hamburger Verdeck / Polensprinter
  useEffect(() => {
    if (bodyCert === 'L' && codeLType === 'hamburger') {
      if (fitBordwand || fitPlane) {
        setFitSide(true);
      } else {
        setFitSide(false);
      }
    }
  }, [bodyCert, codeLType, fitBordwand, fitPlane]);
  
  useEffect(() => {
    setFineGroups([]);
    const m = parseFloat(loadWeight);
    const mu = parseFloat(friction);
    const s_tf = parseFloat(stf);
    const alpha = parseFloat(angle);
    const beta = parseFloat(angleBeta);
    const maxWeight = parseFloat(allowedWeight);
  
    if (isNaN(m) || m <= 0) {
      setLashingResult(null); return;
    }

    const buildLasiFineItem = (role, code, note) => {
      const resolved = lookupTbnr(code, { fallbackCost: '—', fallbackPoints: '', zeroPointsLabel: '', pointsSuffix: 'Pkt.' });
      return { role, code, cost: resolved.cost, points: resolved.points, ...(note ? { note } : {}) };
    };
    
    let groups = [];
    if (maxWeight > 3500) {
        groups.push({ title: 'LKW bzw. dessen Anhänger (> 3,5t)', items: [buildLasiFineItem('Fahrer', '122600'), buildLasiFineItem('Halter', '331618', 'Nur wenn nicht genug Zurrmittel bereitgestellt')] });
    } else if (lashingType === 'nieder' && (bodyCert === 'L' || bodyCert === 'XL')) {
        groups.push({ title: 'LKW bzw. dessen Anhänger', items: [buildLasiFineItem('Fahrer', '122600'), buildLasiFineItem('Halter', '331618', 'Nur wenn nicht genug Zurrmittel bereitgestellt')] });
    } else {
        groups.push({ title: 'PKW bzw. dessen Anhänger', items: [buildLasiFineItem('Fahrer', '122100'), buildLasiFineItem('Halter', '331630', 'Nur wenn nicht genug Zurrmittel bereitgestellt')] });
        groups.push({ title: 'LKW bzw. dessen Anhänger', items: [buildLasiFineItem('Fahrer', '122600'), buildLasiFineItem('Halter', '331618', 'Nur wenn nicht genug Zurrmittel bereitgestellt')] });
    }
    setFineGroups(groups);
  
    const g = 9.81; 
    const alphaRad = (alpha * Math.PI) / 180; 
    const betaRad = (beta * Math.PI) / 180;
    const stfInNewton = s_tf * 10; 
  
    // ACCELERATION FACTOR SELECTION
    let accFwd, accSide, accRear;
    if (!maxWeight || maxWeight <= 1999) {
        accFwd = 0.90; accSide = 0.70; accRear = 0.50;
    } else if (maxWeight <= 3500) {
        accFwd = 0.80; accSide = 0.60; accRear = 0.50;
    } else {
        accFwd = 0.80; accSide = 0.50; accRear = 0.50;
    }

    // Kippgefährdete Ladung (VDI 2700 Blatt 2): Faktor 1,2 gilt nur für Seiten und Heck, nach vorne bleibt c unverändert
    if (isTippingHazard) {
        accSide = Number((accSide * 1.2).toFixed(3));
        accRear = Number((accRear * 1.2).toFixed(3));
    }
  
    // --- NIEDERZURREN CALCULATION ---
    const calculateN = (acc, blockingDaN, direction) => {
       const weightForce = m * g;
       const blockingForce = (parseFloat(blockingDaN) || 0) * 10; 
       let n = 0;
       if (!maxWeight || maxWeight <= 3500) {
           const numerator = (weightForce * acc) - blockingForce - (weightForce * mu);
           if (numerator <= 0) return 0;
           const denominator = 1.8 * Math.sin(alphaRad) * mu * stfInNewton;
           if (denominator <= 0) return 0; 
           n = numerator / denominator;
           return Math.ceil(n); 
       } else {
           let safetyFactor = (direction === 'forward') ? 1.25 : 1.1; 
           const numerator = (weightForce * acc) - blockingForce - (weightForce * mu);
           if (numerator <= 0) return 0;
           const denominator = stfInNewton * 2 * mu * Math.sin(alphaRad); 
           if (denominator <= 0) return 0; 
           n = (numerator / denominator) * safetyFactor;
           return Math.ceil(n);
       }
    };
  
    const nForward = calculateN(accFwd, fitFront ? wallFront : 0, 'forward');
    const nSide = calculateN(accSide, fitSide ? wallSide : 0, 'side');
    const nRear = calculateN(accRear, fitRear ? wallRear : 0, 'rear');
  
    // --- BERECHNUNG FÜR KONTROLL-MODUS (ROHKRÄFTE) ---
    const getStrapForce = (direction) => {
        const base = stfInNewton * mu * Math.sin(alphaRad);
        if (!maxWeight || maxWeight <= 3500) {
            return 1.8 * base;
        } else {
            let safety = direction === 'forward' ? 1.25 : 1.1;
            return (2 * base) / safety;
        }
    };
    const strapForceFwd = getStrapForce('forward');
    const strapForceSide = getStrapForce('side');
    const strapForceRear = getStrapForce('rear');

    const getNumerator = (acc, blockingDaN) => {
        const weightForce = m * g;
        const blockingForce = (parseFloat(blockingDaN) || 0) * 10; 
        return (weightForce * acc) - blockingForce - (weightForce * mu);
    };
    const numFwd = getNumerator(accFwd, fitFront ? wallFront : 0);
    const numSide = getNumerator(accSide, fitSide ? wallSide : 0);
    const numRear = getNumerator(accRear, fitRear ? wallRear : 0);

    // --- DIAGONALZURREN CALCULATION ---
    const calcDiagLC = (c, isSide) => {
        const f_mu = mu * 0.75; // Anpassung: Reibbeiwert * 0.75
        const num = (m * g) * (c - f_mu); // Kraft in Newton
        if (num <= 0) return 0;
        
        // isSide -> sin(beta) (Querbeschleunigung), ansonsten cos(beta) (Längsbeschleunigung)
        const trigBeta = isSide ? Math.sin(betaRad) : Math.cos(betaRad);
        
        const geo = (Math.cos(alphaRad) * trigBeta) + (f_mu * Math.sin(alphaRad));
        if (geo <= 0) return 0;
        return (num / (2 * geo)) / 10; // Division durch 10 rechnet Newton in daN um
    };
  
    const lcDiagFwd = calcDiagLC(accFwd, false);
    const lcDiagSide = calcDiagLC(accSide, true);
    const lcDiagRear = calcDiagLC(accRear, false);
    
    // Die benötigte LC ist der Maximalwert aus allen Richtungen
    const diagLC = Math.ceil(Math.max(lcDiagFwd, lcDiagSide, lcDiagRear));
  
    const isSpecialFormula = !maxWeight || maxWeight <= 3500;

    setLashingResult({
      forward: nForward, side: nSide, rear: nRear,
      factorForward: accFwd, factorSide: accSide, factorRear: accRear,
      weightClassInfo: !maxWeight ? '< 2000 kg (Standard)' : maxWeight <= 1999 ? '< 2000 kg' : maxWeight <= 3500 ? '2000 - 3500 kg' : '> 3500 kg',
      displayValues: { weightForceN: m * g, c: accFwd, formForceN: (parseFloat(fitFront ? wallFront : 0) * 10), mu, alphaRad, stfNewton: stfInNewton },
      weightClass: maxWeight,
      numFwd, numSide, numRear,
      strapForceFwd, strapForceSide, strapForceRear,
      lcDiagFwd, lcDiagSide, lcDiagRear,
      diagonalLC: diagLC,
      detailRows: [
        { label: 'Vorne', mu: mu, c: accFwd, angle: angle, hasFit: fitFront, force: fitFront ? wallFront : 0, safetyFactor: isSpecialFormula ? 1.0 : 1.25, result: nForward },
        { label: 'Seite', mu: mu, c: accSide, angle: angle, hasFit: fitSide, force: fitSide ? wallSide : 0, safetyFactor: isSpecialFormula ? 1.0 : 1.1, result: nSide },
        { label: 'Hinten', mu: mu, c: accRear, angle: angle, hasFit: fitRear, force: fitRear ? wallRear : 0, safetyFactor: isSpecialFormula ? 1.0 : 1.1, result: nRear },
      ]
    });
  }, [loadWeight, friction, stf, angle, angleBeta, allowedWeight, emptyWeight, fitFront, fitSide, fitRear, wallFront, wallSide, wallRear, bodyCert, isTippingHazard, lashingType, bkatVersion]);
  
  const renderUnsecured = (directionLabel, numN, strapForceN, c, muVal, loadWeightStr) => {
      if (numN <= 0) return null; 
      
      const appliedStraps = parseInt(actualStraps) || 0;
      const missingForceN = numN - (appliedStraps * strapForceN);
      
      if (missingForceN <= 0) {
          return (
              <div className="flex flex-col justify-center items-center bg-emerald-50 text-emerald-700 p-3 rounded-xl border border-emerald-100 text-xs font-bold shadow-sm h-full text-center">
                  <span className="uppercase mb-1 opacity-70 text-[10px] tracking-wide">{directionLabel}</span>
                  <CheckCircle className="w-6 h-6 mb-1"/>
                  <span>0 % ungesichert</span>
              </div>
          );
      }

      const g = 9.81;
      const unsecuredMassKg = missingForceN / (g * (c - muVal));
      const totalMassKg = parseFloat(loadWeightStr) || 0;
      let percentage = totalMassKg > 0 ? (unsecuredMassKg / totalMassKg) * 100 : 0;
      if (percentage > 100) percentage = 100;

      const isEinziehung = percentage >= 30; // Ab 30% droht Einziehung
      const missingForceDaN = missingForceN / 10;

      return (
          <div className={`flex flex-col border p-3 rounded-xl shadow-sm h-full ${isEinziehung ? 'bg-red-50 border-red-300 shadow-red-100' : 'bg-white border-slate-200'}`}>
              <div className={`font-bold text-center uppercase tracking-wide text-[10px] mb-2 pb-1 border-b ${isEinziehung ? 'text-red-800 border-red-200' : 'text-slate-500 border-slate-100'}`}>
                  {directionLabel}
              </div>
              
              <div className="flex-1 flex flex-col justify-center items-center mb-3">
                  <span className={`font-black text-3xl tracking-tighter ${isEinziehung ? 'text-red-600' : (percentage > 0 ? 'text-amber-500' : 'text-emerald-600')}`}>
                      {percentage.toFixed(1)} <span className="text-sm">%</span>
                  </span>
                  {isEinziehung && (
                      <span className="mt-1 bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm flex items-center gap-1 animate-pulse">
                          <AlertTriangle className="w-3 h-3"/> Einziehung!
                      </span>
                  )}
              </div>
              
              <div className={`text-[9px] font-mono space-y-1 ${isEinziehung ? 'text-red-900' : 'text-slate-500'}`}>
                  <div className="flex justify-between"><span>Gesamtlücke:</span><span className="font-bold">{Math.round(numN / 10).toLocaleString()} daN</span></div>
                  <div className="flex justify-between"><span>{appliedStraps} Gurte:</span><span className="font-bold">- {Math.round((appliedStraps * strapForceN) / 10).toLocaleString()} daN</span></div>
                  <div className={`flex justify-between border-t pt-1 mt-1 font-bold ${isEinziehung ? 'border-red-200 text-red-700' : 'border-slate-100 text-slate-700'}`}>
                      <span>Rest:</span><span>{Math.round(missingForceDaN).toLocaleString()} daN</span>
                  </div>
              </div>
          </div>
      );
  };

  const getPrintBodyCertDescription = () => {
    if (bodyCert === 'NONE') {
      return 'Kein geprüfter Aufbau';
    }
    if (bodyCert === 'XL') {
      return 'Code XL (Zertifizierter Aufbau nach DIN EN 12642 XL - Stirn: 50%, Seite: 40%, Heck: 30% der Nutzlast)';
    }
    if (bodyCert === 'L') {
      if (codeLType === 'planenauflieger') {
        return `Code L – Planenauflieger (${hasSlats ? 'Mit Einstecklatten / Spriegel: 30% der Nutzlast' : 'Ohne Einstecklatten / Spriegel: 15% der Nutzlast'})`;
      } else {
        const parts = [];
        if (fitBordwand) parts.push('Formschluss Ladebordwand (24%)');
        if (fitPlane) parts.push('Formschluss Planenaufbau (6%)');
        const totalPct = (fitBordwand ? 24 : 0) + (fitPlane ? 6 : 0);
        const selectionText = parts.length > 0 ? `${parts.join(' + ')} = ${totalPct}% der Nutzlast` : 'Kein seitlicher Formschluss gewählt (0%)';
        return `Code L – Hamburger Verdeck / Planen-Transporter (${selectionText})`;
      }
    }
    return '-';
  };

  const calculatedPayload = Math.max(0, (parseFloat(allowedWeight) || 0) - (parseFloat(emptyWeight) || 0));

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      
      {/* PRINT VIEW ONLY (Niederzurren) */}
      {lashingType === 'nieder' && (
      <div className="print-only print-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '3px solid #0f172a', paddingBottom: '10px', marginBottom: '18px' }}>
          <div>
            <div style={{ fontSize: '8.5pt', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#475569', marginBottom: '2px' }}>
              Prüf- & Berechnungsdokumentation
            </div>
            <h1 className="print-title" style={{ borderBottom: 'none', marginBottom: 0, paddingBottom: 0, fontSize: '18pt' }}>
              Ladungssicherungs-Protokoll (Niederzurren)
            </h1>
          </div>
          <div style={{ textAlign: 'right', fontSize: '9pt', color: '#334155', lineHeight: '1.4' }}>
            <div><strong>Datum / Uhrzeit:</strong> {dateTime}</div>
          </div>
        </div>
  
        <h2 className="print-section">1. Fahrzeug- & Ladungsparameter</h2>
        <table className="print-table">
           <tbody>
              <tr>
                <th>Fahrzeugaufbau</th>
                <td colSpan="3"><strong>{getPrintBodyCertDescription()}</strong></td>
              </tr>
              <tr>
                <th style={{ width: '28%' }}>Zul. Gesamtmasse (zGM)</th>
                <td style={{ width: '22%' }}>{allowedWeight ? `${Number(allowedWeight).toLocaleString('de-DE')} kg` : 'Nicht angegeben'}</td>
                <th style={{ width: '28%' }}>Leergewicht Fahrzeug</th>
                <td style={{ width: '22%' }}>{emptyWeight ? `${Number(emptyWeight).toLocaleString('de-DE')} kg` : 'Nicht angegeben'}</td>
              </tr>
              <tr>
                <th>Rechnerische Nutzlast</th>
                <td>{calculatedPayload > 0 ? `${calculatedPayload.toLocaleString('de-DE')} kg` : '-'}</td>
                <th>Gewichtsklasse (c-Werte)</th>
                <td>{lashingResult?.weightClassInfo || '-'}{isTippingHazard ? ' (Kippgefährdet: Seite/Heck × 1,2; Vorne unverändert)' : ''}</td>
              </tr>
              <tr>
                <th>Ladungsgewicht (m)</th>
                <td><strong>{loadWeight ? `${Number(loadWeight).toLocaleString('de-DE')} kg` : '0 kg'}</strong></td>
                <th>Gleit-Reibbeiwert (µ)</th>
                <td><strong>{friction.toFixed(2).replace('.', ',')} µ</strong></td>
              </tr>
              <tr>
                <th>Vertikalwinkel (α)</th>
                <td><strong>{angle}°</strong></td>
                <th>Vorspannkraft (S<sub>TF</sub>)</th>
                <td><strong>{stf} daN</strong></td>
              </tr>
           </tbody>
        </table>
  
        <h2 className="print-section">2. Formschluss & Aufbaubelastbarkeit</h2>
        <table className="print-table">
           <thead>
             <tr>
               <th style={{ width: '25%' }}>Richtung</th>
               <th style={{ width: '25%' }}>Formschluss gegeben</th>
               <th style={{ width: '25%' }}>Angerechnete Haltekraft (F<sub>Form</sub>)</th>
               <th style={{ width: '25%' }}>Bemerkung / Spezifikation</th>
             </tr>
           </thead>
           <tbody>
               <tr>
                 <td><strong>Stirnwand (Vorne)</strong></td>
                 <td>{fitFront ? 'Ja (Aktiv)' : 'Nein'}</td>
                 <td><strong>{fitFront ? `${Number(wallFront || 0).toLocaleString('de-DE')} daN` : '0 daN'}</strong></td>
                 <td>{bodyCert === 'L' ? 'Code L (40% Nutzlast, max. 5.000 daN)' : bodyCert === 'XL' ? 'Code XL (50% Nutzlast)' : 'Manuell / Kein Prüfnachweis'}</td>
               </tr>
               <tr>
                 <td><strong>Seitenwand (Links/Rechts)</strong></td>
                 <td>{fitSide ? 'Ja (Aktiv)' : 'Nein'}</td>
                 <td><strong>{fitSide ? `${Number(wallSide || 0).toLocaleString('de-DE')} daN` : '0 daN'}</strong></td>
                 <td>
                   {bodyCert === 'L' && codeLType === 'planenauflieger' && (hasSlats ? 'Planenauflieger mit Einstecklatten / Spriegel (30%)' : 'Planenauflieger ohne Einstecklatten / Spriegel (15%)')}
                   {bodyCert === 'L' && codeLType === 'hamburger' && (
                     (fitBordwand || fitPlane)
                       ? `Planen-Transporter: ${[fitBordwand ? 'Ladebordwand (24%)' : '', fitPlane ? 'Planenaufbau (6%)' : ''].filter(Boolean).join(' + ')}`
                       : 'Planen-Transporter (Kein seitl. Formschluss)'
                   )}
                   {bodyCert === 'XL' && 'Code XL (40% Nutzlast)'}
                   {bodyCert === 'NONE' && 'Manuell / Kein Prüfnachweis'}
                 </td>
               </tr>
               <tr>
                 <td><strong>Rückwand (Heck)</strong></td>
                 <td>{fitRear ? 'Ja (Aktiv)' : 'Nein'}</td>
                 <td><strong>{fitRear ? `${Number(wallRear || 0).toLocaleString('de-DE')} daN` : '0 daN'}</strong></td>
                 <td>{bodyCert === 'L' ? 'Code L (25% Nutzlast, max. 3.100 daN)' : bodyCert === 'XL' ? 'Code XL (30% Nutzlast)' : 'Manuell / Kein Prüfnachweis'}</td>
               </tr>
           </tbody>
        </table>
  
        {lashingResult && (
        <>
            <h2 className="print-section">3. Berechnungsergebnis: Erforderliche Zurrgurte</h2>
            <table className="print-table">
               <thead>
                 <tr>
                   <th style={{ width: '22%' }}>Richtung</th>
                   <th style={{ width: '16%' }}>Beschl.-Beiwert (c)</th>
                   <th style={{ width: '16%' }}>Gleit-Reib. (µ)</th>
                   <th style={{ width: '16%' }}>Winkel (α)</th>
                   <th style={{ width: '15%' }}>Sicherheits-Beiwert (f<sub>s</sub>)</th>
                   <th style={{ width: '15%' }}>Erforderliche Gurte</th>
                 </tr>
               </thead>
               <tbody>
                   <tr>
                     <td><strong>Nach Vorne</strong></td>
                     <td>{lashingResult.factorForward.toString().replace('.', ',')} g</td>
                     <td>{friction.toFixed(2).replace('.', ',')}</td>
                     <td>{angle}°</td>
                     <td>{(!allowedWeight || allowedWeight <= 3500) ? '1,0' : '1,25'}</td>
                     <td><strong style={{ fontSize: '11pt' }}>{lashingResult.forward} Stück</strong></td>
                   </tr>
                   <tr>
                     <td><strong>Zur Seite</strong></td>
                     <td>{lashingResult.factorSide.toString().replace('.', ',')} g</td>
                     <td>{friction.toFixed(2).replace('.', ',')}</td>
                     <td>{angle}°</td>
                     <td>{(!allowedWeight || allowedWeight <= 3500) ? '1,0' : '1,1'}</td>
                     <td><strong style={{ fontSize: '11pt' }}>{lashingResult.side} Stück</strong></td>
                   </tr>
                   <tr>
                     <td><strong>Nach Hinten</strong></td>
                     <td>{lashingResult.factorRear.toString().replace('.', ',')} g</td>
                     <td>{friction.toFixed(2).replace('.', ',')}</td>
                     <td>{angle}°</td>
                     <td>{(!allowedWeight || allowedWeight <= 3500) ? '1,0' : '1,1'}</td>
                     <td><strong style={{ fontSize: '11pt' }}>{lashingResult.rear} Stück</strong></td>
                   </tr>
               </tbody>
           </table>

            <div className="print-result-box">
               <div className="print-result-header">Gesamtauswertung & Mindestanzahl Zurrmittel</div>
               <div style={{ fontSize: '10.5pt', lineHeight: '1.5' }}>
                 Für eine ordnungsgemäße kraftschlüssige Sicherung (Niederzurren) sind rechnerisch mindestens <strong>{Math.max(lashingResult.forward, lashingResult.side, lashingResult.rear)} Zurrgurte</strong> (je {stf} daN S<sub>TF</sub> bei α = {angle}°) erforderlich.
               </div>
               {(() => {
                   const maxCalc = Math.max(lashingResult.forward, lashingResult.side, lashingResult.rear);
                   const anyFit = fitFront || fitSide || fitRear;
                   const allFit = fitFront && fitSide && fitRear;
                   if (!anyFit && maxCalc <= 1) {
                       return <div style={{ marginTop: '8px', padding: '6px 10px', backgroundColor: '#fef3c7', borderLeft: '4px solid #d97706', color: '#92400e', fontWeight: 'bold', fontSize: '9.5pt' }}>⚠️ Hinweis (Verdrehschutz bei freistehender Ladung): Da kein Formschluss vorliegt, müssen insgesamt mindestens 2 Gurte verwendet werden, um ein Verdrehen oder Wandern der Ladung zu verhindern!</div>;
                   }
                   if (anyFit && !allFit && maxCalc === 0) {
                       return <div style={{ marginTop: '8px', padding: '6px 10px', backgroundColor: '#fef3c7', borderLeft: '4px solid #d97706', color: '#92400e', fontWeight: 'bold', fontSize: '9.5pt' }}>⚠️ Hinweis (Verdrehschutz bei Teil-Formschluss): Trotz teilweisem Formschluss und rechnerisch 0 erforderlichen Gurten muss insgesamt mindestens 1 Gurt als Verdrehschutz angelegt werden!</div>;
                   }
                   return null;
               })()}
           </div>

           {/* --- BERECHNUNGSNACHWEIS FÜR AUSDRUCK (NIEDERZURREN) --- */}
           <div style={{ marginTop: '16px', padding: '12px 14px', border: '1px solid #cbd5e1', borderRadius: '6px', backgroundColor: '#ffffff', pageBreakInside: 'avoid' }}>
             <div style={{ fontSize: '10pt', fontWeight: '800', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '8px', color: '#334155' }}>
               4. Mathematischer Berechnungsnachweis (VDI 2700 / DIN EN 12195-1)
             </div>
             <div style={{ fontSize: '9.5pt', lineHeight: '1.5' }}>
               <div style={{ marginBottom: '6px' }}><strong>Verfahren:</strong> Kraftschlüssige Ladungssicherung (Niederzurren)</div>
               <div style={{ fontFamily: 'monospace', padding: '8px 10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px' }}>
                 <div style={{ fontWeight: 'bold', color: '#475569', marginBottom: '2px' }}>Allgemeine Formel:</div>
                 <div style={{ marginBottom: '8px', fontSize: '10pt' }}>n = (((m · g · c) - F_Form - (m · g · µ)){(!allowedWeight || allowedWeight <= 3500) ? '' : ' · f_s'}) / ({(!allowedWeight || allowedWeight <= 3500) ? '1,8' : '2'} · µ · sin(α) · S_TF)</div>
                 <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '6px', fontWeight: 'bold', color: '#475569', marginBottom: '2px' }}>
                   Eingesetzte Werte (Beispiel Sicherung nach Vorne, α = {angle}°):
                 </div>
                 <div style={{ fontSize: '9.5pt' }}>
                   n = ((({loadWeight || 0} kg · 9,81 m/s² · {lashingResult.factorForward}) - {fitFront ? (parseFloat(wallFront) || 0) * 10 : 0} N - ({loadWeight || 0} kg · 9,81 m/s² · {friction.toFixed(2)})){(!allowedWeight || allowedWeight <= 3500) ? '' : ' · 1,25'}) / ({(!allowedWeight || allowedWeight <= 3500) ? '1,8' : '2'} · {friction.toFixed(2)} · sin({angle || 0}°) · {(parseFloat(stf) || 0) * 10} N) = <strong>{lashingResult.forward} Gurte</strong>
                 </div>
               </div>
             </div>
           </div>

           {/* DRUCK-ANSICHT FÜR EINZIEHUNG */}
           {showUnsecuredCalc && (
               <div style={{ pageBreakInside: 'avoid' }}>
                   <h2 className="print-section" style={{ marginTop: '20px' }}>5. Prüfung auf Einziehung (Ungesicherte Ladung in %)</h2>
                   <table className="print-table">
                       <tbody>
                           <tr>
                             <th style={{ width: '38%' }}>Tatsächlich vor Ort angebrachte Zurrgurte</th>
                             <td><strong>{actualStraps || 0} Stück</strong></td>
                           </tr>
                       </tbody>
                   </table>
                   <table className="print-table" style={{ marginTop: '8px' }}>
                       <thead>
                           <tr>
                               <th style={{ width: '20%' }}>Richtung</th>
                               <th style={{ width: '20%' }}>Fehlende Kraft (Gesamt)</th>
                               <th style={{ width: '20%' }}>Durch Gurte gedeckt</th>
                               <th style={{ width: '20%' }}>Ungesicherter Anteil</th>
                               <th style={{ width: '20%' }}>Einziehung (≥ 30%)</th>
                           </tr>
                       </thead>
                       <tbody>
                           {(() => {
                               const printUnsecuredRow = (label, numN, strapForceN, c, muVal, loadWeightStr) => {
                                   if (numN <= 0) return null;
                                   const appliedStraps = parseInt(actualStraps) || 0;
                                   const missingForceN = numN - (appliedStraps * strapForceN);
                                   
                                   if (missingForceN <= 0) {
                                       return <tr key={label}><td><strong>{label}</strong></td><td colSpan="4" style={{textAlign:'center', color: '#16a34a', fontWeight: 'bold'}}>0,0 % ungesichert (Ladung in diese Richtung ausreichend gesichert)</td></tr>;
                                   }
                                   
                                   const g = 9.81;
                                   const unsecuredMassKg = missingForceN / (g * (c - muVal));
                                   const totalMassKg = parseFloat(loadWeightStr) || 0;
                                   let percentage = totalMassKg > 0 ? (unsecuredMassKg / totalMassKg) * 100 : 0;
                                   if (percentage > 100) percentage = 100;
                                   const isEinziehung = percentage >= 30;

                                   return (
                                       <tr key={label}>
                                           <td><strong>{label}</strong></td>
                                           <td>{Math.round(numN / 10).toLocaleString('de-DE')} daN</td>
                                           <td>{Math.round((appliedStraps * strapForceN) / 10).toLocaleString('de-DE')} daN</td>
                                           <td className={isEinziehung ? 'print-warning' : ''}><strong>{percentage.toFixed(1).replace('.', ',')} %</strong></td>
                                           <td className={isEinziehung ? 'print-warning' : ''}><strong>{isEinziehung ? '⚠️ JA (Einziehung prüfen)' : 'NEIN (< 30%)'}</strong></td>
                                       </tr>
                                   );
                               };
                               
                               return (
                                   <>
                                       {lashingResult.numFwd > 0 && printUnsecuredRow('Nach Vorne', lashingResult.numFwd, lashingResult.strapForceFwd, lashingResult.factorForward, friction, loadWeight)}
                                       {lashingResult.numSide > 0 && printUnsecuredRow('Zur Seite', lashingResult.numSide, lashingResult.strapForceSide, lashingResult.factorSide, friction, loadWeight)}
                                       {lashingResult.numRear > 0 && printUnsecuredRow('Nach Hinten', lashingResult.numRear, lashingResult.strapForceRear, lashingResult.factorRear, friction, loadWeight)}
                                   </>
                               );
                           })()}
                       </tbody>
                   </table>
               </div>
           )}

           {/* MÖGLICHE TATBESTÄNDE AUF DEM PROTOKOLL */}
           {fineGroups.length > 0 && (
             <div style={{ pageBreakInside: 'avoid' }}>
               <h2 className="print-section" style={{ marginTop: '20px' }}>
                 {showUnsecuredCalc ? '6.' : '5.'} Mögliche Bußgeldtatbestände (BKat)
               </h2>
               <table className="print-table">
                 <thead>
                   <tr>
                     <th style={{ width: '35%' }}>Fahrzeugart</th>
                     <th style={{ width: '15%' }}>Betroffener</th>
                     <th style={{ width: '15%' }}>TBNR</th>
                     <th style={{ width: '15%' }}>Regelsatz</th>
                     <th style={{ width: '20%' }}>Punkte / Hinweis</th>
                   </tr>
                 </thead>
                 <tbody>
                   {fineGroups.map((group) =>
                     group.items.map((item, idx) => (
                       <tr key={`${group.title}-${idx}`}>
                         <td>{group.title}</td>
                         <td><strong>{item.role}</strong></td>
                         <td style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{item.code}</td>
                         <td><strong>{item.cost}</strong></td>
                         <td>{[item.points, item.note].filter(Boolean).join(' – ') || '-'}</td>
                       </tr>
                     ))
                   )}
                 </tbody>
               </table>
             </div>
           )}
        </>
        )}
      </div>
      )}
  
      {/* PRINT VIEW ONLY (Diagonalzurren) */}
      {lashingType === 'diagonal' && (
      <div className="print-only print-container">
          <h1 className="print-title">LaSi-Protokoll (Diagonalzurren)</h1>
          <div className="print-meta">Erstellt am: {dateTime}</div>
  
          <h2 className="print-section">Eingabedaten</h2>
          <table className="print-table">
            <tbody>
                 <tr><th>Ladungsgewicht</th><td>{loadWeight || 0} kg</td></tr>
                 <tr><th>Reibbeiwert (µ)</th><td>{friction.toFixed(2).replace('.', ',')} (µ_D = {(friction * 0.75).toFixed(3).replace('.', ',')})</td></tr>
                 <tr><th>Vertikalwinkel (α)</th><td>{angle}°</td></tr>
                 <tr><th>Längswinkel (β)</th><td>{angleBeta}°</td></tr>
             </tbody>
         </table>
          
         {lashingResult && (
         <>
          <div className="print-result-box">
              <div className="print-result-header">Benötigte LC Werte je Gurt</div>
             <div>Gurte vorne (Sicherung nach hinten/seitlich): <strong>{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagRear))} daN</strong></div>
             <div>Gurte hinten (Sicherung nach vorne/seitlich): <strong>{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagFwd))} daN</strong></div>
          </div>

          {/* --- START: BERECHNUNGSNACHWEIS FÜR AUSDRUCK (DIAGONALZURREN) --- */}
          <div className="mt-6 p-4 border-2 border-slate-300 rounded-xl bg-white text-black">
            <h3 className="text-md font-bold mb-3 border-b-2 border-black pb-1">
              Berechnungsnachweis nach VDI 2700 / DIN EN 12195-1
            </h3>
            <div className="space-y-3">
              <p className="font-semibold">Verfahren: Direktzurren / Formschlüssige Ladungssicherung (Diagonalzurren mit µ_D = 0,75 · µ)</p>
              <div className="font-mono text-sm p-4 bg-slate-50 rounded border border-slate-200">
                <p className="font-bold mb-1 text-slate-500">Angewandte Formel (Längsrichtung):</p>
                <p className="text-base mb-4">LC = (m · g · (c_x - µ_D)) / (2 · (cos(α) · cos(β) + µ_D · sin(α))) / 10 [daN]</p>
                
                <div className="pt-4 border-t border-slate-300">
                  <p className="font-bold mb-1 text-slate-500">Eingesetzte Werte (Längsrichtung nach Vorne, α = {angle}°, β = {angleBeta}°, µ_D = {(friction * 0.75).toFixed(3).replace('.', ',')}):</p>
                  <p>LC = ({loadWeight || 0} · 9,81 · ({lashingResult.factorForward} - {(friction * 0.75).toFixed(3).replace('.', ',')})) / (2 · (cos({angle || 0}°) · cos({angleBeta || 0}°) + {(friction * 0.75).toFixed(3).replace('.', ',')} · sin({angle || 0}°))) / 10 = <strong>{Math.ceil(lashingResult.lcDiagFwd)} daN</strong></p>
                </div>
              </div>
            </div>
          </div>
          {/* --- ENDE: BERECHNUNGSNACHWEIS --- */}
         </>
         )}
      </div>
      )}
  
      {/* PRINT VIEW ONLY (PKW Transporter) */}
      {lashingType === 'pkw' && (
      <div className="print-only print-container" style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
          <h1 className="print-title">LaSi-Protokoll (PKW-Transporter)</h1>
          <div className="print-meta">Erstellt am: {dateTime}</div>
  
          <h2 className="print-section">1. Erfasste Fahrzeuge (Ist-Zustand)</h2>
          
          <table className="print-table" style={{ marginTop: '15px' }}>
              <thead>
                  <tr><th>Ebene / Pos.</th><th>Gewicht</th><th>Winkel</th><th>Richtung</th><th>Besonderheiten</th></tr>
              </thead>
              <tbody>
                  {carsTop.map((car, idx) => (
                      <tr key={car.id}>
                          <td>Oben - PKW {idx + 1}</td>
                          <td>{car.weightClass === '2000' ? '≤ 2.000 kg' : car.weightClass === '3000' ? '> 2.000 - 3.000 kg' : car.weightClass === '4500' ? '> 3.000 - 4.500 kg' : '-'}</td>
                          <td>{car.exactAngle != null ? `${car.exactAngle}°` : (car.angle === '25' ? '±25°' : car.angle === '10_25' ? '+10° / -25°' : car.angle === '10' ? '±10°' : '-')}</td>
                          <td>{car.orientation === 'forward' ? 'Vorwärts' : car.orientation === 'backward' ? 'Rückwärts' : '-'}</td>
                          <td>{[car.isLast ? 'Letztes Fzg.' : '', car.noChocks ? 'Keine Keile' : ''].filter(Boolean).join(', ') || '-'}</td>
                      </tr>
                  ))}
                  {carsBottom.map((car, idx) => (
                      <tr key={car.id}>
                          <td>Unten - PKW {idx + 1}</td>
                          <td>{car.weightClass === '2000' ? '≤ 2.000 kg' : car.weightClass === '3000' ? '> 2.000 - 3.000 kg' : car.weightClass === '4500' ? '> 3.000 - 4.500 kg' : '-'}</td>
                          <td>{car.exactAngle != null ? `${car.exactAngle}°` : (car.angle === '25' ? '±25°' : car.angle === '10_25' ? '+10° / -25°' : car.angle === '10' ? '±10°' : '-')}</td>
                          <td>{car.orientation === 'forward' ? 'Vorwärts' : car.orientation === 'backward' ? 'Rückwärts' : '-'}</td>
                          <td>{[car.isLast ? 'Letztes Fzg.' : '', car.noChocks ? 'Keine Keile' : ''].filter(Boolean).join(', ') || '-'}</td>
                      </tr>
                  ))}
                  {carsTop.length === 0 && carsBottom.length === 0 && (
                      <tr><td colSpan="5" style={{ textAlign: 'center', fontStyle: 'italic', color: '#666' }}>Keine Fahrzeuge erfasst</td></tr>
                  )}
              </tbody>
          </table>

          {(carsTop.length > 0 || carsBottom.length > 0) && (
              <h2 className="print-section" style={{ marginTop: '20px' }}>2. Gegenüberstellung: Ist-Zustand vs. Soll-Zustand (VDI 2700)</h2>
          )}

          {carsTop.length > 0 && (
              <div style={{ display: 'flex', width: '100%', gap: '15px', justifyContent: 'center', marginTop: '15px', pageBreakInside: 'avoid' }}>
                  <div data-pdf-label="Ist-Zustand (Ihre Eingabe)" data-pdf-variant="ist" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                      <SvgPkwTransporter deckName="Obere Ebene" cars={carsTop} showOrientation={true} />
                  </div>
                  <div data-pdf-label="Soll-Zustand (VDI 2700)" data-pdf-variant="soll" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                      <SvgPkwTransporter deckName="Obere Ebene" cars={carsTop.map(getRecommendedCarConfig)} />
                  </div>
              </div>
          )}

          {carsBottom.length > 0 && (
              <div style={{ display: 'flex', width: '100%', gap: '15px', justifyContent: 'center', marginTop: '15px', pageBreakInside: 'avoid' }}>
                  <div data-pdf-label="Ist-Zustand (Ihre Eingabe)" data-pdf-variant="ist" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                      <SvgPkwTransporter deckName="Untere Ebene" cars={carsBottom} showOrientation={true} />
                  </div>
                  <div data-pdf-label="Soll-Zustand (VDI 2700)" data-pdf-variant="soll" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                      <SvgPkwTransporter deckName="Untere Ebene" cars={carsBottom.map(getRecommendedCarConfig)} />
                  </div>
              </div>
          )}

          <div className="print-result-box" style={{ pageBreakInside: 'avoid', marginTop: '20px' }}>
             <div className="print-result-header">Legende</div>
             <table className="print-table" style={{ border: 'none', fontSize: '9pt' }}>
                <tbody>
                    <tr>
                        <td style={{ border: 'none', padding: '2px' }}><div style={{ width: '20px', height: '4px', backgroundColor: '#fde047', border: '1px solid #ca8a04' }}></div></td>
                         <td style={{ border: 'none', padding: '2px' }}>Radkeil</td>
                        <td style={{ border: 'none', padding: '2px' }}><div style={{ width: '20px', height: '4px', backgroundColor: '#3b82f6', border: '1px solid #1d4ed8' }}></div></td>
                        <td style={{ border: 'none', padding: '2px' }}>Autotransportgurt</td>
                        <td style={{ border: 'none', padding: '2px' }}><div style={{ width: '20px', height: '10px', border: '2px solid #94a3b8', borderTop: 'none' }}></div></td>
                        <td style={{ border: 'none', padding: '2px' }}>Mulde / Brille</td>
                        <td style={{ border: 'none', padding: '2px' }}><div style={{ width: '10px', height: '20px', backgroundColor: '#0f172a', borderRadius: '2px' }}></div></td>
                        <td style={{ border: 'none', padding: '2px' }}>Rad</td>
                    </tr>
                </tbody>
            </table>
          </div>
      </div>
      )}

      <div className={`${lashingType === 'nieder' ? 'bg-indigo-600/95 shadow-indigo-900/10' : lashingType === 'diagonal' ? 'bg-cyan-600/95 shadow-cyan-900/10' : 'bg-rose-600/95 shadow-rose-900/10'} backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg no-print transition-colors duration-300`}>
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate">
             {lashingType === 'nieder' ? <LashingStrapIcon className="w-5 h-5 shrink-0" /> : lashingType === 'diagonal' ? <DiagonalLashingIcon className="w-5 h-5 shrink-0" /> : <Car className="w-5 h-5 shrink-0" />}
             <span className="truncate">LaSi-Rechner</span>
            </h1>
            <p className={`${lashingType === 'nieder' ? 'text-indigo-100' : lashingType === 'diagonal' ? 'text-cyan-100' : 'text-rose-100'} text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5 transition-colors duration-300`}>
               <Clock className="w-3 h-3 shrink-0" />
              {dateTime}
            </p>
          </div>
        </div>
        <HeaderLogo />
      </div>
  
     <AngleMeasureModal 
         isOpen={isMeasureModalOpen} 
         activeField={activeAngleField}
         onClose={() => {
            setIsMeasureModalOpen(false);
            setActiveAngleField(null);
         }} 
         onApply={(a) => {
             if (activeAngleField === 'alpha') setAngle(Math.abs(a).toString());
             else if (activeAngleField === 'beta') setAngleBeta(Math.abs(a).toString());
             else if (activeAngleField && activeAngleField.startsWith('pkw_')) {
                 const parts = activeAngleField.split('_');
                 const deck = parts[1]; // 'top' oder 'bottom'
                 const carId = parseFloat(parts[2]);

                 const updateCar = (c) => {
                     if (c.id === carId) {
                         // Wert direkt übernehmen, da er in der Live-Vorschau bereits getauscht wurde
                         let finalAngle = a;

                         let mappedAngle = '10';
                         if (finalAngle > 10) {
                             mappedAngle = '25'; // z.B. +15° -> ±25°
                         } else if (finalAngle < -10) {
                             mappedAngle = '10_25'; // z.B. -15° -> +10° / -25°
                         } else {
                             mappedAngle = '10'; // z.B. 5° -> ±10°
                         }

                         return { ...c, angle: mappedAngle, exactAngle: finalAngle };
                     }
                     return c;
                 };

                 if (deck === 'top') {
                     setCarsTop(prev => prev.map(updateCar));
                 } else if (deck === 'bottom') {
                     setCarsBottom(prev => prev.map(updateCar));
                 }
             }
            setIsMeasureModalOpen(false);
            setActiveAngleField(null);
         }} 
    />
  
      <div className="p-2 space-y-2 no-print">
        
        {/* Toggle Niederzurren / Diagonalzurren / PKW */}
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2 gap-1 overflow-x-auto custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
           <button onClick={() => setLashingType('nieder')} className={`flex-1 min-w-[100px] py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${lashingType === 'nieder' ? 'bg-indigo-50 text-indigo-800 shadow-sm ring-1 ring-indigo-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <LashingStrapIcon className="w-6 h-6" />
               <span className="text-[10px] font-bold uppercase">Niederzurren</span>
           </button>
           <button onClick={() => setLashingType('diagonal')} className={`flex-1 min-w-[100px] py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${lashingType === 'diagonal' ? 'bg-cyan-50 text-cyan-800 shadow-sm ring-1 ring-cyan-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <DiagonalLashingIcon className="w-6 h-6" />
               <span className="text-[10px] font-bold uppercase">Diagonalzurren</span>
           </button>
           <button onClick={() => setLashingType('pkw')} className={`flex-1 min-w-[100px] py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${lashingType === 'pkw' ? 'bg-rose-50 text-rose-800 shadow-sm ring-1 ring-rose-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <Car className="w-6 h-6" />
               <span className="text-[10px] font-bold uppercase">PKW-Transp.</span>
           </button>
        </div>
  
        {/* --- WISSEN-LINK --- */}
       {onOpenKnowledge && (
            <button
               onClick={() => onOpenKnowledge(lashingType === 'pkw' ? 'pkw' : 'lasi')}
                className={`w-full flex items-center justify-center gap-2 p-2.5 rounded-xl mb-2 text-xs font-bold transition-all border shadow-sm ${
                   lashingType === 'pkw' 
                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 hover:border-rose-300' 
                    : lashingType === 'diagonal'
                    ? 'bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border-cyan-200 hover:border-cyan-300'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200 hover:border-indigo-300'
                }`}
            >
               <BookOpen className="w-4 h-4" />
               {lashingType === 'pkw' ? 'Wissensdatenbank: PKW-Transporter öffnen' : 'Wissensdatenbank: Ladungssicherung öffnen'}
           </button>
        )}

        {/* --- WERTE ZURÜCKSETZEN BUTTON --- */}
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={handleResetValues}
            disabled={!hasModifiedValues && !resetFeedback}
            className={`w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold border transition-all active:scale-[0.99] ${
              resetFeedback
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
                : hasModifiedValues
                ? 'bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border-slate-200 hover:border-red-200 shadow-sm'
                : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-70'
            }`}
            title="Alle Eingaben dieses Reiters auf Standardwerte zurücksetzen"
          >
            {resetFeedback ? (
              <>
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Werte zurückgesetzt</span>
              </>
            ) : (
              <>
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Werte zurücksetzen</span>
              </>
            )}
          </button>
        </div>
  
        {lashingType === 'nieder' ? (
        <div className="space-y-3">
           {/* SCHRITT 1: AUFBAU CARD */}
          <div className="bg-white p-3.5 rounded-2xl shadow-sm border-2 border-slate-200 break-inside-avoid">
               <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100">
                   <div className="flex items-center gap-2 text-indigo-700">
                       <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">1</span>
                       <ShieldCheck className="w-4 h-4 shrink-0" />
                       <span className="text-xs sm:text-sm font-black uppercase tracking-wide">Fahrzeugaufbau</span>
                   </div>
                   {(bodyCert === 'L' || bodyCert === 'XL') && (
                     <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                         {bodyCert === 'L' ? 'Code L aktiv' : 'Code XL aktiv'}
                     </span>
                   )}
               </div>
               <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setBodyCert('NONE')} className={`col-span-2 py-3 px-3 rounded-xl font-bold text-xs sm:text-sm border-2 flex flex-col items-center justify-center transition-all ${bodyCert === 'NONE' ? 'bg-slate-700 text-white border-slate-700 shadow-md transform scale-[1.01]' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}>
                         <span>Kein geprüfter Aufbau</span>
                   </button>
                   <button onClick={() => setBodyCert('L')} className={`col-span-2 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm border-2 flex flex-col items-center justify-between text-center transition-all ${bodyCert === 'L' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-[1.01]' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}>
                       <div className="grid grid-cols-3 gap-1.5 items-start mb-1.5 w-full">
                         <div className="flex flex-col items-center">
                           <TautlinerSemiSvg codeLabel="CODE L" badgeColor={bodyCert === 'L' ? '#312e81' : '#4f46e5'} className={`w-full h-11 ${bodyCert === 'L' ? 'text-white' : 'text-indigo-700'}`} />
                           <span className={`text-[8.5px] font-semibold mt-0.5 leading-tight ${bodyCert === 'L' ? 'text-indigo-100' : 'text-slate-500'}`}>Planenauflieger</span>
                         </div>
                         <div className="flex flex-col items-center">
                           <HamburgerVerdeckTruckSvg codeLabel="CODE L" badgeColor={bodyCert === 'L' ? '#312e81' : '#4f46e5'} className={`w-full h-11 ${bodyCert === 'L' ? 'text-white' : 'text-indigo-700'}`} />
                           <span className={`text-[8.5px] font-semibold mt-0.5 leading-tight ${bodyCert === 'L' ? 'text-indigo-100' : 'text-slate-500'}`}>Hamburger Verdeck</span>
                         </div>
                         <div className="flex flex-col items-center">
                           <PolensprinterSvg codeLabel="CODE L" badgeColor={bodyCert === 'L' ? '#312e81' : '#4f46e5'} className={`w-full h-11 ${bodyCert === 'L' ? 'text-white' : 'text-indigo-700'}`} />
                           <span className={`text-[8.5px] font-semibold mt-0.5 leading-tight ${bodyCert === 'L' ? 'text-indigo-100' : 'text-slate-500'}`}>Polensprinter<br/>(ab Erstzulassung 2017)</span>
                         </div>
                       </div>
                       <span>Code L</span>
                       <span className={`text-[10px] font-normal leading-tight mt-0.5 ${bodyCert === 'L' ? 'text-indigo-100' : 'text-slate-400'}`}></span>
                   </button>

                   {bodyCert === 'L' && (
                       <div className="col-span-2 bg-indigo-50 p-2.5 rounded-xl border-2 border-indigo-200 animate-in fade-in slide-in-from-top-1 duration-200 space-y-2">
                           {/* Auswahl: Planenauflieger vs. Hamburger Verdeck / Polensprinter */}
                           <div className="grid grid-cols-2 gap-2">
                               <button
                                   onClick={() => setCodeLType('planenauflieger')}
                                   className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center text-center ${codeLType === 'planenauflieger' ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                               >
                                   <span>Planenauflieger</span>
                               </button>
                               <button
                                   onClick={() => setCodeLType('hamburger')}
                                   className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center text-center leading-tight ${codeLType === 'hamburger' ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                               >
                                   <span>Hamburger Verdeck / Polensprinter (ab Erstzulassung 2017)</span>
                               </button>
                           </div>

                           {/* Unterauswahl Planenauflieger */}
                           {codeLType === 'planenauflieger' && (
                               <div className="grid grid-cols-2 gap-2 animate-in fade-in duration-150">
                                   <button
                                       onClick={() => setHasSlats(true)}
                                       className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center text-center ${hasSlats ? 'bg-indigo-100 text-indigo-900 border-indigo-400 shadow-sm ring-1 ring-indigo-300' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                   >
                                       Mit Einstecklatten / Spriegel
                                   </button>
                                   <button
                                       onClick={() => setHasSlats(false)}
                                       className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center text-center ${!hasSlats ? 'bg-indigo-100 text-indigo-900 border-indigo-400 shadow-sm ring-1 ring-indigo-300' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                   >
                                       Ohne Einstecklatten / Spriegel
                                   </button>
                               </div>
                           )}

                           {/* Unterauswahl Hamburger Verdeck / Polensprinter (Mehrfachauswahl möglich) */}
                           {codeLType === 'hamburger' && (
                               <div className="grid grid-cols-2 gap-2 animate-in fade-in duration-150">
                                   <button
                                       onClick={() => setFitBordwand(!fitBordwand)}
                                       className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center gap-1.5 text-center ${fitBordwand ? 'bg-indigo-100 text-indigo-900 border-indigo-400 shadow-sm ring-1 ring-indigo-300' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                   >
                                       <input type="checkbox" checked={fitBordwand} readOnly className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 pointer-events-none" />
                                       <span>Formschluss Ladebordwand</span>
                                   </button>
                                   <button
                                       onClick={() => setFitPlane(!fitPlane)}
                                       className={`py-2.5 px-2 rounded-lg font-bold text-xs border transition-all flex items-center justify-center gap-1.5 text-center ${fitPlane ? 'bg-indigo-100 text-indigo-900 border-indigo-400 shadow-sm ring-1 ring-indigo-300' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                                   >
                                       <input type="checkbox" checked={fitPlane} readOnly className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 pointer-events-none" />
                                       <span>Formschluss Planenaufbau</span>
                                   </button>
                               </div>
                           )}
                       </div>
                   )}

                    <button onClick={() => setBodyCert('XL')} className={`col-span-2 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm border-2 flex flex-col items-center justify-between text-center transition-all ${bodyCert === 'XL' ? 'bg-emerald-600 text-white border-emerald-600 shadow-md transform scale-[1.01]' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-200'}`}>
                       <div className="grid grid-cols-2 gap-3 items-end mb-1.5 w-full max-w-[320px]">
                         <div className="flex flex-col items-center">
                           <TautlinerSemiSvg codeLabel="CODE XL" badgeColor={bodyCert === 'XL' ? '#065f46' : '#059669'} className={`w-full h-12 ${bodyCert === 'XL' ? 'text-white' : 'text-emerald-700'}`} />
                           <span className={`text-[9px] font-semibold mt-0.5 ${bodyCert === 'XL' ? 'text-emerald-100' : 'text-slate-500'}`}>Planenauflieger</span>
                         </div>
                         <div className="flex flex-col items-center">
                           <BoxSemiSvg codeLabel="CODE XL" badgeColor={bodyCert === 'XL' ? '#065f46' : '#059669'} className={`w-full h-12 ${bodyCert === 'XL' ? 'text-white' : 'text-emerald-700'}`} />
                           <span className={`text-[9px] font-semibold mt-0.5 ${bodyCert === 'XL' ? 'text-emerald-100' : 'text-slate-500'}`}>Festaufbau (Koffer)</span>
                         </div>
                       </div>
                       <span>Code XL</span>
                       <span className={`text-[10px] font-normal leading-tight mt-0.5 ${bodyCert === 'XL' ? 'text-emerald-100' : 'text-slate-400'}`}></span>
                   </button>
               </div>
           </div>
  
           {/* SCHRITT 2: GEWICHTE CARD */}
            <div className="bg-white p-3.5 rounded-2xl shadow-sm border-2 border-slate-200 break-inside-avoid space-y-2.5">
               <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                 <div className="flex items-center gap-2 text-indigo-700">
                   <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">2</span>
                   <Scale className="w-4 h-4 shrink-0" />
                   <span className="text-xs sm:text-sm font-black uppercase tracking-wide">Gewichte</span>
                 </div>
                 <button 
                   onClick={() => setShowWeightInfo(!showWeightInfo)} 
                   className="text-indigo-600 hover:text-indigo-800 px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-colors flex items-center gap-1 text-[10px] font-bold shrink-0"
                   title="Hinweis zu den Fahrzeuggewichten"
                 >
                   <Info className="w-3.5 h-3.5" />
                   <span>Welches Fahrzeug?</span>
                 </button>
              </div>
              {showWeightInfo && (
                <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900 leading-relaxed animate-in fade-in slide-in-from-top-1">
                  <strong>Wichtiger Hinweis:</strong> Tragen Sie hier das Leergewicht und die zulässige Gesamtmasse (zGM) genau des Fahrzeugteils ein, auf dem sich die Ladung tatsächlich befindet – also entweder vom <strong>LKW</strong>, vom <strong>Sattelauflieger</strong> oder vom <strong>Anhänger</strong> (nicht die Werte des gesamten Zuges!). Diese Daten sind entscheidend für die korrekte Berechnung der Aufbaubelastbarkeit (Code L / XL) und der Beschleunigungsbeiwerte.
                </div>
              )}

              {/* Eingerahmter Block: Fahrzeuggewichte */}
              <div className={`p-2.5 rounded-xl border-2 transition-colors ${
                (bodyCert === 'L' || bodyCert === 'XL') && (!emptyWeight || !allowedWeight)
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">Fahrzeugdaten (für c-Wert &amp; Nutzlast)</span>
                  {(bodyCert === 'L' || bodyCert === 'XL') && (!emptyWeight || !allowedWeight) && (
                    <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">Für Code {bodyCert} nötig</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <InputWithIcon icon={Truck} label="Leergewicht (kg)" value={emptyWeight} onChange={(e) => setEmptyWeight(e.target.value)} placeholder="0" />
                  <InputWithIcon icon={ShieldCheck} label="Zul. Gesamt (kg)" value={allowedWeight} onChange={(e) => setAllowedWeight(e.target.value)} placeholder="0" />
                </div>
              </div>

              {/* Eingerahmter Block: Ladungsgewicht */}
              <div className={`p-2.5 rounded-xl border-2 transition-colors ${
                parseFloat(loadWeight) > 0
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[10px] font-black uppercase tracking-wider ${parseFloat(loadWeight) > 0 ? 'text-emerald-800' : 'text-slate-500'}`}>
                    Ladung
                  </span>
                  {parseFloat(loadWeight) > 0 && (
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-600 text-white flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Ausgefüllt
                    </span>
                  )}
                </div>
                <InputWithIcon icon={Box} label="Ladungsgewicht (kg)" value={loadWeight} onChange={(e) => setLoadWeight(e.target.value)} placeholder="Gewicht eingeben..." />
              </div>

              {/* Eingerahmter Block: Kippgefahr */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsTippingHazard(!isTippingHazard)}
                  className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs border-2 flex items-center justify-between transition-all ${
                    isTippingHazard
                      ? 'bg-amber-50 text-amber-900 border-amber-400 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <RotateCw className={`w-4 h-4 ${isTippingHazard ? 'text-amber-600' : 'text-slate-400'}`} />
                    <span>Ladung kippgefährdet</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={isTippingHazard}
                    readOnly
                    className="w-4 h-4 rounded border-slate-300 text-amber-600 pointer-events-none"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setShowTippingInfo(!showTippingInfo)}
                  className={`p-2.5 rounded-xl border-2 transition-colors flex items-center justify-center shrink-0 ${
                    showTippingInfo
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100'
                  }`}
                  title="Was bedeutet kippgefährdet?"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>

              {showTippingInfo && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-slate-700 animate-in fade-in slide-in-from-top-1">
                  <div className="font-black text-amber-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5 text-amber-600" />
                    <span>Wann ist eine Ladung kippgefährdet?</span>
                  </div>
                  <div className="flex items-center gap-3 justify-between">
                    <div className="flex-1 leading-relaxed font-medium space-y-1.5">
                      <p>1. Wenn <strong>b größer c</strong> (Schwerpunkthöhe <em>b</em> größer als halbe Standbreite <em>c</em>), dann besteht <strong className="text-red-600">Kippgefahr</strong>.</p>
                      <p>2. Gemäß VDI 2700 Blatt 2 werden die Beschleunigungswerte <strong>zu den Seiten und nach hinten</strong> mit dem Faktor <strong>1,2</strong> multipliziert. Der Beschleunigungswert <strong>nach vorne bleibt unverändert</strong>.</p>
                    </div>
                    <div className="flex-shrink-0 bg-white p-2 rounded-lg border border-amber-200 shadow-sm w-[95px]">
                      <svg viewBox="0 0 200 240" className="w-full h-auto mx-auto block">
                        <rect x="20" y="20" width="160" height="200" fill="#ffffff" stroke="#f59e0b" strokeWidth="4" rx="4" />
                        <circle cx="100" cy="100" r="6" fill="#ef4444" />
                        <text x="115" y="106" fontSize="18" fontFamily="sans-serif" fill="#334155" fontWeight="bold">a</text>
                        <line x1="100" y1="100" x2="100" y2="220" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
                        <text x="115" y="165" fontSize="18" fontFamily="sans-serif" fill="#334155" fontWeight="bold">b</text>
                        <line x1="100" y1="220" x2="180" y2="220" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
                        <text x="138" y="238" fontSize="18" fontFamily="sans-serif" fill="#334155" fontWeight="bold">c</text>
                      </svg>
                    </div>
                  </div>
                </div>
              )}
           </div>
  
           {/* SCHRITT 3: SETTINGS CARD */}
            <div className="bg-white p-3.5 rounded-2xl shadow-sm border-2 border-slate-200 break-inside-avoid">
              <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2 text-indigo-700">
                   <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">3</span>
                   <Settings className="w-4 h-4 shrink-0" />
                   <span className="text-xs sm:text-sm font-black uppercase tracking-wide">Zurr-Parameter</span>
                </div>
              </div>

              <div className="space-y-2.5">
               {/* Rahmen 1: Reibbeiwert */}
               <div className={`p-2.5 rounded-xl border-2 transition-colors ${
                 selectedFrictionId === 'CUSTOM' && !(parseFloat(customFrictionVal) > 0)
                   ? 'bg-amber-50 border-amber-300'
                   : 'bg-slate-50 border-slate-200'
               }`}>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-500 uppercase ml-0.5">Gleit-Reibbeiwert (µ)</label>
                      <span className="text-[10px] font-mono font-bold text-indigo-600 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                        {friction.toFixed(2).replace('.', ',')} µ
                      </span>
                    </div>
                   {selectedFrictionId === 'CUSTOM' ? (
                     <div className="flex gap-1.5">
                       <div className="relative w-full">
                           <input type="number" step="0.01" value={customFrictionVal} onChange={(e) => setCustomFrictionVal(e.target.value)} className="w-full bg-white border-2 border-indigo-500 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-0 font-medium text-slate-800" placeholder="z.B. 0.33" autoFocus />
                           <span className="absolute right-3 top-2.5 text-slate-400 font-bold pointer-events-none">µ</span>
                       </div>
                        <button onClick={() => { setSelectedFrictionId('0.30_holz_mehrweg'); setFriction(0.3); }} className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 rounded-xl px-3 flex items-center justify-center transition-colors no-print" title="Zurück zur Liste"><X className="w-5 h-5" /></button>
                     </div>
                    ) : (
                     <select value={selectedFrictionId} onChange={(e) => setSelectedFrictionId(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none font-medium truncate pr-8 shadow-sm">
                       {FRICTION_OPTIONS.map((opt) => (<option key={opt.id} value={opt.id}>{opt.label}</option>))}
                       <option disabled>----------</option>
                       <option value="CUSTOM">Eigener Wert...</option>
                      </select>
                    )}
               </div>

               {/* Rahmen 2 & 3 nebeneinander auf größeren Displays: Winkel & STF */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                 {/* Rahmen 2: Winkel */}
                 <div className={`p-2.5 rounded-xl border-2 transition-colors ${
                   !(parseFloat(angle) > 0)
                     ? 'bg-amber-50 border-amber-300'
                     : 'bg-slate-50 border-slate-200'
                 }`}>
                     <div className="flex items-center justify-between mb-1">
                       <label className="block text-xs font-bold text-slate-500 uppercase ml-0.5">Zurrwinkel α (°)</label>
                       {!(parseFloat(angle) > 0) && (
                         <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-500 text-white">Fehlt</span>
                       )}
                     </div>
                     <div className="flex gap-1.5">
                         <div className="relative w-full">
                              <input type="number" min="0" max="90" value={angle} onChange={(e) => setAngle(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium shadow-sm" placeholder="90" />
                              <span className="absolute right-3 top-2.5 text-slate-400 font-bold pointer-events-none">°</span>
                         </div>
                         <button onClick={() => { setActiveAngleField('alpha'); setIsMeasureModalOpen(true); }} className="bg-indigo-600 text-white rounded-xl px-3.5 flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-200 no-print" title="Winkel messen"><SpiritLevelIcon className="w-5 h-5" /></button>
                     </div>
                 </div>

                 {/* Rahmen 3: Vorspannkraft STF */}
                 <div className="p-2.5 rounded-xl border-2 border-slate-200 bg-slate-50">
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-0.5">Vorspannkraft S<sub>TF</sub></label>
                      <select value={stf} onChange={(e) => setStf(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none font-medium shadow-sm">
                         {[100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1100, 1200, 1300, 1400, 1500].map((val) => (<option key={val} value={val}>{val} daN</option>))}
                     </select>
                 </div>
               </div>
             </div>
           </div>
  
           {/* SCHRITT 4: FORMSCHLUSS CARD */}
            <div className="bg-white p-3.5 rounded-2xl shadow-sm border-2 border-slate-200 break-inside-avoid">
               <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100">
                 <div className="flex items-center gap-2 text-indigo-700">
                   <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">4</span>
                   <Box className="w-4 h-4 shrink-0" />
                   <span className="text-xs sm:text-sm font-black uppercase tracking-wide">Formschluss (daN)</span>
                 </div>
              </div>
               
               <div className="grid grid-cols-3 gap-2">
                <div className={`flex flex-col p-2 rounded-xl border-2 transition-all ${fitFront ? 'bg-indigo-50 border-indigo-300 shadow-sm' : 'bg-slate-50 border-slate-200'}`}>
                  <label htmlFor="cb_front" className="flex items-center justify-between gap-1 mb-1.5 cursor-pointer select-none">
                    <span className={`text-[11px] font-black uppercase ${fitFront ? 'text-indigo-800' : 'text-slate-600'}`}>Stirnwand</span>
                    <input type="checkbox" checked={fitFront} onChange={(e) => setFitFront(e.target.checked)} id="cb_front" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0" />
                  </label>
                  <input type="number" inputMode="numeric" disabled={!fitFront} value={wallFront} onChange={(e) => setWallFront(e.target.value)} onBlur={(e) => handleBlur('front', e.target.value, setWallFront)} placeholder="0" className={`w-full border rounded-lg px-1.5 py-2 text-sm font-bold text-center focus:outline-none focus:ring-2 transition-all ${fitFront ? 'bg-white border-indigo-300 focus:ring-indigo-500 text-slate-800' : 'bg-slate-100 border-slate-200 text-slate-400'}`} />
                  <span className={`text-[9px] font-bold text-center mt-1 uppercase ${fitFront ? 'text-indigo-600' : 'text-slate-400'}`}>{fitFront ? 'Aktiv (daN)' : 'Inaktiv'}</span>
                </div>

                <div className={`flex flex-col p-2 rounded-xl border-2 transition-all ${fitSide ? 'bg-indigo-50 border-indigo-300 shadow-sm' : 'bg-slate-50 border-slate-200'}`}>
                  <label htmlFor="cb_side" className="flex items-center justify-between gap-1 mb-1.5 cursor-pointer select-none">
                    <span className={`text-[11px] font-black uppercase ${fitSide ? 'text-indigo-800' : 'text-slate-600'}`}>Seite</span>
                    <input type="checkbox" checked={fitSide} onChange={(e) => setFitSide(e.target.checked)} id="cb_side" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0" />
                  </label>
                  <input type="number" inputMode="numeric" disabled={!fitSide} value={wallSide} onChange={(e) => setWallSide(e.target.value)} onBlur={(e) => handleBlur('side', e.target.value, setWallSide)} placeholder="0" className={`w-full border rounded-lg px-1.5 py-2 text-sm font-bold text-center focus:outline-none focus:ring-2 transition-all ${fitSide ? 'bg-white border-indigo-300 focus:ring-indigo-500 text-slate-800' : 'bg-slate-100 border-slate-200 text-slate-400'}`} />
                  <span className={`text-[9px] font-bold text-center mt-1 uppercase ${fitSide ? 'text-indigo-600' : 'text-slate-400'}`}>{fitSide ? 'Aktiv (daN)' : 'Inaktiv'}</span>
                </div>

                <div className={`flex flex-col p-2 rounded-xl border-2 transition-all ${fitRear ? 'bg-indigo-50 border-indigo-300 shadow-sm' : 'bg-slate-50 border-slate-200'}`}>
                  <label htmlFor="cb_rear" className="flex items-center justify-between gap-1 mb-1.5 cursor-pointer select-none">
                    <span className={`text-[11px] font-black uppercase ${fitRear ? 'text-indigo-800' : 'text-slate-600'}`}>Heck</span>
                    <input type="checkbox" checked={fitRear} onChange={(e) => setFitRear(e.target.checked)} id="cb_rear" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0" />
                  </label>
                  <input type="number" inputMode="numeric" disabled={!fitRear} value={wallRear} onChange={(e) => setWallRear(e.target.value)} onBlur={(e) => handleBlur('rear', e.target.value, setWallRear)} placeholder="0" className={`w-full border rounded-lg px-1.5 py-2 text-sm font-bold text-center focus:outline-none focus:ring-2 transition-all ${fitRear ? 'bg-white border-indigo-300 focus:ring-indigo-500 text-slate-800' : 'bg-slate-100 border-slate-200 text-slate-400'}`} />
                  <span className={`text-[9px] font-bold text-center mt-1 uppercase ${fitRear ? 'text-indigo-600' : 'text-slate-400'}`}>{fitRear ? 'Aktiv (daN)' : 'Inaktiv'}</span>
                </div>
              </div>
               
               <div className="mt-2.5 flex gap-2 items-start text-xs text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-200">
                 <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-400" />
                  <p>Formschluss gilt bis 5 cm Abstand (hinten max. 30 cm).</p>
              </div>
           </div>
  
           {/* RESULTAT NIEDERZURREN */}
           {lashingResult !== null && (
              <div className="space-y-3 pb-2 break-inside-avoid print-full-width">
               <div className="border-2 rounded-2xl p-4 mt-4 shadow-xl bg-white border-indigo-100 shadow-indigo-100">
                 
                 <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                   <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Erforderliche Gurte</h3>
                   <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">
                      {lashingResult.weightClassInfo}
                   </span>
                 </div>
                  
                 <div className="grid grid-cols-3 gap-3">
                    {[
                       { label: 'Vorne', count: lashingResult.forward, factor: lashingResult.factorForward, hasFit: fitFront },
                       { label: 'Seite', count: lashingResult.side, factor: lashingResult.factorSide, hasFit: fitSide },
                       { label: 'Hinten', count: lashingResult.rear, factor: lashingResult.factorRear, hasFit: fitRear }
                   ].map((res, idx) => (
                       <div key={idx} className="flex flex-col items-center p-2 rounded-xl bg-slate-50">
                           <span className="text-4xl font-black text-indigo-600">{res.count}</span>
                           <span className="text-xs font-bold uppercase text-slate-400 mt-0.5">{res.label}</span>
                           <div className="flex flex-col items-center gap-0.5">
                                <span className="text-[10px] text-slate-300">({res.factor}g)</span>
                                <span className={`text-[10px] font-bold ${res.hasFit ? 'text-emerald-600' : 'text-slate-300'}`}>
                                    {res.hasFit ? (
                                        <span className="flex items-center gap-0.5"><CheckCircle className="w-2.5 h-2.5" /> Formschl.</span>
                                    ) : 'Kein Formschl.'}
                                </span>
                           </div>
                        </div>
                   ))}
                 </div>
  
                  <div className="mt-4 p-3 rounded-xl flex items-center justify-between bg-indigo-50 text-indigo-900">
                    <span className="text-xs font-bold uppercase tracking-wide opacity-70">Minimum (rechnerisch):</span>
                    <div className="text-3xl font-black">
                       {Math.max(lashingResult.forward, lashingResult.side, lashingResult.rear)} <span className="text-base font-bold opacity-60">Gurte</span>
                     </div>
                  </div>

                  {/* HINWEIS VERDREHSCHUTZ */}
                  {(() => {
                      const maxCalcStraps = Math.max(lashingResult.forward, lashingResult.side, lashingResult.rear);
                      const hasAnyFormFit = fitFront || fitSide || fitRear;
                      const hasAllFormFit = fitFront && fitSide && fitRear;

                      if (!hasAnyFormFit && maxCalcStraps <= 1) {
                          return (
                              <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex gap-2.5 items-start shadow-sm animate-in fade-in">
                                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                  <div className="text-xs leading-relaxed">
                                      <strong className="font-black uppercase tracking-wide block mb-0.5 text-amber-800">Hinweis zum Verdrehschutz (Freistehend)</strong>
                                      Da kein Formschluss vorliegt und rechnerisch {maxCalcStraps === 0 ? '0 Gurte' : 'nur 1 Gurt'} ermittelt {maxCalcStraps === 0 ? 'wurden' : 'wurde'}, {maxCalcStraps === 0 ? 'sollten dennoch' : 'sollte 1 weiterer Gurt (also'} insgesamt <strong>mindestens 2 Gurte</strong>{maxCalcStraps === 1 ? ')' : ''} benutzt werden, damit sich die Ladung nicht verdreht!
                                  </div>
                              </div>
                          );
                      }

                      if (hasAnyFormFit && !hasAllFormFit && maxCalcStraps === 0) {
                          return (
                              <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex gap-2.5 items-start shadow-sm animate-in fade-in">
                                  <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                  <div className="text-xs leading-relaxed">
                                      <strong className="font-black uppercase tracking-wide block mb-0.5 text-amber-800">Hinweis zum Verdrehschutz (Teil-Formschluss)</strong>
                                      Da nur ein teilweiser Formschluss besteht, reicht es aus, wenn insgesamt <strong>mindestens 1 Gurt</strong> als Verdrehschutz benutzt wird.
                                  </div>
                              </div>
                          );
                      }

                      return null;
                  })()}
                   
                  <LashingFormulaDisplay values={lashingResult.displayValues} details={lashingResult.detailRows} weightClass={lashingResult.weightClass} />
                  
                  {/* KONTROLL-MODUS (UNGESICHERTE LADUNG IN %) */}
                  <div className="mt-5 pt-4 border-t border-slate-200">
                      <label className="flex items-center gap-3 cursor-pointer mb-3 bg-slate-50 p-3 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors shadow-sm">
                          <input 
                              type="checkbox" 
                              checked={showUnsecuredCalc} 
                              onChange={(e) => setShowUnsecuredCalc(e.target.checked)}
                              className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          />
                          <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-700">Prüfung Einziehung aktivieren</span>
                              <span className="text-[10px] text-slate-500">Prozentsatz der ungesicherten Ladung berechnen (Beta)</span>
                          </div>
                      </label>

                      {showUnsecuredCalc && (
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 animate-in fade-in slide-in-from-top-2 shadow-inner">
                              <div className="mb-4">
                                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Vor Ort angebrachte Gurte</label>
                                  <input 
                                      type="number" 
                                      value={actualStraps} 
                                      onChange={(e) => setActualStraps(e.target.value)}
                                      placeholder="z.B. 2"
                                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-base focus:ring-2 focus:ring-indigo-500 font-bold text-slate-800 shadow-sm"
                                  />
                              </div>

                              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Ergebnisse: Ungesicherte Ladung</h4>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  {lashingResult.numFwd > 0 && renderUnsecured('Nach Vorne', lashingResult.numFwd, lashingResult.strapForceFwd, lashingResult.factorForward, friction, loadWeight)}
                                  {lashingResult.numSide > 0 && renderUnsecured('Zur Seite', lashingResult.numSide, lashingResult.strapForceSide, lashingResult.factorSide, friction, loadWeight)}
                                  {lashingResult.numRear > 0 && renderUnsecured('Nach Hinten', lashingResult.numRear, lashingResult.strapForceRear, lashingResult.factorRear, friction, loadWeight)}
                              </div>

                              <div className="mt-4 bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-600 shadow-sm">
                                  <div className="font-bold text-slate-500 uppercase mb-3 text-[10px] flex items-center gap-1.5">
                                      <Calculator className="w-3 h-3"/> Berechnungsformel (Ungesicherte Masse)
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center mb-1">
                                      <FormulaFraction 
                                          label={<span className="italic">m<sub>ungesichert</sub></span>}
                                          equals="=" 
                                          numerator="Restliche fehlende Kraft (N)" 
                                          denominator="g · (c - µ)" 
                                      />
                                      <FormulaFraction 
                                          label={<span className="italic">Prozent (%)</span>}
                                          equals="=" 
                                          numerator={<><span className="italic">m<sub>ungesichert</sub></span> · 100</>}
                                          denominator={<span className="italic">m<sub>gesamt</sub></span>}
                                      />
                                  </div>
                              </div>
                          </div>
                      )}
                  </div>

               </div>
            </div>
            )}
        </div>
        ) : lashingType === 'diagonal' ? (
            <>
               {/* HINWEIS FREISTEHENDE LADUNG */}
               <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl flex gap-2.5 items-center mb-2 shadow-sm break-inside-avoid animate-in fade-in">
                   <Info className="w-5 h-5 shrink-0 text-indigo-500" />
                   <span className="text-xs font-bold text-indigo-800 leading-tight">
                       Wichtig: Diagonalzurren ist nur bei <span className="underline decoration-indigo-300 decoration-2 underline-offset-2">freistehender Ladung</span> anwendbar!
                   </span>
               </div>
  
               {/* GEWICHTE CARD (Diagonalzurren) */}
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 break-inside-avoid">
                  <div className="flex items-center gap-1.5 mb-2 text-indigo-700">
                     <Scale className="w-5 h-5" />
                     <span className="text-sm font-black uppercase tracking-wide">Gewicht</span>
                  </div>
                  <InputWithIcon icon={Box} label="Ladungsgewicht (kg)" value={loadWeight} onChange={(e) => setLoadWeight(e.target.value)} placeholder="0" />
               </div>
  
               {/* SETTINGS CARD (Diagonalzurren) */}
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 break-inside-avoid">
                 <div className="flex items-center gap-1.5 mb-2 text-indigo-700">
                     <Settings className="w-5 h-5" />
                     <span className="text-sm font-black uppercase tracking-wide">Parameter</span>
                  </div>
                 <div className="grid grid-cols-2 gap-2">
                   <div className="relative col-span-2">
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-0.5 ml-1">Reibbeiwert (µ)</label>
                       {selectedFrictionId === 'CUSTOM' ? (
                         <div className="flex gap-1">
                           <div className="relative w-full">
                                <input type="number" step="0.01" value={customFrictionVal} onChange={(e) => setCustomFrictionVal(e.target.value)} className="w-full bg-white border-2 border-indigo-500 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-0 font-medium text-slate-800" placeholder="z.B. 0.33" autoFocus />
                                <span className="absolute right-3 top-2.5 text-slate-400 font-bold pointer-events-none">µ</span>
                           </div>
                           <button onClick={() => { setSelectedFrictionId('0.30_holz_mehrweg'); setFriction(0.3); }} className="bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-xl px-3 flex items-center justify-center transition-colors no-print" title="Zurück zur Liste"><X className="w-5 h-5" /></button>
                         </div>
                       ) : (
                         <select value={selectedFrictionId} onChange={(e) => setSelectedFrictionId(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none font-medium truncate pr-8">
                           {FRICTION_OPTIONS.map((opt) => (<option key={opt.id} value={opt.id}>{opt.label}</option>))}
                           <option disabled>----------</option>
                           <option value="CUSTOM">Eigener Wert...</option>
                         </select>
                      )}
                   </div>
  
                   <div className="relative col-span-2">
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-0.5 ml-1">Vertikalwinkel α</label>
                       <div className="flex gap-1.5">
                           <div className="relative w-full">
                                 <input type="number" min="0" max="90" value={angle} onChange={(e) => setAngle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="z.B. 30" />
                                 <span className="absolute right-3 top-2.5 text-slate-400 font-bold pointer-events-none">°</span>
                           </div>
                           <button onClick={() => { setActiveAngleField('alpha'); setIsMeasureModalOpen(true); }} className="bg-indigo-600 text-white rounded-xl px-3.5 flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-200 no-print" title="Winkel messen"><SpiritLevelIcon className="w-5 h-5" /></button>
                       </div>
                   </div>
  
                   <div className="relative col-span-2 bg-slate-50 p-3 rounded-xl border border-slate-200 mt-1">
                       <label className="block text-xs font-bold text-slate-700 uppercase mb-3 flex items-center gap-1.5"><Calculator className="w-4 h-4 text-indigo-500"/> Längswinkel β (Tangens-Berechnung)</label>
                       
                       <div className="grid grid-cols-2 gap-3 mb-3 items-start">
                           <div className="flex flex-col h-full">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase" title="Abstand vom Zurrpunkt der Ladung zum Zurrpunkt am Fahrzeug, parallel zur Seite">Längsabstand X</label>
                                    <button onClick={() => setShowInfoX(!showInfoX)} className="text-indigo-400 hover:text-indigo-600 p-0.5 rounded-full hover:bg-indigo-50 transition-colors"><Info className="w-3.5 h-3.5"/></button>
                                </div>
                               <div className="relative mb-auto">
                                    <input type="number" step="0.1" value={distX} onChange={(e) => setDistX(e.target.value)} className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium shadow-sm" placeholder="z.B. 2.5" />
                                    <span className="absolute right-3 top-2 text-slate-400 font-bold text-xs pointer-events-none">m</span>
                               </div>
                                {showInfoX && (
                                    <div className="mt-1.5 p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-[9px] leading-relaxed text-indigo-800 animate-in fade-in slide-in-from-top-1">
                                       <strong>Ankathete:</strong> Der Abstand in Längsrichtung (Abstand vom Zurrpunkt der Ladung zum Zurrpunkt am Fahrzeug, parallel zur Seite).
                                       <AnglePictogram highlight="X" />
                                    </div>
                                )}
                           </div>
                           <div className="flex flex-col h-full">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase" title="Seitlicher Abstand vom Anschlagpunkt der Ladung zur Befestigungsschiene">Querabstand Y</label>
                                    <button onClick={() => setShowInfoY(!showInfoY)} className="text-indigo-400 hover:text-indigo-600 p-0.5 rounded-full hover:bg-indigo-50 transition-colors"><Info className="w-3.5 h-3.5"/></button>
                                </div>
                               <div className="relative mb-auto">
                                    <input type="number" step="0.1" value={distY} onChange={(e) => setDistY(e.target.value)} className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium shadow-sm" placeholder="z.B. 1.2" />
                                    <span className="absolute right-3 top-2 text-slate-400 font-bold text-xs pointer-events-none">m</span>
                               </div>
                                {showInfoY && (
                                    <div className="mt-1.5 p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-[9px] leading-relaxed text-indigo-800 animate-in fade-in slide-in-from-top-1">
                                       <strong>Gegenkathete:</strong> Der seitliche Abstand vom Anschlagpunkt der Ladung zur Befestigungsschiene am Fahrzeug.
                                       <AnglePictogram highlight="Y" />
                                   </div>
                                )}
                           </div>
                       </div>
                       
                       <div className="flex gap-2 items-center bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                           <label className="text-xs font-bold text-slate-500 uppercase ml-1 shrink-0 flex-1">Resultierender Winkel β:</label>
                           <div className="relative w-24 shrink-0">
                                 <input type="number" min="0" max="90" value={angleBeta} onChange={(e) => { setAngleBeta(e.target.value); setDistX(''); setDistY(''); }} className="w-full bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-lg px-2 py-1.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 font-black text-center" placeholder="45" />
                                 <span className="absolute right-2 top-1.5 text-indigo-400 font-bold pointer-events-none">°</span>
                           </div>
                       </div>
                   </div>
                 </div>
               </div>
  
               {/* RESULTAT DIAGONALZURREN */}
               {lashingResult !== null && (
                 <div className="space-y-3 pb-2 break-inside-avoid print-full-width">
                   <div className="border-2 rounded-2xl p-4 mt-4 shadow-xl bg-white border-indigo-100 shadow-indigo-100">
                     <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                       <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Erforderliche Zugkraft (LC)</h3>
                      </div>
                      
                     <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-center">
                        <svg viewBox="0 0 300 360" className="w-full max-w-[280px] h-auto drop-shadow-sm print-safe">
                           {/* Arrow Fahrtrichtung */}
                           <path d="M150 15 L150 45 M135 30 L150 15 L165 30" stroke="#94a3b8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                            <text x="150" y="60" textAnchor="middle" className="text-[11px] font-black fill-slate-400 uppercase tracking-widest">Fahrtrichtung</text>
  
                           {/* Truck bed */}
                           <rect x="30" y="80" width="240" height="260" rx="12" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="4" />
                           <rect x="40" y="90" width="220" height="240" rx="8" fill="#f8fafc" stroke="none" />
                            
                           {/* Straps (Lines) */}
                           <line x1="100" y1="160" x2="40" y2="100" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round"/>
                           <line x1="200" y1="160" x2="260" y2="100" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round"/>
                           <line x1="100" y1="280" x2="40" y2="320" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round"/>
                           <line x1="200" y1="280" x2="260" y2="320" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round"/>
  
                           {/* Cargo */}
                           <rect x="100" y="160" width="100" height="120" rx="4" fill="#fcd34d" stroke="#f59e0b" strokeWidth="4" />
                          <text x="150" y="225" textAnchor="middle" className="text-sm font-black fill-amber-700 tracking-widest">LADUNG</text>
  
                           {/* Badges Front Straps */}
                           <g transform="translate(10, 115)">
                                <rect x="0" y="0" width="70" height="24" rx="6" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
                                <text x="35" y="16" textAnchor="middle" className="text-[10px] font-black fill-indigo-700">{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagRear))} daN</text>
                           </g>
                           <g transform="translate(220, 115)">
                                <rect x="0" y="0" width="70" height="24" rx="6" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
                                <text x="35" y="16" textAnchor="middle" className="text-[10px] font-black fill-indigo-700">{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagRear))} daN</text>
                           </g>
  
                           {/* Badges Rear Straps */}
                           <g transform="translate(10, 290)">
                                <rect x="0" y="0" width="70" height="24" rx="6" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
                                <text x="35" y="16" textAnchor="middle" className="text-[10px] font-black fill-indigo-700">{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagFwd))} daN</text>
                           </g>
                           <g transform="translate(220, 290)">
                                <rect x="0" y="0" width="70" height="24" rx="6" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
                                <text x="35" y="16" textAnchor="middle" className="text-[10px] font-black fill-indigo-700">{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagFwd))} daN</text>
                           </g>
                        </svg>
                     </div>
                   </div>
                 </div>
                )}
           </>
        ) : lashingType === 'pkw' ? (
            <div className="animate-in fade-in duration-300 pb-4">
               {/* OBERE EBENE */}
               <div className="mb-6">
                   <div className="flex items-center justify-between bg-slate-800 text-white p-3 rounded-xl mb-3 shadow-md">
                       <span className="font-black uppercase tracking-widest text-sm flex items-center gap-2">
                           <Truck className="w-5 h-5" /> Obere Ebene
                        </span>
                       <span className="bg-slate-700 px-2 py-0.5 rounded text-xs font-mono font-bold">{carsTop.length} PKW</span>
                   </div>
                   
                   {carsTop.map((car, idx) => (
                    <PkwCarEditor 
                           key={car.id} 
                           car={car} 
                           index={idx} 
                           onUpdate={(updatedCar) => setCarsTop(carsTop.map(c => c.id === car.id ? updatedCar : c))}
                           onRemove={() => setCarsTop(carsTop.filter(c => c.id !== car.id))}
                           onMeasureAngle={() => {
                               setActiveAngleField(`pkw_top_${car.id}`);
                               setIsMeasureModalOpen(true);
                           }}
                       />
                   ))}
  
                   <button 
                       onClick={() => setCarsTop([...carsTop, createNewCar()])}
                       className="w-full py-3 bg-white border-2 border-dashed border-slate-300 hover:border-indigo-400 text-slate-500 hover:text-indigo-600 rounded-2xl font-bold uppercase tracking-wide text-xs transition-colors flex items-center justify-center gap-2"
                   >
                       <Car className="w-4 h-4" /> PKW Hinzufügen (Oben)
                   </button>
               </div>
  
                {/* UNTERE EBENE */}
               <div className="mb-6">
                   <div className="flex items-center justify-between bg-slate-700 text-white p-3 rounded-xl mb-3 shadow-md">
                       <span className="font-black uppercase tracking-widest text-sm flex items-center gap-2">
                           <Truck className="w-5 h-5 opacity-70" /> Untere Ebene
                       </span>
                       <span className="bg-slate-600 px-2 py-0.5 rounded text-xs font-mono font-bold">{carsBottom.length} PKW</span>
                   </div>
                   
                   {carsBottom.map((car, idx) => (
                       <PkwCarEditor 
                           key={car.id} 
                           car={car} 
                           index={idx} 
                           onUpdate={(updatedCar) => setCarsBottom(carsBottom.map(c => c.id === car.id ? updatedCar : c))}
                           onRemove={() => setCarsBottom(carsBottom.filter(c => c.id !== car.id))}
                           onMeasureAngle={() => {
                               setActiveAngleField(`pkw_bottom_${car.id}`);
                               setIsMeasureModalOpen(true);
                           }}
                       />
                   ))}
  
                   <button 
                       onClick={() => setCarsBottom([...carsBottom, createNewCar()])}
                       className="w-full py-3 bg-white border-2 border-dashed border-slate-300 hover:border-indigo-400 text-slate-500 hover:text-indigo-600 rounded-2xl font-bold uppercase tracking-wide text-xs transition-colors flex items-center justify-center gap-2"
                   >
                       <Car className="w-4 h-4" /> PKW Hinzufügen (Unten)
                   </button>
               </div>
  
                {/* LIVE PREVIEW & EMPFEHLUNG (SCREEN ONLY) */}
               {(carsTop.length > 0 || carsBottom.length > 0) && (
                   <div className="mt-8 pt-6 border-t border-slate-200 animate-in fade-in">
                       <div className="flex items-center justify-center gap-2 mb-4 text-indigo-700">
                           <Eye className="w-5 h-5" />
                           <h3 className="font-black uppercase tracking-wide text-sm">Ist-Zustand vs. VDI 2700</h3>
                       </div>
                       
                       <div className="flex flex-row gap-2 sm:gap-4 justify-center items-stretch w-full">
                           {/* IST-Zustand */}
                           <div className="flex-1 bg-slate-50 p-2 sm:p-4 rounded-xl border border-slate-200 flex flex-col items-center shadow-sm w-1/2 overflow-hidden">
                               <div className="flex flex-col items-center gap-1 mb-4 text-slate-500 text-center">
                                    <AlertTriangle className="w-4 h-4" />
                                    <h4 className="font-bold uppercase tracking-tight text-[10px] sm:text-xs">Ihre Eingabe</h4>
                               </div>
                               <div className="flex flex-col gap-4 justify-center w-full">
                                   {carsTop.length > 0 && (
                                        <div className="flex justify-center w-full">
                                            <SvgPkwTransporter deckName="Oben" cars={carsTop} showOrientation={true} />
                                        </div>
                                   )}
                                   {carsBottom.length > 0 && (
                                        <div className="flex justify-center w-full">
                                           <SvgPkwTransporter deckName="Unten" cars={carsBottom} showOrientation={true} />
                                        </div>
                                   )}
                               </div>
                           </div>

                           {/* SOLL-Zustand */}
                           <div className="flex-1 bg-emerald-50 p-2 sm:p-4 rounded-xl border border-emerald-200 flex flex-col items-center shadow-sm w-1/2 overflow-hidden">
                               <div className="flex flex-col items-center gap-1 mb-4 text-emerald-700 text-center">
                                    <CheckCircle className="w-4 h-4" />
                                    <h4 className="font-bold uppercase tracking-tight text-[10px] sm:text-xs">VDI 2700</h4>
                               </div>
                               <div className="flex flex-col gap-4 justify-center w-full">
                                   {carsTop.length > 0 && (
                                        <div className="flex justify-center w-full">
                                            <SvgPkwTransporter deckName="Oben" cars={carsTop.map(getRecommendedCarConfig)} />
                                        </div>
                                   )}
                                   {carsBottom.length > 0 && (
                                        <div className="flex justify-center w-full">
                                           <SvgPkwTransporter deckName="Unten" cars={carsBottom.map(getRecommendedCarConfig)} />
                                        </div>
                                   )}
                               </div>
                           </div>
                       </div>
                   </div>
                )}
           </div>
        ) : null}
        
        {/* MÖGLICHES BUSSGELD - AUTOMATISCH SICHTBAR IN ALLEN LASI-REITERN */}
        {(() => {
          const displayedFineGroups =
            lashingType === 'pkw'
              ? (carsTop.length > 0 || carsBottom.length > 0
                  ? [
                      {
                        title: 'LKW bzw. dessen Anhänger (> 3,5t)',
                        items: [
                          { role: 'Fahrer', code: '122600' },
                          { role: 'Halter', code: '331618', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                        ]
                      },
                      {
                        title: 'PKW bzw. dessen Anhänger (≤ 3,5t)',
                        items: [
                          { role: 'Fahrer', code: '122100' },
                          { role: 'Halter', code: '331630', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                        ]
                      }
                    ]
                  : [])
              : (lashingResult !== null ? fineGroups : []);

          if (displayedFineGroups.length === 0) return null;

          return (
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col gap-3 shadow-sm mt-3 break-inside-avoid print-full-width">
              <button onClick={() => setShowFines(!showFines)} className="flex items-center justify-between w-full no-print">
                 <div className="flex items-center gap-2">
                     <Gavel className="w-5 h-5 text-slate-400" />
                     <h4 className="font-bold text-slate-600 text-xs uppercase">Mögliches Bußgeld (bei Verstoß)</h4>
                 </div>
                 {showFines ? <EyeOff className="w-4 h-4 text-slate-400"/> : <Eye className="w-4 h-4 text-slate-400"/>}
             </button>
              
              <div className={showFines ? 'block' : 'hidden print-visible'}>
                 <div className="bg-white p-2 sm:p-3 rounded-xl border border-slate-200">
                     {displayedFineGroups.map((group, gIdx) => (
                        <BkatRow 
                             key={gIdx} 
                             title={group.title} 
                             fines={group.items.map(item => ({ 
                                  role: item.role, 
                                  tbnr: item.code,
                                  cost: item.cost, 
                                  points: item.points, 
                                  note: item.note
                             }))} 
                         />
                     ))}
                </div>
             </div>
            </div>
          );
        })()}
        
        {/* Print-Button für alle Reiter */}
        {((lashingType === 'nieder' && lashingResult !== null) || (lashingType === 'diagonal' && lashingResult !== null) || (lashingType === 'pkw' && (carsTop.length > 0 || carsBottom.length > 0))) && (
            <PrintButton needsBkat={true} />
        )}
  
      </div>
     <AppVersionFooter />
    </div>
  );
}
