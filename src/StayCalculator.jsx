import React, { useState } from 'react';
import {
  Globe, Clock, Search, X, Calendar, AlertTriangle,
  Briefcase, CheckCircle, Scale as ScaleLaw, Gavel, Info, RotateCcw
} from 'lucide-react';

// --- STAY CALCULATOR (AUFENTHALTSRECHNER NACH VO (EU) 2018/1806 & BESCHV) ---
const EU_VISA_COUNTRIES = [
  // EU / EWR / Schweiz (Freizügigkeit)
  { name: 'Belgien', status: 'eu' },
  { name: 'Bulgarien', status: 'eu' },
  { name: 'Dänemark', status: 'eu' },
  { name: 'Deutschland', status: 'eu' },
  { name: 'Estland', status: 'eu' },
  { name: 'Finnland', status: 'eu' },
  { name: 'Frankreich', status: 'eu' },
  { name: 'Griechenland', status: 'eu' },
  { name: 'Irland', status: 'eu' },
  { name: 'Island (EWR)', status: 'eu' },
  { name: 'Italien', status: 'eu' },
  { name: 'Kroatien', status: 'eu' },
  { name: 'Lettland', status: 'eu' },
  { name: 'Liechtenstein (EWR)', status: 'eu' },
  { name: 'Litauen', status: 'eu' },
  { name: 'Luxemburg', status: 'eu' },
  { name: 'Malta', status: 'eu' },
  { name: 'Niederlande', status: 'eu' },
  { name: 'Norwegen (EWR)', status: 'eu' },
  { name: 'Österreich', status: 'eu' },
  { name: 'Polen', status: 'eu' },
  { name: 'Portugal', status: 'eu' },
  { name: 'Rumänien', status: 'eu' },
  { name: 'Schweden', status: 'eu' },
  { name: 'Schweiz (Freizügigkeitsabkommen)', status: 'eu' },
  { name: 'Slowakei', status: 'eu' },
  { name: 'Slowenien', status: 'eu' },
  { name: 'Spanien', status: 'eu' },
  { name: 'Tschechien', status: 'eu' },
  { name: 'Ungarn', status: 'eu' },
  { name: 'Zypern', status: 'eu' },

  // Anhang II VO (EU) 2018/1806 – Positivstaaten (visumfrei bis 90/180 Tage)
  { name: 'Albanien', status: 'visa_free', biometricRequired: true },
  { name: 'Andorra', status: 'visa_free', priv41: 2 },
  { name: 'Antigua und Barbuda', status: 'visa_free' },
  { name: 'Argentinien', status: 'visa_free' },
  { name: 'Australien', status: 'visa_free', priv41: 1 },
  { name: 'Bahamas', status: 'visa_free' },
  { name: 'Barbados', status: 'visa_free' },
  { name: 'Bosnien und Herzegowina', status: 'visa_free', biometricRequired: true },
  { name: 'Brasilien', status: 'visa_free', priv41: 2 },
  { name: 'Brunei Darussalam', status: 'visa_free' },
  { name: 'Chile', status: 'visa_free' },
  { name: 'Costa Rica', status: 'visa_free' },
  { name: 'Dominica', status: 'visa_free' },
  { name: 'El Salvador', status: 'visa_free', priv41: 2 },
  { name: 'Georgien', status: 'visa_free', biometricRequired: true, note: 'Normale biometrische Reisepässe visumfrei; Visumfreiheit für georgische Diplomaten- und Dienstpässe ausgesetzt.' },
  { name: 'Grenada', status: 'visa_free' },
  { name: 'Guatemala', status: 'visa_free' },
  { name: 'Heiliger Stuhl (Vatikanstadt)', status: 'visa_free' },
  { name: 'Honduras', status: 'visa_free', priv41: 2 },
  { name: 'Hongkong (SAR China)', status: 'visa_free' },
  { name: 'Israel', status: 'visa_free', priv41: 1 },
  { name: 'Japan', status: 'visa_free', priv41: 1 },
  { name: 'Kanada', status: 'visa_free', priv41: 1 },
  { name: 'Kiribati', status: 'visa_free' },
  { name: 'Kolumbien', status: 'visa_free' },
  { name: 'Kosovo', status: 'visa_free', biometricRequired: true, note: 'Visumfreiheit seit 01.01.2024 nur mit biometrischem Reisepass.' },
  { name: 'Macau (SAR China)', status: 'visa_free' },
  { name: 'Malaysia', status: 'visa_free' },
  { name: 'Marshallinseln', status: 'visa_free' },
  { name: 'Mauritius', status: 'visa_free' },
  { name: 'Mexiko', status: 'visa_free' },
  { name: 'Mikronesien', status: 'visa_free' },
  { name: 'Moldau (Republik)', status: 'visa_free', biometricRequired: true },
  { name: 'Monaco', status: 'visa_free', priv41: 2 },
  { name: 'Montenegro', status: 'visa_free', biometricRequired: true },
  { name: 'Neuseeland', status: 'visa_free', priv41: 1 },
  { name: 'Nicaragua', status: 'visa_free' },
  { name: 'Nordmazedonien', status: 'visa_free', biometricRequired: true },
  { name: 'Palau', status: 'visa_free' },
  { name: 'Panama', status: 'visa_free' },
  { name: 'Paraguay', status: 'visa_free' },
  { name: 'Peru', status: 'visa_free' },
  { name: 'Republik Korea (Südkorea)', status: 'visa_free', priv41: 1 },
  { name: 'Salomonen', status: 'visa_free' },
  { name: 'Samoa', status: 'visa_free' },
  { name: 'San Marino', status: 'visa_free', priv41: 2 },
  { name: 'Serbien', status: 'visa_free', biometricRequired: true },
  { name: 'Seychellen', status: 'visa_free' },
  { name: 'Singapur', status: 'visa_free' },
  { name: 'St. Kitts und Nevis', status: 'visa_free' },
  { name: 'St. Lucia', status: 'visa_free' },
  { name: 'St. Vincent und die Grenadinen', status: 'visa_free' },
  { name: 'Taiwan', status: 'visa_free', note: 'Nur mit Reisepass, der eine Personalausweisnummer enthält.' },
  { name: 'Timor-Leste (Osttimor)', status: 'visa_free' },
  { name: 'Tonga', status: 'visa_free' },
  { name: 'Trinidad und Tobago', status: 'visa_free' },
  { name: 'Tuvalu', status: 'visa_free' },
  { name: 'Ukraine', status: 'visa_free', biometricRequired: true },
  { name: 'Uruguay', status: 'visa_free' },
  { name: 'Venezuela', status: 'visa_free' },
  { name: 'Vereinigte Arabische Emirate', status: 'visa_free' },
  { name: 'Vereinigte Staaten von Amerika (USA)', status: 'visa_free', priv41: 1 },
  { name: 'Vereinigtes Königreich (UK)', status: 'visa_free', priv41: 1 },

  // Anhang I VO (EU) 2018/1806 – Negativstaaten (grundsätzlich visumpflichtig)
  { name: 'Afghanistan', status: 'visa_required' },
  { name: 'Ägypten', status: 'visa_required' },
  { name: 'Algerien', status: 'visa_required' },
  { name: 'Angola', status: 'visa_required' },
  { name: 'Äquatorialguinea', status: 'visa_required' },
  { name: 'Armenien', status: 'visa_required' },
  { name: 'Aserbaidschan', status: 'visa_required' },
  { name: 'Äthiopien', status: 'visa_required' },
  { name: 'Bahrain', status: 'visa_required' },
  { name: 'Bangladesch', status: 'visa_required' },
  { name: 'Belarus (Weißrussland)', status: 'visa_required' },
  { name: 'Belize', status: 'visa_required' },
  { name: 'Benin', status: 'visa_required' },
  { name: 'Bhutan', status: 'visa_required' },
  { name: 'Bolivien', status: 'visa_required' },
  { name: 'Botsuana', status: 'visa_required' },
  { name: 'Burkina Faso', status: 'visa_required' },
  { name: 'Burundi', status: 'visa_required' },
  { name: 'China (Volksrepublik)', status: 'visa_required' },
  { name: 'Côte d’Ivoire (Elfenbeinküste)', status: 'visa_required' },
  { name: 'Dominikanische Republik', status: 'visa_required' },
  { name: 'Dschibuti', status: 'visa_required' },
  { name: 'Ecuador', status: 'visa_required' },
  { name: 'Eritrea', status: 'visa_required' },
  { name: 'Eswatini', status: 'visa_required' },
  { name: 'Fidschi', status: 'visa_required' },
  { name: 'Gabun', status: 'visa_required' },
  { name: 'Gambia', status: 'visa_required' },
  { name: 'Ghana', status: 'visa_required' },
  { name: 'Guinea', status: 'visa_required' },
  { name: 'Guinea-Bissau', status: 'visa_required' },
  { name: 'Guyana', status: 'visa_required' },
  { name: 'Haiti', status: 'visa_required' },
  { name: 'Indien', status: 'visa_required' },
  { name: 'Indonesien', status: 'visa_required' },
  { name: 'Irak', status: 'visa_required' },
  { name: 'Iran', status: 'visa_required' },
  { name: 'Jamaika', status: 'visa_required' },
  { name: 'Jemen', status: 'visa_required' },
  { name: 'Jordanien', status: 'visa_required' },
  { name: 'Kambodscha', status: 'visa_required' },
  { name: 'Kamerun', status: 'visa_required' },
  { name: 'Kap Verde', status: 'visa_required' },
  { name: 'Kasachstan', status: 'visa_required' },
  { name: 'Katar', status: 'visa_required' },
  { name: 'Kenia', status: 'visa_required' },
  { name: 'Kirgisistan', status: 'visa_required' },
  { name: 'Komoren', status: 'visa_required' },
  { name: 'Kongo (Demokratische Republik)', status: 'visa_required' },
  { name: 'Kongo (Republik)', status: 'visa_required' },
  { name: 'Korea (Demokratische Volksrepublik / Nordkorea)', status: 'visa_required' },
  { name: 'Kuba', status: 'visa_required' },
  { name: 'Kuwait', status: 'visa_required' },
  { name: 'Laos', status: 'visa_required' },
  { name: 'Lesotho', status: 'visa_required' },
  { name: 'Libanon', status: 'visa_required' },
  { name: 'Liberia', status: 'visa_required' },
  { name: 'Libyen', status: 'visa_required' },
  { name: 'Madagaskar', status: 'visa_required' },
  { name: 'Malawi', status: 'visa_required' },
  { name: 'Malediven', status: 'visa_required' },
  { name: 'Mali', status: 'visa_required' },
  { name: 'Marokko', status: 'visa_required' },
  { name: 'Mauretanien', status: 'visa_required' },
  { name: 'Mongolei', status: 'visa_required' },
  { name: 'Mosambik', status: 'visa_required' },
  { name: 'Myanmar', status: 'visa_required' },
  { name: 'Namibia', status: 'visa_required' },
  { name: 'Nauru', status: 'visa_required' },
  { name: 'Nepal', status: 'visa_required' },
  { name: 'Niger', status: 'visa_required' },
  { name: 'Nigeria', status: 'visa_required' },
  { name: 'Oman', status: 'visa_required' },
  { name: 'Pakistan', status: 'visa_required' },
  { name: 'Palästinensische Gebiete', status: 'visa_required' },
  { name: 'Papua-Neuguinea', status: 'visa_required' },
  { name: 'Philippinen', status: 'visa_required' },
  { name: 'Ruanda', status: 'visa_required' },
  { name: 'Russische Föderation', status: 'visa_required' },
  { name: 'Sambia', status: 'visa_required' },
  { name: 'São Tomé und Príncipe', status: 'visa_required' },
  { name: 'Saudi-Arabien', status: 'visa_required' },
  { name: 'Senegal', status: 'visa_required' },
  { name: 'Sierra Leone', status: 'visa_required' },
  { name: 'Simbabwe', status: 'visa_required' },
  { name: 'Somalia', status: 'visa_required' },
  { name: 'Sri Lanka', status: 'visa_required' },
  { name: 'Südafrika', status: 'visa_required' },
  { name: 'Sudan', status: 'visa_required' },
  { name: 'Südsudan', status: 'visa_required' },
  { name: 'Suriname', status: 'visa_required' },
  { name: 'Syrien', status: 'visa_required' },
  { name: 'Tadschikistan', status: 'visa_required' },
  { name: 'Tansania', status: 'visa_required' },
  { name: 'Thailand', status: 'visa_required' },
  { name: 'Togo', status: 'visa_required' },
  { name: 'Tschad', status: 'visa_required' },
  { name: 'Tunesien', status: 'visa_required' },
  { name: 'Türkei', status: 'visa_required' },
  { name: 'Turkmenistan', status: 'visa_required' },
  { name: 'Uganda', status: 'visa_required' },
  { name: 'Usbekistan', status: 'visa_required' },
  { name: 'Vanuatu', status: 'visa_required', note: 'Visumfreiheit seit 03.02.2025 dauerhaft aufgehoben (Anhang I).' },
  { name: 'Vietnam', status: 'visa_required' },
  { name: 'Zentralafrikanische Republik', status: 'visa_required' }
].sort((a, b) => a.name.localeCompare(b.name, 'de'));

const BESCHV_EXCEPTIONS = [
  {
    id: 'NONE',
    label: 'Keine Ausnahme (reguläre Erwerbstätigkeit)',
    norm: '§ 17 Abs. 1 AufenthV',
    desc: 'Erwerbstätigkeit ist im visumfreien Kurzaufenthalt grundsätzlich nicht gestattet. Es ist ein Visum bzw. Aufenthaltstitel mit Arbeitserlaubnis erforderlich.',
    limitType: 'none'
  },
  {
    id: 'GESCHAEFTSREISE',
    label: 'Geschäftsreisende (§ 16 BeschV)',
    norm: '§ 30 Nr. 1 i. V. m. § 16 BeschV, § 17 Abs. 2 S. 3 AufenthV',
    desc: 'Besprechungen, Verhandlungen, Vertragsabschlüsse oder Überwachung der Vertragsausführung für einen Arbeitgeber im Ausland (bis 90 Tage in 180 Tagen).',
    limitType: '90_180'
  },
  {
    id: 'KRAFTFAHRER_TRANSIT',
    label: 'Berufskraftfahrer – reiner Transit (§ 20 Abs. 1 BeschV)',
    norm: '§ 30 Nr. 1 i. V. m. § 20 Abs. 1 BeschV, § 17 Abs. 2 S. 2 AufenthV',
    desc: 'Grenzüberschreitender Straßenverkehr: reine Durchbeförderung von Gütern/Personen durch Deutschland ohne Fahrzeugwechsel (keine Tätigkeitsfrist nach § 17 Abs. 2 S. 2 AufenthV; Schengen-Aufenthaltsgrenze 90/180 Tage bleibt bestehen).',
    limitType: 'transit'
  },
  {
    id: 'KRAFTFAHRER_INT',
    label: 'Berufskraftfahrer – grenzüberschreitend (§ 20 Abs. 1 BeschV)',
    norm: '§ 30 Nr. 1 i. V. m. § 20 Abs. 1 BeschV, § 17 Abs. 2 S. 3 AufenthV',
    desc: 'Grenzüberschreitender Güter- oder Personenverkehr für einen Arbeitgeber im Ausland (mit Be-/Entladen in DE; bis 90 Tage in 180 Tagen).',
    limitType: '90_180'
  },
  {
    id: 'WERKLIEFERUNG',
    label: 'Werklieferung / Montage / Wartung (§ 19 Abs. 1 BeschV)',
    norm: '§ 30 Nr. 3 i. V. m. § 19 Abs. 1 BeschV, § 17 Abs. 2 S. 1 AufenthV',
    desc: 'Aufstellung, Montage, Einweisung, Wartung oder Reparatur von gelieferten Maschinen/Anlagen für den ausländischen Lieferanten (bis 90 Tage in 12 Monaten; vorherige Anzeige bei der BA erforderlich!).',
    limitType: '90_12m',
    extraNote: 'Achtung: Vor Beginn der Tätigkeit ist eine Anzeige bei der Bundesagentur für Arbeit (BA) nach § 19 Abs. 1 BeschV erforderlich.'
  },
  {
    id: 'LEITENDE',
    label: 'Leitende Angestellte / Vorstände (§ 3 BeschV)',
    norm: '§ 30 Nr. 1 i. V. m. § 3 BeschV, § 17 Abs. 2 S. 3 AufenthV',
    desc: 'Geschäftsführer, Vorstände, Prokuristen oder leitende Angestellte mit Generalvollmacht (bis 90 Tage in 180 Tagen).',
    limitType: '90_180'
  },
  {
    id: 'WISSENSCHAFT',
    label: 'Wissenschaftler / Gastdozenten (§ 5 BeschV)',
    norm: '§ 30 Nr. 1 i. V. m. § 5 BeschV, § 17 Abs. 2 S. 3 AufenthV',
    desc: 'Wissenschaftliches Personal von Hochschulen und Forschungseinrichtungen, Gastwissenschaftler oder Lehrkräfte (bis 90 Tage in 180 Tagen).',
    limitType: '90_180'
  },
  {
    id: 'WEITERBILDUNG',
    label: 'Betriebliche Weiterbildung (§ 17 Abs. 2 BeschV)',
    norm: '§ 30 Nr. 2 i. V. m. § 17 Abs. 2 BeschV, § 17 Abs. 2 S. 1 AufenthV',
    desc: 'Betriebliche Weiterbildung im Rahmen von Exportlieferungs- oder Lizenzverträgen (bis 90 Tage in 12 Monaten).',
    limitType: '90_12m'
  },
  {
    id: 'DIENSTLEISTUNG_EU',
    label: 'EU-Dienstleistungserbringung (§ 21 BeschV)',
    norm: '§ 30 Nr. 3 i. V. m. § 21 BeschV, § 17 Abs. 2 S. 1 AufenthV',
    desc: 'Mitarbeiter eines Unternehmens mit Sitz in einem EU-/EWR-Staat zur vorübergehenden Dienstleistungserbringung in DE (bis 90 Tage in 12 Monaten).',
    limitType: '90_12m'
  },
  {
    id: 'KUENSTLER_SPORT',
    label: 'Künstler, Sportler, Vortragende (§ 22 Nr. 1–3 BeschV)',
    norm: '§ 30 Nr. 2 i. V. m. § 22 BeschV, § 17 Abs. 2 S. 1 AufenthV',
    desc: 'Künstlerische Darbietungen, Berufssportler bei Wettkämpfen, Fotomodelle, Vorträge von besonderem wissenschaftlichen/künstlerischen Wert (bis 90 Tage in 12 Monaten).',
    limitType: '90_12m'
  },
  {
    id: 'JOURNALIST_MESSE',
    label: 'Journalisten / Messepersonal / Reiseleiter (§ 22 Nr. 4–5 BeschV)',
    norm: '§ 30 Nr. 2 i. V. m. § 22 BeschV, § 17 Abs. 2 S. 1 AufenthV',
    desc: 'Journalisten/Korrespondenten, ausländisches Messepersonal sowie Urlaubsreiseleiter (bis 90 Tage in 12 Monaten).',
    limitType: '90_12m'
  },
  {
    id: 'BA_ERLAUBNIS',
    label: 'Arbeitserlaubnis der BA (§ 17 Abs. 3 AufenthV)',
    norm: '§ 17 Abs. 3 AufenthV i. V. m. § 15a / § 15d BeschV',
    desc: 'Kurzzeitige Beschäftigung (z. B. Saisonarbeit oder kontingentierte Kurzzeitbeschäftigung), für die eine gültige Arbeitserlaubnis der Bundesagentur für Arbeit vorliegt (bis 90 Tage in 180 Tagen).',
    limitType: '90_180'
  }
];

export default function StayCalculator({ onBack, dateTime = '', HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter }) {
  // dateTime wird direkt als Prop übergeben
  const todayIso = React.useMemo(() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }, []);

  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountryName, setSelectedCountryName] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const [hasBiometricPassport, setHasBiometricPassport] = useState(true);
  // 'none' | 'without_work' | 'with_work'
  const [permitStatus, setPermitStatus] = useState('none');

  // Aufenthaltsdaten: Einreisedatum, Kontrolldatum & beliebige vorherige Aufenthalte
  const [entryDate, setEntryDate] = useState('');
  const [controlDate, setControlDate] = useState(todayIso);
  const [previousStays, setPreviousStays] = useState([]);

  // Erwerbstätigkeit & BeschV-Ausnahmen
  const [isWorking, setIsWorking] = useState(false);
  const [beschvException, setBeschvException] = useState('NONE');

  const selectedCountry = EU_VISA_COUNTRIES.find(c => c.name === selectedCountryName) || null;
  const selectedException = BESCHV_EXCEPTIONS.find(e => e.id === beschvException) || BESCHV_EXCEPTIONS[0];

  const filteredCountries = countrySearch.trim()
    ? EU_VISA_COUNTRIES.filter(c => c.name.toLowerCase().includes(countrySearch.trim().toLowerCase()))
    : EU_VISA_COUNTRIES;

  const addPreviousStay = () => {
    setPreviousStays(prev => [...prev, { id: Date.now() + Math.random(), from: '', to: '' }]);
  };

  const updatePreviousStay = (id, field, value) => {
    setPreviousStays(prev => prev.map(s => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const removePreviousStay = (id) => {
    setPreviousStays(prev => prev.filter(s => s.id !== id));
  };

  const formatDateDE = (isoStr) => {
    if (!isoStr) return '-';
    const parts = isoStr.split('-');
    if (parts.length !== 3) return isoStr;
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  };

  // Exakte Berechnung der Aufenthaltstage im 180-Tage-Fenster rückwärts ab Kontrolldatum
  const stayMetrics = React.useMemo(() => {
    if (!entryDate || !controlDate) return null;

    const parseUTC = (iso) => {
      const [y, m, d] = iso.split('-').map(Number);
      if (!y || !m || !d) return null;
      return Date.UTC(y, m - 1, d);
    };

    const MS_PER_DAY = 86400000;
    const entryMs = parseUTC(entryDate);
    const controlMs = parseUTC(controlDate);

    if (entryMs === null || controlMs === null) return null;
    if (entryMs > controlMs) {
      return { error: 'Das Einreisedatum liegt nach dem Kontrolldatum.' };
    }

    // 180-Tage-Referenzzeitraum: Kontrolldatum minus 179 Tage bis einschl. Kontrolldatum (= 180 Kalendertage)
    const windowStartMs = controlMs - 179 * MS_PER_DAY;
    const windowStartIso = new Date(windowStartMs).toISOString().split('T')[0];

    const currentStayTotalDays = Math.floor((controlMs - entryMs) / MS_PER_DAY) + 1;

    const currentWindowSet = new Set();
    const effCurrentStart = Math.max(entryMs, windowStartMs);
    for (let t = effCurrentStart; t <= controlMs; t += MS_PER_DAY) {
      currentWindowSet.add(t);
    }

    const combinedWindowSet = new Set(currentWindowSet);
    const prevStayBreakdown = [];

    previousStays.forEach((stay, idx) => {
      if (!stay.from || !stay.to) return;
      const fromMs = parseUTC(stay.from);
      const toMs = parseUTC(stay.to);
      if (fromMs === null || toMs === null || fromMs > toMs) return;

      const effStart = Math.max(fromMs, windowStartMs);
      const effEnd = Math.min(toMs, controlMs);
      let countedDays = 0;

      if (effStart <= effEnd) {
        for (let t = effStart; t <= effEnd; t += MS_PER_DAY) {
          countedDays++;
          combinedWindowSet.add(t);
        }
      }

      prevStayBreakdown.push({
        index: idx + 1,
        from: stay.from,
        to: stay.to,
        totalSpan: Math.floor((toMs - fromMs) / MS_PER_DAY) + 1,
        countedInWindow: countedDays
      });
    });

    const totalDaysIn180 = combinedWindowSet.size;
    const prevDaysCountedIn180 = totalDaysIn180 - currentWindowSet.size;
    const remainingDays = Math.max(0, 90 - totalDaysIn180);
    const overstayDays = Math.max(0, totalDaysIn180 - 90);

    return {
      error: null,
      windowStartIso,
      currentStayTotalDays,
      currentDaysIn180: currentWindowSet.size,
      prevDaysCountedIn180,
      totalDaysIn180,
      remainingDays,
      overstayDays,
      prevStayBreakdown
    };
  }, [entryDate, controlDate, previousStays]);

  // Gesamtbewertung nach VO (EU) 2018/1806, AufenthG, AufenthV und BeschV
  const evaluation = React.useMemo(() => {
    if (!selectedCountry) return null;
    if (permitStatus !== 'with_work' && stayMetrics && stayMetrics.error) return null;

    // 1. EU / EWR / Schweiz
    if (selectedCountry.status === 'eu') {
      return {
        status: 'ok',
        badge: 'FREIZÜGIGKEIT (VISUMFREI)',
        headline: 'Kein Visum und kein Aufenthaltstitel erforderlich',
        summary: `Staatsangehörige aus ${selectedCountry.name} genießen Freizügigkeit (FreizügG/EU bzw. Freizügigkeitsabkommen CH). Einreise, Aufenthalt (auch über 90 Tage) und jede Erwerbstätigkeit sind visum- und erlaubnisfrei.`,
        legalRefs: ['§ 2 FreizügG/EU (bzw. FZA EU–Schweiz)', 'Kein Anwendungsbereich der VO (EU) 2018/1806'],
        violations: [],
        notes: ['Ein gültiger Personalausweis oder Reisepass ist mitzuführen (§ 8 FreizügG/EU).']
      };
    }

    // 2. Gültiger Aufenthaltstitel mit Erwerbstätigkeitserlaubnis (DE)
    if (permitStatus === 'with_work') {
      return {
        status: 'ok',
        badge: 'AUFENTHALT & ERWERBSTÄTIGKEIT ERLAUBT',
        headline: 'Durch gültigen Aufenthaltstitel gedeckt',
        summary: `Es liegt ein gültiger deutscher Aufenthaltstitel (bzw. Visum D) mit Erlaubnis zur Erwerbstätigkeit vor. Die 90/180-Tage-Kurzaufenthaltsgrenze findet keine Anwendung.`,
        legalRefs: ['§ 4 Abs. 1 AufenthG (Erfordernis eines Aufenthaltstitels erfüllt)', '§ 4a Abs. 1 AufenthG (Zugang zur Erwerbstätigkeit)'],
        violations: [],
        notes: [
          'Bitte Gültigkeitsdauer des Titels sowie etwaige Nebenbestimmungen (z. B. Arbeitgeber-, Tätigkeits- oder Stundenbindung auf dem Titel oder Zusatzblatt) kontrollieren.',
          'Gültiger Nationalpass bzw. Passersatz muss mitgeführt werden (§ 3 AufenthG).'
        ]
      };
    }

    const totalDays = stayMetrics ? stayMetrics.totalDaysIn180 : 0;
    const isOver90 = stayMetrics ? totalDays > 90 : false;
    const biometricMissing = Boolean(selectedCountry.biometricRequired && !hasBiometricPassport);

    // Grundsätzliche Befreiung für Kurzaufenthalt (bis 90/180 Tage)
    const isShortStayVisaFreeBase =
      permitStatus === 'without_work' || (selectedCountry.status === 'visa_free' && !biometricMissing);

    const reasons = [];
    const legalRefs = [];
    const violations = [];
    const notes = [];

    if (selectedCountry.note) notes.push(selectedCountry.note);
    if (selectedCountry.priv41 === 1) {
      notes.push('§ 41 Abs. 1 AufenthV (Privilegierter Staat): Ein erforderlicher Aufenthaltstitel (auch zur Erwerbstätigkeit) kann im Inland bei der Ausländerbehörde beantragt werden. Die Erwerbstätigkeit darf jedoch erst NACH Erteilung aufgenommen werden!');
    } else if (selectedCountry.priv41 === 2) {
      notes.push('§ 41 Abs. 2 AufenthV (Privilegierter Staat): Ein Aufenthaltstitel für Nicht-Erwerbszwecke kann im Inland beantragt werden. Für eine Erwerbstätigkeit ist vorab ein Visum erforderlich.');
    }

    if (permitStatus === 'without_work') {
      legalRefs.push('Aufenthaltstitel ohne Erwerbstätigkeit (z. B. Art. 21 SDÜ – anderer Schengen-Staat oder Titel ohne Arbeitserlaubnis)');
    } else if (selectedCountry.status === 'visa_free') {
      legalRefs.push('Art. 4 Abs. 1 i. V. m. Anhang II VO (EU) 2018/1806 (Positivstaat)');
    } else {
      legalRefs.push('Art. 3 Abs. 1 i. V. m. Anhang I VO (EU) 2018/1806 (Negativstaat)');
    }

    // Fall A: Grundsätzlich visumpflichtig (Anhang I ohne Titel oder fehlender biometrischer Pass)
    if (!isShortStayVisaFreeBase) {
      if (biometricMissing) {
        reasons.push(`Für ${selectedCountry.name} gilt die Visumfreiheit nach Anhang II VO (EU) 2018/1806 nur mit biometrischem Reisepass. Ohne biometrischen Pass besteht Visumpflicht.`);
      } else {
        reasons.push(`${selectedCountry.name} ist ein visumpflichtiger Drittstaat (Anhang I VO (EU) 2018/1806). Ohne gültiges Visum oder Aufenthaltstitel ist bereits die Einreise bzw. der Aufenthalt unerlaubt.`);
      }

      if (isWorking) {
        if (beschvException === 'NONE') {
          reasons.push('Zudem wird eine reguläre Erwerbstätigkeit ausgeübt, die einen Aufenthaltstitel mit ausdrücklicher Erlaubnis zur Erwerbstätigkeit erfordert (§ 4a Abs. 1 AufenthG).');
          violations.push('§ 404 Abs. 2 Nr. 4 SGB III (OWi – Ausübung einer Beschäftigung ohne Berechtigung)');
        } else {
          notes.push(`Ausnahme nach ${selectedException.norm} greift nicht für die Einreise ohne Visum, da bereits keine Visumbefreiung für den Kurzaufenthalt vorliegt.`);
        }
      }

      violations.push('§ 95 Abs. 1 Nr. 2 AufenthG (Unerlaubter Aufenthalt ohne erforderlichen Aufenthaltstitel / Visum)');
      violations.push('§ 95 Abs. 1 Nr. 3 i. V. m. § 14 Abs. 1 Nr. 2 AufenthG (Unerlaubte Einreise)');

      return {
        status: 'required',
        badge: 'VISUM / AUFENTHALTSTITEL ERFORDERLICH',
        headline: 'Aufenthalt ist NICHT visumfrei',
        summary: reasons.join(' '),
        legalRefs: [...legalRefs, '§ 4 Abs. 1 AufenthG'],
        violations,
        notes
      };
    }

    // Fall B: Grundsätzlich visumfrei für Kurzaufenthalt (Positivstaat mit gültigem Pass ODER Aufenthaltstitel ohne Erwerbstätigkeit)
    // Prüfung 1: Überschreitung 90/180 Tage
    if (isOver90) {
      reasons.push(`Die zulässige Kurzaufenthaltsdauer von 90 Tagen innerhalb von 180 Tagen wurde überschritten (berechnet: ${totalDays} Tage; Überschreitung um ${stayMetrics.overstayDays} Tag${stayMetrics.overstayDays === 1 ? '' : 'e'}).`);
      legalRefs.push('Art. 6 Abs. 1 SGK / Art. 4 Abs. 1 VO (EU) 2018/1806 (90/180-Tage-Regel)');
      violations.push('§ 95 Abs. 1 Nr. 2 AufenthG (Unerlaubter Aufenthalt wegen Überschreitung der visumfreien Aufenthaltsdauer)');
    }

    // Prüfung 2: Erwerbstätigkeit
    let workViolated = false;
    if (isWorking) {
      if (beschvException === 'NONE') {
        workViolated = true;
        reasons.push(
          permitStatus === 'without_work'
            ? 'Der vorliegende Aufenthaltstitel erlaubt keine reguläre Erwerbstätigkeit in Deutschland (§ 17 Abs. 1 AufenthV / § 4a Abs. 1 AufenthG). Es ist ein deutscher Aufenthaltstitel bzw. ein Visum mit Erwerbstätigkeitserlaubnis erforderlich.'
            : 'Durch die Aufnahme einer regulären Erwerbstätigkeit entfällt die Visumbefreiung nach § 17 Abs. 1 AufenthV vollständig. Es ist ein Visum bzw. Aufenthaltstitel mit Arbeitserlaubnis erforderlich.'
        );
        legalRefs.push('§ 17 Abs. 1 AufenthV, § 4a Abs. 1 AufenthG');
        violations.push('§ 95 Abs. 1 Nr. 2 AufenthG (Unerlaubter Aufenthalt – Wegfall der Befreiung nach § 17 Abs. 1 AufenthV; bei deutschem Titel ggf. § 98 Abs. 2 Nr. 3 AufenthG prüfen)');
        violations.push('§ 404 Abs. 2 Nr. 4 SGB III (OWi – Beschäftigung ohne Berechtigung)');
      } else {
        legalRefs.push(selectedException.norm);
        if (selectedException.extraNote) notes.push(selectedException.extraNote);
        if (selectedException.limitType === '90_12m') {
          notes.push('Hinweis zur Tätigkeitsfrist: Diese Ausnahme nach § 30 Nr. 2/3 BeschV ist auf maximal 90 Tage innerhalb von 12 Monaten begrenzt (§ 17 Abs. 2 S. 1 AufenthV).');
        } else if (selectedException.limitType === 'transit') {
          notes.push('Reiner Transit (§ 17 Abs. 2 S. 2 AufenthV): Keine zeitliche Beschränkung der Fahrtätigkeit, aber das allgemeine 90/180-Tage-Schengen-Aufenthaltslimit gilt weiterhin.');
        }
      }
    }

    if (isOver90 || workViolated) {
      return {
        status: 'required',
        badge: 'VISUM / AUFENTHALTSTITEL ERFORDERLICH',
        headline: 'Aufenthaltstitel bzw. Visum mit Arbeitserlaubnis benötigt',
        summary: reasons.join(' '),
        legalRefs,
        violations,
        notes
      };
    }

    // Alles zulässig!
    return {
      status: 'ok',
      badge: permitStatus === 'without_work' ? 'AUFENTHALT ZULÄSSIG' : 'VISUMFREI (ZULÄSSIG)',
      headline: isWorking
        ? 'Zulässig (Ausnahme nach BeschV greift)'
        : permitStatus === 'without_work'
        ? 'Kurzaufenthalt ohne Erwerbstätigkeit zulässig'
        : 'Visumfreier Kurzaufenthalt zulässig',
      summary: isWorking
        ? `Der Aufenthalt ist im Rahmen der 90/180-Tage-Regel zulässig. Die ausgeübte Tätigkeit fällt unter die Ausnahme „${selectedException.label}“ (${selectedException.norm}), sodass keine Arbeitserlaubnis erforderlich ist.`
        : `Der Aufenthalt ohne Erwerbstätigkeit ist im Rahmen der 90/180-Tage-Regel zulässig${stayMetrics ? ` (${totalDays} von 90 Tagen verbraucht, noch ${stayMetrics.remainingDays} Tage frei)` : ''}.`,
      legalRefs,
      violations: [],
      notes
    };
  }, [selectedCountry, hasBiometricPassport, permitStatus, stayMetrics, isWorking, beschvException, selectedException]);

  const hasValues = Boolean(
    countrySearch ||
    selectedCountryName ||
    !hasBiometricPassport ||
    permitStatus !== 'none' ||
    entryDate ||
    controlDate !== todayIso ||
    previousStays.length > 0 ||
    isWorking ||
    beschvException !== 'NONE'
  );

  const resetAll = () => {
    setCountrySearch('');
    setSelectedCountryName('');
    setShowDropdown(false);
    setHasBiometricPassport(true);
    setPermitStatus('none');
    setEntryDate('');
    setControlDate(todayIso);
    setPreviousStays([]);
    setIsWorking(false);
    setBeschvException('NONE');
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      {/* HEADER */}
      <div className="bg-emerald-700/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-emerald-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate">
              <Globe className="w-5 h-5 shrink-0" /> <span className="truncate">Aufenthaltsrechner</span>
            </h1>
            <p className="text-emerald-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5">
              <Clock className="w-3 h-3 shrink-0" /> {dateTime}
            </p>
          </div>
        </div>
        <HeaderLogo />
      </div>

      {/* MAIN CONTENT */}
      <div className="p-2 space-y-2.5 pb-24 no-print">
        <button
          type="button"
          onClick={resetAll}
          disabled={!hasValues}
          className={`w-full py-3 px-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 transition-all ${
            hasValues
              ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300 shadow-sm active:scale-[0.99] cursor-pointer'
              : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Werte zurücksetzen</span>
        </button>

        {/* 1. HERKUNFTSLAND */}
        <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2.5 text-emerald-700">
            <Globe className="w-5 h-5" />
            <span className="text-sm font-black uppercase tracking-wide">1. Herkunftsland (Staatsangehörigkeit)</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={selectedCountryName ? selectedCountryName : countrySearch}
              onFocus={() => {
                if (selectedCountryName) {
                  setCountrySearch('');
                  setSelectedCountryName('');
                }
                setShowDropdown(true);
              }}
              onChange={(e) => {
                setSelectedCountryName('');
                setCountrySearch(e.target.value);
                setShowDropdown(true);
              }}
              placeholder="Land suchen (z. B. Türkei, Kosovo, USA, Serbien)..."
              className="w-full pl-9 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {(selectedCountryName || countrySearch) && (
              <button
                onClick={() => {
                  setSelectedCountryName('');
                  setCountrySearch('');
                  setShowDropdown(false);
                }}
                className="absolute right-2.5 top-2.5 p-1 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-500"
                title="Auswahl löschen"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {showDropdown && (
              <div className="mt-1.5 max-h-56 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-lg divide-y divide-slate-100 custom-scrollbar">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map(c => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedCountryName(c.name);
                        setCountrySearch(c.name);
                        setShowDropdown(false);
                        setHasBiometricPassport(true);
                      }}
                      className="w-full px-3 py-2.5 text-left text-sm hover:bg-emerald-50 flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="font-medium text-slate-800">{c.name}</span>
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${
                          c.status === 'eu'
                            ? 'bg-blue-100 text-blue-700'
                            : c.status === 'visa_free'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {c.status === 'eu' ? 'EU/EWR' : c.status === 'visa_free' ? 'Anhang II' : 'Anhang I'}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-400 text-center">Kein Land gefunden</div>
                )}
              </div>
            )}
          </div>

          {/* Zusatzoptionen für Drittstaaten */}
          {selectedCountry && selectedCountry.status !== 'eu' && (
            <div className="mt-3 space-y-2.5 pt-2.5 border-t border-slate-100 animate-in fade-in">
              {selectedCountry.biometricRequired && permitStatus === 'none' && (
                <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasBiometricPassport}
                    onChange={(e) => setHasBiometricPassport(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-amber-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div className="text-xs text-amber-900">
                    <span className="font-bold block">Biometrischer Reisepass vorhanden</span>
                    <span className="text-[10px] opacity-80">Erforderlich für die Visumbefreiung bei {selectedCountry.name}.</span>
                  </div>
                </label>
              )}

              <div>
                <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5 ml-0.5">
                  Vorhandener Aufenthaltstitel / Visum
                </span>
                <div className="space-y-1.5">
                  {[
                    {
                      id: 'none',
                      title: 'Kein Aufenthaltstitel',
                      sub: 'Reine Passprüfung nach EU-Visum-VO (90/180 Tage).'
                    },
                    {
                      id: 'without_work',
                      title: 'Aufenthaltstitel ohne Erwerbstätigkeit',
                      sub: 'z. B. Titel/Visum D eines anderen Schengen-Staates (Art. 21 SDÜ) oder Titel ohne Arbeitserlaubnis.'
                    },
                    {
                      id: 'with_work',
                      title: 'Aufenthaltstitel mit Erwerbstätigkeitserlaubnis',
                      sub: 'Gültiger deutscher Aufenthaltstitel / Visum D mit erlaubter Erwerbstätigkeit.'
                    }
                  ].map(opt => {
                    const active = permitStatus === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPermitStatus(opt.id)}
                        className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl border-2 transition-all ${
                          active
                            ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? 'border-emerald-600 bg-emerald-600' : 'border-slate-300 bg-white'
                          }`}
                        >
                          {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <div className="text-xs">
                          <span className={`font-bold block ${active ? 'text-emerald-900' : 'text-slate-700'}`}>
                            {opt.title}
                          </span>
                          <span className={`text-[10px] leading-snug block mt-0.5 ${active ? 'text-emerald-700' : 'text-slate-500'}`}>
                            {opt.sub}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 2. AUFENTHALTSDAUER (Nur bei Drittstaaten ohne DE-Erwerbstitel) */}
        {selectedCountry && selectedCountry.status !== 'eu' && permitStatus !== 'with_work' && (
          <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in">
            <div className="flex items-center gap-2 mb-3 text-emerald-700">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-black uppercase tracking-wide">2. Aufenthaltsdauer (90/180-Tage-Regel)</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <InputWithIcon
                icon={Calendar}
                label="Einreisedatum"
                type="date"
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
              />
              <InputWithIcon
                icon={Calendar}
                label="Kontrolldatum"
                type="date"
                value={controlDate}
                onChange={(e) => setControlDate(e.target.value)}
              />
            </div>

            {/* Vorherige Aufenthalte */}
            <div className="pt-2.5 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Vorherige Aufenthalte in DE / Schengen
                </span>
                {previousStays.length > 0 && (
                  <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    {previousStays.length} eingetragen
                  </span>
                )}
              </div>

              {previousStays.length > 0 && (
                <div className="space-y-2 mb-2.5">
                  {previousStays.map((stay, idx) => (
                    <div
                      key={stay.id}
                      className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 relative animate-in fade-in"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-black uppercase text-slate-500">
                          Voraufenthalt {idx + 1}
                        </span>
                        <button
                          onClick={() => removePreviousStay(stay.id)}
                          className="p-1 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                          title="Voraufenthalt entfernen"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Einreise</label>
                          <input
                            type="date"
                            value={stay.from}
                            onChange={(e) => updatePreviousStay(stay.id, 'from', e.target.value)}
                            className="w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Ausreise</label>
                          <input
                            type="date"
                            value={stay.to}
                            onChange={(e) => updatePreviousStay(stay.id, 'to', e.target.value)}
                            className="w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={addPreviousStay}
                className="w-full py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-dashed border-emerald-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                + Vorherigen Aufenthalt hinzufügen
              </button>
            </div>

            {/* Live-Tagesübersicht */}
            {stayMetrics && stayMetrics.error && (
              <div className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{stayMetrics.error}</span>
              </div>
            )}

            {stayMetrics && !stayMetrics.error && (
              <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                  180-Tage-Fenster: {formatDateDE(stayMetrics.windowStartIso)} – {formatDateDE(controlDate)}
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Aktueller Aufenthalt (im Fenster):</span>
                  <span className="font-bold text-slate-800">{stayMetrics.currentDaysIn180} Tage</span>
                </div>
                {stayMetrics.prevDaysCountedIn180 > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Anrechenbare Voraufenthalte:</span>
                    <span className="font-bold text-slate-800">+{stayMetrics.prevDaysCountedIn180} Tage</span>
                  </div>
                )}
                <div className="flex justify-between pt-1.5 border-t border-slate-200 font-black">
                  <span className="text-slate-700">Gesamt im 180-Tage-Fenster:</span>
                  <span className={stayMetrics.totalDaysIn180 > 90 ? 'text-red-600' : 'text-emerald-700'}>
                    {stayMetrics.totalDaysIn180} / 90 Tage
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. ERWERBSTÄTIGKEIT & BESCHV */}
        {selectedCountry && selectedCountry.status !== 'eu' && permitStatus !== 'with_work' && (
          <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in">
            <div className="flex items-center gap-2 mb-3 text-emerald-700">
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-black uppercase tracking-wide">
                3. Erwerbstätigkeit / Arbeit
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => {
                  setIsWorking(false);
                  setBeschvException('NONE');
                }}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs border-2 transition-all ${
                  !isWorking
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Keine Erwerbstätigkeit
              </button>
              <button
                onClick={() => setIsWorking(true)}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs border-2 transition-all ${
                  isWorking
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Übt Erwerbstätigkeit aus
              </button>
            </div>

            {isWorking && (
              <div className="space-y-2.5 animate-in fade-in">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">
                    Ausnahme nach BeschV (§ 30 BeschV / § 17 AufenthV)
                  </label>
                  <select
                    value={beschvException}
                    onChange={(e) => setBeschvException(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {BESCHV_EXCEPTIONS.map(ex => (
                      <option key={ex.id} value={ex.id}>
                        {ex.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 leading-relaxed">
                  <div className="font-bold text-slate-700 mb-0.5">{selectedException.norm}</div>
                  {selectedException.desc}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ERGEBNISKARTE */}
        {evaluation && (
          <div className="space-y-3 animate-in slide-in-from-bottom-3 duration-300">
            <div
              className={`rounded-2xl p-4 shadow-xl border-2 ${
                evaluation.status === 'ok'
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-red-600 text-white border-red-500'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {evaluation.status === 'ok' ? (
                  <CheckCircle className="w-6 h-6 shrink-0" />
                ) : (
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                )}
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  {evaluation.badge}
                </span>
              </div>
              <h3 className="text-lg font-black leading-snug mb-1.5">{evaluation.headline}</h3>
              <p className="text-xs leading-relaxed opacity-95">{evaluation.summary}</p>
            </div>

            {/* Rechtsgrundlagen */}
            {evaluation.legalRefs.length > 0 && (
              <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-slate-500 mb-2">
                  <ScaleLaw className="w-4 h-4 text-emerald-600" />
                  <span>Maßgebliche Rechtsgrundlagen</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 font-medium list-disc list-inside">
                  {evaluation.legalRefs.map((ref, idx) => (
                    <li key={idx}>{ref}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Mögliche Verstöße */}
            {evaluation.violations.length > 0 && (
              <div className="bg-red-50 p-3.5 rounded-2xl border border-red-200">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-red-700 mb-2">
                  <Gavel className="w-4 h-4" />
                  <span>Mögliche Tatbestände / Verstöße</span>
                </div>
                <ul className="space-y-1.5 text-xs text-red-900 font-semibold list-disc list-inside">
                  {evaluation.violations.map((v, idx) => (
                    <li key={idx}>{v}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Wichtige Hinweise */}
            {evaluation.notes.length > 0 && (
              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-800 mb-1.5">
                  <Info className="w-4 h-4" />
                  <span>Besondere Hinweise</span>
                </div>
                <ul className="space-y-1.5 text-xs text-amber-900 leading-relaxed list-disc list-inside">
                  {evaluation.notes.map((n, idx) => (
                    <li key={idx}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <AppVersionFooter />
    </div>
  );
}
