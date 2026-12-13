import React, { useState, useEffect } from 'react';
import { CheckCircle, Info, Clock, ChevronDown, ChevronUp, Gavel, X, RotateCw, List, Scale as ScaleLaw, Home, Search } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { useTatbestaende } from '../shared/bkatLoader';
import { HeaderLogo, HeaderBackButton, AppVersionFooter } from '../shared/ui';

function BkatModule({ onBack, deepLink, isActive = true }) {
  const dateTime = useDateTime();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUnfall, setFilterUnfall] = useState(false);
  const [copiedTbnr, setCopiedTbnr] = useState(null);
  const [expandedLaw, setExpandedLaw] = useState(null);
  const [expandedPara, setExpandedPara] = useState(null);

  // Lädt Tatbestaende.json erst dann nach, wenn der BKat-Tab tatsächlich geöffnet wird
  const { list: loadedTatbestaende, isLoading: isBkatLoading } = useTatbestaende(isActive);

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
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 sticky top-[76px] z-10">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="TBNR, Stichwort oder § suchen..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none placeholder:text-slate-400 text-slate-800 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="absolute right-3 top-2.5 p-1 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-500 transition-colors"
                title="Suche löschen"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter-Checkbox: mit Unfall */}
          <div className="mt-2.5">
            <label
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer select-none transition-all ${
                filterUnfall
                  ? 'bg-red-50 border-red-400 text-red-800 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <input
                type="checkbox"
                checked={filterUnfall}
                onChange={(e) => setFilterUnfall(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500 cursor-pointer shrink-0"
              />
              <span className="truncate">mit Unfall</span>
            </label>
          </div>
          
          {/* Quick Filter / Info Bar */}
          <div className="flex items-center justify-between mt-2 px-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>
              {isBkatLoading
                ? 'Lade Tatbestandskatalog...'
                : filterUnfall
                ? `Filter aktiv: ${checkboxFilteredData.length.toLocaleString('de-DE')} / ${data.length.toLocaleString('de-DE')}`
                : `Datenbestand: ${data.length.toLocaleString('de-DE')} Einträge`}
            </span>
            {searchQuery.trim() !== '' && (
              <span className="text-orange-600">
                {filteredResults.length} {filteredResults.length === 1 ? 'Treffer' : 'Treffer'}
              </span>
            )}
          </div>
        </div>

        {isBkatLoading && (
          <div className="bg-white border border-orange-200 p-4 rounded-2xl shadow-sm flex items-center justify-center gap-2.5 text-xs font-bold text-orange-700 animate-in fade-in">
            <RotateCw className="w-4 h-4 animate-spin shrink-0" />
            <span>Tatbestände werden bei Bedarf nachgeladen...</span>
          </div>
        )}

        {/* Hinweis zur Verfolgungsverjährung (§ 26 Abs. 3 StVG seit 01.07.2026) */}
        <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl flex items-start gap-2.5 shadow-sm text-xs text-amber-900">
          <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="leading-snug">
            <strong className="text-amber-800 uppercase text-[10px] tracking-wide block mb-0.5">Verfolgungsverjährung (§ 26 Abs. 3 StVG – neu seit 01.07.2026)</strong>
            Für Verkehrsordnungswidrigkeiten (§ 24 Abs. 1 StVG) gilt einheitlich eine Verjährungsfrist von <strong>6 Monaten</strong> ab Tattag (statt zuvor 3 Monate bis Bußgeldbescheid; absolute Verjährung 2 Jahre nach § 33 Abs. 3 OWiG).
          </div>
        </div>

        {/* Results or Tree View Area */}
        <div className="space-y-2.5 pt-1">
          {!searchQuery.trim() ? (
            <div className="space-y-2">
              <div className="px-2 py-1 flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <List className="w-3.5 h-3.5 text-orange-500" /> Katalog nach Gesetzen & Paragrafen
                </span>
              </div>

              {Object.entries(treeData).map(([lawCode, lawInfo]) => {
                const isLawOpen = expandedLaw === lawCode;
                const sortedParas = Object.keys(lawInfo.paragraphs).sort((a, b) => Number(a) - Number(b));

                return (
                  <div key={lawCode} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all">
                    {/* Level 1: Gesetz */}
                    <button
                      onClick={() => {
                        setExpandedLaw(isLawOpen ? null : lawCode);
                        setExpandedPara(null);
                      }}
                      className={`w-full p-3.5 text-left flex items-center justify-between transition-colors ${isLawOpen ? 'bg-orange-50/70 border-b border-orange-100' : 'hover:bg-slate-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl font-mono font-black text-sm flex items-center justify-center shadow-sm transition-colors ${isLawOpen ? 'bg-orange-600 text-white' : 'bg-slate-800 text-white'}`}>
                          {lawCode}
                        </div>
                        <div>
                          <div className="font-black text-slate-800 text-sm flex items-center gap-2">
                            <span>{lawInfo.short}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 font-medium">{lawInfo.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          {lawInfo.totalCount}
                        </span>
                        {isLawOpen ? <ChevronUp className="w-5 h-5 text-orange-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                      </div>
                    </button>

                    {/* Level 2: Paragrafen */}
                    {isLawOpen && (
                      <div className="p-2 bg-slate-50/60 space-y-1.5 animate-in fade-in duration-150">
                        {sortedParas.length === 0 ? (
                          <div className="text-center py-4 text-xs text-slate-400 italic">
                            {filterUnfall
                              ? 'Keine Tatbestände mit dem gewählten Filter in diesem Gesetz.'
                              : 'Keine Tatbestände für dieses Gesetz geladen.'}
                          </div>
                        ) : (
                          sortedParas.map(paraNum => {
                            const paraKey = `${lawCode}-${paraNum}`;
                            const isParaOpen = expandedPara === paraKey;
                            const items = lawInfo.paragraphs[paraNum];
                            const paraTitle = PARAGRAPH_TITLES[lawCode]?.[paraNum];

                            return (
                              <div key={paraKey} className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm">
                                <button
                                  onClick={() => setExpandedPara(isParaOpen ? null : paraKey)}
                                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${isParaOpen ? 'bg-slate-800 text-white' : 'hover:bg-slate-50 text-slate-700'}`}
                                >
                                  <div className="flex items-baseline gap-2 min-w-0 flex-1">
                                    <span className="font-bold text-xs sm:text-sm leading-snug">
                                      {paraNum === '0'
                                        ? 'Allgemein / Sonstige (§ 00)'
                                        : paraTitle
                                          ? `§ ${paraNum} ${paraTitle}`
                                          : `§ ${paraNum} ${lawInfo.short}`}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isParaOpen ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
                                      {items.length} {items.length === 1 ? 'Eintrag' : 'Einträge'}
                                    </span>
                                    {isParaOpen ? <ChevronUp className="w-4 h-4 text-orange-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                                  </div>
                                </button>

                                {/* Level 3: Tatbestände zum Paragrafen */}
                                {isParaOpen && (
                                  <div className="p-2 bg-slate-100/70 space-y-2 border-t border-slate-200">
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
          ) : filteredResults.length > 0 ? (
            filteredResults.map((item, idx) => renderTbnrCard(item, idx))
          ) : (
            <div className="text-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-500 text-sm font-medium">
              Keine Tatbestände für <strong className="text-slate-800">"{searchQuery}"</strong>
              {filterUnfall && (
                <span> mit Filter (Unfall)</span>
              )}{' '}
              gefunden.
            </div>
          )}
        </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}
export default BkatModule;
