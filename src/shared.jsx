import React, { useState, useEffect } from 'react';
import {
  Box, ChevronLeft, RotateCw, Eye, EyeOff, Sun, Moon, Home, Bike
} from 'lucide-react';

// ============================================================================
// SCHRITT FÜR VS CODE / GITHUB / VERCEL (2-STUFEN LAZY LOADING!):
//
// Variante A (Dateien liegen in src/Tatbestaende_Auszug.json & src/Tatbestaende.json):
//   Lösche in GitHub / VS Code einfach die zwei Schrägstriche (//) vor den nächsten beiden Zeilen.
//   Vite/Webpack lagert beide Dateien automatisch als getrennte Chunks aus:
//   - Tatbestaende_Auszug.json (~25-35 KB) lädt für Rechner & Handbuch
//   - Tatbestaende.json (gesamter BKat) lädt ERST beim Öffnen des BKat-Moduls!
const importTatbestaendeAuszugChunk = () => import('./Tatbestaende_Auszug.json');
const importTatbestaendeChunk = () => import('./Tatbestaende.json');
//
// Variante B (Dateien liegen in public/Tatbestaende_Auszug.json & public/Tatbestaende.json):
//   Funktioniert automatisch per fetch() erst bei Bedarf – keine Änderung nötig!
// ============================================================================

// Vollständige Liste aller 255 6-stelligen BKat-TBNRs, die außerhalb des BKat-Moduls genutzt werden
const USED_APP_TBNRS = [
  '102018', '102100', '102126', '102618', '102624',
  '117100',
  '118160', '118161', '118632', '118633', '118634', '118635', '118636', '118637', '118638',
  '121100', '121118', '121124', '121172', '121178', '121600', '121606', '121612', '121618',
  '122100', '122600',
  '123112', '123624',
  '137612', '137624',
  '141154', '141224', '141227', '141228', '141236', '141237',
  '141664', '141665', '141666', '141667', '141668', '141669', '141670', '141671',
  '141677', '141678', '141679', '141680', '141681', '141682', '141683',
  '141711', '141712', '141713', '141714', '141715', '141716', '141717', '141718',
  '141720', '141721', '141722', '141723', '141724', '141725', '141726', '141727',
  '142130', '142131', '142629', '142630', '142631', '142632', '142633', '142634', '142635', '142636',
  '204100', '205000', '248100', '248600', '248606',
  '329113', '329119', '329610',
  '331006', '331024', '331054', '331130', '331166', '331190', '331191', '331192',
  '331226', '331227', '331228', '331248', '331272', '331273', '331274',
  '331612', '331618', '331630', '331660',
  '331784', '331785', '331786', '331787', '331788', '331790', '331791', '331792', '331793', '331794',
  '331820', '331821', '331822', '331823', '331824', '331826', '331827',
  '331844', '331845', '331846', '331848', '331849', '331850',
  '331868', '331869', '331870', '331874', '331875', '331876',
  '331892', '331893', '331894', '331895', '331896', '331898', '331899', '331900', '331901', '331902',
  '331916', '331917', '331918', '331922', '331923', '331924',
  '334100', '334136', '334160', '334161', '334162', '334196', '334197', '334198',
  '334220', '334244', '334245', '334246',
  '334600', '334601', '334602', '334603', '334604', '334605', '334606', '334607', '334608', '334609', '334610', '334611',
  '334636', '334637', '334638', '334639', '334640', '334641', '334642', '334643', '334644', '334645', '334646', '334647',
  '334660', '334661', '334662', '334666', '334667', '334668',
  '334696', '334697', '334698', '334702', '334703', '334704',
  '334720', '334721', '334722', '334723', '334724', '334725',
  '334744', '334745', '334746', '334750', '334751', '334752',
  '334828', '334829', '334830',
  '336606', '341000', '349130', '355000', '424612',
  '602018', '602024', '602030', '602036', '602118', '602124', '602130', '602136', '602606', '602612',
  '608000', '610100',
  '803500', '803600', '804006', '804118', '804512', '804600', '813124',
  '841006', '841106', '841112', '841118', '841124',
  '842000', '842100', '842106', '842112', '842118', '842124', '842500', '842506',
  '843000', '843100', '843112', '845100', '852100', '853100'
];

// --- 2-STUFEN BKAT-LAZY-LOADER & CACHE (SPART > 90% DATENVOLUMEN) ---
// Stufe 1: Kleiner Auszug (nur genutzte App-TBNRs) für Rechner & Handbuch
let tatbestaendeAuszugListCache = [];
let tatbestaendeAuszugMapCache = new Map();
let tatbestaendeAuszugLoadStatus = 'idle'; // 'idle' | 'loading' | 'loaded' | 'missing' | 'error'
let tatbestaendeAuszugLoadPromise = null;

// Stufe 2: Kompletter BKat (lädt NUR beim Öffnen des BKat-Moduls oder als Fallback)
let tatbestaendeListCache = [];
let tatbestaendeMapCache = new Map();
let tatbestaendeLoadStatus = 'idle'; // 'idle' | 'loading' | 'loaded' | 'error'
let tatbestaendeLoadPromise = null;

let tatbestaendeVersion = 0;
const tatbestaendeListeners = new Set();

const notifyTatbestaendeListeners = () => {
  tatbestaendeListeners.forEach((listener) => listener());
};

/**
 * Normalisiert beliebige JSON-Exportformen (Array, { default: [...] }, Objekt)
 * in eine einheitliche Liste mit bereinigter TBNR.
 */
const normalizeTatbestaendeList = (source) => {
  if (!source) return [];
  const rawList = Array.isArray(source)
    ? source
    : (source && Array.isArray(source.default)
        ? source.default
        : (source && typeof source === 'object' ? Object.values(source).flat() : []));

  return rawList
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const rawTbnr = item.tbnr ?? item.TBNR ?? item.Tbnr ?? item.tatbestandsnummer ?? item.id ?? item.nummer ?? item.code ?? '';
      const cleanTbnr = String(rawTbnr).replace(/[\s\u200B-\u200D\uFEFF]+/g, '').replace(/^[^0-9a-zA-Z]+/, '').trim();
      if (!cleanTbnr) return null;
      return { ...item, tbnr: cleanTbnr };
    })
    .filter(Boolean);
};

const isTatbestaendeLoaded = () => tatbestaendeLoadStatus === 'loaded';
const isTatbestaendeAuszugLoaded = () =>
  tatbestaendeAuszugLoadStatus === 'loaded' || tatbestaendeLoadStatus === 'loaded';

/**
 * Stufe 1: Lädt ausschließlich die kleine Tatbestaende_Auszug.json bei Bedarf.
 * Falls die Auszugsdatei noch nicht vorhanden ist, wird automatisch auf Tatbestaende.json ausgewichen.
 */
const loadTatbestaendeAuszug = () => {
  if (tatbestaendeLoadStatus === 'loaded') {
    return Promise.resolve(tatbestaendeListCache);
  }
  if (tatbestaendeAuszugLoadStatus === 'loaded') {
    return Promise.resolve(tatbestaendeAuszugListCache);
  }
  if (tatbestaendeAuszugLoadPromise) {
    return tatbestaendeAuszugLoadPromise;
  }

  tatbestaendeAuszugLoadStatus = 'loading';
  notifyTatbestaendeListeners();

  tatbestaendeAuszugLoadPromise = (async () => {
    try {
      let rawSource = null;

      // 1. Dynamischer Chunk-Import (Variante A: src/Tatbestaende_Auszug.json)
      if (typeof importTatbestaendeAuszugChunk === 'function') {
        rawSource = await importTatbestaendeAuszugChunk();
      } else if (typeof tatbestaendeAuszugData !== 'undefined') {
        rawSource = tatbestaendeAuszugData;
      } else if (typeof fetch === 'function') {
        // 2. On-Demand-Fetch aus public/Tatbestaende_Auszug.json (Variante B)
        for (const url of ['./Tatbestaende_Auszug.json', '/Tatbestaende_Auszug.json']) {
          try {
            const response = await fetch(url);
            if (!response.ok) continue;
            const contentType = response.headers.get('content-type') || '';
            if (contentType.includes('text/html')) continue;
            rawSource = await response.json();
            break;
          } catch (e) {
            // Nächsten Pfad prüfen
          }
        }
      }

      const normalized = normalizeTatbestaendeList(rawSource);

      // Falls Tatbestaende_Auszug.json noch nicht hochgeladen wurde: nahtloser Fallback auf Gesamt-BKat
      if (normalized.length === 0) {
        tatbestaendeAuszugLoadStatus = 'missing';
        tatbestaendeAuszugLoadPromise = null;
        notifyTatbestaendeListeners();
        return await loadTatbestaende();
      }

      const map = new Map();
      normalized.forEach((item) => {
        map.set(item.tbnr, item);
      });

      tatbestaendeAuszugListCache = normalized;
      tatbestaendeAuszugMapCache = map;
      tatbestaendeAuszugLoadStatus = 'loaded';
      tatbestaendeVersion += 1;
      notifyTatbestaendeListeners();
      return normalized;
    } catch (err) {
      console.warn('Tatbestaende_Auszug.json nicht verfügbar, weiche auf Tatbestaende.json aus:', err);
      tatbestaendeAuszugLoadStatus = 'missing';
      tatbestaendeAuszugLoadPromise = null;
      notifyTatbestaendeListeners();
      return await loadTatbestaende();
    }
  })();

  return tatbestaendeAuszugLoadPromise;
};

/**
 * Stufe 2: Lädt den kompletten BKat (Tatbestaende.json) erst beim Öffnen des BKat-Moduls.
 */
const loadTatbestaende = () => {
  if (tatbestaendeLoadStatus === 'loaded') {
    return Promise.resolve(tatbestaendeListCache);
  }
  if (tatbestaendeLoadPromise) {
    return tatbestaendeLoadPromise;
  }

  tatbestaendeLoadStatus = 'loading';
  notifyTatbestaendeListeners();

  tatbestaendeLoadPromise = (async () => {
    try {
      let rawSource = null;

      // 1. Dynamischer Chunk-Import (Variante A: src/Tatbestaende.json)
      if (typeof importTatbestaendeChunk === 'function') {
        rawSource = await importTatbestaendeChunk();
      } else if (typeof tatbestaendeData !== 'undefined') {
        // Fallback, falls ein statischer Import vorhanden ist
        rawSource = tatbestaendeData;
      } else if (typeof fetch === 'function') {
        // 2. On-Demand-Fetch aus public/Tatbestaende.json (Variante B)
        for (const url of ['./Tatbestaende.json', '/Tatbestaende.json']) {
          try {
            const response = await fetch(url);
            if (!response.ok) continue;
            const contentType = response.headers.get('content-type') || '';
            // Ignoriert HTML-Fallback-Antworten von SPA-Servern
            if (contentType.includes('text/html')) continue;
            rawSource = await response.json();
            break;
          } catch (e) {
            // Nächsten Pfad prüfen
          }
        }
      }

      const normalized = normalizeTatbestaendeList(rawSource);
      const map = new Map();
      normalized.forEach((item) => {
        map.set(item.tbnr, item);
      });

      tatbestaendeListCache = normalized;
      tatbestaendeMapCache = map;
      tatbestaendeLoadStatus = 'loaded';
      tatbestaendeVersion += 1;
      notifyTatbestaendeListeners();
      return normalized;
    } catch (err) {
      console.error('Tatbestaende.json konnte nicht nachgeladen werden:', err);
      tatbestaendeLoadStatus = 'error';
      tatbestaendeLoadPromise = null;
      notifyTatbestaendeListeners();
      return [];
    }
  })();

  return tatbestaendeLoadPromise;
};

/**
 * React-Hook für On-Demand-Laden der Tatbestände.
 * - scope = 'auszug' (Standard): lädt nur die kleine Tatbestaende_Auszug.json
 * - scope = 'full': lädt den kompletten BKat (Tatbestaende.json)
 */
const useTatbestaende = (shouldLoad = false, scope = 'auszug') => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick((t) => t + 1);
    tatbestaendeListeners.add(handleUpdate);
    return () => {
      tatbestaendeListeners.delete(handleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    if (scope === 'full') {
      if (tatbestaendeLoadStatus === 'idle' || tatbestaendeLoadStatus === 'error') {
        loadTatbestaende();
      }
    } else {
      if (tatbestaendeLoadStatus === 'loaded') return;
      if (tatbestaendeAuszugLoadStatus === 'idle' || tatbestaendeAuszugLoadStatus === 'error') {
        loadTatbestaendeAuszug();
      } else if (tatbestaendeAuszugLoadStatus === 'missing' && tatbestaendeLoadStatus === 'idle') {
        loadTatbestaende();
      }
    }
  }, [shouldLoad, scope]);

  if (scope === 'full') {
    return {
      list: tatbestaendeListCache,
      isLoading: tatbestaendeLoadStatus === 'loading',
      isLoaded: tatbestaendeLoadStatus === 'loaded',
      version: tatbestaendeVersion
    };
  }

  return {
    list: tatbestaendeLoadStatus === 'loaded' ? tatbestaendeListCache : tatbestaendeAuszugListCache,
    isLoading:
      tatbestaendeAuszugLoadStatus === 'loading' ||
      (tatbestaendeAuszugLoadStatus === 'missing' && tatbestaendeLoadStatus === 'loading'),
    isLoaded: tatbestaendeAuszugLoadStatus === 'loaded' || tatbestaendeLoadStatus === 'loaded',
    version: tatbestaendeVersion
  };
};

/**
 * Liest Bußgeld und Punkte zu einer 6-stelligen BKat-TBNR dynamisch aus dem geladenen Auszug
 * (bzw. dem Gesamt-BKat, falls dieser bereits geladen wurde) aus.
 * Nicht-BKat-Einträge (z. B. Sozialvorschriften, Straftaten, Anzeige-Codes) behalten ihre Fallback-Werte.
 */
const lookupTbnr = (tbnr, options = {}) => {
  const {
    fallbackCost = '—',
    fallbackPoints = '',
    zeroPointsLabel = '',
    pointsSuffix = ''
  } = options;

  const cleanTbnr = String(tbnr ?? '').trim();
  const isStandardBkat = /^\d{6}$/.test(cleanTbnr) && cleanTbnr !== '000000';
  const entry = isStandardBkat
    ? (tatbestaendeMapCache.get(cleanTbnr) || tatbestaendeAuszugMapCache.get(cleanTbnr) || null)
    : null;

  if (entry) {
    const rawCost = entry.bussgeld ?? entry.betrag ?? entry.cost ?? entry.Bussgeld ?? entry.geld;
    let costStr = fallbackCost;
    if (rawCost !== undefined && rawCost !== null && String(rawCost).trim() !== '') {
      const trimmed = String(rawCost).trim();
      const withEuro = trimmed.includes('€') ? trimmed : `${trimmed} €`;
      // Wandelt z. B. "35,00 €" kompakt in "35 €" um, erhält aber Cent-Beträge wie "37,50 €"
      costStr = withEuro.replace(/,00(\s*€)/, '$1');
    }

    const rawPoints = entry.punkte ?? entry.points ?? entry.pkt ?? entry.punkt ?? entry.Punkte ?? entry.Pkt;
    const pointsRawStr = rawPoints !== undefined && rawPoints !== null ? String(rawPoints).trim() : '';
    const isZeroPoints =
      pointsRawStr === '' ||
      pointsRawStr === '-' ||
      pointsRawStr === '0' ||
      pointsRawStr.toLowerCase() === '0 pkt' ||
      pointsRawStr.toLowerCase() === '0 pkt.';

    let pointsStr = zeroPointsLabel;
    if (!isZeroPoints) {
      pointsStr = pointsSuffix && !pointsRawStr.toLowerCase().includes('pkt')
        ? `${pointsRawStr} ${pointsSuffix}`
        : pointsRawStr;
    }

    return {
      tbnr: cleanTbnr,
      cost: costStr,
      points: pointsStr,
      text: entry.text ?? entry.tatbestand ?? entry.wortlaut ?? '',
      paragraf: entry.paragraf ?? entry.paragraph ?? '',
      fromJson: true,
      missingFromJson: false
    };
  }

  return {
    tbnr: cleanTbnr,
    cost: fallbackCost,
    points: fallbackPoints,
    text: '',
    paragraf: '',
    fromJson: false,
    missingFromJson: isStandardBkat
  };
};

// --- THEME & DATETIME CONTEXT ---
const ThemeContext = React.createContext({ isDarkMode: false, toggleDarkMode: () => {} });
const DateTimeContext = React.createContext('');
const darkThemeCSS = `
  .dark { background-color: #0f172a; min-height: 100vh; }
  .dark .bg-slate-50 { background-color: #0f172a !important; }
  .dark .bg-white { background-color: #1e293b !important; border-color: #334155 !important; }
  .dark .text-slate-800, .dark .text-slate-700, .dark .text-slate-900 { color: #f1f5f9 !important; }
  .dark .text-slate-600, .dark .text-slate-500, .dark .text-slate-400 { color: #94a3b8 !important; }
  .dark .border-slate-100, .dark .border-slate-200 { border-color: #334155 !important; }
  .dark input, .dark select { background-color: #1e293b !important; color: #f8fafc !important; border-color: #334155 !important; color-scheme: dark; }
  .dark .bg-slate-800, .dark .bg-slate-700 { background-color: #0f172a !important; border-color: #334155 !important; }
  .dark .shadow-sm, .dark .shadow-md, .dark .shadow-xl { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3) !important; }
  
  /* Preserve specific colored boxes but dim them for dark mode */
  .dark .bg-red-50 { background-color: rgba(239, 68, 68, 0.15) !important; border-color: rgba(239, 68, 68, 0.2) !important; }
  .dark .bg-indigo-50 { background-color: rgba(99, 102, 241, 0.15) !important; border-color: rgba(99, 102, 241, 0.2) !important; }
  .dark .bg-amber-50 { background-color: rgba(245, 158, 11, 0.15) !important; border-color: rgba(245, 158, 11, 0.2) !important; }
  .dark .bg-blue-50 { background-color: rgba(59, 130, 246, 0.15) !important; border-color: rgba(59, 130, 246, 0.2) !important; }
  .dark .bg-emerald-50, .dark .bg-green-50 { background-color: rgba(16, 185, 129, 0.15) !important; border-color: rgba(16, 185, 129, 0.2) !important; }
  .dark .bg-teal-50 { background-color: rgba(20, 184, 166, 0.15) !important; border-color: rgba(20, 184, 166, 0.2) !important; }
  .dark .bg-purple-50 { background-color: rgba(168, 85, 247, 0.15) !important; border-color: rgba(168, 85, 247, 0.2) !important; }
  .dark .bg-cyan-50 { background-color: rgba(6, 182, 212, 0.15) !important; border-color: rgba(6, 182, 212, 0.2) !important; }
  .dark .bg-rose-50 { background-color: rgba(244, 63, 94, 0.15) !important; border-color: rgba(244, 63, 94, 0.2) !important; }
  .dark .bg-orange-50 { background-color: rgba(249, 115, 22, 0.15) !important; border-color: rgba(249, 115, 22, 0.2) !important; }
  .dark .bg-sky-50 { background-color: rgba(14, 165, 233, 0.15) !important; border-color: rgba(14, 165, 233, 0.2) !important; }
  .dark .bg-pink-50 { background-color: rgba(236, 72, 153, 0.15) !important; border-color: rgba(236, 72, 153, 0.2) !important; }
  .dark .bg-yellow-50 { background-color: rgba(234, 179, 8, 0.15) !important; border-color: rgba(234, 179, 8, 0.2) !important; }

  /* Bottom Nav dark mode */
  .dark .fixed.bottom-0.bg-white\\/95 { background-color: rgba(15, 23, 42, 0.95) !important; border-color: #334155 !important; }
  .dark .bg-slate-100 { background-color: #1e293b !important; }

  /* Custom Scrollbar for better UX */
  .custom-scrollbar::-webkit-scrollbar { height: 6px; width: 6px; }
  .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
  .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
  .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; }

  /* Responsive Mobile Display & Safe-Area Support (Notch / Home-Indicator) */
  html, body {
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
  }
  .pt-safe {
    padding-top: env(safe-area-inset-top, 0px);
  }
  .pb-safe {
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
`;

// --- VERSTECKTE PROTOKOLL-CONTAINER (WERDEN DIREKT ALS PDF EXPORTIERT, NIE ANGEZEIGT) ---
const PrintStyles = () => (
  <style>{`
    .print-only {
      display: none !important;
    }
  `}</style>
);

// --- HELPER COMPONENTS ---
const LashingStrapIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 12h20" />
    <rect x="8" y="7" width="8" height="10" rx="2" fill="currentColor" fillOpacity="0.1" />
    <path d="M8 12h8" />
    <path d="M2 12l2 2" />
    <path d="M22 12l-2 2" />
  </svg>
);

const ConstructionConeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11.3 3.6c.3-.8 1.4-.8 1.7 0l8.4 16.8c.4.8-.2 1.6-1 1.6H3.6c-.8 0-1.4-.8-1-1.6l8.7-16.8z" fill="currentColor" fillOpacity="0.2" />
    <path d="M11.3 3.6c.3-.8 1.4-.8 1.7 0l8.4 16.8c.4.8-.2 1.6-1 1.6H3.6c-.8 0-1.4-.8-1-1.6l8.7-16.8z" />
    <path d="M7 14h10" />
    <path d="M9 10h6" />
  </svg>
);

const SpiritLevelIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="8" width="20" height="8" rx="2" />
      <line x1="7" y1="8" x2="7" y2="16" />
      <line x1="17" y1="8" x2="17" y2="16" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
);

// --- THEMEN-SPEZIFISCHE SYMBOLE FÜR DIE WISSENSDATENBANK ---
// BtM-Mengen: Kapsel & Tablette mit Bruchrille
const BtmIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <g transform="rotate(-45 9.5 11)">
      <rect x="3" y="7.5" width="13" height="7" rx="3.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M9.5 7.5h3a3.5 3.5 0 0 1 0 7h-3Z" fill="currentColor" fillOpacity="0.28" stroke="none" />
      <line x1="9.5" y1="7.5" x2="9.5" y2="14.5" />
    </g>
    <circle cx="17.5" cy="17.5" r="3.6" fill="currentColor" fillOpacity="0.15" />
    <line x1="15.2" y1="16.2" x2="19.8" y2="18.8" strokeWidth="1.5" />
  </svg>
);

// E-Scooter: Elektroroller mit Lenkstange, Trittbrett, Rädern & E-Blitz
const EscooterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="5.5" cy="18.5" r="2.3" fill="currentColor" fillOpacity="0.18" />
    <circle cx="18.5" cy="18.5" r="2.3" fill="currentColor" fillOpacity="0.18" />
    <path d="M7.8 18.5h7.8l2-2.6" />
    <path d="M18 16.2 15.2 5.2h-2.8" />
    <path d="M15.2 5.2h2.3" />
    <path d="M5.5 16.2a2.5 2.5 0 0 1 2.3-1.4" />
    <path d="M9.8 7.5 8 11h2.3l-1.5 3.2" strokeWidth="1.7" />
  </svg>
);

// Fahren unter Alkohol/Drogen: Lenkrad & durchgestrichenes Glas
const AlkDrogenDriveIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="8.8" cy="14.8" r="6" fill="currentColor" fillOpacity="0.12" />
    <circle cx="8.8" cy="14.8" r="1.4" fill="currentColor" />
    <path d="M3.2 13.8h4.2M10.2 13.8h4.2M8.8 16.2v4.4" />
    <path d="M15.2 3h5.4l-.6 3.8a2.1 2.1 0 0 1-2.1 1.8 2.1 2.1 0 0 1-2.1-1.8L15.2 3Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M17.9 8.6v4.2M16 12.8h3.8" />
    <line x1="14.5" y1="3.5" x2="21.5" y2="11.5" strokeWidth="2.1" />
  </svg>
);

// Hauptuntersuchung: HU-Plakette mit 12-Uhr-Markierung & Monatsstrichen
const HuPlaketteIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.14" />
    <path d="M9.8 2.8h4.4l-.5 2.4h-3.4l-.5-2.4Z" fill="currentColor" stroke="none" />
    <line x1="12" y1="19.5" x2="12" y2="21.2" strokeWidth="1.5" />
    <line x1="2.8" y1="12" x2="4.5" y2="12" strokeWidth="1.5" />
    <line x1="19.5" y1="12" x2="21.2" y2="12" strokeWidth="1.5" />
    <line x1="5.4" y1="5.4" x2="6.6" y2="6.6" strokeWidth="1.5" />
    <line x1="18.6" y1="5.4" x2="17.4" y2="6.6" strokeWidth="1.5" />
    <line x1="5.4" y1="18.6" x2="6.6" y2="17.4" strokeWidth="1.5" />
    <line x1="18.6" y1="18.6" x2="17.4" y2="17.4" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="5.1" strokeWidth="1.4" />
    <text x="12" y="14.1" textAnchor="middle" fontSize="6.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">HU</text>
  </svg>
);

// Jugendschutz: Schutzschild mit „18“
const JugendschutzIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2.5 4.2 5.8v5.7c0 5.1 3.3 9.2 7.8 10.5 4.5-1.3 7.8-5.4 7.8-10.5V5.8L12 2.5Z" fill="currentColor" fillOpacity="0.14" />
    <text x="12" y="14.8" textAnchor="middle" fontSize="8.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">18</text>
  </svg>
);

// KCanG (Cannabis): 5-fingriges Hanfblatt
const CannabisLeafIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 17.5V21.5" strokeWidth="1.9" />
    <path d="M12 17.5C10.5 13 10.5 7 12 2.5C13.5 7 13.5 13 12 17.5Z" fill="currentColor" fillOpacity="0.22" />
    <path d="M12 17.2C8.8 14.2 6.2 10.4 5.2 6.6C8.3 8.8 10.6 12.6 12 17.2Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M12 17.2C15.2 14.2 17.8 10.4 18.8 6.6C15.7 8.8 13.4 12.6 12 17.2Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M11.8 17.4C8.4 17 5 15.6 2.5 13.2C5.8 13.4 9 14.8 11.8 17.4Z" fill="currentColor" fillOpacity="0.15" />
    <path d="M12.2 17.4C15.6 17 19 15.6 21.5 13.2C18.2 13.4 15 14.8 12.2 17.4Z" fill="currentColor" fillOpacity="0.15" />
  </svg>
);

// Sitz, Gurt & Helm: Kindersitz mit Gurt & Schutzhelm
const SeatBeltHelmetIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Sitzschale & Gurt links */}
    <path d="M4.5 5.5 6.3 15.5h6.5a1.5 1.5 0 0 1 1.5 1.5v2H5.6a2 2 0 0 1-2-1.6L2.4 6.2a1.2 1.2 0 0 1 2.1-.7Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M5.2 9.5 11.8 15.5" strokeWidth="2.1" />
    {/* Schutzhelm rechts oben */}
    <path d="M12.2 11a4.8 4.8 0 0 1 9.5-1c.2 1.8-.8 3.2-2.5 3.2h-4.6c-1.4 0-2.4-.9-2.4-2.2Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M17.2 8.4h4.3c.3.7.3 1.4.1 2.1h-4.4a1.05 1.05 0 0 1 0-2.1Z" fill="currentColor" stroke="none" />
  </svg>
);

// Kennzeichen: Deutliches Euro-Kennzeichen mit Länderbalken (D), Buchstabe, Plaketten & Ziffern
const LicensePlateIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="1.5" y="5.5" width="21" height="13" rx="2.2" fill="currentColor" fillOpacity="0.1" />
    <path d="M3.7 5.5H6v13H3.7a2.2 2.2 0 0 1-2.2-2.2V7.7a2.2 2.2 0 0 1 2.2-2.2Z" fill="currentColor" stroke="none" />
    <circle cx="3.75" cy="9.1" r="1.15" stroke="#ffffff" strokeWidth="0.9" strokeDasharray="1.1 1.1" />
    <text x="3.75" y="16.2" textAnchor="middle" fontSize="5.2" fontWeight="900" fontFamily="sans-serif" fill="#ffffff" stroke="none">D</text>
    <text x="9.3" y="14.9" textAnchor="middle" fontSize="8.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">A</text>
    <circle cx="13.2" cy="9.8" r="1.0" fill="currentColor" stroke="none" />
    <circle cx="13.2" cy="14.1" r="1.1" fill="currentColor" stroke="none" />
    <text x="18.1" y="14.9" textAnchor="middle" fontSize="7.8" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">12</text>
  </svg>
);

// PKW-Transporter: Klarer Doppelstock-Autotransporter mit Führerhaus und zwei geladenen PKW
const CarTransporterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Führerhaus rechts */}
    <path d="M16.2 17.6V9.4h3.5l2.5 3.1v5.1h-6Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M18 11.1h1.5l1.3 1.7H18v-1.7Z" fill="currentColor" fillOpacity="0.3" stroke="none" />
    {/* Unterdeck & Oberdeck mit Stützen */}
    <line x1="1.8" y1="17.6" x2="16.2" y2="17.6" strokeWidth="1.9" />
    <line x1="2" y1="10.6" x2="15.4" y2="10.6" strokeWidth="1.7" />
    <line x1="3" y1="10.6" x2="3" y2="17.6" strokeWidth="1.3" />
    <line x1="15" y1="10.6" x2="15" y2="17.6" strokeWidth="1.3" />
    {/* Oberer PKW */}
    <path d="M3.6 9.2V7.4l1.8-2.2h4.7l1.9 2.2h1.9v1.8H3.6Z" fill="currentColor" fillOpacity="0.22" />
    <circle cx="5.8" cy="9.5" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="11.8" cy="9.5" r="1.05" fill="currentColor" stroke="none" />
    {/* Unterer PKW */}
    <path d="M4.2 16.4v-1.5l1.6-1.9h4.4l1.7 1.9h1.6v1.5H4.2Z" fill="currentColor" fillOpacity="0.22" />
    <circle cx="6.2" cy="16.6" r="1.0" fill="currentColor" stroke="none" />
    <circle cx="11.6" cy="16.6" r="1.0" fill="currentColor" stroke="none" />
    {/* Transporter-Räder */}
    <circle cx="5" cy="19.6" r="1.75" fill="currentColor" fillOpacity="0.2" />
    <circle cx="11.5" cy="19.6" r="1.75" fill="currentColor" fillOpacity="0.2" />
    <circle cx="19.4" cy="19.6" r="1.75" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

// Reifen: 3/4-Autoreifen mit klarer Lauffläche, Profilrillen und Felge
const TireIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Reifenkörper (Lauffläche rechts) */}
    <path d="M9.5 3.5h5.2c3.4 0 6.1 3.8 6.1 8.5s-2.7 8.5-6.1 8.5H9.5" fill="currentColor" fillOpacity="0.16" />
    {/* Profilrillen auf der Lauffläche */}
    <path d="M13.6 5.6l3.3.7M15.1 8.8l4.1.6M15.6 12h4.6M15.1 15.2l4.1-.6M13.6 18.4l3.3-.7" strokeWidth="1.5" />
    {/* Vordere Reifenflanke */}
    <ellipse cx="9.5" cy="12" rx="6.1" ry="8.5" fill="currentColor" fillOpacity="0.1" />
    {/* Felge & Radnabe */}
    <ellipse cx="9.5" cy="12" rx="3.3" ry="4.8" strokeWidth="1.6" />
    <circle cx="9.5" cy="12" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="9.5" cy="9.2" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="9.5" cy="14.8" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="7.6" cy="12" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="11.4" cy="12" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

// Taxi / Mietwagen: Markantes beleuchtetes TAXI-Dachschild
const TaxiIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Leuchtstrahlen oben */}
    <path d="M12 2.4v1.7M6.8 3.6l.9 1.3M17.2 3.6l-.9 1.3" strokeWidth="1.7" />
    {/* TAXI-Dachschild */}
    <path d="M3.6 16.2 5.1 7.8A2 2 0 0 1 7.1 6.2h9.8a2 2 0 0 1 2 1.6l1.5 8.4H3.6Z" fill="currentColor" fillOpacity="0.2" />
    <text x="12" y="13.4" textAnchor="middle" fontSize="5.4" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.3" fill="currentColor" stroke="none">TAXI</text>
    {/* Magnetfuß & Autodach-Linie */}
    <rect x="6.5" y="16.2" width="11" height="2" rx="0.8" fill="currentColor" fillOpacity="0.35" strokeWidth="1.4" />
    <path d="M2.2 20.2Q12 17.6 21.8 20.2" strokeWidth="1.9" />
  </svg>
);

// Waffengesetz (WaffG): Pistolen-Silhouette mit Paragrafenzeichen-Plakette
const WaffgIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Pistolen-Silhouette */}
    <path d="M2.5 5.2h16.2v4.3h-8.3l-1.7 6.8H5l1.5-6.8h-4V5.2Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M10.4 9.5v2.4h3V9.5" strokeWidth="1.5" />
    <line x1="4.8" y1="7.3" x2="16.2" y2="7.3" strokeWidth="1.3" strokeOpacity="0.65" />
    {/* Paragrafen-Badge */}
    <circle cx="17.4" cy="17.4" r="4.6" fill="currentColor" stroke="none" />
    <text x="17.4" y="19.6" textAnchor="middle" fontSize="6.8" fontWeight="900" fontFamily="sans-serif" fill="#ffffff" stroke="none">§</text>
  </svg>
);

// Unfall: Zwei kollidierende PKW mit Aufprallstern
const AccidentIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3v3.2M8.8 4.8l1.6 2.2M15.2 4.8l-1.6 2.2M7.8 9.2l2.3.5M16.2 9.2l-2.3.5" strokeWidth="1.8" />
    <path d="M2 18.2v-3.4l2.1-2.6h4.2l1.9 2.6v3.4H2Z" fill="currentColor" fillOpacity="0.18" />
    <circle cx="4.4" cy="18.8" r="1.5" fill="currentColor" fillOpacity="0.25" />
    <circle cx="8.4" cy="18.8" r="1.5" fill="currentColor" fillOpacity="0.25" />
    <path d="M22 18.2v-3.4l-2.1-2.6h-4.2l-1.9 2.6v3.4H22Z" fill="currentColor" fillOpacity="0.18" />
    <circle cx="19.6" cy="18.8" r="1.5" fill="currentColor" fillOpacity="0.25" />
    <circle cx="15.6" cy="18.8" r="1.5" fill="currentColor" fillOpacity="0.25" />
  </svg>
);

// Rauchverbot: Klassisches rundes Verbotszeichen mit durchgestrichener Zigarette & Rauchfahne
const NoSmokingIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Äußerer Verbotskreis */}
    <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.1" strokeWidth="1.9" />
    {/* Zigarette: Filter, Körper & Glutspitze */}
    <rect x="5.4" y="12.6" width="3.4" height="2.8" rx="0.5" fill="currentColor" fillOpacity="0.45" strokeWidth="1.3" />
    <rect x="8.8" y="12.6" width="7.4" height="2.8" rx="0.3" fill="currentColor" fillOpacity="0.14" strokeWidth="1.3" />
    <rect x="16.9" y="12.6" width="1.7" height="2.8" rx="0.4" fill="currentColor" stroke="none" />
    {/* Aufsteigende Rauchlinien */}
    <path d="M16.2 10.7c0-.9.8-1.1.8-2s-.8-1.1-.8-1.9" strokeWidth="1.3" />
    <path d="M18.4 10.7c0-.7.6-1 .6-1.8" strokeWidth="1.2" />
    {/* Verbots-Schrägstrich */}
    <line x1="5.4" y1="5.4" x2="18.6" y2="18.6" strokeWidth="2.2" />
  </svg>
);

// Einziehung (§ 29a OWiG): Geldsack mit Euro-Symbol & Schloss-Plakette (eingezogene Taterträge)
const ConfiscationIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Geldsack-Bund & Verschluss */}
    <path d="M7.6 3.1h5.2l-1.1 2.8H8.7L7.6 3.1Z" fill="currentColor" fillOpacity="0.28" />
    <line x1="7.7" y1="6.3" x2="12.7" y2="6.3" strokeWidth="1.8" />
    {/* Geldsack-Körper */}
    <path d="M8.4 6.5h3.6c2.9 1.5 4.8 4.4 5 7.5-.4 3.7-2.9 6.2-6.8 6.2-4.2 0-6.8-2.2-6.8-5.5 0-3.6 1.9-6.8 5-8.2Z" fill="currentColor" fillOpacity="0.15" />
    {/* Euro-Zeichen im Geldsack */}
    <text x="9.9" y="16.6" textAnchor="middle" fontSize="7.4" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">€</text>
    {/* Einziehungs- / Sicherstellungs-Badge mit Vorhängeschloss */}
    <circle cx="17.8" cy="17.4" r="4.7" fill="currentColor" stroke="none" />
    <path d="M16.4 16.9v-1.1a1.4 1.4 0 0 1 2.8 0v1.1" stroke="#ffffff" strokeWidth="1.35" fill="none" />
    <rect x="15.4" y="16.8" width="4.8" height="3.4" rx="0.8" fill="#ffffff" stroke="none" />
    <circle cx="17.8" cy="18.5" r="0.55" fill="currentColor" stroke="none" />
  </svg>
);

// Blutentnahme: Spritze mit Skala & Bluttropfen-Plakette im einheitlichen Duotone-Stil
const BloodSampleIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <g transform="rotate(-45 10.5 11.5)">
      {/* Spritzenzylinder mit Füllung & Skala */}
      <rect x="5.8" y="8" width="10.8" height="6" rx="1.2" fill="currentColor" fillOpacity="0.14" />
      <rect x="5.8" y="8" width="5.2" height="6" rx="0.8" fill="currentColor" fillOpacity="0.3" stroke="none" />
      <line x1="8.8" y1="8.2" x2="8.8" y2="10.3" strokeWidth="1.35" />
      <line x1="11.6" y1="8.2" x2="11.6" y2="10.3" strokeWidth="1.35" />
      <line x1="14.2" y1="8.2" x2="14.2" y2="10.3" strokeWidth="1.35" />
      {/* Fingerflansch, Kolben & Kanüle */}
      <line x1="16.6" y1="6.4" x2="16.6" y2="15.6" strokeWidth="1.85" />
      <line x1="16.6" y1="11" x2="20" y2="11" strokeWidth="1.8" />
      <line x1="20" y1="8.4" x2="20" y2="13.6" strokeWidth="2" />
      <line x1="5.8" y1="11" x2="1.2" y2="11" strokeWidth="1.6" />
    </g>
    {/* Bluttropfen-Plakette rechts unten */}
    <circle cx="17.8" cy="17.6" r="4.5" fill="currentColor" stroke="none" />
    <path d="M17.8 14.7c1.25 1.65 1.95 2.6 1.95 3.6a1.95 1.95 0 1 1-3.9 0c0-1 .7-1.95 1.95-3.6Z" fill="#ffffff" stroke="none" />
  </svg>
);

// Ladungssicherung (Wissensdatenbank): Palette mit Frachtkiste, Niederzurr-Gurt & Ratsche
const LasiKnowledgeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Ladefläche */}
    <line x1="1.8" y1="20" x2="22.2" y2="20" strokeWidth="2" />
    {/* Palette unter der Ladung */}
    <rect x="6" y="16.8" width="12" height="3" rx="0.6" fill="currentColor" fillOpacity="0.26" strokeWidth="1.4" />
    <line x1="10" y1="16.8" x2="10" y2="19.8" strokeWidth="1.3" />
    <line x1="14" y1="16.8" x2="14" y2="19.8" strokeWidth="1.3" />
    {/* Frachtkiste */}
    <rect x="6" y="5.4" width="12" height="11.4" rx="1.4" fill="currentColor" fillOpacity="0.14" />
    {/* Niederzurr-Gurt von links nach rechts über die Ladung */}
    <path d="M3.1 19.6 6 5.4h12l2.9 14.2" strokeWidth="2.1" />
    {/* Mittiger Zurrgurt & Ratschenschloss */}
    <rect x="10.7" y="5.4" width="2.6" height="11.4" fill="currentColor" fillOpacity="0.32" stroke="none" />
    <rect x="9.5" y="9.1" width="5" height="3.8" rx="0.9" fill="currentColor" stroke="none" />
    <line x1="10.7" y1="11" x2="13.3" y2="11" stroke="#ffffff" strokeWidth="1.25" />
    {/* Zurrösen links & rechts */}
    <circle cx="3.1" cy="19.2" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="20.9" cy="19.2" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

// Pedelec & E-Bike: Fahrrad mit Rahmenakku & E-Blitz-Plakette im Duotone-Stil
const EbikeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Hinter- & Vorderrad */}
    <circle cx="5.5" cy="17.6" r="3.2" fill="currentColor" fillOpacity="0.16" />
    <circle cx="18.5" cy="17.6" r="3.2" fill="currentColor" fillOpacity="0.16" />
    {/* Fahrradrahmen */}
    <path d="M5.5 17.6h5.5l4.4-5.4H9.4L5.5 17.6Z" />
    {/* Sattel & Lenker */}
    <path d="M11 17.6 8.8 10.4M7.2 10.4h3.2" />
    <path d="M18.5 17.6 15.2 10.2h2.5" />
    {/* Akku am Unterrohr */}
    <line x1="12.2" y1="16" x2="14.3" y2="13.4" strokeWidth="3.2" strokeOpacity="0.55" />
    {/* Elektro-Plakette mit Blitz oben mittig */}
    <circle cx="12" cy="5.2" r="3.8" fill="currentColor" stroke="none" />
    <path d="M12.5 2.7 10.5 5.5h1.6l-.6 2.2 2-2.8h-1.6l.6-2.2Z" fill="#ffffff" stroke="none" />
  </svg>
);

// Sozialvorschriften: LKW kombiniert mit Uhr-Plakette (Lenk- & Ruhezeiten)
const SozialIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* LKW-Kofferaufbau */}
    <rect x="2" y="9.2" width="11.5" height="8.8" rx="1.4" fill="currentColor" fillOpacity="0.15" />
    <line x1="4.4" y1="12.5" x2="11" y2="12.5" strokeWidth="1.3" strokeOpacity="0.55" />
    {/* LKW-Führerhaus */}
    <path d="M13.5 18v-5.8h3.7l2.9 2.6V18h-6.6Z" fill="currentColor" fillOpacity="0.22" />
    {/* Räder */}
    <circle cx="6.2" cy="19.6" r="1.9" fill="currentColor" fillOpacity="0.24" />
    <circle cx="17.2" cy="19.6" r="1.9" fill="currentColor" fillOpacity="0.24" />
    {/* Uhr-Plakette oben rechts (Lenk- & Ruhezeiten) */}
    <circle cx="17.8" cy="6.2" r="4.4" fill="currentColor" stroke="none" />
    <circle cx="17.8" cy="6.2" r="2.9" stroke="#ffffff" strokeWidth="1.2" fill="none" />
    <path d="M17.8 4.6v1.7l1.2.8" stroke="#ffffff" strokeWidth="1.3" />
  </svg>
);

// 1000-Punkte-Regel (ADR 1.1.3.6): Gefahrgut-Warntafel mit 1000-Markierung
const Adr1000Icon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2.2" y="4.5" width="19.6" height="15" rx="2.2" fill="currentColor" fillOpacity="0.16" />
    <line x1="2.2" y1="11.2" x2="21.8" y2="11.2" strokeWidth="1.5" />
    <text x="12" y="9.5" textAnchor="middle" fontSize="5.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">ADR</text>
    <text x="12" y="17.3" textAnchor="middle" fontSize="6.4" fontWeight="900" fontFamily="monospace" fill="currentColor" stroke="none">1000</text>
  </svg>
);

const HeaderLogo = ({ compact = false }) => {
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
const HeaderBackButton = ({ onClick, title = "Zurück" }) => (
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

const AppVersionFooter = () => (
    <div className="text-center text-[10px] text-slate-300 font-mono py-2 select-none no-print">
        Version 4.3
    </div>
);

const FormulaFraction = ({ numerator, denominator, label, equals, className = "" }) => (
  <div className={`flex items-center justify-center gap-2 font-mono text-sm ${className}`}>
    {label && <span className="font-bold mr-1">{label}</span>}
    {equals && <span className="mr-1">{equals}</span>}
    <div className="flex flex-col items-center text-center">
      <div className="border-b border-slate-400 pb-1 px-1 whitespace-nowrap">{numerator}</div>
      <div className="pt-1 px-1 whitespace-nowrap">{denominator}</div>
    </div>
  </div>
);

const CalculationToggle = ({ children, label = "Rechenweg anzeigen", forceOpen = false }) => {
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

const InputWithIcon = ({ icon: Icon, label, value, onChange, placeholder = '0', type = 'number' }) => (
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
const BkatRow = ({ title, fines }) => {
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
const BkatInlineBox = ({ tbnr, title, className = '' }) => {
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

const useDateTime = () => React.useContext(DateTimeContext);

const LazyModuleLoader = ({ label = 'Modul wird geladen...', color = 'text-indigo-600' }) => (
  <div className="max-w-md mx-auto p-6">
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center flex flex-col items-center gap-3">
      <RotateCw className={`w-7 h-7 animate-spin ${color}`} />
      <div className="text-sm font-bold text-slate-700">{label}</div>
    </div>
  </div>
);

  // Zentrale Liste aller Handbuch-Themen (für Übersicht, Menü, Header-Titel & globale Startseiten-Suche)
  const KNOWLEDGE_TOPICS = [
      { id: 'adr1000', label: '1000-Punkte-Regel', icon: Adr1000Icon, color: 'text-orange-600', bg: 'bg-orange-50', keywords: '1000 punkte regel adr 1.1.3.6 gefahrgut un nummer beförderungskategorie faktor 50 3 1 333 20 freistellung warntafel' },
      { id: 'blut', label: 'Blutentnahme', icon: BloodSampleIcon, color: 'text-red-500', bg: 'bg-red-50', keywords: 'alkohol nachtrunk röhrchen kokain opiate morphin be zweite' },
      { id: 'btm', label: 'BtM-Mengen', icon: BtmIcon, color: 'text-purple-500', bg: 'bg-purple-50', keywords: 'nicht geringe menge marihuana haschisch ecstasy amphetamin kokain heroin drogen' },
      { id: 'einziehung', label: 'Einziehung', icon: ConfiscationIcon, color: 'text-amber-500', bg: 'bg-amber-50', keywords: '29a owig taterträge überladung überhöhe überbreite 30 prozent gewerblich' },
      { id: 'escooter', label: 'E-Scooter', icon: EscooterIcon, color: 'text-yellow-500', bg: 'bg-yellow-50', keywords: 'ekfv elektrokleinstfahrzeug tuning versicherungsplakette 20 22 kmh gehweg radweg blinker' },
      { id: 'alk_dro', label: 'Fahren u. Alkohol/Drogen', icon: AlkDrogenDriveIcon, color: 'text-rose-500', bg: 'bg-rose-50', keywords: '24a 24c stvg 0,5 promille thc 3,5 ng medikamentenprivileg probezeit fahranfänger bokraft ggvseb 28 13 gefahrgut bus taxi mietwagen personenbeförderung 0,249 0,49 3,49' },
      { id: 'hu', label: 'Hauptuntersuchung', icon: HuPlaketteIcon, color: 'text-teal-500', bg: 'bg-teal-50', keywords: 'tüv plakette farbe fristüberschreitung 329' },
      { id: 'juschg', label: 'Jugendschutz', icon: JugendschutzIcon, color: 'text-amber-600', bg: 'bg-amber-50', keywords: 'juschg kinder jugendliche gaststätte disco alkohol tabak kino' },
      { id: 'kcang', label: 'KCanG (Cannabis)', icon: CannabisLeafIcon, color: 'text-emerald-500', bg: 'bg-emerald-50', keywords: 'cannabis 25g 50g 3 pflanzen anbau konsumverbot 100 meter schule' },
      { id: 'kindersitz', label: 'Sitz, Gurt & Helm', icon: SeatBeltHelmetIcon, color: 'text-pink-500', bg: 'bg-pink-50', keywords: 'kindersitzpflicht 150 cm 12 jahre gurtpflicht ausnahmen helmpflicht ece 22 i-size' },
      { id: 'kz', label: 'Kennzeichen', icon: LicensePlateIcon, color: 'text-cyan-500', bg: 'bg-cyan-50', keywords: 'kurzzeitkennzeichen ausfuhrkennzeichen rote kennzeichen oldtimer versicherungskennzeichen fzv probefahrt überführung' },
      { id: 'lasi', label: 'Ladungssicherung', icon: LasiKnowledgeIcon, color: 'text-indigo-500', bg: 'bg-indigo-50', keywords: 'vdi 2700 ablegereife gurte ketten antirutschmatte kippgefahr code l xl formschluss reibwert' },
      { id: 'ebike', label: 'Pedelec & E-Bike', icon: EbikeIcon, color: 'text-green-500', bg: 'bg-green-50', keywords: 'pedelec s-pedelec 25 45 kmh mofa fahrrad helmpflicht radweg' },
      { id: 'pkw', label: 'PKW-Transporter', icon: CarTransporterIcon, color: 'text-blue-500', bg: 'bg-blue-50', keywords: 'vdi 2700 blatt 8.1 verladebild radkeil vorleger autotransporter mulde brille' },
      { id: 'rauchverbot', label: 'Rauchverbot', icon: NoSmokingIcon, color: 'text-slate-500', bg: 'bg-slate-100', keywords: 'lnrschg bw nichtraucherschutz spielplatz haltestelle e-zigarette' },
      { id: 'reifen', label: 'Reifen', icon: TireIcon, color: 'text-slate-600', bg: 'bg-slate-100', keywords: 'profiltiefe 1,6 mm winterreifen alpine dot spikes' },
      { id: 'sozial', label: 'Sozialvorschriften', icon: SozialIcon, color: 'text-orange-500', bg: 'bg-orange-50', keywords: 'lenkzeit ruhezeit pause 561 fpersv diko tachograph aetr fahrerkarte 28 56 tage' },
      { id: 'taxi', label: 'Taxi / Mietwagen', icon: TaxiIcon, color: 'text-blue-500', bg: 'bg-blue-50', keywords: 'pbefg taxameter rückkehrpflicht personenbeförderung wegstreckenzähler' },
      { id: 'unfall', label: 'Unfall', icon: AccidentIcon, color: 'text-red-500', bg: 'bg-red-50', keywords: 'unfallaufnahme unfallrechner verkehrsunfall vu bremsspur ausgangsgeschwindigkeit verzögerung schwellweg driftspur kurvengeschwindigkeit sehne pfeilhöhe bogenhöhe radius querbeschleunigung monobild monobildverfahren maschenmaße maschenbreite maschentiefe hochstativ drohne passpunkte pkw person fußgänger primäranstoß kopfeinschlag wurfweite abwurfweite rutschstrecke abwickellänge fotografie digitale kamera lumix fz 1000 blende belichtungszeit iso schärfentiefe rauschen nacht stativ manuell zeitautomatik blendenautomatik selbstauslöser gitterlinien direktfokus fn3 brennweite 50mm 100mm staatsanwaltschaft sta gutachter' },
      { id: 'waffg', label: 'Waffengesetz', icon: WaffgIcon, color: 'text-red-600', bg: 'bg-red-50', keywords: 'waffg messer schusswaffe wbk kleiner waffenschein 42a 42b verbotszone anlage' }
  ];

// --- DRIVER LICENSE MODULE (FÜHRERSCHEIN) ---
const FEV_CLASSES = [
  { c: 'AM', t: 'Kleinkrafträder', d: 'Zweirädrige/dreirädrige Kleinkrafträder, max. 45 km/h, max. 50 ccm Hubraum bzw. max. 4 kW Nutzleistung. Auch leichte vierrädrige Kfz.' },
  { c: 'A1', t: 'Leichtkrafträder', d: 'Krafträder bis 125 ccm, max. 11 kW, Verhältnis Leistung/Gewicht max. 0,1 kW/kg. Dreirädrige Kfz bis 15 kW.' },
  { c: 'A2', t: 'Krafträder (beschränkt)', d: 'Krafträder bis 35 kW, Verhältnis Leistung/Gewicht max. 0,2 kW/kg (darf nicht von Fahrzeug mit mehr als doppelter Leistung abgeleitet sein).' },
  { c: 'A', t: 'Krafträder (unbeschränkt)', d: 'Schwere Krafträder über 35 kW oder Verhältnis Leistung/Gewicht über 0,2 kW/kg.' },
  { c: 'B', t: 'Kraftfahrzeuge (bis 3.500 kg)', d: 'Kfz bis 3.500 kg (max. 8 Pers. außer Fahrer). Anhänger bis 750 kg ODER Anhänger > 750 kg, wenn zGM der Kombination max. 3.500 kg.' },
  { c: 'B96', t: 'Fahrzeugkombination (bis 4.250 kg)', d: 'Erweiterung: Kombination aus Zugfahrzeug Klasse B und Anhänger > 750 kg zGM, zGM der Kombination über 3.500 kg aber max. 4.250 kg.' },
  { c: 'BE', t: 'Fahrzeugkombination (bis 7.000 kg)', d: 'Zugfahrzeug Klasse B + Anhänger über 750 kg zGM, wobei die zGM des Anhängers maximal 3.500 kg betragen darf (Gesamtzug max. 7.000 kg).' },
  { c: 'C1', t: 'Mittelschwere LKW (bis 7.500 kg)', d: 'Kfz über 3.500 kg bis max. 7.500 kg zGM (max. 8 Pers.). Anhänger bis max. 750 kg.' },
  { c: 'C1E', t: 'Fahrzeugkombination C1E', d: 'Zugfahrzeug C1 + Anhänger > 750 kg ODER Zugfahrzeug B + Anhänger > 3.500 kg. Die zGM der Fahrzeugkombination darf 12.000 kg NICHT übersteigen.' },
  { c: 'C', t: 'Schwere LKW', d: 'Kfz über 3.500 kg zGM (nach oben unbegrenzt). Anhänger bis max. 750 kg.' },
  { c: 'CE', t: 'Fahrzeugkombination CE', d: 'Zugfahrzeug Klasse C + Anhänger über 750 kg zGM (Keine Gewichtsobergrenze).' },
  { c: 'D1', t: 'Busse (bis 16 Fahrgäste)', d: 'Kfz zur Personenbeförderung (mehr als 8, max. 16 Pers. außer dem Fahrer). Länge max. 8 Meter. Anhänger bis 750 kg.' },
  { c: 'D1E', t: 'Fahrzeugkombination D1E', d: 'Zugfahrzeug Klasse D1 + Anhänger über 750 kg.' },
  { c: 'D', t: 'Busse (über 16 Fahrgäste)', d: 'Kfz zur Personenbeförderung mit mehr als 8 Personen (unbegrenzt). Anhänger bis 750 kg.' },
  { c: 'DE', t: 'Fahrzeugkombination DE', d: 'Zugfahrzeug Klasse D + Anhänger über 750 kg.' },
  { c: 'L', t: 'Zugmaschinen (bis 40 km/h)', d: 'Zugmaschinen bis 40 km/h (mit Anhänger max. 25 km/h). Selbstfahrende Arbeitsmaschinen/Stapler bis 25 km/h.' },
  { c: 'T', t: 'Zugmaschinen (bis 60 km/h)', d: 'Zugmaschinen bis 60 km/h. Selbstfahrende Arbeitsmaschinen/Stapler bis 40 km/h (jeweils für Land-/Forstwirtschaft).' }
];

const FEV_KEYS = [
  { k: '01', t: 'Korrektur des Sehvermögens und/oder Augenschutz', d: 'Übergeordnete Schlüsselzahl für Sehhilfen' },
  { k: '01.01', t: 'Brille', d: 'Korrektur des Sehvermögens durch Brille' },
  { k: '01.02', t: 'Kontaktlinse(n)', d: 'Korrektur des Sehvermögens durch Kontaktlinse(n)' },
  { k: '01.03', t: 'Schutzbrille', d: 'Korrektur des Sehvermögens durch Schutzbrille' },
  { k: '01.05', t: 'Augenschutz', d: 'Korrektur des Sehvermögens durch Augenschutz' },
  { k: '01.06', t: 'Brille oder Kontaktlinsen', d: 'Korrektur des Sehvermögens durch Brille oder Kontaktlinsen' },
  { k: '01.07', t: 'Spezifische optische Hilfe', d: 'Korrektur des Sehvermögens durch spezifische optische Hilfe' },
  { k: '02', t: 'Hörhilfe/Kommunikationshilfe', d: 'Hörhilfe / Kommunikationshilfe' },
  { k: '03', t: 'Prothese/Orthese der Gliedmaßen', d: 'Übergeordnete Schlüsselzahl für Prothesen/Orthesen' },
  { k: '03.01', t: 'Prothese/Orthese der oberen Gliedmaßen', d: 'Prothese/Orthese der oberen Gliedmaßen' },
  { k: '03.02', t: 'Prothese/Orthese der unteren Gliedmaßen', d: 'Prothese/Orthese der unteren Gliedmaßen' },
  { k: '10', t: 'Angepasste Schaltung', d: 'Übergeordnete Schlüsselzahl für angepasste Schaltung' },
  { k: '10.02', t: 'Automatische Fahrstufenwahl', d: 'Keine Kupplung / Automatische Fahrstufenwahl' },
  { k: '10.04', t: 'Angepasste Schalteinrichtung', d: 'Angepasste Schalteinrichtung' },
  { k: '15', t: 'Angepasste Kupplung', d: 'Übergeordnete Schlüsselzahl für angepasste Kupplung' },
  { k: '15.01', t: 'Angepasstes Kupplungspedal', d: 'Angepasstes Kupplungspedal' },
  { k: '15.02', t: 'Handkupplung', d: 'Handkupplung' },
  { k: '15.03', t: 'Automatische Kupplung', d: 'Automatische Kupplung' },
  { k: '15.04', t: 'Verhinderung der Blockierung/Betätigung des Kupplungspedals', d: 'Maßnahme zur Verhinderung der Blockierung/Betätigung des Kupplungspedals' },
  { k: '20', t: 'Angepasste Bremsanlage', d: 'Übergeordnete Schlüsselzahl für Bremsanlage' },
  { k: '20.01', t: 'Angepasstes Bremspedal', d: 'Angepasstes Bremspedal' },
  { k: '20.03', t: 'Bremspedal für den linken Fuß', d: 'Bremspedal für den linken Fuß' },
  { k: '20.04', t: 'Bremspedal als Fußraste', d: 'Bremspedal als Fußraste' },
  { k: '20.05', t: 'Bremse (Kipppedal)', d: 'Bremse (Kipppedal)' },
  { k: '20.06', t: 'Angepasste Handbremse', d: 'Angepasste Handbremse' },
  { k: '20.07', t: 'Bremsbetätigung mit maximaler Kraft von ... N', d: 'Bremsbetätigung mit max. Kraft' },
  { k: '20.09', t: 'Angepasste Feststellbremse', d: 'Angepasste Feststellbremse' },
  { k: '20.12', t: 'Maßnahme zur Verhinderung der Betätigung des Bremspedals', d: 'Maßnahme zur Verhinderung der Blockierung/Betätigung' },
  { k: '20.13', t: 'Kniebremse', d: 'Kniebremse' },
  { k: '20.14', t: 'Bremsanlage, unterstützt durch externe Energie', d: 'Bremsanlage, unterstützt durch externe Energie' },
  { k: '25', t: 'Angepasste Beschleunigungsanlage', d: 'Übergeordnete Schlüsselzahl für Gas' },
  { k: '25.01', t: 'Angepasstes Gaspedal', d: 'Angepasstes Gaspedal' },
  { k: '25.03', t: 'Gaspedal (Kipppedal)', d: 'Gaspedal (Kipppedal)' },
  { k: '25.04', t: 'Handgas', d: 'Handgas' },
  { k: '25.05', t: 'Kniegas', d: 'Kniegas' },
  { k: '25.06', t: 'Gasbetätigung, unterstützt durch externe Energie', d: 'Gasbetätigung, unterstützt durch externe Energie' },
  { k: '25.08', t: 'Gaspedal auf der linken Seite', d: 'Gaspedal auf der linken Seite' },
  { k: '25.09', t: 'Maßnahme zur Verhinderung der Betätigung des Gaspedals', d: 'Maßnahme zur Verhinderung der Blockierung/Betätigung' },
  { k: '31', t: 'Anpassungen und Sicherungen der Pedale', d: 'Übergeordnete Schlüsselzahl Pedale' },
  { k: '31.01', t: 'Zusätzlicher Satz Parallelpedale', d: 'Zusätzlicher Satz Parallelpedale' },
  { k: '31.02', t: 'Pedale auf gleicher (oder fast gleicher) Ebene', d: 'Pedale auf gleicher (oder fast gleicher) Ebene' },
  { k: '31.03', t: 'Verhinderung der Betätigung von Gas- und Bremspedal', d: 'Maßnahme zur Verhinderung der Blockierung/Betätigung von Gas- und Bremspedal' },
  { k: '31.04', t: 'Angehobener Boden', d: 'Angehobener Boden' },
  { k: '32', t: 'Kombinierte Gas- und Bremsanlage', d: 'Übergeordnete Schlüsselzahl kombinierte Anlage' },
  { k: '32.01', t: 'Gas und Bremse als kombiniertes System für eine Hand', d: 'Gas und Bremse als kombiniertes System für eine Hand' },
  { k: '32.02', t: 'Gas und Bremse als kombiniertes System (externe Kraft)', d: 'Betätigt durch externe Kraft' },
  { k: '33', t: 'Kombinierte Betriebsbremse, Beschleunigung und Lenkung', d: 'Übergeordnete Schlüsselzahl für kombinierte Systeme' },
  { k: '33.01', t: 'Kombiniertes System, externe Kraft mit einer Hand', d: 'Betätigt durch externe Kraft mit einer Hand' },
  { k: '33.02', t: 'Kombiniertes System, externe Kraft mit beiden Händen', d: 'Betätigt durch externe Kraft mit beiden Händen' },
  { k: '35', t: 'Angepasste Bedienvorrichtungen', d: 'Übergeordnete Schlüsselzahl (Licht, Scheibenwischer, Hupe etc.)' },
  { k: '35.02', t: 'Bedienvorrichtungen (ohne Loslassen der Lenkeinrichtung)', d: 'Können ohne Loslassen der Lenkeinrichtung betätigt werden' },
  { k: '35.03', t: 'Bedienvorrichtungen (linke Hand)', d: 'Können mit der linken Hand betätigt werden' },
  { k: '35.04', t: 'Bedienvorrichtungen (rechte Hand)', d: 'Können mit der rechten Hand betätigt werden' },
  { k: '35.05', t: 'Bedienvorrichtungen (eine Hand)', d: 'Können mit einer Hand betätigt werden' },
  { k: '40', t: 'Angepasste Lenkung', d: 'Übergeordnete Schlüsselzahl für Lenkung' },
  { k: '40.01', t: 'Lenkung mit maximaler Kraft von ... N', d: 'Lenkung mit maximaler Kraft von ... N' },
  { k: '40.05', t: 'Angepasstes Lenkrad', d: 'Angepasstes Lenkrad' },
  { k: '40.06', t: 'Angepasste Lenkradposition', d: 'Angepasste Lenkradposition' },
  { k: '40.09', t: 'Fußlenkung', d: 'Fußlenkung' },
  { k: '40.11', t: 'Lenkradknauf', d: 'Lenkradknauf' },
  { k: '40.14', t: 'Einarmig betätigtes alternatives Lenksystem', d: 'Einarmig betätigtes alternatives Lenksystem' },
  { k: '40.15', t: 'Zweiarmig betätigtes alternatives Lenksystem', d: 'Zweiarmig betätigtes alternatives Lenksystem' },
  { k: '42', t: 'Angepasste Rückspiegel', d: 'Übergeordnete Schlüsselzahl für Rückspiegel' },
  { k: '42.01', t: 'Angepasster Außenrückspiegel', d: 'Angepasster Außenrückspiegel' },
  { k: '42.03', t: 'Zusätzlicher Innenrückspiegel', d: 'Zusätzlicher Innenrückspiegel' },
  { k: '42.05', t: 'Toter-Winkel-Spiegel', d: 'Toter-Winkel-Spiegel' },
  { k: '43', t: 'Angepasster Fahrersitz', d: 'Übergeordnete Schlüsselzahl für Fahrersitz' },
  { k: '43.01', t: 'In der Höhe angepasster Fahrersitz', d: 'In der Höhe angepasster Fahrersitz' },
  { k: '43.02', t: 'Sitz an die Körperform angepasst', d: 'Sitz an die Körperform angepasst' },
  { k: '43.03', t: 'Fahrersitz mit Armlehne', d: 'Fahrersitz mit Armlehne' },
  { k: '43.04', t: 'Fahrersitz mit Trennwand', d: 'Fahrersitz mit Trennwand' },
  { k: '43.06', t: 'Angepasster Sicherheitsgurt', d: 'Angepasster Sicherheitsgurt' },
  { k: '44', t: 'Anpassungen des Kraftrades', d: 'Übergeordnete Schlüsselzahl für Krafträder' },
  { k: '44.01', t: 'Einzeln gesteuerte Bremsen', d: 'Einzeln gesteuerte Bremsen' },
  { k: '44.02', t: 'Angepasste Handbremse', d: 'Angepasste Handbremse (Vorderrad)' },
  { k: '44.03', t: 'Angepasste Fußbremse', d: 'Angepasste Fußbremse (Hinterrad)' },
  { k: '44.04', t: 'Angepasster Beschleunigungsgriff', d: 'Angepasster Beschleunigungsgriff' },
  { k: '44.08', t: 'Sitzhöhe angepasst', d: 'Sitzhöhe so angepasst, dass beide Füße gleichzeitig den Boden erreichen' },
  { k: '44.09', t: 'Angepasste Kraftradbedienung', d: 'Angepasste Kraftradbedienung' },
  { k: '44.11', t: 'Angepasste Fußraste', d: 'Angepasste Fußraste' },
  { k: '44.12', t: 'Angepasster Handgriff', d: 'Angepasster Handgriff' },
  { k: '45', t: 'Kraftrad nur mit Beiwagen', d: 'Nur in Verbindung mit Beiwagen' },
  { k: '46', t: 'Nur dreirädrige Kraftfahrzeuge', d: 'Nur für dreirädrige Kraftfahrzeuge' },
  { k: '47', t: 'Beschränkt auf mehr als zwei Räder', d: 'Keine zweirädrigen Fahrzeuge' },
  { k: '50', t: 'Bestimmtes Fahrzeug / Fahrgestellnummer', d: 'Beschränkt auf ein bestimmtes Fahrzeug/Fahrgestellnummer' },
  { k: '51', t: 'Bestimmtes Kennzeichen', d: 'Beschränkt auf ein bestimmtes amtliches Kennzeichen' },
  { k: '61', t: 'Fahrten bei Tag', d: 'Beschränkt auf Fahrten bei Tag (z.B. eine Stunde nach Sonnenaufgang und eine Stunde vor Sonnenuntergang)' },
  { k: '62', t: 'Umkreis ... km', d: 'Beschränkt auf Fahrten in einem Umkreis von ... km um den Wohnort' },
  { k: '63', t: 'Ohne Beifahrer', d: 'Fahren ohne Beifahrer' },
  { k: '64', t: 'Tempolimit', d: 'Beschränkt auf Fahrten mit einer Geschwindigkeit von max. ... km/h' },
  { k: '65', t: 'Nur in Begleitung', d: 'Fahren nur in Begleitung (z.B. Begleitetes Fahren ab 17)' },
  { k: '66', t: 'Ohne Anhänger', d: 'Ohne Anhänger' },
  { k: '67', t: 'Keine Autobahn', d: 'Fahren auf Autobahnen nicht erlaubt' },
  { k: '68', t: 'Kein Alkohol', d: 'Kein Alkohol' },
  { k: '69', t: 'Alkohol-Interlock', d: 'Beschränkt auf Fahrzeuge mit einer alkoholempfindlichen Wegfahrsperre' },
  { k: '70', t: 'Umtausch des Führerscheins', d: 'Umtausch des Führerscheins Nr. ... ausgestellt durch ... (EU-/Drittland)' },
  { k: '71', t: 'Duplikat des Führerscheins', d: 'Duplikat des Führerscheins Nr. ...' },
  { k: '73', t: 'Beschränkt auf Klasse B (drei-/vierrädrig)', d: 'Beschränkt auf Fahrzeuge der Klasse B von der Art eines dreirädrigen oder vierrädrigen Kraftfahrzeugs' },
  { k: '78', t: 'Automatikgetriebe', d: 'Nur Fahrzeuge mit Automatikgetriebe' },
  { k: '79', t: 'Spezifikationen (Besonderheiten in Klammern)', d: 'Beschränkung auf Fahrzeuge, die den in Klammern angegebenen Spezifikationen entsprechen' },
  { k: '79.01', t: 'Nur zweirädrige Fahrzeuge mit Beiwagen', d: 'Nur zweirädrige Fahrzeuge mit Beiwagen' },
  { k: '79.02', t: 'Nur dreirädrige oder leichte vierrädrige Kfz', d: 'Nur dreirädrige Fahrzeuge oder leichte vierrädrige Kraftfahrzeuge der Klasse AM' },
  { k: '79.03', t: 'Nur dreirädrige Fahrzeuge', d: 'Nur dreirädrige Fahrzeuge' },
  { k: '79.04', t: 'Dreirädrige Fahrzeuge mit Anhänger (bis 750 kg)', d: 'Nur dreirädrige Fahrzeuge mit einem Anhänger mit einer zGM von höchstens 750 kg' },
  { k: '79.05', t: 'Klasse A1 (Leistung/Gewicht > 0,1 kW/kg)', d: 'Krafträder der Klasse A1 mit einem Leistungsgewicht von mehr als 0,1 kW/kg' },
  { k: '79.06', t: 'Klasse BE (Anhänger über 3.500 kg)', d: 'Fahrzeuge der Klasse BE, sofern die zGM des Anhängers 3.500 kg übersteigt' },
  { k: '80', t: 'Alter dreirädrige Kfz (<24)', d: 'Nur für Inhaber einer Fahrerlaubnis für dreirädrige Kraftfahrzeuge der Klasse A, die das 24. Lebensjahr noch nicht vollendet haben' },
  { k: '81', t: 'Alter zweirädrige Kfz (<21)', d: 'Nur für Inhaber einer Fahrerlaubnis für zweirädrige Kraftfahrzeuge der Klasse A, die das 21. Lebensjahr noch nicht vollendet haben' },
  { k: '95', t: 'Berufskraftfahrer (BKrFQG)', d: 'Kraftfahrer, der Inhaber eines Befähigungsnachweises ist (Berufskraftfahrerqualifikationsgesetz)' },
  { k: '96', t: 'Klasse B96 (Gespanne bis 4.250 kg)', d: 'Fahrzeuge der Klasse B mit einem Anhänger über 750 kg zGM, wobei die zGM der Kombination 3.500 kg übersteigt, aber nicht mehr als 4.250 kg beträgt' },
  { k: '97', t: 'Keine Berechtigung für Klasse C1 (Erweiterung)', d: 'Nicht berechtigt zum Führen eines Fahrzeugs der Klasse C1, das in den Geltungsbereich der Verordnung (EU) Nr. 165/2014 fällt' },
  { k: '104', t: 'Gültiges ärztliches Attest mitführen', d: 'Muss ein gültiges ärztliches Attest mitführen' },
  { k: '171', t: 'Klasse C1 auch gültig für Kraftfahrzeuge der Klasse D', d: 'Klasse C1, auch gültig für Kraftfahrzeuge der Klasse D bis 7.500 kg zGM, jedoch ohne Fahrgäste' },
  { k: '172', t: 'Klasse C auch gültig für Kraftfahrzeuge der Klasse D', d: 'Klasse C, auch gültig für Kraftfahrzeuge der Klasse D, jedoch ohne Fahrgäste' },
  { k: '173', t: '(Entfallen) Klasse C1 auch für Klasse D', d: 'Klasse C1, auch gültig für Kraftfahrzeuge der Klasse D bis 7.500 kg zGM (Entfallen)', o: true },
  { k: '174', t: 'Klasse L (gültig auch zum Führen von Zugmaschinen bis 40 km/h)', d: 'Klasse L, gültig auch zum Führen von Zugmaschinen mit einer durch die Bauart bestimmten Höchstgeschwindigkeit von nicht mehr als 40 km/h' },
  { k: '175', t: 'Klasse L (Kfz bis 25 km/h)', d: 'Klasse L, auch gültig zum Führen von Kraftfahrzeugen mit einer durch die Bauart bestimmten Höchstgeschwindigkeit von nicht mehr als 25 km/h' },
  { k: '176', t: '(Entfallen) Klasse L auch für Leichtkrafträder', d: 'Klasse L, auch gültig zum Führen von Krafträdern mit Hubraum bis 125 cm³ und max 11 kW (Entfallen)', o: true },
  { k: '177', t: '(Entfallen) Klasse L auch für Krafträder', d: 'Klasse L, auch gültig zum Führen von Krafträdern ohne Leistungsbeschränkung (Entfallen)', o: true },
  { k: '178', t: 'Klasse D/D1 (Einschränkung Fahrten)', d: 'Klasse D oder D1, nur für Fahrten im Linienverkehr' },
  { k: '179', t: 'Klasse D1 (Einschränkung Fahrten)', d: 'Klasse D1, nur für Fahrten im Linienverkehr' },
  { k: '180', t: '(Entfallen) Klasse T nur für Klasse S (alt)', d: 'Klasse T, jedoch nur gültig für Klasse S (alt) (Entfallen)', o: true },
  { k: '181', t: 'Klasse T (nur Klasse S alt)', d: 'Klasse T, nur gültig für Kraftfahrzeuge der Klasse S (alt)' },
  { k: '182', t: 'Klasse AM (Erweiterung alter Klasse M)', d: 'Klasse AM, auch für Fahrzeuge der bisherigen Klasse M (dreirädrige Leichtkraftfahrzeuge)' },
  { k: '183', t: '(Entfallen) Klasse AM (dreirädrig)', d: 'Klasse AM, jedoch nur gültig für dreirädrige Leichtkraftfahrzeuge (Entfallen)', o: true },
  { k: '184', t: '(Entfallen) Klasse AM (vierrädrig)', d: 'Klasse AM, jedoch nur gültig für vierrädrige Leichtkraftfahrzeuge (Entfallen)', o: true },
  { k: '185', t: '(Entfallen) Klasse C auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse C, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '186', t: '(Entfallen) Klasse B auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse B, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '187', t: '(Entfallen) Klasse C1 auch für Klasse D1 (max. 8 Fahrgäste)', d: 'Klasse C1, auch gültig für Klasse D1, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '188', t: '(Entfallen) Klasse C auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse C, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '189', t: '(Entfallen) Klasse B auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse B, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '190', t: '(Entfallen) Klasse C1 auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse C1, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '191', t: '(Entfallen) Klasse C auch für Klasse D (max. 8 Fahrgäste)', d: 'Klasse C, auch gültig für Klasse D, jedoch beschränkt auf Fahrten ohne Fahrgäste oder max. 8 Fahrgäste (Entfallen)', o: true },
  { k: '192', t: '(Entfallen) Klasse B (Gespanne bis 4.250 kg)', d: 'Berechtigt abweichend zum Führen von Fahrzeugen Klasse B mit Anhänger > 750 kg zGM, zGM der Kombination bis 4.250 kg (Vorläufer B96 - Entfallen)', o: true },
  { k: '193', t: '(Entfallen) Klasse B (Gespanne)', d: 'Entfallen', o: true },
  { k: '194', t: '(Entfallen) Klasse B (Carsharing)', d: 'Entfallen', o: true },
  { k: '195', t: 'Klasse AM (Auflage im Inland)', d: 'Auflage zu der Klasse AM: Bis zur Vollendung des 16. LJ nur im Inland.' },
  { k: '196', t: 'Klasse B196', d: 'Im Inland Krafträder (auch mit Beiwagen) mit einem Hubraum von bis zu 125 cm³, eine Motorleistung von nicht mehr als 11 kW, bei denen das Verhältnis der Leistung zum Gewicht 0,1 kW/kg nicht übersteigt' },
  { k: '197', t: 'Prüfung auf Automatik, Schaltkompetenz nachgewiesen', d: 'Die Prüfung wurde auf einem Kraftfahrzeug mit Automatikgetriebe abgelegt und eine praktische Ausbildung zum Führen von Fahrzeugen der Klasse B mit Schaltgetriebe wurde absolviert (§ 17a FeV)' }
];

// Hilfsfunktion: findet Schlüsselzahlen auch bei weggelassener führender Null (z. B. 1.01 oder 1.1 -> 01.01)
const normalizeKeySegment = (seg) => {
  if (!seg) return '';
  const stripped = seg.replace(/^0+/, '');
  return stripped === '' ? '0' : stripped;
};

const matchesFevKey = (keyCode, rawQuery) => {
  const q = rawQuery.trim();
  if (!q) return false;
  if (keyCode.startsWith(q)) return true;
  const kParts = keyCode.split('.');
  const qParts = q.split('.');
  if (qParts.length === 1) {
    return normalizeKeySegment(kParts[0]).startsWith(normalizeKeySegment(qParts[0]));
  }
  if (kParts.length < 2) return false;
  return (
    normalizeKeySegment(kParts[0]) === normalizeKeySegment(qParts[0]) &&
    (kParts[1].startsWith(qParts[1]) || normalizeKeySegment(kParts[1]).startsWith(normalizeKeySegment(qParts[1])))
  );
};

export {
  USED_APP_TBNRS,
  normalizeTatbestaendeList,
  isTatbestaendeLoaded,
  isTatbestaendeAuszugLoaded,
  loadTatbestaendeAuszug,
  loadTatbestaende,
  useTatbestaende,
  lookupTbnr,
  ThemeContext,
  DateTimeContext,
  darkThemeCSS,
  PrintStyles,
  useDateTime,
  LashingStrapIcon,
  ConstructionConeIcon,
  SpiritLevelIcon,
  BtmIcon,
  EscooterIcon,
  AlkDrogenDriveIcon,
  HuPlaketteIcon,
  JugendschutzIcon,
  CannabisLeafIcon,
  SeatBeltHelmetIcon,
  LicensePlateIcon,
  CarTransporterIcon,
  TireIcon,
  TaxiIcon,
  WaffgIcon,
  AccidentIcon,
  NoSmokingIcon,
  ConfiscationIcon,
  BloodSampleIcon,
  LasiKnowledgeIcon,
  EbikeIcon,
  SozialIcon,
  Adr1000Icon,
  HeaderLogo,
  HeaderBackButton,
  AppVersionFooter,
  FormulaFraction,
  CalculationToggle,
  InputWithIcon,
  BkatRow,
  BkatInlineBox,
  LazyModuleLoader,
  KNOWLEDGE_TOPICS,
  FEV_CLASSES,
  FEV_KEYS,
  normalizeKeySegment,
  matchesFevKey
};
