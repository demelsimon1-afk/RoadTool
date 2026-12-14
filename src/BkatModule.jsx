import React, { useState, useEffect } from 'react';
import {
  CheckCircle, Clock, ChevronDown, ChevronUp, Gavel, X, RotateCw, Scale as ScaleLaw, Home, Search
} from 'lucide-react';
import {
  useDateTime, useTatbestaende, HeaderLogo, HeaderBackButton, AppVersionFooter
} from './shared.jsx';

export default function BkatModule({ onBack, deepLink, isActive = true }) {
  const dateTime = useDateTime();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUnfall, setFilterUnfall] = useState(false);
  const [copiedTbnr, setCopiedTbnr] = useState(null);
  const [expandedLaw, setExpandedLaw] = useState(null);
  const [expandedPara, setExpandedPara] = useState(null);

  // Lädt den GESAMTEN BKat (Tatbestaende.json) erst dann nach, wenn der BKat-Tab tatsächlich geöffnet wird
  const { list: loadedTatbestaende, isLoading: isBkatLoading } = useTatbestaende(isActive, 'full');

  // Reagiert auf Direktsprünge aus der globalen Startseiten-Suche
  useEffect(() => {
    if (deepLink && typeof deepLink.query === 'string') {
      setSearchQuery(deepLink.query);
    }
  }, [deepLink]);

  const data = React.useMemo(() => {
    const normalized = [...loadedTatbestaende];

    // Manuell hinterlegte Tatbestände (werden ergänzt, falls sie aus der externen Datei nicht geladen wurden)
    const MANUAL_TBNRS = [
      {
        tbnr: '123000',
        text: 'Sie hängten sich an ein fahrendes Fahrzeug.',
        bussgeld: '5 €',
        punkte: '0',
        fv: '',
        paragraf: '§ 23 Abs. 3, § 49 StVO; § 24 Abs. 1, 3 Nr. 5 StVG; -- BKat'
      }
    ];

    const existingTbnrs = new Set(normalized.map(item => item.tbnr));
    MANUAL_TBNRS.forEach(manualItem => {
      if (!existingTbnrs.has(manualItem.tbnr)) {
        normalized.push(manualItem);
      }
    });

    return normalized;
  }, [loadedTatbestaende]);

  const LAW_DEFINITIONS = {
    '1': { short: 'StVO', name: 'Straßenverkehrs-Ordnung' },
    '2': { short: 'FeV', name: 'Fahrerlaubnis-Verordnung' },
    '3': { short: 'StVZO', name: 'Straßenverkehrs-Zulassungs-Ordnung' },
    '4': { short: 'StVG', name: 'Straßenverkehrsgesetz' },
    '5': { short: 'Ferienreise-VO / GGVSEB', name: 'Ferienreise-VO / Gefahrgut' },
    '6': { short: 'eKFV', name: 'Elektrokleinstfahrzeuge-Verordnung' },
    '8': { short: 'FZV', name: 'Fahrzeug-Zulassungsverordnung' }
  };

  // Paragrafen-Bezeichnungen gemäß Vorgabe (Screenshots)
  const PARAGRAPH_TITLES = {
    '1': {
      '1': 'Grundregeln',
      '2': 'Straßenbenutzung durch Fahrzeuge',
      '3': 'Geschwindigkeit',
      '4': 'Abstand',
      '5': 'Überholen',
      '6': 'Vorbeifahren',
      '7': 'Fahrstreifenbenutzung',
      '8': 'Vorfahrt',
      '9': 'Abbiegen, Wenden, Rückwärtsfahren',
      '10': 'Einfahren und Anfahren',
      '11': 'Besondere Verkehrslagen',
      '12': 'Halten und Parken',
      '13': 'Parkzeitüberwachung',
      '14': 'Ein-/ Aussteigen',
      '15': 'Liegenbleiben / Abschleppen von Fahrzeugen',
      '16': 'Warnzeichen',
      '17': 'Beleuchtung',
      '18': 'Autobahnen und Kraftfahrstraße',
      '19': 'Bahnübergänge',
      '20': 'Öffentl. Verkehrsmittel und Schulbusse',
      '21': 'Personenbeförderung',
      '22': 'Ladung',
      '23': 'Sonstige Pflichten des Fahrzeugführers',
      '25': 'Fußgänger',
      '26': 'Fußgängerüberwege',
      '27': 'Verbände',
      '28': 'Tiere',
      '29': 'Übermäßige Straßenbenutzung',
      '30': 'Umweltschutz, Sonntagsfahrverbot',
      '31': 'Sport und Spiel',
      '32': 'Verkehrshindernisse',
      '33': 'Verkehrsbeeinträchtigungen',
      '34': 'Unfall',
      '35': 'Sonderrechte',
      '36': 'Zeichen und Weisungen der Polizei',
      '37': 'Wechsellichtzeichen und Dauerlichtzeichen',
      '38': 'Blaues und gelbes Blinklicht',
      '41': 'Vorschriftzeichen',
      '42': 'Richtzeichen',
      '43': 'Verkehrseinrichtungen',
      '45': 'Verkehrszeichen u. Einrichtungen',
      '46': 'Ausnahmegenehmigung',
      '48': 'Verkehrsunterricht'
    },
    '2': {
      '2': 'Eingeschränkte Zulassung',
      '3': 'Einschränkung/Entziehung der Zulassung',
      '4': 'Erlaubnis- und Ausweispflicht',
      '5': 'Sonderbestimmungen Mofa',
      '10': 'Mindestalter KFZ-Führer',
      '23': 'Fahrerlaubnis-Auflagen',
      '25': 'Ausfertigung des Führerscheins',
      '28': 'Sonderbestimmungen für ausländische Fahrerlaubnisse',
      '29': 'Sonderbestimmungen für ausländische Fahrerlaubnisse',
      '46': 'Entziehung, Beschränkung, Auflagen',
      '47': 'Entziehung, Beschränkung, Auflagen',
      '48': 'Fahrerlaubnis zur Fahrgastbeförderung',
      '74': 'Ausnahmen'
    },
    '3': {
      '17': 'Einschränkung, Entziehung der Zulassung',
      '19': 'Erteilung, Wirksamkeit d. Betriebserlaubnis',
      '29': 'Untersuchung KFZ und Anhänger',
      '30': 'Fahrzeugbeschaffenheit',
      '31': 'Verantwortung für den Betrieb von KFZ',
      '32': 'Abmessungen von Fahrzeugen',
      '33': 'Schleppen von Fahrzeugen',
      '34': 'Achslast und Gesamtgewicht',
      '35': 'Sitze/Rückhaltesysteme',
      '36': 'Bereifung und Lauffläche',
      '37': 'Gleitschutz/Schneeketten',
      '38': 'Lenk-/Sicherungseinrichtungen',
      '40': 'Scheiben und Scheibenwischer',
      '41': 'Bremsen und Unterlegkeile',
      '42': 'Anhängelast hinter KFZ und Leergewicht',
      '43': 'Verbindung von Fahrzeugen',
      '44': 'Stützlast',
      '47': 'Abgas-Untersuchung/-Ableitung',
      '49': 'Geräuschentwicklung/Schalldämpfer/Lichttechnik',
      '50': 'Scheinwerfer für Fern- und Abblendlicht',
      '51': 'Begrenzungs-/Parkleuchten',
      '52': 'Zusatz-/Rückfahrscheinwerfer',
      '53': 'Schluß-/Brems-/Rück-/Warn-leuchten',
      '54': 'Fahrtrichtungsanzeiger',
      '55': 'Einrichtungen für Schallzeichen',
      '56': 'Spiegel und andere Einrichtungen für indirekte Sicht',
      '57': 'Prüfung Fahrtschreiber/Kontrollgeräte',
      '61': 'Halteeinrichtungen für Beifahrer/Fußstützen und Ständer von zweirädrigen KFZ',
      '64': 'Einrichtungen für Schallzeichen',
      '65': 'Bremsen und Unterlegkeile',
      '67': 'Lichttechnik Fahrräder',
      '70': 'Ausnahmen',
      '71': 'Auflagen bei Ausnahmegenehmigungen'
    },
    '4': {
      '24': 'Berauschende Mittel'
    },
    '5': {
      '1': 'Verkehrsverbot',
      '3': 'Begleitpapiere nicht mitgeführt/ausgehändigt',
      '4': 'Erlaubnis- und Ausweispflicht',
      '19': 'GGVSEB: Pflichten des Beförderers',
      '29': 'GGVSEB: Pflichten mehrerer Beteiligter'
    },
    '6': {
      '2': 'Anforderungen an das Inbetriebsetzen',
      '8': 'Personenbeförderung und Anhängerbetrieb',
      '10': 'Zulässige Verkehrsflächen',
      '11': 'Allgemeine Verhaltensregeln'
    },
    '8': {
      '3': 'Notwendigkeit einer Zulassung',
      '4': 'Voraussetzungen für eine Inbetriebsetzung zulassungsfreier Fahrzeuge',
      '5': 'Beschränkung und Untersagung des Betriebs von Fahrzeugen',
      '7': 'Tageszulassung',
      '9': 'Zuteilung von Kennzeichen',
      '10': 'Besondere Kennzeichen',
      '12': 'Ausgestaltung und Anbringung der Kennzeichen',
      '13': 'Zulassungsbescheinigung Teil I',
      '15': 'Mitteilungspflichten bei Änderungen',
      '17': 'Verwertungsnachweis',
      '26': 'Gemeinsame Regelungen für die Zulassung und für Änderungen',
      '28': 'Internetbasierte Tageszulassung',
      '31': 'Zulässigkeit der sofortigen Inbetriebsetzung',
      '32': 'Vorläufiger Zulassungsnachweis',
      '41': 'Prüfungsfahrten, Probefahrten und Überführungsfahrten mit rotem Kennzeichen',
      '42': 'Probefahrten und Überführungsfahrten mit Kurzzeitkennzeichen',
      '43': 'Fahrten zur Teilnahme an Veranstaltungen für Oldtimer',
      '45': 'Fahrten zur dauerhaften Verbringung eines Fahrzeuges in das Ausland',
      '46': 'Vorübergehende Teilnahme am Straßenverkehr in der Bundesrepublik Deutschland',
      '47': 'Kennzeichen und Unterscheidungszeichen',
      '51': 'Maßnahmen und Pflichten bei fehlendem Versicherungsschutz',
      '52': 'Versicherungskennzeichen',
      '53': 'Ausgestaltung und Anbringung des Versicherungskennzeichens',
      '56': 'Versicherungsplakette'
    }
  };

  // Zusätzliche Unfall-TBNRs, deren Text das Wort "Unfall" nicht direkt enthält
  const EXTRA_UNFALL_TBNRS = React.useMemo(() => new Set([
    '101000',
    '101006',
    '101012',
    '101030',
    '101118',
    '101124',
    '101130',
    '101136',
    '101043',
    '103709',
    '114106'
  ]), []);

  // Filterung der aus Tatbestaende.json geladenen Einträge nach der Checkbox "mit Unfall"
  const checkboxFilteredData = React.useMemo(() => {
    if (!filterUnfall) return data;

    return data.filter(item => {
      if (EXTRA_UNFALL_TBNRS.has(String(item.tbnr || '').trim())) return true;
      const text = String(
        item.text ?? item.tatbestand ?? item.wortlaut ?? item.beschreibung ?? item.Text ?? ''
      ).toLowerCase();
      return text.includes('unfall');
    });
  }, [data, filterUnfall, EXTRA_UNFALL_TBNRS]);

  // Gruppierung für die Baumansicht anhand der TBNR (1. Ziffer = Gesetz, 2.+3. Ziffer = Paragraf)
  const treeData = React.useMemo(() => {
    const tree = {};
    Object.keys(LAW_DEFINITIONS).forEach(key => {
      tree[key] = { ...LAW_DEFINITIONS[key], paragraphs: {}, totalCount: 0 };
    });

    checkboxFilteredData.forEach(item => {
      const tbnrStr = item.tbnr;
      if (tbnrStr.length >= 3) {
        const lawCode = tbnrStr.charAt(0);
        // Nur definierte Gesetze anzeigen (Reiter 7 und 9 bleiben ausgeschlossen)
        if (!tree[lawCode]) return;

        const paraRaw = tbnrStr.substring(1, 3);
        const paraNum = parseInt(paraRaw, 10);
        const paraKey = isNaN(paraNum) ? paraRaw : String(paraNum);

        if (!tree[lawCode].paragraphs[paraKey]) {
          tree[lawCode].paragraphs[paraKey] = [];
        }
        tree[lawCode].paragraphs[paraKey].push(item);
        tree[lawCode].totalCount++;
      }
    });

    // Tatbestände innerhalb jedes Paragrafen aufsteigend nach TBNR sortieren (z.B. 123000 ganz oben bei § 23 StVO)
    Object.values(tree).forEach(law => {
      Object.keys(law.paragraphs).forEach(paraKey => {
        law.paragraphs[paraKey].sort((a, b) =>
          a.tbnr.localeCompare(b.tbnr, undefined, { numeric: true })
        );
      });
    });

    return tree;
  }, [checkboxFilteredData]);

  // Intelligente Suche (unterstützt mehrere Suchbegriffe gleichzeitig, z.B. "101 Sachschaden")
  // Alle passenden Tatbestände ohne 50er-Begrenzung anzeigen
  const filteredResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    
    const terms = q.split(/\s+/);
    
    return checkboxFilteredData.filter(item => {
      const tbnr = String(item.tbnr || '').toLowerCase();
      const text = String(item.text || item.tatbestand || item.wortlaut || '').toLowerCase();
      const paragraf = String(item.paragraf || item.paragraph || '').toLowerCase();
      const bussgeld = String(item.bussgeld || item.betrag || '').toLowerCase();
      
      return terms.every(term => 
        tbnr.includes(term) || 
        text.includes(term) || 
        paragraf.includes(term) ||
        bussgeld.includes(term)
      );
    });
  }, [searchQuery, checkboxFilteredData]);

  const handleCopy = (tbnr) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(tbnr);
      setCopiedTbnr(tbnr);
      setTimeout(() => setCopiedTbnr(null), 2000);
    }
  };

  // Unterstützt alle gängigen Feldnamen für Punkte, Fahrverbot, Bußgeld etc. aus der JSON-Datei
  const renderTbnrCard = (item, idx) => {
    const rawPoints = item.punkte ?? item.points ?? item.pkt ?? item.punkt ?? item.Punkte ?? item.Pkt;
    const hasPoints = rawPoints !== undefined && rawPoints !== null && String(rawPoints).trim() !== '' && String(rawPoints).trim() !== '0' && String(rawPoints).trim() !== '-' && String(rawPoints).trim() !== '0 Pkt' && String(rawPoints).trim() !== '0 Pkt.';
    const pointsLabel = hasPoints ? (String(rawPoints).toLowerCase().includes('pkt') || String(rawPoints).toLowerCase().includes('punkt') ? String(rawPoints) : `${rawPoints} Pkt.`) : null;

    const rawFv = item.fv ?? item.fahrverbot ?? item.ban ?? item.FV ?? item.Fahrverbot;
    const hasFv = rawFv !== undefined && rawFv !== null && String(rawFv).trim() !== '' && String(rawFv).trim() !== '0' && String(rawFv).trim() !== '-' && String(rawFv).trim() !== 'kein';
    const fvLabel = hasFv ? (String(rawFv).toLowerCase().includes('monat') || String(rawFv).toLowerCase().includes('m') ? String(rawFv) : `${rawFv} Mon. FV`) : null;

    const rawFap = item.fap ?? item.FaP ?? item.probezeit;
    const hasFap = rawFap !== undefined && rawFap !== null && String(rawFap).trim() !== '' && String(rawFap).trim() !== '-' && String(rawFap).trim() !== '0';

    const bussgeldVal = item.bussgeld ?? item.betrag ?? item.cost ?? item.Bussgeld ?? item.geld;
    const textVal = item.text ?? item.tatbestand ?? item.wortlaut ?? item.beschreibung ?? item.Text;
    const paragrafVal = item.paragraf ?? item.paragraph ?? item.norm ?? item.Paragraf;

    return (
      <div 
        key={item.tbnr + '-' + idx} 
        className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:border-orange-300 transition-all flex flex-col gap-2.5 animate-in fade-in duration-150"
      >
        {/* Top Row: TBNR & Bussgeld / Punkte / FV */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(item.tbnr)}
              className="group relative flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 active:scale-95 text-white font-mono font-black text-sm px-3 py-1 rounded-lg shadow-sm transition-all cursor-pointer"
              title="Tippen zum Kopieren der TBNR"
            >
              <span>{item.tbnr}</span>
              {copiedTbnr === item.tbnr && (
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 animate-in zoom-in" />
              )}
            </button>
            {copiedTbnr === item.tbnr && (
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide animate-in fade-in">
                Kopiert!
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {hasFap && (
              <div className="bg-sky-50 border border-sky-200 text-sky-800 font-black text-xs px-2 py-1 rounded-lg shadow-sm shrink-0">
                FaP: {rawFap}
              </div>
            )}
            {fvLabel && (
              <div className="bg-purple-50 border border-purple-200 text-purple-700 font-black text-xs px-2.5 py-1 rounded-lg shadow-sm shrink-0">
                {fvLabel}
              </div>
            )}
            {pointsLabel && (
              <div className="bg-amber-50 border border-amber-300 text-amber-800 font-black text-xs px-2.5 py-1 rounded-lg shadow-sm shrink-0 flex items-center gap-1">
                <span>{pointsLabel}</span>
              </div>
            )}
            {bussgeldVal && (
              <div className="bg-red-50 border border-red-200 text-red-700 font-black text-base px-3 py-0.5 rounded-lg shadow-sm shrink-0">
                {String(bussgeldVal).includes('€') ? bussgeldVal : `${bussgeldVal} €`}
              </div>
            )}
          </div>
        </div>

        {/* Middle Row: Tatbestandstext */}
        <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
          {textVal}
        </p>

        {/* Bottom Row: Paragraf */}
        {paragrafVal && (
          <div className="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100 flex items-center gap-2 mt-0.5">
            <ScaleLaw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[10px] font-mono text-slate-500 leading-tight">
              {paragrafVal}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-orange-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-orange-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate">
              <Gavel className="w-5 h-5 shrink-0" /> <span className="truncate">Bußgeldkatalog</span>
            </h1>
            <p className="text-orange-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5">
              <Clock className="w-3 h-3 shrink-0" /> {dateTime}
            </p>
          </div>
        </div>
        <HeaderLogo />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-2 space-y-2 pb-24 no-print">
        {/* Sticky Search Bar */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 sticky top-[76px] z-10 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="TBNR, Stichwort oder § suchen..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 p-1 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-500 transition-colors"
                title="Suche leeren"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filterUnfall}
                onChange={(e) => setFilterUnfall(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span className="text-xs font-bold text-slate-700">Nur Tatbestände mit Unfall</span>
            </label>
            <span className="text-[10px] font-mono font-bold text-slate-400">
              {isBkatLoading
                ? 'Lädt...'
                : searchQuery.trim()
                ? `${filteredResults.length} Treffer`
                : `${checkboxFilteredData.length.toLocaleString('de-DE')} Einträge`}
            </span>
          </div>
        </div>

        {/* Ladeanzeige beim On-Demand-Laden des vollständigen BKat */}
        {isBkatLoading && data.length <= 1 ? (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center flex flex-col items-center gap-3">
            <RotateCw className="w-7 h-7 text-orange-500 animate-spin" />
            <div className="text-sm font-bold text-slate-700">Vollständiger Bußgeldkatalog wird geladen...</div>
            <div className="text-xs text-slate-400">Tatbestaende.json wird erst beim Öffnen dieses Moduls geladen.</div>
          </div>
        ) : searchQuery.trim() ? (
          /* Suchergebnisse */
          <div className="space-y-2.5">
            {filteredResults.length > 0 ? (
              filteredResults.map((item, idx) => renderTbnrCard(item, idx))
            ) : (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center text-sm text-slate-500">
                Keine passenden Tatbestände für „{searchQuery}“ gefunden.
              </div>
            )}
          </div>
        ) : (
          /* Baumansicht nach Gesetzen & Paragrafen */
          <div className="space-y-2">
            {Object.entries(treeData).map(([lawCode, law]) => {
              const isLawOpen = expandedLaw === lawCode;
              const sortedParaKeys = Object.keys(law.paragraphs).sort((a, b) => Number(a) - Number(b));

              return (
                <div key={lawCode} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedLaw(isLawOpen ? null : lawCode);
                      setExpandedPara(null);
                    }}
                    className={`w-full p-3.5 text-left flex items-center justify-between gap-3 transition-colors ${
                      isLawOpen ? 'bg-orange-50 border-b border-orange-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-orange-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                        {lawCode}xx
                      </span>
                      <div className="min-w-0">
                        <div className="font-black text-slate-800 text-sm truncate">{law.short}</div>
                        <div className="text-[11px] text-slate-500 truncate">{law.name}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {law.totalCount}
                      </span>
                      {isLawOpen ? (
                        <ChevronUp className="w-4 h-4 text-orange-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isLawOpen && (
                    <div className="p-2 space-y-1.5 bg-slate-50/70">
                      {sortedParaKeys.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-400">
                          Keine Einträge in diesem Gesetz{filterUnfall ? ' mit Unfall' : ''}.
                        </div>
                      ) : (
                        sortedParaKeys.map((paraKey) => {
                          const paraUid = `${lawCode}-${paraKey}`;
                          const isParaOpen = expandedPara === paraUid;
                          const items = law.paragraphs[paraKey];
                          const paraTitle = PARAGRAPH_TITLES[lawCode]?.[paraKey] || `§ ${paraKey} ${law.short}`;

                          return (
                            <div key={paraUid} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                              <button
                                type="button"
                                onClick={() => setExpandedPara(isParaOpen ? null : paraUid)}
                                className={`w-full px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                                  isParaOpen ? 'bg-slate-100 border-b border-slate-200' : 'hover:bg-slate-50'
                                }`}
                              >
                                <div className="min-w-0 flex items-center gap-2">
                                  <span className="text-xs font-mono font-black text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md shrink-0">
                                    § {paraKey}
                                  </span>
                                  <span className="text-xs font-bold text-slate-700 truncate">
                                    {paraTitle}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <span className="text-[10px] font-mono text-slate-400">{items.length}</span>
                                  {isParaOpen ? (
                                    <ChevronUp className="w-4 h-4 text-slate-600" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-slate-400" />
                                  )}
                                </div>
                              </button>

                              {isParaOpen && (
                                <div className="p-2 space-y-2 bg-slate-50">
                                  {items.map((item, idx) => renderTbnrCard(item, idx))}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AppVersionFooter />
    </div>
  );
}
