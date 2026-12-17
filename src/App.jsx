import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  AlertTriangle, CheckCircle, ShieldCheck, ShieldAlert, Clock, ChevronRight, Gavel, FileText, X, Copyright, Server, Heart, BookOpen, AlertCircle, Download, Home, Search, CreditCard
} from 'lucide-react';
import {
  USED_APP_TBNRS,
  normalizeTatbestaendeList,
  loadTatbestaende,
  ThemeContext,
  DateTimeContext,
  darkThemeCSS,
  PrintStyles,
  useDateTime,
  HeaderLogo,
  HeaderBackButton,
  InputWithIcon,
  AppVersionFooter,
  LazyModuleLoader,
  KNOWLEDGE_TOPICS,
  WaffgIcon,
  FEV_CLASSES,
  FEV_KEYS,
  matchesFevKey
} from './shared.jsx';

// --- LAZY-LOADING FÜR ALLE 8 HOME-SCREEN-MODULE ---
const LazyAgeCalculator = lazy(() => import('./AgeCalculator.jsx'));
const LazyStayCalculator = lazy(() => import('./StayCalculator.jsx'));
const LazyBkatModule = lazy(() => import('./BkatModule.jsx'));
const LazyDriverLicenseModule = lazy(() => import('./DriverLicenseModule.jsx'));
const LazySpeedCalculator = lazy(() => import('./SpeedCalculator.jsx'));
const LazyWeightModule = lazy(() => import('./WeightModule.jsx'));
const LazyLashingCalculator = lazy(() => import('./LashingCalculator.jsx'));
const LazyKnowledgeBaseView = lazy(() => import('./KnowledgeBaseView.jsx'));

// Startbildschirm-Icon für den Bußgeldkatalog (Kräftiger Richterhammer auf Sockel mit großer €-Plakette)
const BkatHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Kräftiger Richterhammer schräg positioniert */}
    <g transform="rotate(-42 11 12)">
      {/* Hammerkopf */}
      <rect x="4.8" y="4.2" width="11.6" height="6.8" rx="1.7" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.95" />
      <line x1="7.4" y1="4.4" x2="7.4" y2="10.8" stroke="currentColor" strokeWidth="1.5" />
      <line x1="13.8" y1="4.4" x2="13.8" y2="10.8" stroke="currentColor" strokeWidth="1.5" />
      {/* Kräftiger Hammerstiel */}
      <rect x="9.1" y="11" width="3" height="12.2" rx="1.4" fill="currentColor" />
    </g>
    {/* Massiver Schlagblock unten links */}
    <rect x="2.2" y="21.8" width="13.2" height="3.4" rx="1.5" fill="currentColor" />
    {/* Große, kontraststarke Euro-Bußgeld-Plakette oben rechts */}
    <circle cx="20.6" cy="8.2" r="5.6" fill="currentColor" />
    <text x="20.3" y="11.3" textAnchor="middle" fontSize="9.2" fontWeight="900" fontFamily="sans-serif" fill="#ffffff">€</text>
  </svg>
);

// Startbildschirm-Icon für den Aufenthaltsrechner (Biometrischer Reisepass mit Globus & Prüf-Häkchen)
const StayPassportIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Reisepass-Umschlag */}
    <rect x="4" y="2.5" width="16.5" height="23" rx="2.8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.9" />
    {/* Pass-Rückenlinie */}
    <line x1="7.2" y1="2.8" x2="7.2" y2="25.2" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
    {/* Globus-Emblem */}
    <circle cx="13.5" cy="11.3" r="4.2" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="13.5" cy="11.3" rx="2" ry="4.2" stroke="currentColor" strokeWidth="1.2" />
    <line x1="9.4" y1="11.3" x2="17.6" y2="11.3" stroke="currentColor" strokeWidth="1.2" />
    {/* Biometrisches Reisepass-Symbol */}
    <rect x="10.8" y="18.4" width="5.4" height="3.2" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="13.5" cy="20" r="0.85" fill="currentColor" />
    {/* Visum- / Einreise-Prüfzeichen */}
    <circle cx="20.8" cy="20.5" r="4.6" fill="currentColor" />
    <path d="M18.8 20.5l1.35 1.35 2.75-2.85" stroke="#ffffff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Startbildschirm-Icon für den Altersrechner (Geburtstagskalender mit Torte & Personen-Plakette)
const AgeHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Kalender-Kopfzeile & Rahmen */}
    <path d="M5.8 5.5h12.9A2.8 2.8 0 0 1 21.5 8.3v1.5H3V8.3a2.8 2.8 0 0 1 2.8-2.8Z" fill="currentColor" fillOpacity="0.22" />
    <rect x="3" y="5.5" width="18.5" height="18.5" rx="2.8" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
    <line x1="3" y1="9.8" x2="21.5" y2="9.8" stroke="currentColor" strokeWidth="1.5" />
    {/* Kalender-Ringe */}
    <line x1="8" y1="3.2" x2="8" y2="7.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="16.5" y1="3.2" x2="16.5" y2="7.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Geburtstagstorte mit Kerze im Kalender */}
    <rect x="6.2" y="16.5" width="9.2" height="4.8" rx="1.1" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.35" />
    <path d="M6.6 18.5c.95.75 1.9.75 2.85 0s1.9-.75 2.85 0 1.9.75 2.85 0" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    <line x1="10.8" y1="16.5" x2="10.8" y2="14.3" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
    <path d="M10.8 11.2c.85.95 1.15 1.65.65 2.3a.85.85 0 0 1-1.3 0c-.5-.65-.2-1.35.65-2.3Z" fill="currentColor" />
    {/* Personen-Plakette rechts unten */}
    <circle cx="21" cy="20.5" r="4.8" fill="currentColor" />
    <circle cx="21" cy="18.9" r="1.35" fill="#ffffff" />
    <path d="M18.3 22.9c.45-1.35 1.5-2.05 2.7-2.05s2.25.7 2.7 2.05" stroke="#ffffff" strokeWidth="1.45" strokeLinecap="round" />
  </svg>
);

// Startbildschirm-Icon für den Führerschein (EU-Kartenführerschein mit D-Feld, Passfoto & Lenkrad-Plakette)
const DriverLicenseHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Führerschein-Karte */}
    <rect x="2" y="5" width="21.5" height="15" rx="2.6" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
    {/* EU-Länderfeld links oben (D) */}
    <rect x="4" y="7" width="4.4" height="4.8" rx="1" fill="currentColor" />
    <text x="6.2" y="10.8" textAnchor="middle" fontSize="4.1" fontWeight="900" fontFamily="sans-serif" fill="#ffffff">D</text>
    {/* Passfoto-Rahmen & Silhouette */}
    <rect x="4" y="12.9" width="4.4" height="5.1" rx="0.9" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1" />
    <circle cx="6.2" cy="14.7" r="0.95" fill="currentColor" />
    <path d="M4.8 17.5c.3-.8.8-1.2 1.4-1.2s1.1.4 1.4 1.2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    {/* Führerschein-Datenzeilen */}
    <line x1="10.4" y1="8.6" x2="20.6" y2="8.6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    <line x1="10.4" y1="11.6" x2="18.2" y2="11.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="10.4" y1="14.5" x2="15.4" y2="14.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.7" />
    {/* Lenkrad-Plakette rechts unten */}
    <circle cx="20.8" cy="19.8" r="4.8" fill="currentColor" />
    <circle cx="20.8" cy="19.8" r="2.5" stroke="#ffffff" strokeWidth="1.25" />
    <circle cx="20.8" cy="19.8" r="0.7" fill="#ffffff" />
    <line x1="18.5" y1="19.4" x2="23.1" y2="19.4" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="20.8" y1="20.3" x2="20.8" y2="22.2" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

// Startbildschirm-Icon für Geschwindigkeit (Tacho mit Skala, Zeiger & Laser-Zielkreuz-Plakette)
const SpeedHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Tacho-Gehäuse */}
    <path
      d="M4.2 19.6a10.2 10.2 0 1 1 17.8 0"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    {/* Skalenstriche */}
    <line x1="6.4" y1="13.5" x2="8.1" y2="13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="8.3" y1="8.8" x2="9.6" y2="10.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="13.1" y1="6.8" x2="13.1" y2="8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="17.9" y1="8.8" x2="16.6" y2="10.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    {/* Tacho-Zeiger */}
    <line x1="13.1" y1="15.8" x2="17.7" y2="10.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="13.1" cy="15.8" r="1.8" fill="currentColor" />
    {/* Digitales Geschwindigkeitsfeld */}
    <rect x="8.8" y="19.1" width="8.6" height="3.2" rx="1.1" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
    {/* Laser-Zielkreuz-Plakette rechts unten */}
    <circle cx="21" cy="20.4" r="4.8" fill="currentColor" />
    <circle cx="21" cy="20.4" r="2.2" stroke="#ffffff" strokeWidth="1.2" />
    <line x1="21" y1="17.3" x2="21" y2="18.7" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="21" y1="22.1" x2="21" y2="23.5" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="17.9" y1="20.4" x2="19.3" y2="20.4" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="22.7" y1="20.4" x2="24.1" y2="20.4" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

// Startbildschirm-Icon für Gewichte & Holz (Klassisches Eichgewicht mit großem kg & 3 gestapelte Holzstämme)
const WeightWoodHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Runder Ringgriff des Eichgewichts */}
    <circle cx="9.8" cy="5.4" r="2.4" stroke="currentColor" strokeWidth="1.95" />
    {/* Massiver trapezförmiger Gewichtskörper */}
    <path
      d="M5.6 8.2h8.4a1.4 1.4 0 0 1 1.37 1.13l1.75 11.1A2.2 2.2 0 0 1 14.95 23H4.65a2.2 2.2 0 0 1-2.17-2.57l1.75-11.1A1.4 1.4 0 0 1 5.6 8.2Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.95"
      strokeLinejoin="round"
    />
    {/* Großes, gut lesbares kg */}
    <text x="9.8" y="18.6" textAnchor="middle" fontSize="8.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor">kg</text>
    {/* Drei gestapelte Holzstämme (Polter mit Jahresringen) rechts unten */}
    <g>
      <circle cx="21.4" cy="15.8" r="2.8" fill="currentColor" />
      <circle cx="21.4" cy="15.8" r="1.45" stroke="#ffffff" strokeWidth="0.9" />
      <circle cx="21.4" cy="15.8" r="0.45" fill="#ffffff" />

      <circle cx="18.5" cy="20.9" r="2.8" fill="currentColor" />
      <circle cx="18.5" cy="20.9" r="1.45" stroke="#ffffff" strokeWidth="0.9" />
      <circle cx="18.5" cy="20.9" r="0.45" fill="#ffffff" />

      <circle cx="24.3" cy="20.9" r="2.8" fill="currentColor" />
      <circle cx="24.3" cy="20.9" r="1.45" stroke="#ffffff" strokeWidth="0.9" />
      <circle cx="24.3" cy="20.9" r="0.45" fill="#ffffff" />
    </g>
  </svg>
);

// Startbildschirm-Icon für Ladungssicherung (Pritschen-LKW mit Frachtkiste & zwei kräftigen Zurrgurten inkl. Ratschen)
const LashingHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Frachtkiste / Ladung auf der Ladefläche */}
    <rect x="3" y="6.6" width="13" height="12.6" rx="1.6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
    {/* Zwei markante Zurrgurte über die Ladung mit Ratschen-Markierung */}
    <rect x="5.3" y="6" width="2.5" height="13.8" rx="0.7" fill="currentColor" />
    <line x1="5.7" y1="12" x2="7.4" y2="12" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />
    <line x1="5.7" y1="13.9" x2="7.4" y2="13.9" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />

    <rect x="11.2" y="6" width="2.5" height="13.8" rx="0.7" fill="currentColor" />
    <line x1="11.6" y1="12" x2="13.3" y2="12" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />
    <line x1="11.6" y1="13.9" x2="13.3" y2="13.9" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />

    {/* Ladefläche */}
    <line x1="1.8" y1="19.6" x2="17.6" y2="19.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    {/* LKW-Führerhaus */}
    <path
      d="M17.6 19.6v-9a1.4 1.4 0 0 1 1.4-1.4h3.1a1.6 1.6 0 0 1 1.38.8l2.12 3.55c.2.33.3.71.3 1.1v4.95H17.6Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
    />
    {/* Windschutzscheibe */}
    <path d="M19.8 11.2h2l1.5 2.5h-3.5v-2.5Z" fill="currentColor" fillOpacity="0.45" />
    {/* Räder */}
    <circle cx="7.4" cy="22" r="2.6" fill="currentColor" />
    <circle cx="7.4" cy="22" r="0.95" fill="#ffffff" />
    <circle cx="21.6" cy="22" r="2.6" fill="currentColor" />
    <circle cx="21.6" cy="22" r="0.95" fill="#ffffff" />
  </svg>
);

// Startbildschirm-Icon für die Wissensdatenbank (Aufgeschlagenes Handbuch mit Lupen-Plakette)
const KnowledgeHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Linke Buchseite */}
    <path
      d="M12.5 7.4C10.5 5.8 7 5.2 3.2 5.7a1 1 0 0 0-.85 1v12.8a1 1 0 0 0 1.1.99c3.5-.4 6.8.15 9.05 1.61V7.4Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Rechte Buchseite */}
    <path
      d="M12.5 7.4c2-1.6 5.5-2.2 9.3-1.7a1 1 0 0 1 .85 1v12.8a1 1 0 0 1-1.1.99c-3.5-.4-6.8.15-9.05 1.61V7.4Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Textzeilen auf beiden Seiten */}
    <path d="M5.4 9.8c1.6-.2 3.1 0 4.5.5M5.4 13c1.6-.2 3.1 0 4.5.5M5.4 16.2c1.4-.15 2.7 0 3.9.4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65" />
    <path d="M15.1 10.3c1.4-.5 2.9-.7 4.5-.5M15.1 13.5c1.1-.4 2.2-.55 3.4-.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65" />
    {/* Nachschlage-Lupen-Plakette rechts unten */}
    <circle cx="20.6" cy="20.2" r="4.9" fill="currentColor" />
    <circle cx="20" cy="19.6" r="1.95" stroke="#ffffff" strokeWidth="1.45" />
    <line x1="21.45" y1="21.05" x2="22.9" y2="22.5" stroke="#ffffff" strokeWidth="1.65" strokeLinecap="round" />
  </svg>
);

  // Kompakter Suchindex für die Startseiten-Schnellsuche (vollständiges WaffG lädt lazy aus ./WaffgSection.jsx)
  const WAFFG_ITEMS = [{"id":"springmesser","name":"Springmesser","shortRef":"Anl. 2 Abschn. 1 Nr. 1.4.1","badge":"Verboten","status":"verboten","definition":"Messer, deren Klingen auf Knopf- oder Hebeldruck hervorschnellen und festgestellt werden können (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.1)."},{"id":"fallmesser","name":"Fallmesser","shortRef":"Anl. 2 Abschn. 1 Nr. 1.4.1","badge":"Verboten","status":"verboten","definition":"Messer, deren Klingen beim Lösen einer Sperrvorrichtung durch Schwerkraft oder Schleuderbewegung aus dem Griff hervorschnellen und festgestellt werden (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.2)."},{"id":"faustmesser","name":"Faustmesser","shortRef":"Anl. 2 Abschn. 1 Nr. 1.4.2","badge":"Verboten","status":"verboten","definition":"Messer mit einem quer zur feststehenden oder feststellbaren Klinge verlaufenden Griff, die bestimmungsgemäß in der geschlossenen Faust geführt werden (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.3)."},{"id":"butterfly","name":"Butterflymesser (Faltmesser)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.4.3","badge":"Verboten","status":"verboten","definition":"Faltmesser mit zweigeteilten, schwenkbaren Griffen (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.4)."},{"id":"einhandmesser","name":"Einhandmesser","shortRef":"§ 42a Abs. 1 Nr. 3 WaffG","badge":"Führverbot § 42a","status":"fuehrverbot","definition":"Klappmesser mit einhändig feststellbarer Klinge (unabhängig von der Klingenlänge), sofern keine Hieb- und Stoßwaffe nach § 1 Abs. 2 Nr. 2a."},{"id":"feststehend12","name":"Feststehendes Messer > 12 cm","shortRef":"§ 42a Abs. 1 Nr. 3 WaffG","badge":"Führverbot § 42a","status":"fuehrverbot","definition":"Messer mit feststehender Klinge über 12 cm Klingenlänge (z. B. lange Küchen-, Fahrten- oder Jagdmesser), sofern keine Hieb- und Stoßwaffe."},{"id":"alltagsmesser","name":"Zweihand- / Messer ≤ 12 cm","shortRef":"§§ 42 Abs. 4a, 42b WaffG","badge":"Frei (Zonen beachten)","status":"frei","definition":"Zweihändig zu öffnende Taschenmesser (auch feststellbar), nicht feststellbare Einhandmesser oder feststehende Messer bis 12 cm Klingenlänge (keine Waffe)."},{"id":"hieb_stoss","name":"Hieb- & Stoßwaffen (Dolch, Schlagstock, Schwert)","shortRef":"Anl. 1 UA 2 Nr. 1.1 / § 42a","badge":"Frei ab 18 / § 42a","status":"fuehrverbot","definition":"Gegenstände, die ihrem Wesen nach dazu bestimmt sind, unter unmittelbarer Ausnutzung der Muskelkraft durch Hieb, Stoß, Stich, Schlag oder Wurf Verletzungen beizubringen (z. B. Dolche, Bajonette, Kampfmesser, Schwerter, Teleskopschlagstöcke, Tonfas)."},{"id":"getarnte_hieb","name":"Getarnte Hieb- & Stoßwaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.1","badge":"Verboten","status":"verboten","definition":"Hieb- oder Stoßwaffen, die ihrer Form nach geeignet sind, einen anderen Gegenstand vorzutäuschen oder mit Gegenständen des täglichen Gebrauchs verkleidet sind (z. B. Stockdegen, Gürtelschnallenmesser, Schirmdegen)."},{"id":"schlagring","name":"Schlagringe","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.2","badge":"Verboten","status":"verboten","definition":"Verbotene Schlagwaffen nach Anlage 2 Abschnitt 1 Nr. 1.3.2 WaffG (auch Modelle aus Kunststoff oder mit Deko-/Gürtelschnallen-Optik, wenn als Schlagring einsetzbar)."},{"id":"stahlrute","name":"Stahlruten & Totschläger","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.2","badge":"Verboten","status":"verboten","definition":"Biegsame Schlagwaffen (z. B. aus Spiralfedern/Stahlgliedern mit beschwertem Kopf) zur Verstärkung der Schlagwucht (Anl. 2 Abschn. 1 Nr. 1.3.2)."},{"id":"wurfstern","name":"Wurfsterne (Shuriken)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.3","badge":"Verboten","status":"verboten","definition":"Sternförmige Scheiben, die nach ihrer Beschaffenheit und Handhabung zum Wurf auf ein Ziel bestimmt und geeignet sind, die Gesundheit zu beschädigen."},{"id":"nunchaku","name":"Würgegeräte (Nunchakus)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.8","badge":"Verboten","status":"verboten","definition":"Gegenstände, die nach ihrer Beschaffenheit und Handhabung dazu bestimmt sind, durch Drosseln die Gesundheit zu schädigen (Anl. 1 Abschn. 1 UA 2 Nr. 1.2.6; auch Soft-Nunchakus mit fester Verbindung)."},{"id":"praezisionsschleuder","name":"Präzisionsschleudern (mit Armstütze)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.7","badge":"Verboten","status":"verboten","definition":"Schleudern, die zur Erreichung einer höchstmöglichen Bewegungsenergie eine Armstütze oder vergleichbare Vorrichtung besitzen oder dafür eingerichtet sind – einschließlich einzelner Armstützen (Anl. 1 Abschn. 1 UA 2 Nr. 1.3)."},{"id":"ehem_kriegswaffen","name":"Ehemalige Kriegswaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.1","badge":"Verboten (§ 52 Abs. 1)","status":"verboten","definition":"Waffen (§ 1 Abs. 2) aus der Kriegswaffenliste (außer halbautomatische tragbare Schusswaffen) nach Verlust der Kriegswaffeneigenschaft (solange Kriegswaffe: KrWaffKontrG nach § 57 WaffG)."},{"id":"vollautomat","name":"Vollautomatische Schusswaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.1.1","badge":"Verbrechen (§ 51)","status":"verboten","definition":"Schusswaffen, bei denen durch einmalige Betätigung des Abzugs mehrere Schüsse aus demselben Lauf abgegeben werden können (auch leicht rückbaubare Halbautomaten; Anl. 1 UA 1 Nr. 2.2)."},{"id":"pumpgun","name":"Verbotene Vorderschaftrepetierflinten","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.1.2","badge":"Verbrechen (§ 51)","status":"verboten","definition":"Vorderschaftrepetierflinten (Pumpguns), bei denen statt des Hinterschafts ein Kurzwaffengriff vorhanden ist ODER die Gesamtlänge < 95 cm ODER die Lauflänge < 45 cm beträgt."},{"id":"getarnte_sw","name":"Getarnte Schusswaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.2","badge":"Verboten","status":"verboten","definition":"Schusswaffen, die ihrer Form nach geeignet sind, einen anderen Gegenstand vorzutäuschen oder mit Gegenständen des täglichen Gebrauchs verkleidet sind (z. B. Schießkugelschreiber, Stockgewehre, Koppelschloss- oder Taschenlampenpistolen)."},{"id":"wildererwaffe","name":"Übermäßig verkürzbare / zerlegbare Schusswaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.3","badge":"Verboten","status":"verboten","definition":"Schusswaffen, die über den für Jagd- und Sportzwecke allgemein üblichen Umfang hinaus zusammengeklappt, zusammengeschoben, verkürzt oder schnell zerlegt werden können."},{"id":"kurzwaffe_63","name":"Mehrschüssige Kurzwaffen < 6,3 mm (ab BJ 1970)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.5","badge":"Verboten","status":"verboten","definition":"Mehrschüssige Kurzwaffen mit Baujahr nach dem 01.01.1970 für Zentralfeuermunition in Kalibern unter 6,3 mm, sofern der Geschossantrieb nicht ausschließlich durch den Zündsatz erfolgt."},{"id":"halbautomat_mag","name":"Halbautomaten mit großem eingebautem Magazin","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.6 / 1.2.7","badge":"Verboten","status":"verboten","definition":"Halbautomatische Zentralfeuerwaffen mit fest eingebautem Magazin über 20 Patronen bei Kurzwaffen (Nr. 1.2.6) bzw. über 10 Patronen bei Langwaffen (Nr. 1.2.7)."},{"id":"verbotene_salut","name":"Salutwaffen aus verbotenen Schusswaffen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.8","badge":"Verboten","status":"verboten","definition":"Nach Anlage 2 Abschnitt 1 verbotene Schusswaffen (z. B. Vollautomaten), die zu Salutwaffen nach Anlage 1 Abschnitt 1 UA 1 Nr. 1.5 umgebaut wurden."},{"id":"pistole_ha","name":"Halbautomatische Kurzwaffen (Pistolen)","shortRef":"Anl. 2 Abschn. 2 UA 1","badge":"WBK / Waffenschein","status":"erlaubnis","definition":"Selbstladende Kurzwaffen (Lauf + Verschluss ≤ 30 cm oder Gesamtlänge ≤ 60 cm), bei denen pro Abzugsbetätigung ein Schuss abgegeben wird (Anl. 1 UA 1 Nr. 2.2, 2.5)."},{"id":"revolver_langwaffe","name":"Revolver, Repetier-, Einzellader- & HA-Langwaffen","shortRef":"Anl. 2 Abschn. 2 UA 1","badge":"WBK / Waffenschein","status":"erlaubnis","definition":"Double-Action-/Single-Action-Revolver (keine Halbautomaten nach Anl. 1 UA 1 Nr. 2.2), Repetierwaffen, Einzellader sowie erlaubte halbautomatische Langwaffen."},{"id":"feuerwaffe_75j","name":"Feuerwaffen ≤ 7,5 J mit „F“-Zeichen","shortRef":"Anl. 2 Abschn. 2 UA 3 Nr. 1.1","badge":"WBK (ohne Bedürfnis)","status":"erlaubnis","definition":"Feuerwaffen (Antrieb durch heiße Gase, z. B. Kal. 4 mm M20 / 4 mm Randzünder), deren Geschossen max. 7,5 Joule erteilt werden und die das F-im-Fünfeck tragen."},{"id":"druckluft_erlaubnis","name":"Druckluft- / CO₂-Waffen > 7,5 J oder ohne „F“","shortRef":"Anl. 2 Abschn. 2 UA 1 & UA 2 Nr. 1.1","badge":"WBK / Waffenschein","status":"erlaubnis","definition":"Druckluft-, Federdruck- und Kaltgaswaffen mit > 7,5 Joule, ohne F-Zeichen (ohne Altbestand vor 1970 / DDR vor 02.04.1991) ODER mehrschüssig für Geschosse über 30 mm Länge (Nr. 1.1a)."},{"id":"pfeilabschuss","name":"Pfeilabschussgeräte","shortRef":"Anl. 1 UA 1 Nr. 1.2.3 / Anl. 2 UA 1","badge":"WBK / Waffenschein","status":"erlaubnis","definition":"Den Schusswaffen gleichgestellte tragbare Gegenstände (keine Armbrüste), die feste Körper (Pfeile) gezielt verschießen, wobei die Antriebsenergie gespeichert/gehalten werden kann (z. B. Pressluft-Pfeilabschussgeräte)."},{"id":"salutwaffe","name":"Salutwaffen (umgebaute Langwaffen)","shortRef":"Anl. 1 UA 1 Nr. 1.5 / § 39b","badge":"WBK (§ 39b)","status":"erlaubnis","definition":"Dauerhaft für Kartuschenmunition abgeänderte Langwaffen (mit Prüfzeichen nach BeschV), sofern Ursprungswaffe nicht nach Anlage 2 Abschn. 1 verboten war."},{"id":"wesentliche_teile","name":"Wesentliche Teile & Schalldämpfer","shortRef":"Anl. 1 UA 1 Nr. 1.3","badge":"Wie Hauptwaffe","status":"erlaubnis","definition":"Lauf/Gaslauf, Verschluss, Patronen-/Kartuschenlager, Gehäuse/Griffstück (Ober- & Unterteil), Verbrennungskammer, vorgearbeitete Teile sowie Schalldämpfer stehen der jeweiligen Schusswaffe gleich."},{"id":"srs_ohne_ptb","name":"SRS-Waffen OHNE PTB-/EU-Zeichen","shortRef":"Anl. 2 Abschn. 2 UA 1","badge":"WBK / Großer WS","status":"erlaubnis","definition":"Schreckschuss-, Reizstoff- und Signalwaffen, die weder das deutsche PTB-Zulassungszeichen noch eine notifizierte EU-Konformität nach RL (EU) 2019/69 besitzen."},{"id":"schussgeraet_ohne_ptb","name":"Schussgeräte ohne BeschG-Zulassung","shortRef":"Anl. 1 UA 1 Nr. 1.2.2","badge":"WBK / Waffenschein","status":"erlaubnis","definition":"Tragbare Befestigungsgeräte mit Treibladung, Bolzensetz- oder Schlachtgeräte ohne Bauartzulassung (§ 7 BeschG / PTB) und ohne EG-Maschinenrichtlinien-Nachweis."},{"id":"srs_ptb","name":"Schreckschuss-, Reizstoff- & Signalwaffen (PTB)","shortRef":"Anl. 2 UA 2 Nr. 1.3 / UA 3 Nr. 2.1","badge":"Frei ab 18 / KWS","status":"erlaubnis","definition":"Schreckschuss-, Reizstoff- und Signalwaffen mit PTB-Zeichen im Kreis oder notifizierter EU-Zulassung nach RL (EU) 2019/69 (Anl. 1 UA 1 Nr. 2.6–2.8)."},{"id":"druckluft_frei","name":"Druckluft- / CO₂-Waffen ≤ 7,5 J („F“-Zeichen)","shortRef":"Anl. 2 Abschn. 2 UA 2 Nr. 1.1 / 1.2","badge":"Frei ab 18 / Führen WS","status":"erlaubnis","definition":"Druckluft-, Federdruck- und Kaltgaswaffen (inkl. Paintball/Softair > 0,5 J bis 7,5 J) mit F-im-Fünfeck (nicht mehrschüssig > 30 mm Geschosslänge) sowie Altbestand vor 01.01.1970 (DDR: vor 02.04.1991)."},{"id":"armbrust","name":"Armbrüste","shortRef":"Anl. 2 Abschn. 2 UA 2 Nr. 1.8 / 3.2","badge":"Frei ab 18","status":"frei","definition":"Den Schusswaffen gleichgestellte tragbare Gegenstände, bei denen Muskelkraft durch eine Sperrvorrichtung gespeichert wird (Anl. 1 Abschn. 1 UA 1 Nr. 1.2.3)."},{"id":"lunte_funken","name":"Vorderlader: Lunten- & Funkenzündung (< 1871)","shortRef":"Anl. 2 Abschn. 2 UA 2 Nr. 1.6 / 3.1","badge":"Frei ab 18","status":"frei","definition":"Schusswaffen mit Lunten- oder Funkenzündung (z. B. Steinschlosspistole/-gewehr), deren historisches Modell vor dem 01.01.1871 entwickelt worden ist."},{"id":"perkussion","name":"Vorderlader: Perkussion & Zündnadel (< 1871)","shortRef":"Anl. 2 Abschn. 2 UA 2 Nr. 1.5 / 1.7","badge":"Frei ab 18 / Führen WS","status":"erlaubnis","definition":"Einläufige Einzellader-Perkussionswaffen (Zündhütchenzündung) sowie Zündnadelwaffen, deren historisches Modell vor dem 01.01.1871 entwickelt worden ist."},{"id":"dekowaffe","name":"Unbrauchbar gemachte Schusswaffen (Dekowaffen)","shortRef":"Anl. 1 UA 1 Nr. 1.4 / § 37d","badge":"Anzeigepflicht / § 42a","status":"fuehrverbot","definition":"Dauerhaft nach DVO (EU) 2015/2403 deaktivierte Schusswaffen mit EU-Deaktivierungsbescheinigung und amtlicher Kennzeichnung."},{"id":"anscheinswaffe","name":"Anscheinswaffen & Softair ≤ 0,5 J / Nachbildungen","shortRef":"Anl. 1 UA 1 Nr. 1.6 / § 42a Abs. 1 Nr. 1","badge":"Führverbot § 42a","status":"fuehrverbot","definition":"Spielzeug-Schusswaffen ≤ 0,5 Joule sowie täuschend echte Nachbildungen von Feuerwaffen (Anl. 2 Abschn. 3 UA 2 Nr. 1 & 4), sofern nicht erkennbar als Spielzeug (z. B. Neonfarben oder ±50 % Größe)."},{"id":"blasrohr_harpune","name":"Blasrohre & Harpunengeräte","shortRef":"Anl. 2 Abschn. 3 UA 1 & UA 2 Nr. 2","badge":"Weitgehend frei","status":"frei","definition":"Blasrohre (Antrieb durch Muskelkraft ohne Energiespeicherung, UA 2 Nr. 2) sowie Unterwassersportgeräte ohne Munition (Harpunengeräte, UA 1)."},{"id":"reizstoff_ptb","name":"Reizstoffsprühgeräte MIT PTB-Zeichen (z. B. CS-Gas)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.5 / § 3 Abs. 2","badge":"Frei ab 14 J.","status":"frei","definition":"Sprühgeräte mit amtlich als gesundheitlich unbedenklich zugelassenen Reizstoffen (Reichweiten- & Sprühdauerbegrenzung) und amtlichem PTB-Prüfzeichen."},{"id":"tierabwehrspray","name":"Pfefferspray (als Tierabwehrspray gekennzeichnet)","shortRef":"§ 1 Abs. 2 Nr. 2a WaffG","badge":"Keine Waffe (WaffG)","status":"frei","definition":"Reizstoffsprays mit OC (Oleoresin Capsicum), die eindeutig und dauerhaft als „Tierabwehrspray“ gekennzeichnet und bestimmungsgemäß zur Abwehr von Tieren bestimmt sind."},{"id":"reizstoff_verboten","name":"Reizstoffsprühgeräte OHNE PTB ","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.5","badge":"Verboten","status":"verboten","definition":"Gegenstände mit Reiz- oder anderen Wirkstoffen gegen Menschen ohne amtliche Zulassung/PTB-Prüfzeichen (z. B. Pfefferspray ohne Tierabwehr-Aufdruck, CS-Spray aus dem Ausland ohne PTB)."},{"id":"elektro_ptb","name":"Elektroimpulsgeräte MIT PTB-Prüfzeichen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.6","badge":"Frei ab 18 J.","status":"frei","definition":"Kontakt-Elektroschocker, die amtlich als gesundheitlich unbedenklich zugelassen sind und das amtliche PTB-Prüfzeichen im Trapez tragen."},{"id":"elektro_verboten","name":"Elektroschocker OHNE PTB & Distanz-Taser","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.6 / 1.4.4","badge":"Verboten","status":"verboten","definition":"Elektroimpulsgeräte ohne amtliches PTB-Prüfzeichen (z. B. als Taschenlampe/Handy getarnt oder Importgeräte) sowie sämtliche Distanz-Elektroimpulsgeräte (Air-Taser mit verschossenen Elektroden/Flüssigkeitsstrahl)."},{"id":"brand_flamme","name":"Brandsätze (Molotow-Cocktail) & Explosivgegenstände","shortRef":"Anl. 2 Abschn. 1 Nr. 1.3.4 / § 40 Abs. 1","badge":"Verboten (§ 52 Abs. 1)","status":"verboten","definition":"Gegenstände, bei denen leicht entflammbare Stoffe so verteilt und entzündet werden, dass schlagartig ein Brand entstehen kann (z. B. Molotow-Cocktail), oder Explosivgegenstände (Anl. 1 UA 2 Nr. 1.2.5). Auch Anleitung zur Herstellung verboten (§ 40 Abs. 1)!"},{"id":"zielscheinwerfer_laser","name":"Zielscheinwerfer & Laser-Zielpunktprojektoren","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.4.1","badge":"Verboten","status":"verboten","definition":"Für Schusswaffen bestimmte Vorrichtungen, die das Ziel beleuchten (Zielscheinwerfer, auch Infrarot) oder markieren (Laser / Zielpunktprojektoren; Anl. 1 UA 1 Nr. 4.1, 4.2)."},{"id":"nachtsicht_montage","name":"Nachtsicht- / Nachtzielgeräte mit Waffenmontage","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.4.2","badge":"Verboten (Jagd-Ausn.)","status":"verboten","definition":"Nachtsicht- und Nachtzielgeräte mit Montagevorrichtung für Schusswaffen sowie Nachtsichtvorsätze/-aufsätze für Zielfernrohre mit Bildwandler oder elektronischer Verstärkung (Anl. 1 UA 1 Nr. 4.3)."},{"id":"verbotene_magazine","name":"Große Wechselmagazine & Magazingehäuse","shortRef":"Anl. 2 Abschn. 1 Nr. 1.2.4.3–1.2.4.5","badge":"Verboten (>10 / >20)","status":"verboten","definition":"Wechselmagazine (und Magazingehäuse) für Zentralfeuermunition mit Kapazität > 20 Patronen für Kurzwaffen (Nr. 1.2.4.3) bzw. > 10 Patronen für Langwaffen (Nr. 1.2.4.4)."},{"id":"munition_erlaubnis","name":"Erlaubnispflichtige Munition (Patronen & PM II)","shortRef":"Anl. 2 Abschn. 2 UA 1 / § 10 Abs. 3","badge":"WBK / MES / Jagdsch.","status":"erlaubnis","definition":"Patronenmunition für scharfe Schusswaffen (Anl. 1 UA 3 Nr. 1.1), hülsenlose Munition (Nr. 1.3) sowie pyrotechnische Munition der Klasse PM II."},{"id":"munition_frei","name":"Erlaubnisfreie Munition (Kartuschen & PM I)","shortRef":"Anl. 2 Abschn. 2 UA 2 Nr. 1.4, 1.9, 1.10","badge":"Frei ab 18 J.","status":"frei","definition":"Kartuschenmunition für PTB-SRS-Waffen (Nr. 1.4), Salutwaffen/Schussapparate (Nr. 1.9) sowie pyrotechnische Munition der Klasse PM I mit Zulassungszeichen (Nr. 1.10)."},{"id":"munition_verboten_strafbar","name":"Verbotene Munition (Hartkern, Treibspiegel, Kleinschrot)","shortRef":"Anl. 2 Abschn. 1 Nr. 1.5.3–1.5.7","badge":"Verboten (§ 52)","status":"verboten","definition":"Treibspiegelmunition für gezogene Läufe (1.5.3), Hartkern-/panzerbrechende/Spreng-/Brand-/Leuchtspurmunition (1.5.4), verletzungsfähige Knall-/Reizkartuschen > 1,5 m (1.5.5), Kleinschrotmunition (1.5.6) sowie Kriegswaffen-/Behördenmunition (1.5.7)."},{"id":"munition_betaeubung_reiz","name":"Betäubungs- & ungeprüfte Reizstoffgeschosse/-kartuschen","shortRef":"Anl. 2 Abschn. 1 Nr. 1.5.1 / 1.5.2","badge":"Verboten","status":"verboten","definition":"Geschosse mit Betäubungsstoffen zu Angriffs-/Verteidigungszwecken (1.5.1) sowie Geschosse/Kartuschenmunition mit Reizstoffen ohne amtliches Prüfzeichen (1.5.2)."}];
  const WAFFG_DEFINITIONS = [{"groupTitle":"Waffenrechtliche Begriffe (Umgang & Zugriff)","items":[{"nr":"Nr. 1","term":"Erwerben","text":"Erwirbt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber erlangt."},{"nr":"Nr. 2","term":"Besitzen","text":"Besitzt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber ausübt."},{"nr":"Nr. 3","term":"Überlassen","text":"Überlässt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber einem anderen einräumt."},{"nr":"Nr. 4","term":"Führen","text":"Führt eine Waffe, wer die tatsächliche Gewalt darüber außerhalb der eigenen Wohnung, Geschäftsräume, des eigenen befriedeten Besitztums oder einer Schießstätte ausübt."},{"nr":"Nr. 5","term":"Verbringen","text":"Transport über die Grenze zum dortigen Verbleib oder mit dem Ziel des Besitzwechsels in den, durch den oder aus dem Geltungsbereich des Gesetzes."},{"nr":"Nr. 6","term":"Mitnahme","text":"Vorübergehendes Bringen über die Grenze auf einer Reise ohne Aufgabe des Besitzes zur Verwendung."},{"nr":"Nr. 7","term":"Schießen","text":"Verschießen von Geschossen durch einen Lauf, Abschießen von Kartuschenmunition sowie Verschießen von Reiz-/Wirkstoffen oder pyrotechnischer Munition mit einer Schusswaffe."},{"nr":"Nr. 10 / 11","term":"Kinder & Jugendliche","text":"Kinder sind Personen unter 14 Jahren; Jugendliche sind Personen ab 14, aber noch unter 18 Jahren."},{"nr":"Nr. 12","term":"Schussbereit","text":"Eine Waffe ist schussbereit, wenn sie geladen ist (Munition oder Geschosse in Trommel, eingefügtem Magazin oder Patronen-/Geschosslager – auch ungespannt)."},{"nr":"Nr. 13","term":"Zugriffsbereit / Nicht zugriffsbereit","text":"Schusswaffe ist zugriffsbereit, wenn sie unmittelbar in Anschlag gebracht werden kann; nicht zugriffsbereit im verschlossenen Behältnis. Ein Messer ist nicht zugriffsbereit, wenn es nur mit mehr als drei Handgriffen erreicht werden kann."}]},{"groupTitle":"Schusswaffen, wesentliche Teile & Arten","items":[{"nr":"Nr. 1.1","term":"Schusswaffen","text":"Gegenstände zum Angriff, zur Verteidigung, Signalgebung, Jagd, Distanzinjektion, Markierung, Sport oder Spiel, bei denen Geschosse durch einen Lauf getrieben werden."},{"nr":"Nr. 1.2.3","term":"Gleichgestellte Gegenstände (Armbrüste / Pfeilabschuss)","text":"Tragbare Gegenstände zum gezielten Verschießen fester Körper mit speicherbarer Antriebsenergie (z. B. Armbrüste, Pfeilabschussgeräte; Ausnahme elastische Spitzen ≤ 0,16 J/cm²)."},{"nr":"Nr. 1.3","term":"Wesentliche Teile & Schalldämpfer","text":"Lauf/Gaslauf, Verschluss, Patronen-/Kartuschenlager, Gehäuse/Griffstück (Ober- & Unterteil), Verbrennungskammer sowie Schalldämpfer stehen der jeweiligen Schusswaffe gleich."},{"nr":"Nr. 1.4","term":"Unbrauchbar gemachte Schusswaffen (Deko)","text":"Nach DVO (EU) 2015/2403 dauerhaft deaktivierte Schusswaffen mit EU-Bescheinigung und amtlicher Kennzeichnung."},{"nr":"Nr. 1.5","term":"Salutwaffen","text":"Für Theater/Film dauerhaft für Kartuschenmunition abgeänderte Langwaffen (mit Laufbohrungen, Stahlstift und Prüfzeichen)."},{"nr":"Nr. 1.6","term":"Anscheinswaffen","text":"Schusswaffen ohne heiße Gase, Nachbildungen oder Dekowaffen mit dem Gesamterscheinungsbild einer Feuerwaffe (ausgenommen erkennbares Spielzeug: ±50 % Größe, Neonfarben)."},{"nr":"Nr. 2.1","term":"Feuerwaffen","text":"Schusswaffen, bei denen ein Geschoss mittels heißer Gase durch einen oder aus einem Lauf getrieben wird."},{"nr":"Nr. 2.2","term":"Voll- & Halbautomaten","text":"Selbsttätig nachladende Schusswaffen: Vollautomaten geben mehrere Schüsse pro Abzugsbetätigung ab, Halbautomaten jeweils einen Schuss (Double-Action-Revolver sind keine Halbautomaten)."},{"nr":"Nr. 2.5","term":"Langwaffen & Kurzwaffen","text":"Langwaffen: Lauf + Verschluss geschlossen > 30 cm UND kürzeste verwendbare Gesamtlänge > 60 cm. Alle anderen Schusswaffen sind Kurzwaffen."},{"nr":"Nr. 2.6–2.8","term":"Schreckschuss-, Reizstoff- & Signalwaffen (SRS)","text":"Schusswaffen mit Kartuschen-/Patronenlager zum Abschießen von Kartuschenmunition, Reizstoffen oder pyrotechnischer Munition."}]},{"groupTitle":"Tragbare Gegenstände & Munition","items":[{"nr":"UA 2 Nr. 1.1","term":"Hieb- und Stoßwaffen","text":"Gegenstände, die ihrem Wesen nach dazu bestimmt sind, unter unmittelbarer Ausnutzung der Muskelkraft durch Hieb, Stoß, Stich, Schlag oder Wurf Verletzungen beizubringen."},{"nr":"UA 2 Nr. 2.1","term":"Spring-, Fall-, Faust- & Butterflymesser","text":"Kraft Gesetzes als Waffen eingestufte Messer (§ 1 Abs. 2 Nr. 2b WaffG) mit entsprechender Mechanik bzw. Griffgestaltung."},{"nr":"UA 3 Nr. 1.1","term":"Patronenmunition","text":"Hülsen mit Ladungen, die ein Geschoss enthalten, sowie Geschosse mit Eigenantrieb."},{"nr":"UA 3 Nr. 1.2","term":"Kartuschenmunition","text":"Hülsen mit Ladungen, die kein Geschoss enthalten (z. B. Platz- und Reizstoffkartuschen)."},{"nr":"UA 3 Nr. 1.4","term":"Pyrotechnische Munition","text":"Gegenstände mit pyrotechnischem Satz (Licht-, Schall-, Rauch-, Signalwirkung ohne zweckbestimmte Durchschlagskraft)."}]},{"groupTitle":"EU-Feuerwaffenkategorien A bis C","items":[{"nr":"Kategorie A","term":"Verbotene Feuerwaffen & Munition","text":"Kriegsschusswaffen, Vollautomaten, getarnte Schusswaffen, umgebaute Vollautomaten, Halbautomaten mit großen Magazinen (>20 KW / >10 LW), auf <60 cm klappbare HA-Langwaffen sowie Expansiv-/Hartkernmunition."},{"nr":"Kategorie B","term":"Genehmigungspflichtige Feuerwaffen","text":"Kurze Repetier- und Einzellader-Feuerwaffen, halbautomatische Kurzwaffen (soweit nicht Kat. A), halbautomatische Langwaffen >3 Schuss sowie kurze Flinten (Lauf ≤ 60 cm)."},{"nr":"Kategorie C","term":"Meldepflichtige Feuerwaffen","text":"Sonstige lange Repetier- und Einzellader-Feuerwaffen, lange Einzellader mit glattem Lauf (ab 14.09.2018), sonstige HA-Langwaffen sowie EU-deaktivierte Feuerwaffen."}]}];

// --- INFO VIEW ---
function InfoView({ onBack }) {
  const dateTime = useDateTime();
  const [view, setView] = useState('impressum'); 

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      <div className="bg-slate-800/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-slate-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><FileText className="w-5 h-5 shrink-0" /><span className="truncate">Rechtliche Hinweise</span></h1>
            <p className="text-slate-400 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>
      <div className="p-3">
          <div className="flex bg-slate-200 p-1 rounded-xl mb-4 no-print overflow-x-auto gap-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
            <button onClick={() => setView('impressum')} className={`flex-1 whitespace-nowrap px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${view === 'impressum' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}>Impressum</button>
            <button onClick={() => setView('privacy')} className={`flex-1 whitespace-nowrap px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${view === 'privacy' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}>Datenschutz</button>
            <button onClick={() => setView('notes')} className={`flex-1 whitespace-nowrap px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${view === 'notes' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}>Haftung</button>
          </div>
          
          <div className="animate-in fade-in duration-300 pb-20 no-print">
            
            {view === 'impressum' && (
                 <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-black uppercase tracking-wide text-slate-700 mb-5 text-center">Impressum</h3>
                    <div className="space-y-5 text-sm text-slate-600">
                        <div>
                            <p className="font-bold text-slate-800 mb-1">Angaben gemäß § 5 DDG</p>
                            <p>Simon Demel</p>
                            <p>Ellen-Gottlieb Straße 15</p>
                            <p>79106 Freiburg im Breisgau</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">Kontakt</p>
                            <p>E-Mail: <a href="mailto:roadtool@web.de" className="text-indigo-600 hover:underline">roadtool@web.de</a></p>
                        </div>
                    </div>
                 </div>
            )}

            {view === 'privacy' && (
                 <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-black uppercase tracking-wide text-slate-700 mb-5 text-center">Datenschutzerklärung</h3>
                    <div className="space-y-5 text-sm text-slate-600 text-justify">
                        <div>
                            <p className="font-bold text-slate-800 mb-1">1. Datenerfassung &amp; Lokale Verarbeitung</p>
                            <p>Diese Applikation arbeitet primär vollständig lokal auf Ihrem Endgerät ("Client-Side"). Es werden von der Applikationslogik selbst keinerlei personenbezogene Daten (wie Berechnungen, Gewichte, Winkel etc.) an externe Server übertragen oder dort gespeichert.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">2. Hosting (Vercel)</p>
                            <p>Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, erfasst Vercel serverseitig standardmäßig Verbindungsdaten (z. B. Ihre IP-Adresse, Browsertyp, Datum und Uhrzeit des Abrufs) in sogenannten Server-Logfiles, um die fehlerfreie Auslieferung der Website und die IT-Sicherheit zu gewährleisten. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Weitere Details finden Sie in der Datenschutzerklärung von Vercel.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">3. Externe Bibliotheken / PDF-Export (CDN)</p>
                            <p>Für die lokale Erstellung von PDF-Protokollen lädt diese Anwendung die JavaScript-Bibliothek <strong>jsPDF</strong> erst <strong>bei Bedarf nach Ihrem Klick auf den PDF-Export</strong> über externe Content Delivery Networks (CDN) nach: vorrangig über <em>cdnjs.cloudflare.com</em> (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA) sowie im Ausfallfall über <em>cdn.jsdelivr.net</em> (ProspectOne, Królewska 65A/1, 30-081 Krakau, Polen). Beim regulären Besuch der Anwendung ohne PDF-Export erfolgt kein Verbindungsaufbau zu diesen CDN-Anbietern. Erst beim Auslösen des PDF-Exports werden technisch bedingt Verbindungsdaten (insbesondere Ihre IP-Adresse sowie Browser-Informationen) an den jeweiligen CDN-Anbieter übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer schnellen und datensparsamen Bereitstellung der PDF-Exportfunktion). Die eigentlichen Protokollinhalte werden ausschließlich lokal in Ihrem Browser verarbeitet und nicht an die CDN-Anbieter übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">4. Gerätesensoren (Winkelmessung)</p>
                            <p>Für die Funktion der Winkelmessung wird, nach Ihrer ausdrücklichen Zustimmung, kurzzeitig auf die Lagesensoren (Gyroskop) Ihres Gerätes zugegriffen. Diese Daten werden ausschließlich live für die Anzeige in Ihrem Browser verarbeitet und zu keinem Zeitpunkt gespeichert, protokolliert oder an Server übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">5. Cookies, lokale Speicherung (localStorage) &amp; Tracking</p>
                            <p>Diese Anwendung verwendet keine eigenen Tracking-Cookies oder Analyse-Werkzeuge (z. B. Google Analytics), um das Nutzerverhalten auszuwerten oder Profile zu erstellen. Für die rein technisch erforderliche Speicherung Ihrer gewählten Darstellungs-Einstellung (Nachtmodus unter dem Schlüssel „demel_dark_mode“) wird der lokale Browserspeicher (localStorage) Ihres Endgeräts genutzt (§ 25 Abs. 2 Nr. 2 TDDDG). Diese Information verbleibt ausschließlich lokal auf Ihrem Gerät und wird nicht an Server übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">6. Externe Links &amp; Freiwillige Spenden (PayPal)</p>
                            <p>Auf der Spenden-Seite ist ein externer Link zu dem Zahlungsdienstleister PayPal (PayPal (Europe) S.à r.l. et Cie, S.C.A., 22-24 Boulevard Royal, L-2449 Luxemburg) eingebunden. Es handelt sich um einen reinen Link; beim bloßen Besuch unserer Webseite werden keinerlei Daten an PayPal übertragen. Erst wenn Sie den Spenden-Button aktiv anklicken, werden Sie auf die Website von PayPal weitergeleitet. Dabei werden Ihre IP-Adresse sowie die dort von Ihnen eingegebenen Zahlungs- und Kontaktdaten in eigener Verantwortung von PayPal auf Grundlage von Art. 6 Abs. 1 lit. a bzw. lit. b DSGVO verarbeitet. Weitere Informationen entnehmen Sie bitte der Datenschutzerklärung von PayPal.</p>
                        </div>
                    </div>
                 </div>
            )}

            {view === 'notes' && (
                <div className="space-y-4">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3 text-slate-700 pb-2 border-b border-slate-50"><ShieldAlert className="w-5 h-5 text-amber-500" /><h3 className="font-black uppercase tracking-wide text-xs">Haftungsausschluss (Disclaimer)</h3></div>
                        <p className="text-slate-600 text-sm leading-relaxed text-justify mb-4 font-normal"><strong>Keine Gewähr für Richtigkeit:</strong> Trotz sorgfältiger Programmierung und Prüfung wird keine Haftung für die Richtigkeit, Vollständigkeit oder Aktualität der berechneten Ergebnisse übernommen. Die Ergebnisse stellen <u>keinen</u> rechtsverbindlichen Beweis dar und ersetzen keine amtliche Verwiegung oder gutachterliche Berechnung.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify font-normal">Die Nutzung der Applikation erfolgt auf eigene Gefahr. Für Schäden oder Rechtsfolgen, die aus der Nutzung der hier bereitgestellten Daten entstehen, wird keine Haftung übernommen.</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3 text-slate-700 pb-2 border-b border-slate-50"><Copyright className="w-5 h-5 text-indigo-500" /><h3 className="font-black uppercase tracking-wide text-xs">Geistiges Eigentum &amp; Urheberrecht</h3></div>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify font-normal">Die eigens erstellten redaktionellen Texte, die inhaltliche Zusammenstellung, Struktur sowie die gestalterische Aufbereitung dieser Applikation unterliegen – soweit sie die gesetzlichen Schutzvoraussetzungen erfüllen – dem deutschen Urheberrecht.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify mt-2 font-normal">Amtliche Werke (wie Gesetzestexte, Verordnungen und der bundeseinheitliche Tatbestandskatalog gemäß § 5 UrhG) sowie allgemein bekannte physikalische Formeln sind hiervon ausdrücklich ausgenommen. Zudem wurden Teile des technischen Quellcodes mithilfe von KI-Werkzeugen erstellt. Rechte Dritter an genannten Normen oder Regelwerken bleiben unberührt.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify mt-2 font-normal">Eine kommerzielle Verwertung oder vollständige Übernahme der Zusammenstellung bedarf der vorherigen Zustimmung des Erstellers. Die Nutzung für den privaten, nicht kommerziellen Gebrauch ist gestattet.</p>
                    </div>
                </div>
            )}
          </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}

// --- DONATE VIEW (NEU) ---
function DonateView({ onBack }) {
  const dateTime = useDateTime();

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      <div className="bg-pink-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-pink-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Heart className="w-5 h-5 shrink-0" /><span className="truncate">Spenden</span></h1>
            <p className="text-pink-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>
      <div className="p-4 animate-in fade-in duration-300 pb-24 no-print">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                <Heart className="w-10 h-10 fill-current" />
            </div>
            <h3 className="font-black uppercase tracking-wide text-slate-800 mb-3 text-lg">Unterstützen Sie das Projekt</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Diese Webseite wurde mit viel Herzblut entwickelt und wird kostenlos zur Verfügung gestellt. 
                Wenn Ihnen das Tool im Alltag hilft, würde ich mich riesig über einen kleinen Obolus für die Teekasse freuen!
            </p>
            <a 
                href="https://www.paypal.com/donate/?business=simondemel@gmx.de&currency_code=EUR" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full py-4 bg-[#0070BA] text-white font-bold rounded-xl shadow-lg hover:bg-[#003087] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
                <span className="fill-white"><svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M7.076 21.337l.486-3.08c.133-.84.852-1.464 1.703-1.464h1.725c3.55 0 6.315-1.44 7.15-5.698.417-2.126-.41-4.144-2.85-5.228-2.073-.92-4.947-.64-7.98 1.285l-.57-.027c-.89 0-1.666.626-1.83 1.503L2.83 19.34c-.08.43.25.823.69.823h2.95c.345 0 .64-.236.696-.576l.006-.03z"/></svg></span>
                <span className="text-lg">Spende per PayPal</span>
            </a>
            <p className="text-[11px] text-slate-400 font-medium mt-3 mb-6">Sie werden sicher zu PayPal weitergeleitet.</p>
            
            <div className="pt-5 border-t border-slate-100">
                <p className="text-xs text-slate-500 font-medium mb-2">Alternativ (Manuelle Eingabe bei PayPal):</p>
                <div className="inline-block bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold text-slate-700 select-all cursor-text shadow-sm">
                    simondemel@gmx.de
                </div>
            </div>
        </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}

// --- Home VIEW ---
const HomeView = ({ onSelect, onQuickJump }) => {
    const dateTime = useDateTime();
    const [globalQuery, setGlobalQuery] = useState('');
    
    // --- HIER UPDATE TEXT EINTRAGEN ---
    const updateText = "‼️ Update 4.3: Waffengesetz & Aufenthaltsrechner & 1000 Punkte Rechner integriert";

    const tiles = [
        { id: 'age', title: 'Altersrechner', icon: AgeHomeIcon, color: 'text-purple-500', bg: 'bg-purple-50', desc: '', keywords: 'alter geburtsdatum geburtstag jahre' },
        { id: 'stay', title: 'Aufenthaltsrechner', icon: StayPassportIcon, color: 'text-emerald-600', bg: 'bg-emerald-50', desc: 'EU-Visum-VO • BeschV', keywords: 'visum schengen 90 180 tage drittstaat beschv aufenthg arbeitserlaubnis pass' },
        { id: 'bkat', title: 'BKat', icon: BkatHomeIcon, color: 'text-orange-500', bg: 'bg-orange-50', desc: 'Bußgeldkatalog', keywords: 'bußgeld tbnr tatbestand punkte fahrverbot stvo fzv stvzo' },
        { id: 'license', title: 'Führerschein', icon: DriverLicenseHomeIcon, color: 'text-sky-500', bg: 'bg-sky-50', desc: 'Schlüsselzahlen • Klassen', keywords: 'fahrerlaubnis fev schlüsselzahl klasse am a1 a2 b96 be c1 ce d1 de' },
        { id: 'speed', title: 'Geschwindigkeit', icon: SpeedHomeIcon, color: 'text-amber-500', bg: 'bg-amber-50', desc: 'Laser • Hinterherfahren', keywords: 'blitzer toleranz tacho tempo überschreitung autobahn innerorts außerorts' },
        { id: 'weight', title: 'Gewichte & Holz', icon: WeightWoodHomeIcon, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Überladung • Holzgewicht', keywords: 'waage zgm toleranz anhänger zug festmeter raummaß fichte buche eiche' },
        { id: 'lashing', title: 'Ladungssicherung', icon: LashingHomeIcon, color: 'text-indigo-500', bg: 'bg-indigo-50', desc: 'Niederzurren • Diagonalzurren • PKW-Transporter', keywords: 'lasi gurt stf lc reibwert winkel formschluss code l xl pkw transporter' },
        { id: 'knowledge', title: 'Wissensdatenbank', icon: KnowledgeHomeIcon, color: 'text-teal-500', bg: 'bg-teal-50', desc: '', keywords: 'handbuch nachschlagewerk wissen regeln gesetze' }
    ];

    // Globale Schnellsuche über Module, Handbuch, WaffG, Führerschein-Schlüsselzahlen/-Klassen & BKat
    const quickResults = React.useMemo(() => {
        const raw = globalQuery.trim();
        const q = raw.toLowerCase();
        if (!q) return [];

        const results = [];

        // 1. Module / Rechner
        tiles.forEach((tile) => {
            const hay = `${tile.title} ${tile.desc} ${tile.keywords}`.toLowerCase();
            if (hay.includes(q)) {
                results.push({
                    id: `mod-${tile.id}`,
                    group: 'Modul',
                    badgeClass: 'bg-indigo-100 text-indigo-700',
                    title: tile.title,
                    subtitle: tile.desc || 'Rechner & Modul öffnen',
                    icon: tile.icon,
                    iconColor: tile.color,
                    iconBg: tile.bg,
                    action: { type: 'tab', tabId: tile.id }
                });
            }
        });

        // 2. Handbuch-Themen
        KNOWLEDGE_TOPICS.forEach((topic) => {
            const hay = `${topic.label} ${topic.keywords}`.toLowerCase();
            if (hay.includes(q)) {
                results.push({
                    id: `kb-${topic.id}`,
                    group: 'Handbuch',
                    badgeClass: 'bg-teal-100 text-teal-700',
                    title: topic.label,
                    subtitle: 'Wissensdatenbank',
                    icon: topic.icon,
                    iconColor: topic.color,
                    iconBg: topic.bg,
                    action: { type: 'knowledge', viewId: topic.id }
                });
            }
        });

        // 3. Waffengesetz – einzelne Waffen (inkl. Direktsprung in Detail-Modal)
        const waffgMatches = WAFFG_ITEMS.filter((item) =>
            item.name.toLowerCase().includes(q) ||
            item.shortRef.toLowerCase().includes(q) ||
            item.definition.toLowerCase().includes(q) ||
            item.badge.toLowerCase().includes(q)
        ).slice(0, 6);

        waffgMatches.forEach((item) => {
            results.push({
                id: `waffg-${item.id}`,
                group: 'WaffG',
                badgeClass: item.status === 'verboten' ? 'bg-red-100 text-red-700' : item.status === 'erlaubnis' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700',
                title: item.name,
                subtitle: `${item.badge} · ${item.shortRef}`,
                icon: WaffgIcon,
                iconColor: 'text-red-600',
                iconBg: 'bg-red-50',
                action: { type: 'waffg_item', itemId: item.id }
            });
        });

        // 4. Waffengesetz – Begriffsbestimmungen (Anlage 1)
        const defMatches = [];
        WAFFG_DEFINITIONS.forEach((grp) => {
            grp.items.forEach((def) => {
                if (
                    def.term.toLowerCase().includes(q) ||
                    def.text.toLowerCase().includes(q)
                ) {
                    defMatches.push({ ...def, groupTitle: grp.groupTitle });
                }
            });
        });
        defMatches.slice(0, 3).forEach((def, idx) => {
            results.push({
                id: `waffg-def-${idx}-${def.nr}`,
                group: 'WaffG-Begriff',
                badgeClass: 'bg-rose-100 text-rose-700',
                title: def.term,
                subtitle: `Anlage 1 (${def.nr})`,
                icon: BookOpen,
                iconColor: 'text-rose-600',
                iconBg: 'bg-rose-50',
                action: { type: 'waffg_def', search: def.term }
            });
        });

        // 5. Führerschein-Schlüsselzahlen (auch ohne führende Null, z. B. 1.01 -> 01.01)
        const isNumericKeyQuery = /^[0-9.]+$/.test(raw);
        const keyMatches = FEV_KEYS.filter((item) =>
            (isNumericKeyQuery && matchesFevKey(item.k, raw)) ||
            item.k.toLowerCase().includes(q) ||
            item.t.toLowerCase().includes(q) ||
            item.d.toLowerCase().includes(q)
        ).slice(0, 5);

        keyMatches.forEach((item) => {
            results.push({
                id: `fev-key-${item.k}`,
                group: 'Schlüsselzahl',
                badgeClass: 'bg-sky-100 text-sky-700',
                title: `${item.k} – ${item.t}`,
                subtitle: item.d,
                icon: CreditCard,
                iconColor: 'text-sky-600',
                iconBg: 'bg-sky-50',
                action: { type: 'license_key', query: item.k }
            });
        });

        // 6. Führerscheinklassen (§ 6 FeV)
        const classMatches = FEV_CLASSES.filter((cls) =>
            cls.c.toLowerCase() === q ||
            cls.t.toLowerCase().includes(q) ||
            (q.length >= 2 && cls.c.toLowerCase().startsWith(q))
        ).slice(0, 3);

        classMatches.forEach((cls) => {
            results.push({
                id: `fev-cls-${cls.c}`,
                group: 'FE-Klasse',
                badgeClass: 'bg-sky-100 text-sky-700',
                title: `Klasse ${cls.c} – ${cls.t}`,
                subtitle: cls.d,
                icon: CreditCard,
                iconColor: 'text-sky-600',
                iconBg: 'bg-sky-50',
                action: { type: 'license_classes' }
            });
        });

        // 7. Direkter BKat-Suchvorschlag (besonders hilfreich bei TBNR-Ziffern oder Verkehrsstichwörtern)
        if (raw.length >= 2) {
            results.push({
                id: 'bkat-direct-jump',
                group: 'BKat',
                badgeClass: 'bg-orange-100 text-orange-700',
                title: `Im Bußgeldkatalog nach „${raw}“ suchen`,
                subtitle: 'BKat direkt mit diesem Suchbegriff öffnen',
                icon: Gavel,
                iconColor: 'text-orange-500',
                iconBg: 'bg-orange-50',
                action: { type: 'bkat_search', query: raw }
            });
        }

        return results;
    }, [globalQuery]);

    const handleResultClick = (action) => {
        setGlobalQuery('');
        if (action.type === 'tab') {
            onSelect(action.tabId);
        } else if (onQuickJump) {
            onQuickJump(action);
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto bg-slate-50 h-full flex flex-col overflow-hidden">
            {/* --- HOME-HEADER INKL. INTEGRIERTEM UPDATE-SLIDER --- */}
            <div className="bg-slate-800/95 backdrop-blur-md px-[clamp(0.875rem,3.5vw,1.25rem)] py-[clamp(0.45rem,1.2dvh,0.85rem)] pt-safe text-white z-20 shadow-md border-b border-slate-700/70 no-print transition-colors duration-300 shrink-0">
                <style>{`
                    @keyframes marquee {
                        0% { transform: translateX(0%); }
                        100% { transform: translateX(-100%); }
                    }
                    .animate-marquee {
                        animation: marquee 30s linear infinite;
                    }
                    .pause-marquee:hover .animate-marquee {
                        animation-play-state: paused;
                    }
                `}</style>

                {/* Obere Kopfzeile */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                        <h1 className="text-[clamp(1rem,2.3dvh,1.25rem)] font-bold flex items-center gap-2 leading-tight tracking-tight">
                            <ShieldCheck className="w-5 h-5 shrink-0 text-indigo-400" />
                            <span>Home</span>
                        </h1>
                        <p className="text-slate-300 text-[clamp(0.68rem,1.5dvh,0.8rem)] opacity-90 mt-0.5 font-mono flex items-center gap-1.5 truncate">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span className="truncate">{dateTime}</span>
                        </p>
                    </div>
                    <HeaderLogo />
                </div>

                {/* Integrierter Update-Slider direkt im Header */}
                <div className="mt-1.5 bg-indigo-600/35 border border-indigo-400/30 rounded-xl px-2 py-1 flex items-center text-[clamp(0.68rem,1.5dvh,0.8rem)] font-semibold text-indigo-50 overflow-hidden pause-marquee">
                    <div className="bg-indigo-600 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider shrink-0 z-10 shadow-sm mr-2.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Update
                    </div>
                    <div className="whitespace-nowrap overflow-hidden relative flex-1 flex">
                        <div className="animate-marquee flex shrink-0 gap-8 pr-8 cursor-default">
                            <span>{updateText}</span>
                            <span>{updateText}</span>
                        </div>
                        <div className="animate-marquee flex shrink-0 gap-8 pr-8 cursor-default" aria-hidden="true">
                            <span>{updateText}</span>
                            <span>{updateText}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col px-[clamp(0.65rem,2.8vw,1rem)] py-[clamp(0.5rem,1.3dvh,0.85rem)] gap-[clamp(0.45rem,1.2dvh,0.85rem)] overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                {/* GLOBALE SCHNELLSUCHE */}
                <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 shrink-0">
                    <div className="relative">
                        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={globalQuery}
                            onChange={(e) => setGlobalQuery(e.target.value)}
                            placeholder="Schnellsuche (z. B. 01.01, Springmesser, 122600)..."
                            className="w-full pl-10 sm:pl-11 pr-10 py-[clamp(0.45rem,1.2dvh,0.8rem)] text-[clamp(0.8rem,1.9dvh,0.95rem)] font-medium bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                        {globalQuery && (
                            <button
                                type="button"
                                onClick={() => setGlobalQuery('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-500 transition-colors"
                                title="Suche leeren"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {globalQuery.trim() ? (
                    <div className="flex-1 min-h-0 overflow-y-auto space-y-2.5 animate-in fade-in duration-150 pb-2 custom-scrollbar">
                        <div className="flex items-center justify-between px-1">
                            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                                Schnellzugriff ({quickResults.length})
                            </span>
                            <button
                                type="button"
                                onClick={() => setGlobalQuery('')}
                                className="text-xs font-bold text-indigo-600 hover:underline"
                            >
                                Zurück zu Kacheln
                            </button>
                        </div>

                        {quickResults.length > 0 ? (
                            quickResults.map((res) => (
                                <button
                                    key={res.id}
                                    type="button"
                                    onClick={() => handleResultClick(res.action)}
                                    className="w-full bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all active:scale-[0.99] flex items-center gap-3.5 text-left"
                                >
                                    <div className={`p-2.5 rounded-xl ${res.iconBg} shrink-0`}>
                                        <res.icon className={`w-6 h-6 ${res.iconColor}`} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <span className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md shrink-0 ${res.badgeClass}`}>
                                                {res.group}
                                            </span>
                                            <span className="font-bold text-slate-800 text-sm truncate">
                                                {res.title}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 truncate">{res.subtitle}</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
                                </button>
                            ))
                        ) : (
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center text-sm text-slate-500">
                                Keine Treffer für „{globalQuery}“ gefunden.
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-4 gap-[clamp(0.45rem,1.3dvh,0.9rem)]">
                        {tiles.map(tile => (
                            <button 
                                key={tile.id} 
                                onClick={() => onSelect(tile.id)} 
                                className="h-full min-h-0 bg-white px-[clamp(0.5rem,2.4vw,1rem)] py-[clamp(0.35rem,1dvh,0.85rem)] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-md hover:border-indigo-200 transition-all active:scale-95 group overflow-hidden"
                            >
                                <div className={`p-[clamp(0.35rem,1.05dvh,0.75rem)] rounded-xl sm:rounded-2xl ${tile.bg} mb-[clamp(0.2rem,0.7dvh,0.5rem)] shadow-inner group-hover:scale-110 transition-transform shrink-0`}>
                                    <tile.icon className={`w-[clamp(1.5rem,4.2dvh,2.55rem)] h-[clamp(1.5rem,4.2dvh,2.55rem)] ${tile.color}`} />
                                </div>
                                <h3 className="font-bold text-slate-800 text-[clamp(0.78rem,1.95dvh,1rem)] leading-tight">{tile.title}</h3>
                                {tile.desc && <p className="text-[clamp(0.58rem,1.3dvh,0.74rem)] text-slate-500 font-medium leading-tight line-clamp-2 mt-0.5">{tile.desc}</p>}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- ADMIN-HILFSWERKZEUG: TATBESTAENDE_AUSZUG.JSON ERZEUGEN (?exportAuszug=1) ---
function TbnrAuszugExporterModal({ onClose }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'working' | 'done' | 'error'
  const [stats, setStats] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const buildAndDownloadAuszug = (rawJson, originalByteSize = null) => {
    const list = normalizeTatbestaendeList(rawJson);
    if (list.length === 0) {
      throw new Error('Die Datei enthält keine gültigen Tatbestände.');
    }

    const byTbnr = new Map();
    list.forEach((item) => {
      if (!byTbnr.has(item.tbnr)) byTbnr.set(item.tbnr, item);
    });

    const extracted = [];
    const missing = [];
    USED_APP_TBNRS.forEach((tbnr) => {
      const hit = byTbnr.get(tbnr);
      if (hit) extracted.push(hit);
      else missing.push(tbnr);
    });

    const outputJson = JSON.stringify(extracted);
    const blob = new Blob([outputJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Tatbestaende_Auszug.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 15000);

    const origSize = originalByteSize ?? new Blob([JSON.stringify(list)]).size;
    const newSize = blob.size;
    const savedPct = origSize > 0 ? Math.max(0, (1 - newSize / origSize) * 100) : 0;

    setStats({
      totalInSource: list.length,
      requestedCount: USED_APP_TBNRS.length,
      extractedCount: extracted.length,
      missing,
      origKb: (origSize / 1024).toFixed(1).replace('.', ','),
      newKb: (newSize / 1024).toFixed(1).replace('.', ','),
      savedPct: savedPct.toFixed(1).replace('.', ',')
    });
    setStatus('done');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus('working');
    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        buildAndDownloadAuszug(parsed, file.size);
      } catch (err) {
        setStatus('error');
        setErrorMsg(err?.message || 'JSON-Datei konnte nicht gelesen werden.');
      }
    };
    reader.onerror = () => {
      setStatus('error');
      setErrorMsg('Datei konnte nicht gelesen werden.');
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleExtractFromSite = async () => {
    setStatus('working');
    setErrorMsg('');
    try {
      const fullList = await loadTatbestaende();
      buildAndDownloadAuszug(fullList);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err?.message || 'Tatbestaende.json konnte nicht geladen werden.');
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-slate-800 text-white p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-emerald-400" />
            <h2 className="font-black text-sm uppercase tracking-wide">BKat-Auszug Generator</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 text-xs text-slate-700">
          <p className="leading-relaxed">
            Extrahiert genau die <strong>{USED_APP_TBNRS.length} Tatbestandsnummern</strong>, die deine Rechner und das Handbuch verwenden, in eine kompakte <strong>Tatbestaende_Auszug.json</strong>.
          </p>

          <button
            type="button"
            onClick={handleExtractFromSite}
            disabled={status === 'working'}
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            Aus aktuellem BKat dieser Webseite erzeugen
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="px-2 text-[10px] font-bold uppercase text-slate-400">oder lokal vom PC</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <label className="w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-slate-300 text-slate-700 font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>Lokale Tatbestaende.json auswählen</span>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
          </label>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-bold flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {stats && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1.5">
              <div className="font-black text-emerald-800 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Tatbestaende_Auszug.json heruntergeladen!</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 pt-1 font-mono text-[11px]">
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="block text-[9px] text-slate-400 uppercase font-sans">Einträge</span>
                  <strong>{stats.extractedCount} / {stats.totalInSource}</strong>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="block text-[9px] text-slate-400 uppercase font-sans">Daten gespart</span>
                  <strong className="text-emerald-700">{stats.savedPct} %</strong>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="block text-[9px] text-slate-400 uppercase font-sans">Vorher (Gesamt)</span>
                  <strong>{stats.origKb} KB</strong>
                </div>
                <div className="bg-white p-2 rounded-lg border border-emerald-100">
                  <span className="block text-[9px] text-slate-400 uppercase font-sans">Neu (Auszug)</span>
                  <strong className="text-emerald-700">{stats.newKb} KB</strong>
                </div>
              </div>
              {stats.missing.length > 0 && (
                <div className="pt-1 text-[10px] text-amber-800 bg-amber-50 border border-amber-200 p-2 rounded-lg">
                  <strong>Hinweis ({stats.missing.length} TBNR nicht in deiner JSON gefunden):</strong>{' '}
                  <span className="font-mono">{stats.missing.join(', ')}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [openedTabs, setOpenedTabs] = useState({});
  useEffect(() => {
    if (activeTab !== 'home') {
      setOpenedTabs((prev) => (prev[activeTab] ? prev : { ...prev, [activeTab]: true }));
    }
  }, [activeTab]);
  const [showAuszugExporter, setShowAuszugExporter] = useState(() => {
    try {
      return typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('exportAuszug') === '1';
    } catch (e) {
      return false;
    }
  });
  const [knowledgeView, setKnowledgeView] = useState('overview');
  const [knowledgeWaffgProps, setKnowledgeWaffgProps] = useState({ initialCategory: null, initialWeaponId: null, initialSearch: '' });
  const [knowledgeResetKey, setKnowledgeResetKey] = useState(0); // <--- NEU: Zähler für den Reset
  const [returnTab, setReturnTab] = useState(null);
  const [licenseDeepLink, setLicenseDeepLink] = useState(null);
  const [bkatDeepLink, setBkatDeepLink] = useState(null);

  // Zentraler Uhrzeit-Timer für die gesamte App (vermeidet parallele Timer in jedem Modul)
  const [dateTime, setDateTime] = useState(() =>
    new Date().toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr'
  );

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr');
    };
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Idee 6: Nachtmodus dauerhaft im Browser merken (localStorage)
  const [isDarkMode, setIsDarkMode] = useState(() => {
      try {
          const saved = window.localStorage.getItem('demel_dark_mode');
          if (saved !== null) return saved === 'true';
      } catch (e) {}
      return false;
  });

  useEffect(() => {
      try {
          window.localStorage.setItem('demel_dark_mode', String(isDarkMode));
      } catch (e) {}
  }, [isDarkMode]);

  const handleNavigateKnowledge = (viewId) => {
      setKnowledgeView(viewId);
      setKnowledgeWaffgProps({ initialCategory: null, initialWeaponId: null, initialSearch: '' });
      setReturnTab(activeTab); // Merkt sich den vorherigen Tab (z.B. den Rechner)
      setActiveTab('knowledge');
      setKnowledgeResetKey(prev => prev + 1); // <--- NEU: Zwingt die Wissensdatenbank zum Neuladen beim Einsprung aus dem Rechner
  };

  const handleTabChange = (tabId) => {
      setActiveTab(tabId);
      setReturnTab(null); // Setzt den Zurück-Button zurück, wenn man manuell im Menü navigiert
      
      // NEU: Wenn die Wissensdatenbank manuell geöffnet wird (z.B. übers Home),
      // wird sie immer auf die Startseite ("overview") zurückgesetzt.
      if (tabId === 'knowledge') {
          setKnowledgeView('overview');
          setKnowledgeWaffgProps({ initialCategory: null, initialWeaponId: null, initialSearch: '' });
          setKnowledgeResetKey(prev => prev + 1); // <--- NEU: Zwingt die Wissensdatenbank zum Neuladen
      }
  };

  // Idee 2: Direktsprünge aus der globalen Startseiten-Schnellsuche
  const handleQuickJump = (action) => {
      if (!action) return;
      if (action.type === 'knowledge') {
          setKnowledgeView(action.viewId);
          setKnowledgeWaffgProps({ initialCategory: null, initialWeaponId: null, initialSearch: '' });
          setReturnTab(null);
          setActiveTab('knowledge');
          setKnowledgeResetKey(prev => prev + 1);
      } else if (action.type === 'waffg_item') {
          setKnowledgeView('waffg');
          setKnowledgeWaffgProps({ initialCategory: null, initialWeaponId: action.itemId, initialSearch: '' });
          setReturnTab(null);
          setActiveTab('knowledge');
          setKnowledgeResetKey(prev => prev + 1);
      } else if (action.type === 'waffg_def') {
          setKnowledgeView('waffg');
          setKnowledgeWaffgProps({ initialCategory: 'begriffe', initialWeaponId: null, initialSearch: action.search });
          setReturnTab(null);
          setActiveTab('knowledge');
          setKnowledgeResetKey(prev => prev + 1);
      } else if (action.type === 'license_key') {
          setLicenseDeepLink({ key: Date.now(), subTab: 'keys', query: action.query });
          setReturnTab(null);
          setActiveTab('license');
      } else if (action.type === 'license_classes') {
          setLicenseDeepLink({ key: Date.now(), subTab: 'classes', query: '' });
          setReturnTab(null);
          setActiveTab('license');
      } else if (action.type === 'bkat_search') {
          setBkatDeepLink({ key: Date.now(), query: action.query });
          setReturnTab(null);
          setActiveTab('bkat');
      }
  };

  useEffect(() => { window.scrollTo(0, 0); }, [activeTab]);

  return (
    <DateTimeContext.Provider value={dateTime}>
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode: () => setIsDarkMode(!isDarkMode) }}>
      <div className={isDarkMode ? 'dark' : ''}>
        <style>{darkThemeCSS}</style>
        {showAuszugExporter && <TbnrAuszugExporterModal onClose={() => setShowAuszugExporter(false)} />}
        <div className={`app-shell font-sans text-slate-800 flex flex-col relative selection:bg-indigo-100 transition-colors duration-300 bg-slate-50 ${activeTab === 'home' ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'}`}>
          <PrintStyles />

          <div className={`app-content flex-1 relative pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] ${activeTab === 'home' ? 'min-h-0 overflow-hidden' : ''}`}>
            <div className={activeTab === 'home' ? 'h-full' : 'hidden'}>
              <HomeView onSelect={handleTabChange} onQuickJump={handleQuickJump} />
            </div>
            <div className={activeTab === 'weight' ? 'block' : 'hidden'}>
              {(activeTab === 'weight' || openedTabs.weight) && (
                <Suspense fallback={<LazyModuleLoader label="Gewichts- & Holzrechner wird geladen..." color="text-blue-600" />}>
                  <LazyWeightModule onBack={() => handleTabChange('home')} />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'speed' ? 'block' : 'hidden'}>
              {(activeTab === 'speed' || openedTabs.speed) && (
                <Suspense fallback={<LazyModuleLoader label="Geschwindigkeitsrechner wird geladen..." color="text-amber-600" />}>
                  <LazySpeedCalculator onBack={() => handleTabChange('home')} />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'age' ? 'block' : 'hidden'}>
              {(activeTab === 'age' || openedTabs.age) && (
                <Suspense fallback={<LazyModuleLoader label="Altersrechner wird geladen..." color="text-purple-600" />}>
                  <LazyAgeCalculator onBack={() => handleTabChange('home')} />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'stay' ? 'block' : 'hidden'}>
              {(activeTab === 'stay' || openedTabs.stay) && (
                <Suspense fallback={<LazyModuleLoader label="Aufenthaltsrechner wird geladen..." color="text-emerald-600" />}>
                  <LazyStayCalculator
                    onBack={() => handleTabChange('home')}
                    dateTime={dateTime}
                    HeaderLogo={HeaderLogo}
                    HeaderBackButton={HeaderBackButton}
                    InputWithIcon={InputWithIcon}
                    AppVersionFooter={AppVersionFooter}
                  />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'knowledge' ? 'block' : 'hidden'}>
              {(activeTab === 'knowledge' || openedTabs.knowledge) && (
                <Suspense fallback={<LazyModuleLoader label="Wissensdatenbank wird geladen..." color="text-teal-600" />}>
                  <LazyKnowledgeBaseView
                    key={knowledgeResetKey}
                    initialView={knowledgeView}
                    initialWaffgCat={knowledgeWaffgProps.initialCategory}
                    initialWaffgWeaponId={knowledgeWaffgProps.initialWeaponId}
                    initialWaffgSearch={knowledgeWaffgProps.initialSearch}
                    onBack={returnTab ? () => handleTabChange(returnTab) : null}
                    onGoHome={() => handleTabChange('home')}
                  />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'license' ? 'block' : 'hidden'}>
              {(activeTab === 'license' || openedTabs.license) && (
                <Suspense fallback={<LazyModuleLoader label="Führerschein-Modul wird geladen..." color="text-sky-600" />}>
                  <LazyDriverLicenseModule onBack={() => handleTabChange('home')} deepLink={licenseDeepLink} />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'info' ? 'block' : 'hidden'}>
              <InfoView onBack={() => handleTabChange('home')} />
            </div>
            <div className={activeTab === 'donate' ? 'block' : 'hidden'}>
              <DonateView onBack={() => handleTabChange('home')} />
            </div>
            <div className={activeTab === 'lashing' ? 'block' : 'hidden'}>
              {(activeTab === 'lashing' || openedTabs.lashing) && (
                <Suspense fallback={<LazyModuleLoader label="Ladungssicherungs-Rechner wird geladen..." color="text-indigo-600" />}>
                  <LazyLashingCalculator onOpenKnowledge={handleNavigateKnowledge} onBack={() => handleTabChange('home')} />
                </Suspense>
              )}
            </div>
            <div className={activeTab === 'bkat' ? 'block' : 'hidden'}>
              {(activeTab === 'bkat' || openedTabs.bkat) && (
                <Suspense fallback={<LazyModuleLoader label="Bußgeldkatalog wird geladen..." color="text-orange-600" />}>
                  <LazyBkatModule onBack={() => handleTabChange('home')} deepLink={bkatDeepLink} isActive={activeTab === 'bkat'} />
                </Suspense>
              )}
            </div>
          </div>
          <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-safe z-50 no-print transition-colors duration-300">
            <div className="w-full max-w-lg h-[4.5rem] mx-auto flex justify-evenly items-center px-2">
              <button onClick={() => handleTabChange('home')} className={`w-20 flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'text-indigo-600 bg-indigo-50 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest mt-0.5">Home</span>
              </button>
              <button onClick={() => handleTabChange('info')} className={`w-20 flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${activeTab === 'info' ? 'text-slate-800 bg-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <FileText className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest mt-0.5">Infos</span>
              </button>
              <button onClick={() => handleTabChange('donate')} className={`w-20 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${activeTab === 'donate' ? 'text-pink-600 bg-pink-50 shadow-sm' : 'text-slate-400 hover:text-pink-500 hover:bg-slate-50'}`}>
                <Heart className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
    </DateTimeContext.Provider>
  );
}
