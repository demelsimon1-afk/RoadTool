import { useState, useEffect } from 'react';

// Dynamischer Lazy-Chunk für src/Tatbestaende.json (wird erst bei Bedarf geladen)
const importTatbestaendeChunk = () => import('../Tatbestaende.json');

// --- ZENTRALER BKAT-LAZY-LOADER & CACHE (SPART DATENVOLUMEN BEIM APP-START) ---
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

export const isTatbestaendeLoaded = () => tatbestaendeLoadStatus === 'loaded';
const getTatbestaendeMap = () => tatbestaendeMapCache;

/**
 * Lädt Tatbestaende.json genau einmal bei echtem Bedarf und speichert sie im RAM-Cache.
 */
export const loadTatbestaende = () => {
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
 * React-Hook für On-Demand-Laden der Tatbestaende.json.
 * Stößt den Download nur an, wenn `shouldLoad === true` ist, und aktualisiert
 * die Komponente automatisch, sobald die Daten im Cache vorliegen.
 */
export const useTatbestaende = (shouldLoad = false) => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick((t) => t + 1);
    tatbestaendeListeners.add(handleUpdate);
    return () => {
      tatbestaendeListeners.delete(handleUpdate);
    };
  }, []);

  useEffect(() => {
    if (shouldLoad && (tatbestaendeLoadStatus === 'idle' || tatbestaendeLoadStatus === 'error')) {
      loadTatbestaende();
    }
  }, [shouldLoad]);

  return {
    list: tatbestaendeListCache,
    isLoading: tatbestaendeLoadStatus === 'loading',
    isLoaded: tatbestaendeLoadStatus === 'loaded',
    version: tatbestaendeVersion
  };
};

/**
 * Liest Bußgeld und Punkte zu einer 6-stelligen BKat-TBNR dynamisch aus Tatbestaende.json aus.
 * Nicht-BKat-Einträge (z. B. Sozialvorschriften, Straftaten, Anzeige-Codes) behalten ihre Fallback-Werte.
 */
export const lookupTbnr = (tbnr, options = {}) => {
  const {
    fallbackCost = '—',
    fallbackPoints = '',
    zeroPointsLabel = '',
    pointsSuffix = ''
  } = options;

  const cleanTbnr = String(tbnr ?? '').trim();
  const isStandardBkat = /^\d{6}$/.test(cleanTbnr) && cleanTbnr !== '000000';
  const map = getTatbestaendeMap();
  const entry = isStandardBkat ? map.get(cleanTbnr) : null;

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
