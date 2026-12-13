import React, { useState, useEffect } from 'react';
import { Scale, AlertTriangle, CheckCircle, Info, Box, Truck, ShieldCheck, ShieldAlert, Trees, Ruler, Clock, CheckSquare, Settings, ChevronRight, ChevronDown, ChevronUp, ChevronLeft, Gavel, User, Briefcase, FileText, X, Calculator, Smartphone, RotateCw, MapPin, Gauge, Car, Zap, Caravan, Calendar, Eye, Server, Coffee, BookOpen, AlertCircle, Syringe, Scale as ScaleLaw, Key, Download, Menu, Sun, Moon, Home, Search, Shield, Users, CreditCard, CircleDashed, Baby, Bike } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { lookupTbnr } from '../shared/bkatLoader';
import { PrintButton } from '../shared/pdfExport';
import { LashingStrapIcon, SpiritLevelIcon, BtmIcon, EscooterIcon, AlkDrogenDriveIcon, HuPlaketteIcon, CannabisLeafIcon, SeatBeltHelmetIcon, LicensePlateIcon, CarTransporterIcon, TireIcon, TaxiIcon, WaffgIcon, AccidentIcon, NoSmokingIcon, ConfiscationIcon, BloodSampleIcon, LasiKnowledgeIcon, EbikeIcon, SozialIcon, Adr1000Icon, Sign237, Sign239, Sign240, Sign241, Sign244_1, Sign242_1, Sign1010_66 } from '../shared/icons';
import { HeaderLogo, HeaderBackButton, AppVersionFooter, FormulaFraction, CalculationToggle, BkatRow, BkatInlineBox } from '../shared/ui';
import { KNOWLEDGE_TOPICS } from '../data/knowledgeTopics';
import { WAFFG_CATEGORIES, WAFFG_RULES_ITEMS, WAFFG_ITEMS, WAFFG_DEFINITIONS } from '../data/waffgSearchData';

const StaticCarDiagram = ({ carConfig }) => {
    const renderWheelFeatures = (x, y, data) => (
        <g transform={`translate(${x}, ${y})`}>
            <rect x="0" y="0" width="10" height="25" fill="#0f172a" rx="1" />
            {data.chock === 'mulde' && <path d="M-4 -2 L-4 27 L14 27 L14 -2" fill="none" stroke="#94a3b8" strokeWidth="2" />}
            {(data.chock === 'front' || data.chock === 'both') && <line x1="-6" y1="-2" x2="16" y2="-2" stroke="#fde047" strokeWidth="2.5" />}
            {(data.chock === 'back' || data.chock === 'both') && <line x1="-6" y1="27" x2="16" y2="27" stroke="#fde047" strokeWidth="2.5" />}
            {data.strap && <line x1="5" y1="-10" x2="5" y2="35" stroke="#3b82f6" strokeWidth="3" opacity="0.9" />}
        </g>
    );

    return (
        <div className="flex justify-center bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-inner mb-4">
            <svg viewBox="0 0 130 160" className="w-full max-w-[160px] h-auto font-sans drop-shadow-sm print-safe">
                <g transform="translate(5, 5)">
                    <rect x="0" y="0" width="120" height="20" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" rx="2" />
                    <path d="M55 14 L60 6 L65 14" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="60" y1="6" x2="60" y2="18" stroke="#ef4444" strokeWidth="2" />
                </g>
                <g transform="translate(15, 35)">
                    {/* Schwarzer Kasten ohne Windschutzscheibe / Richtungspfeile */}
                    <rect x="25" y="10" width="50" height="90" fill="#1e293b" rx="2" />
                    
                    {renderWheelFeatures(8, 10, carConfig.fl)}
                    {renderWheelFeatures(82, 10, carConfig.fr)}
                    {renderWheelFeatures(8, 65, carConfig.rl)}
                    {renderWheelFeatures(82, 65, carConfig.rr)}
                </g>
            </svg>
        </div>
    );
};

const FahrtzweckeDropdown = ({ purposes }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div className="bg-slate-50 border border-slate-200 p-2 sm:p-3 rounded-xl flex flex-col gap-3 shadow-sm mb-4">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between w-full text-left px-1">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0">
                        <Info className="w-4 h-4 text-teal-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-700 text-xs uppercase">Erlaubte Fahrtzwecke</h4>
                        <div className="text-[10px] text-slate-500 font-medium mt-0.5">{isOpen ? 'Details ausblenden' : 'Details einblenden'}</div>
                    </div>
                </div>
                <div className="bg-white p-1.5 rounded-full shadow-sm border border-slate-200">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400"/> : <ChevronDown className="w-4 h-4 text-slate-400"/>}
                </div>
            </button>
            
            {isOpen && (
                <div className="space-y-4 pt-3 border-t border-slate-200 animate-in fade-in">
                    {purposes.includes('probe') && (
                        <div className="space-y-2">
                            <h5 className="font-black text-slate-800 text-sm">Probefahrt</h5>
                            <ul className="space-y-1.5 text-xs text-slate-700 font-medium pl-1">
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Es muss ein <strong>wirkliches Kaufinteresse</strong> bestehen. Der Fokus muss immer auf der Erprobung des Fahrzeugs liegen.</span></li>
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Eine Probefahrt kann <strong>mehrere Tage</strong> dauern (z.B. bei Wohnmobilen oder LKW). Ein PKW darf in der Regel <strong>nur 1 Tag</strong> ausgeliehen werden (VGH München).</span></li>
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div><span className="text-red-800"><strong>NICHT erlaubt:</strong> Reine Alltagsfahrten, wie z.B. eine bloße Essensabholung!</span></li>
                            </ul>
                        </div>
                    )}
                    {purposes.includes('ueberfuehrung') && (
                        <div className="space-y-2">
                            <h5 className="font-black text-slate-800 text-sm">Überführungsfahrt</h5>
                            <ul className="space-y-1.5 text-xs text-slate-700 font-medium pl-1">
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Fahrt des Käufers nach dem Kauf an einen Wohnort (auch Fahrten ins Ausland).</span></li>
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Fahrten zwischen verschiedenen Autohäusern.</span></li>
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Fahrten zum Tanken und zur Außenreinigung, sofern sie <strong>anlässlich</strong> von Probe-/Überführungsfahrten stattfinden.</span></li>
                            </ul>
                        </div>
                    )}
                    {purposes.includes('reparatur') && (
                        <div className="space-y-2">
                            <h5 className="font-black text-slate-800 text-sm">Reparatur- oder Wartungsfahrt</h5>
                            <ul className="space-y-1.5 text-xs text-slate-700 font-medium pl-1">
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Fahrten zur Beibehaltung der technischen Einsatzfähigkeit (Beseitigung von technischen Mängeln).</span></li>
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Die generelle Instandhaltung des Fahrzeugs.</span></li>
                            </ul>
                        </div>
                    )}
                    {purposes.includes('brauchtum') && (
                        <div className="space-y-2">
                            <h5 className="font-black text-slate-800 text-sm">Brauchtumspflege</h5>
                            <ul className="space-y-1.5 text-xs text-slate-700 font-medium pl-1">
                                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div><span>Teilnahme an Veranstaltungen, die der Darstellung von Oldtimer-Fahrzeugen und der Pflege des kraftfahrzeugtechnischen Kulturgutes dienen.</span></li>
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const ESCOOTER_TUNING_MODELS = [
    { brand: 'Segway-Ninebot', model: 'ZT3 Pro D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth', speed: '35-40 km/h', detection: 'Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel' },
    { brand: 'Segway-Ninebot', model: 'Max G3 D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth', speed: '45 km/h', detection: 'Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel' },
    { brand: 'Segway-Ninebot', model: 'GT3 D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth', speed: '50 km/h', detection: 'Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel' },
    { brand: 'Segway-Ninebot', model: 'F3 / F3 Pro D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth', speed: '35 km/h', detection: 'Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel' },
    { brand: 'Segway-Ninebot', model: 'F2 / F2 Pro D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth', speed: '35 km/h', detection: 'Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel' },
    { brand: 'Segway-Ninebot', model: 'E2 Pro D', method: '-', speed: '-', detection: '-' },
    { brand: 'Segway-Ninebot', model: 'E3 Pro D', method: 'Controller-Tausch gegen eine umprogrammierte Ausführung, Scooter wird geöffnet', speed: '32 km/h', detection: 'Controller ist im Trittbrett verbaut' },
    { brand: 'Segway-Ninebot', model: 'G30 D / G2 D', method: 'Lizenzcode, eingespielt über eine Web-App im Browser per Bluetooth, oder per Chip / SHFW per App bis DRV 1.7.3, darüber nur mit ST-Link', speed: '32-35 km/h', detection: 'Lizenzcode: Freischaltung durch selbst festgelegte Anzahl Druck Knöpfe und Hebel / Chip: ist im Trittbrett / SHFW: neue Firmware wird aufgespielt.' },
    { brand: 'Xiaomi', model: 'Scooter 3 / 4', method: 'Tuning Chip steckt in Lenkstange', speed: '30-35 km/h', detection: 'Chip ist in der Lenkstange eingebaut' },
    { brand: 'Xiaomi', model: 'Scooter 5 / 5 Pro / 5 Max', method: 'Tuning Chip steckt in Lenkstange', speed: '30-35 km/h', detection: 'Chip ist in der Lenkstange eingebaut' },
    { brand: 'Xiaomi', model: 'Scooter 6 Pro / 6 Ultra', method: 'Tuning Chip steckt in Lenkstange', speed: '34 km/h', detection: 'Chip ist in der Lenkstange eingebaut' },
    { brand: 'NAVEE', model: 'ST3 / ST3 Pro', method: 'Lizenzcode per Smartphone aufspielen', speed: '40 km/h', detection: 'Einschalten, linke Bremse drücken und Power Button 7 Sekunden drücken, Display ändert sich. Dann linke Bremse betätigen und dann nochmal Power Button betätigen. Dann diesen nochmals für 2 Sekunden halten. Dann ist der Scooter unlockt' },
    { brand: 'NAVEE', model: 'GT3 / GT3 Pro / GT3 Max', method: 'APK Datei per App übertragen', speed: '32 km/h', detection: '5 x bremsen + 5 x Gas geben (Roller darf noch nicht über 7 km/h laufen)' },
    { brand: 'NAVEE', model: 'XT5 Pro / XT5 Max', method: 'Lizenzcode per App', speed: '32 km/h', detection: 'Fahrmodus 4 aktivieren oder auf Handyapp den Speed release drücken' },
    { brand: 'NAVEE', model: 'XT5 Ultra', method: '-', speed: '-', detection: '-' },
    { brand: 'NAVEE', model: 'UT5 Max / NT5 Max', method: '-', speed: '-', detection: '-' },
    { brand: 'Kukirin', model: 'G2, G3, G4, G2 Ultra', method: 'Tastenkombination vom Hersteller', speed: '45 km/h', detection: 'Linker Bremshebel gedrückt halten + Ein-/Ausschalter 4 mal schnell hintereinander drücken' },
    { brand: 'Kukirin', model: 'G2 Pro, G2 Max, G2 Master, G3 Pro, A1, G4 Max', method: 'Tastenkombination vom Hersteller', speed: '55 km/h', detection: 'Bremshebel gedrückt halten und zweimal auf den Ein-/Ausschalter drücken.' },
    { brand: 'Kukirin', model: 'T3', method: 'Tastenkombination vom Hersteller', speed: 'unbekannt', detection: 'Bremshebel gedrückt halten und den Ein-/Ausschalter 6 Mal schnell hintereinander drücken.' },
    { brand: 'Kukirin', model: 'M4 Max', method: 'Tastenkombination vom Hersteller', speed: 'unbekannt', detection: 'M-Taste fünf Sekunden lang gedrückt halten' },
    { brand: 'Kukirin', model: 'S1 Max', method: 'Tastenkombination vom Hersteller', speed: 'unbekannt', detection: 'Durch sechsmaliges schnelles Drücken des Ein-/Ausschalters kann die Geschwindigkeitsbegrenzungsfunktion aktiviert werden' },
    { brand: 'Kukirin', model: 'G2 Pro VMP', method: 'Tastenkombination vom Hersteller', speed: 'unbekannt', detection: 'Geschwindigkeitsbegrenzung kann nicht aufgehoben werden' },
    { brand: 'iScooter', model: 'T4 / T8', method: '-', speed: '-', detection: '-' },
    { brand: 'Joyor', model: 'S5 / S5 Pro', method: '-', speed: '-', detection: '-' },
    { brand: 'Evercross', model: 'EV10K Pro / H5', method: 'Controller + Display und Kabeltausch', speed: 'bis 45 km/h', detection: 'Drück den "M"-Button 5 Mal um zwischen den Geschwindigkeitsmodi hin und her zu schalten' },
    { brand: 'Teverun', model: 'Fighter Mini / Blade Mini', method: 'Fernbedienung mit Relais am Controller', speed: 'bis zu 65 km/h', detection: 'Grünes Symbol bedeutet Speedlimit ist an. Fernbedienung an Oberkante des Displays, offenes Schloss drücken und halten, zusätzlich das geschlossene Schloss drücken und halten, loslassen und auf Display sollte das Schloss weg sein. (Unter dem Trittbrett ist ein zusätzliches Kabel am Controller eingebaut)' },
    { brand: 'Teverun', model: 'divers', method: 'rote / grüne Tags', speed: '25 km/h', detection: 'Grüner Tag an Display halten und schon ist Geschwindigkeitslimit aufgehoben' },
    { brand: 'RCB', model: 'EV85F / D7 NFC / R15', method: 'Tastenkombination am Power Knopf', speed: '30 km/h', detection: 'Einschalten und 6x schnell hintereinander den Einschaltknopf drücken (muss sofort geschehen, während der Controller hochfährt) ODER Bremshebel ziehen und halten und Power-Knopf fünfmal zügig drücken' },
    { brand: 'Egret', model: 'X / X Core / X Prime / GT', method: 'Tuning Controller im Trittbrett verbaut', speed: '32 km/h', detection: 'unbekannte Kombination von Bremse und Tasten am Lenker' },
    { brand: 'SoFlow', model: 'SO4 Pro / SO5 / SO6 / SO One', method: 'App schickt eine neue bbH an Scooter', speed: '30 km/h', detection: 'bbH wurde dauerhaft verändert' },
    { brand: 'Ausom', model: 'L1 ABE', method: 'Controller-Tausch, gegen den des L2', speed: '38 km/h', detection: 'bbH wurde dauerhaft verändert' },
    { brand: 'VMAX', model: 'VX2 / VX3 GT / R25', method: '-', speed: '-', detection: '-' },
    { brand: 'ePowerFun', model: 'ePF-2 / ePF-2 PRO / PULSE / PULSE+', method: 'Controller und Display tausch', speed: '28-34 km/h', detection: 'Sportmodus bis 34 km/h, Normalmodus bis 25 km/h' }
  ];

  // ============================================================================
  // WAFFENGESETZ (WaffG – Stand 22.10.2026) – VOLLSTÄNDIGE ANLAGEN-ÜBERSICHT
  // ============================================================================

const WaffgCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'messer':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Klappmesser oben */}
            <rect x="14" y="14" width="42" height="12" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M56 15 L108 15 L116 20 L100 26 L56 26 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="46" cy="20" r="2.6" fill="#ef4444" />
            {/* Feststehendes Messer unten */}
            <rect x="24" y="42" width="32" height="11" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1.8" />
            <rect x="56" y="37" width="4.5" height="21" rx="1.5" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" />
            <path d="M60.5 42 L116 42 L124 47.5 L110 53 L60.5 53 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="60" y1="62" x2="124" y2="62" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="92" y="70" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#b45309">&gt;12cm / §42a</text>
          </svg>
        );
      case 'hieb':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Schlagring links */}
            <path d="M14 48 C14 54 70 54 70 48 L67 43 H17 Z" fill="#475569" stroke="#0f172a" strokeWidth="1.8" />
            {[21, 35, 49, 63].map((cx) => (
              <circle key={cx} cx={cx} cy="34" r="6.5" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
            ))}
            {/* Teleskopschlagstock / Dolch rechts */}
            <g transform="rotate(-32 104 38)">
              <rect x="86" y="34" width="22" height="8" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
              <rect x="108" y="35.5" width="16" height="5" rx="1" fill="#64748b" stroke="#0f172a" strokeWidth="1.4" />
              <rect x="124" y="36.5" width="14" height="3" rx="1" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.2" />
              <circle cx="139" cy="38" r="2.2" fill="#ef4444" />
            </g>
          </svg>
        );
      case 'verbotene_sw':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Vollautomat */}
            <path d="M14 28 L34 25 V37 L14 42 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="34" y="24" width="48" height="12" rx="1.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="82" y1="28" x2="122" y2="28" stroke="#0f172a" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M46 36 L41 51 H49 L53 36 Z" fill="#334155" />
            <path d="M62 36 L68 56 L77 54 L71 36 Z" fill="#475569" stroke="#0f172a" strokeWidth="1.5" />
            {/* Verbotssymbol */}
            <circle cx="108" cy="48" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="98" y1="38" x2="118" y2="58" stroke="#dc2626" strokeWidth="2.5" />
            <text x="108" y="51" textAnchor="middle" fontSize="8" fontWeight="900" fill="#991b1b">§51</text>
          </svg>
        );
      case 'erlaubnis_sw':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Pistole */}
            <path d="M18 16 H86 V29 H48 L40 52 H25 L31 29 H18 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <path d="M48 29 V36 H59 V29" stroke="#334155" strokeWidth="2" />
            <line x1="25" y1="21" x2="80" y2="21" stroke="#64748b" strokeWidth="1.5" />
            {/* WBK Karte */}
            <rect x="78" y="34" width="48" height="28" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="102" y="48" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#b45309">WBK</text>
            <text x="102" y="57" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#92400e">§ 10 WaffG</text>
          </svg>
        );
      case 'freie_sw':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* SRS / Druckluft */}
            <path d="M14 18 H68 V28 H40 L34 46 H22 L27 28 H14 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            {/* PTB Kreis */}
            <circle cx="88" cy="26" r="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="88" y="29" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#059669">PTB</text>
            {/* F im Fünfeck */}
            <polygon points="116,34 128,42 123,57 109,57 104,42" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="116" y="51" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669">F</text>
            <text x="48" y="61" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#047857">ab 18 / KWS</text>
          </svg>
        );
      case 'reiz_elektro':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Spraydose links */}
            <rect x="20" y="22" width="22" height="38" rx="4" fill="#2563eb" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="25" y="14" width="12" height="8" rx="1.5" fill="#1e293b" />
            <path d="M39 17 L64 10 V24 Z" fill="#fbbf24" fillOpacity="0.45" stroke="#f59e0b" strokeWidth="1.2" />
            {/* Elektroschocker rechts */}
            <rect x="74" y="28" width="42" height="22" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="116" y1="33" x2="124" y2="33" stroke="#94a3b8" strokeWidth="3" />
            <line x1="116" y1="45" x2="124" y2="45" stroke="#94a3b8" strokeWidth="3" />
            <path d="M126 26 L120 39 H128 L122 52" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'zubehoer_mun':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Magazin links */}
            <path d="M20 14 H40 L50 56 H30 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            {/* Patrone rechts oben */}
            <rect x="64" y="16" width="38" height="13" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.6" />
            <path d="M102 16 L120 20 C123 21.5 123 23.5 120 25 L102 29 Z" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.6" />
            {/* Ziel-Laser rechts unten */}
            <rect x="64" y="42" width="32" height="12" rx="2.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="96" y1="48" x2="122" y2="48" stroke="#ef4444" strokeWidth="2.2" strokeDasharray="3 2" />
            <circle cx="123" cy="48" r="3.5" fill="#ef4444" />
          </svg>
        );
      case 'regeln':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Verbotsschild Waffen-/Messerverbotszone */}
            <circle cx="48" cy="36" r="24" fill="#fef2f2" stroke="#dc2626" strokeWidth="4" />
            <path d="M35 42 L61 24 L64 28 L44 44 Z" fill="#334155" />
            <line x1="31" y1="19" x2="65" y2="53" stroke="#dc2626" strokeWidth="4" />
            {/* Paragrafen-Badge */}
            <rect x="82" y="18" width="46" height="36" rx="6" fill="#f3e8ff" stroke="#7e22ce" strokeWidth="2" />
            <text x="105" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#6b21a8">§§ 42</text>
            <text x="105" y="46" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#7e22ce">42a–42c</text>
          </svg>
        );
      case 'begriffe':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Gesetzbuch Anlage 1 */}
            <rect x="26" y="10" width="88" height="52" rx="6" fill="#ffffff" stroke="#334155" strokeWidth="2.2" />
            <line x1="70" y1="10" x2="70" y2="62" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="36" y1="23" x2="62" y2="23" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="36" y1="32" x2="60" y2="32" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="36" y1="40" x2="58" y2="40" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <text x="92" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#dc2626">§ 1</text>
            <text x="92" y="48" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#475569">ANLAGE 1</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="20" y="16" width="100" height="40" rx="8" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="70" y="40" textAnchor="middle" fontSize="11" fontWeight="900" fill="#334155">WAFFG</text>
          </svg>
        );
    }
  };

  // Eigene SVG-Bilder für die Verbote & Regelungen (§§ 41–42c, 54 WaffG)
  const WaffgRuleSvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'rule_42_veranstaltung':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M16 44 L36 16 L56 44 Z" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" strokeLinejoin="round" />
            <path d="M36 16 V44" stroke="#fca5a5" strokeWidth="1.5" />
            <circle cx="88" cy="28" r="16" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
            <path d="M78 32 L98 22 L100 26 L84 34 Z" fill="#334155" />
            <line x1="77" y1="17" x2="99" y2="39" stroke="#dc2626" strokeWidth="2.5" />
          </svg>
        );
      case 'rule_42a_fuehren':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="18" width="38" height="22" rx="4" fill="#fff7ed" stroke="#ea580c" strokeWidth="2" />
            <path d="M26 18 V13 C26 10 38 10 38 13 V18" stroke="#ea580c" strokeWidth="2" />
            <circle cx="33" cy="29" r="3" fill="#ea580c" />
            <rect x="62" y="16" width="44" height="24" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <text x="84" y="31" textAnchor="middle" fontSize="10" fontWeight="900" fill="#b45309">§ 42a</text>
          </svg>
        );
      case 'rule_42b_fernverkehr':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="14" width="66" height="26" rx="6" fill="#eff6ff" stroke="#1e293b" strokeWidth="2" />
            <rect x="22" y="20" width="14" height="9" rx="1.5" fill="#93c5fd" />
            <rect x="40" y="20" width="14" height="9" rx="1.5" fill="#93c5fd" />
            <rect x="58" y="20" width="14" height="9" rx="1.5" fill="#93c5fd" />
            <line x1="12" y1="45" x2="82" y2="45" stroke="#475569" strokeWidth="2.2" />
            <circle cx="96" cy="28" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.2" />
            <line x1="87" y1="19" x2="105" y2="37" stroke="#dc2626" strokeWidth="2.2" />
            <text x="96" y="31" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#991b1b">42b</text>
          </svg>
        );
      case 'rule_42_5_42c_zonen':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="16" y="10" width="42" height="36" rx="5" fill="#ffffff" stroke="#dc2626" strokeWidth="2.2" />
            <circle cx="37" cy="24" r="9" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <line x1="31" y1="18" x2="43" y2="30" stroke="#dc2626" strokeWidth="2" />
            <text x="37" y="42" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#991b1b">ZONE</text>
            <circle cx="84" cy="25" r="11" fill="#f1f5f9" stroke="#334155" strokeWidth="2.2" />
            <line x1="92" y1="33" x2="103" y2="44" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
            <text x="84" y="28" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0f172a">42c</text>
          </svg>
        );
      case 'rule_41_einzelfall':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <circle cx="38" cy="18" r="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <path d="M22 44 C22 33 54 33 54 44" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <circle cx="84" cy="28" r="15" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="74" y1="18" x2="94" y2="38" stroke="#dc2626" strokeWidth="2.5" />
            <text x="84" y="31" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#991b1b">§41</text>
          </svg>
        );
      case 'rule_54_einziehung':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="14" width="44" height="28" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <rect x="20" y="20" width="12" height="14" rx="1.5" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
            <line x1="36" y1="23" x2="52" y2="23" stroke="#92400e" strokeWidth="2" />
            <line x1="36" y1="29" x2="50" y2="29" stroke="#92400e" strokeWidth="1.6" />
            <path d="M74 14 H104 L98 44 H80 Z" fill="#f1f5f9" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <text x="89" y="33" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#dc2626">§ 54</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="20" y="14" width="80" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <text x="60" y="31" textAnchor="middle" fontSize="9" fontWeight="900" fill="#991b1b">VERBOT</text>
          </svg>
        );
    }
  };

  // Maßgeschneiderte SVG-Grafiken für alle Waffen & Gegenstände aus dem WaffG
  const WeaponSvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'springmesser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="10" y="21" width="44" height="14" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <circle cx="42" cy="28" r="3.2" fill="#ef4444" stroke="#fff" strokeWidth="1" />
            <path d="M54 22 L106 22 L112 28 L96 34 L54 34 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <path d="M58 14 C64 8, 72 8, 78 14" stroke="#ef4444" strokeWidth="2" strokeDasharray="2 2" strokeLinecap="round" />
            <path d="M75 10 L79 14 L74 16" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'fallmesser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="12" y="20" width="46" height="16" rx="3" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <rect x="44" y="16" width="8" height="4" rx="1" fill="#ef4444" />
            <path d="M58 23 L102 23 L110 28 L102 33 L58 33 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <path d="M68 43 L92 43 M87 39 L92 43 L87 47" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'faustmesser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="26" y="10" width="12" height="36" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <rect x="38" y="24" width="14" height="8" fill="#475569" />
            <path d="M52 18 L102 28 L52 38 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <line x1="52" y1="28" x2="96" y2="28" stroke="#64748b" strokeWidth="1.2" />
          </svg>
        );
      case 'butterfly':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="12" y="10" width="42" height="9" rx="3" transform="rotate(-14 54 24)" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="12" y="37" width="42" height="9" rx="3" transform="rotate(14 54 32)" fill="#475569" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="52" cy="24" r="2.2" fill="#ef4444" />
            <circle cx="52" cy="32" r="2.2" fill="#ef4444" />
            <path d="M54 22 L106 23 L112 28 L96 34 L54 34 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        );
      case 'einhandmesser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M12 24 C12 20 16 19 22 19 L54 21 L54 35 L18 36 C13 36 12 32 12 24 Z" fill="#475569" stroke="#0f172a" strokeWidth="2" />
            <path d="M54 22 L98 20 C105 20 110 24 111 28 L96 34 L54 34 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="64" cy="24" r="3" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="52" cy="28" r="2" fill="#cbd5e1" />
          </svg>
        );
      case 'feststehend12':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="8" y="19" width="32" height="12" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <rect x="40" y="14" width="5" height="22" rx="1.5" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
            <path d="M45 19 L104 19 L112 25 L98 31 L45 31 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <line x1="45" y1="44" x2="112" y2="44" stroke="#f59e0b" strokeWidth="2" />
            <line x1="45" y1="40" x2="45" y2="48" stroke="#f59e0b" strokeWidth="2" />
            <line x1="112" y1="40" x2="112" y2="48" stroke="#f59e0b" strokeWidth="2" />
            <text x="78" y="53" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b45309">&gt; 12 cm</text>
          </svg>
        );
      case 'alltagsmesser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="21" width="44" height="14" rx="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
            <path d="M26 28 H34 M30 24 V32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <path d="M58 23 L96 23 C102 23 105 27 104 31 L92 33 L58 33 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
            <path d="M74 26 H84" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'hieb_stoss':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="10" y="23" width="28" height="10" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <rect x="38" y="14" width="6" height="28" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M44 21 L110 28 L44 35 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <line x1="44" y1="28" x2="104" y2="28" stroke="#64748b" strokeWidth="1.2" />
          </svg>
        );
      case 'getarnte_hieb':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M14 28 C14 17 24 14 30 20" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
            <line x1="14" y1="28" x2="54" y2="28" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
            <path d="M54 25 L108 28 L54 31 Z" fill="#cbd5e1" stroke="#ef4444" strokeWidth="1.8" strokeLinejoin="round" />
            <rect x="52" y="23" width="4" height="10" fill="#f59e0b" />
          </svg>
        );
      case 'schlagring':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M24 38 C24 44 96 44 96 38 L92 32 H28 Z" fill="#475569" stroke="#0f172a" strokeWidth="2" />
            {[32, 50, 68, 86].map((cx) => (
              <circle key={cx} cx={cx} cy="22" r="8" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
            ))}
          </svg>
        );
      case 'stahlrute':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="10" y="23" width="32" height="10" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <path d="M42 28 Q54 20 66 28 T90 28" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <circle cx="98" cy="28" r="8" fill="#334155" stroke="#ef4444" strokeWidth="2" />
          </svg>
        );
      case 'wurfstern':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M60 4 L68 20 L86 28 L68 36 L60 52 L52 36 L34 28 L52 20 Z" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="60" cy="28" r="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          </svg>
        );
      case 'nunchaku':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="16" y="14" width="11" height="34" rx="3" transform="rotate(-18 22 30)" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <rect x="93" y="14" width="11" height="34" rx="3" transform="rotate(18 98 30)" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <path d="M30 16 Q60 6 90 16" stroke="#94a3b8" strokeWidth="3" strokeDasharray="4 3" strokeLinecap="round" />
          </svg>
        );
      case 'praezisionsschleuder':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M56 46 V28 L42 12 M56 28 L70 12" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M42 12 L24 24 L70 12" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
            <path d="M56 40 H86 C94 40 96 32 90 28 H76" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'ehem_kriegswaffen':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="20" width="52" height="12" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="66" y1="24" x2="108" y2="24" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
            <path d="M32 32 L26 46 H36 L40 32 Z" fill="#475569" />
            <rect x="70" y="34" width="38" height="14" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="89" y="44" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#dc2626">ex-KWKG</text>
          </svg>
        );
      case 'vollautomat':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M10 22 L28 20 V30 L10 34 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="28" y="19" width="44" height="11" rx="1.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="72" y1="23" x2="108" y2="23" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M40 30 L35 44 H43 L47 30 Z" fill="#334155" />
            <path d="M54 30 L59 47 L67 45 L62 30 Z" fill="#475569" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M98 12 L106 12 M100 16 L110 16 M98 20 L106 20" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'pumpgun':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M22 25 L14 42 H24 L32 29 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
            <rect x="28" y="19" width="32" height="10" rx="1.5" fill="#1e293b" />
            <line x1="60" y1="21" x2="104" y2="21" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="60" y1="26" x2="96" y2="26" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="68" y="24" width="18" height="6" rx="1.5" fill="#78350f" />
            <text x="64" y="47" textAnchor="middle" fontSize="8" fontWeight="900" fill="#dc2626">&lt;95cm / Griff</text>
          </svg>
        );
      case 'getarnte_sw':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="16" y="22" width="76" height="12" rx="3" fill="#334155" stroke="#0f172a" strokeWidth="2" />
            <path d="M92 22 L108 28 L92 34 Z" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M26 22 V17 H56 V22" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="111" cy="28" r="3" fill="#ef4444" />
          </svg>
        );
      case 'wildererwaffe':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="21" width="36" height="10" rx="2" fill="#334155" />
            <rect x="64" y="22" width="44" height="6" rx="1.5" fill="#1e293b" />
            <line x1="57" y1="12" x2="57" y2="44" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
            <path d="M46 14 C52 8, 62 8, 68 14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'kurzwaffe_63':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M28 16 H78 V27 H50 L44 43 H31 L36 27 H28 Z" fill="#334155" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <rect x="74" y="34" width="38" height="14" rx="3" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5" />
            <text x="93" y="44" textAnchor="middle" fontSize="8" fontWeight="900" fill="#dc2626">&lt;6,3mm</text>
          </svg>
        );
      case 'halbautomat_mag':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M12 18 H78 V27 H52 L48 39 H38 L42 27 H12 Z" fill="#1e293b" />
            <line x1="78" y1="21" x2="108" y2="21" stroke="#0f172a" strokeWidth="3" />
            <path d="M56 27 L64 51 L73 48 L65 27 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
            <text x="92" y="45" textAnchor="middle" fontSize="8" fontWeight="900" fill="#dc2626">&gt;10/&gt;20</text>
          </svg>
        );
      case 'verbotene_salut':
      case 'salutwaffe':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M10 24 L30 22 V32 L10 37 Z" fill={id === 'verbotene_salut' ? '#334155' : '#78350f'} stroke="#0f172a" strokeWidth="1.8" />
            <rect x="30" y="21" width="32" height="9" fill="#334155" />
            <rect x="62" y="22" width="46" height="5" fill="#1e293b" />
            {[68, 74, 80, 86].map((cx) => (
              <circle key={cx} cx={cx} cy="24.5" r="1.4" fill="#f59e0b" />
            ))}
            <text x="84" y="44" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={id === 'verbotene_salut' ? '#dc2626' : '#b45309'}>
              {id === 'verbotene_salut' ? 'SALUT VERB.' : 'SALUT §39b'}
            </text>
          </svg>
        );
      case 'pistole_ha':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M22 14 H94 V26 H54 L46 46 H31 L37 26 H22 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <path d="M54 26 V33 H64 V26" stroke="#334155" strokeWidth="2" />
            <line x1="28" y1="18" x2="88" y2="18" stroke="#64748b" strokeWidth="1.5" />
          </svg>
        );
      case 'revolver_langwaffe':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M26 28 C20 35 18 42 22 47 H34 L42 30 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.8" />
            <rect x="42" y="16" width="22" height="14" rx="2" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
            <rect x="64" y="17" width="36" height="7" rx="1" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M46 30 V37 H58 V30" stroke="#334155" strokeWidth="2" />
          </svg>
        );
      case 'feuerwaffe_75j':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M18 14 H76 V25 H46 L40 42 H27 L32 25 H18 Z" fill="#475569" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="94,26 105,33 101,46 87,46 83,33" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <text x="94" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#b45309">F</text>
            <text x="64" y="52" textAnchor="middle" fontSize="7" fontWeight="900" fill="#92400e">WBK (4mm)</text>
          </svg>
        );
      case 'druckluft_frei':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M8 26 L30 22 V32 L10 38 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.8" />
            <rect x="30" y="21" width="36" height="8" rx="1.5" fill="#334155" />
            <line x1="66" y1="24" x2="108" y2="24" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="88,33 98,39 94,50 82,50 78,39" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
            <text x="88" y="46" textAnchor="middle" fontSize="9" fontWeight="900" fill="#059669">F</text>
          </svg>
        );
      case 'druckluft_erlaubnis':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M8 26 L30 22 V32 L10 38 Z" fill="#475569" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="30" y="21" width="36" height="8" rx="1.5" fill="#1e293b" />
            <line x1="66" y1="24" x2="108" y2="24" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="70" y="34" width="40" height="14" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="90" y="44" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b45309">&gt; 7,5 J</text>
          </svg>
        );
      case 'pfeilabschuss':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="14" y="21" width="48" height="12" rx="3" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M30 33 L24 45 H34 L39 33 Z" fill="#475569" />
            <line x1="62" y1="27" x2="108" y2="27" stroke="#d97706" strokeWidth="3" />
            <polygon points="112,27 102,22 102,32" fill="#d97706" />
          </svg>
        );
      case 'wesentliche_teile':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="12" y="12" width="52" height="10" rx="2" fill="#475569" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="70" y="11" width="38" height="12" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M22 32 H60 V40 H40 L35 50 H25 L28 40 H22 Z" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
            <text x="88" y="44" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#475569">SD / TEIL</text>
          </svg>
        );
      case 'srs_ptb':
      case 'srs_ohne_ptb':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M18 14 H76 V25 H46 L40 43 H27 L32 25 H18 Z" fill="#334155" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="94" cy="36" r="13" fill={id === 'srs_ptb' ? '#ecfdf5' : '#fee2e2'} stroke={id === 'srs_ptb' ? '#059669' : '#dc2626'} strokeWidth="2" />
            <text x="94" y="39" textAnchor="middle" fontSize="8" fontWeight="900" fill={id === 'srs_ptb' ? '#059669' : '#dc2626'}>PTB</text>
            {id === 'srs_ohne_ptb' && <line x1="84" y1="26" x2="104" y2="46" stroke="#dc2626" strokeWidth="2.5" />}
          </svg>
        );
      case 'schussgeraet_ohne_ptb':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="20" y="16" width="60" height="14" rx="3" fill="#475569" stroke="#0f172a" strokeWidth="2" />
            <rect x="80" y="20" width="24" height="6" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
            <path d="M36 30 L32 45 H44 L48 30 Z" fill="#d97706" stroke="#92400e" strokeWidth="1.8" />
          </svg>
        );
      case 'armbrust':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <line x1="16" y1="28" x2="100" y2="28" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M78 8 C94 18 94 38 78 48" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="78" y1="8" x2="48" y2="28" stroke="#64748b" strokeWidth="1.5" />
            <line x1="78" y1="48" x2="48" y2="28" stroke="#64748b" strokeWidth="1.5" />
            <polygon points="108,28 98,24 98,32" fill="#0f172a" />
          </svg>
        );
      case 'lunte_funken':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M12 30 C12 24 22 22 32 24 L62 24 V30 L32 30 C24 33 20 40 14 40 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.8" />
            <line x1="42" y1="22" x2="108" y2="22" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M52 13 L56 18 L50 18" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
            <text x="84" y="44" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#047857">FUNKEN &lt;1871</text>
          </svg>
        );
      case 'perkussion':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M10 32 L32 26 V34 L12 41 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.8" />
            <rect x="32" y="24" width="24" height="8" fill="#475569" />
            <line x1="56" y1="26" x2="108" y2="26" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M40 17 L44 24" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
            <text x="82" y="45" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#b45309">PERK. &lt;1871</text>
          </svg>
        );
      case 'dekowaffe':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M10 24 L28 21 V30 L10 35 Z" fill="#64748b" />
            <rect x="28" y="20" width="38" height="9" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <line x1="66" y1="23" x2="106" y2="23" stroke="#64748b" strokeWidth="3" strokeDasharray="5 2" />
            <rect x="68" y="34" width="40" height="14" rx="3" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
            <text x="88" y="44" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1d4ed8">EU DEKO</text>
          </svg>
        );
      case 'anscheinswaffe':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M18 14 H76 V25 H46 L40 43 H27 L32 25 H18 Z" fill="#64748b" stroke="#334155" strokeWidth="2" strokeDasharray="4 2" />
            <rect x="74" y="33" width="38" height="14" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="93" y="43" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b45309">§ 42a</text>
          </svg>
        );
      case 'blasrohr_harpune':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="12" y="14" width="84" height="7" rx="3" fill="#0f766e" stroke="#115e59" strokeWidth="1.5" />
            <polygon points="108,17.5 98,14 98,21" fill="#f59e0b" />
            <line x1="16" y1="38" x2="98" y2="38" stroke="#334155" strokeWidth="3" />
            <path d="M108 38 L94 32 L98 38 L94 44 Z" fill="#334155" />
            <path d="M24 38 L18 48 H28 L32 38 Z" fill="#0284c7" />
          </svg>
        );
      case 'reizstoff_ptb':
      case 'tierabwehrspray':
      case 'reizstoff_verboten':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="26" y="16" width="24" height="34" rx="4" fill={id === 'reizstoff_verboten' ? '#dc2626' : id === 'tierabwehrspray' ? '#059669' : '#2563eb'} stroke="#0f172a" strokeWidth="1.8" />
            <rect x="31" y="9" width="14" height="7" rx="1.5" fill="#1e293b" />
            <path d="M47 12 L74 6 V18 Z" fill="#fbbf24" fillOpacity="0.45" stroke="#f59e0b" strokeWidth="1.2" />
            <rect x="66" y="30" width="44" height="16" rx="4" fill={id === 'reizstoff_verboten' ? '#fee2e2' : '#ecfdf5'} stroke={id === 'reizstoff_verboten' ? '#dc2626' : '#059669'} strokeWidth="1.5" />
            <text x="88" y="41" textAnchor="middle" fontSize="8" fontWeight="900" fill={id === 'reizstoff_verboten' ? '#dc2626' : '#059669'}>
              {id === 'reizstoff_ptb' ? 'PTB' : id === 'tierabwehrspray' ? 'TIER' : 'KEIN PTB'}
            </text>
          </svg>
        );
      case 'elektro_ptb':
      case 'elektro_verboten':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="18" y="18" width="44" height="20" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <line x1="62" y1="22" x2="72" y2="22" stroke="#94a3b8" strokeWidth="3" />
            <line x1="62" y1="34" x2="72" y2="34" stroke="#94a3b8" strokeWidth="3" />
            <path d="M74 16 L68 28 H76 L70 40" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="82" y="20" width="32" height="16" rx="4" fill={id === 'elektro_ptb' ? '#ecfdf5' : '#fee2e2'} stroke={id === 'elektro_ptb' ? '#059669' : '#dc2626'} strokeWidth="1.5" />
            <text x="98" y="31" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={id === 'elektro_ptb' ? '#059669' : '#dc2626'}>
              {id === 'elektro_ptb' ? 'PTB' : 'VERB.'}
            </text>
          </svg>
        );
      case 'brand_flamme':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <polygon points="60,6 92,48 28,48" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M60 18 C67 26 69 34 60 42 C51 34 53 26 60 18 Z" fill="#f97316" stroke="#dc2626" strokeWidth="1.5" />
          </svg>
        );
      case 'zielscheinwerfer_laser':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="16" y="19" width="42" height="16" rx="3" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <rect x="28" y="13" width="18" height="6" rx="1" fill="#64748b" />
            <line x1="58" y1="27" x2="106" y2="27" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 2" />
            <circle cx="106" cy="27" r="4.5" fill="#ef4444" />
          </svg>
        );
      case 'nachtsicht_montage':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="22" y="16" width="56" height="18" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="78" cy="25" rx="6" ry="9" fill="#10b981" stroke="#065f46" strokeWidth="2" />
            <rect x="38" y="34" width="24" height="9" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="1.5" />
          </svg>
        );
      case 'verbotene_magazine':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <path d="M24 10 H44 L54 48 H34 Z" fill="#334155" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            <rect x="64" y="18" width="44" height="20" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
            <text x="86" y="31" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#dc2626">&gt;10 / &gt;20</text>
          </svg>
        );
      case 'munition_erlaubnis':
      case 'munition_frei':
      case 'munition_verboten_strafbar':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="20" y="20" width="44" height="16" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.8" />
            <rect x="16" y="18" width="5" height="20" rx="1" fill="#b45309" />
            <path d="M64 20 L84 24 C88 26 88 30 84 32 L64 36 Z" fill={id === 'munition_verboten_strafbar' ? '#dc2626' : id === 'munition_frei' ? '#059669' : '#94a3b8'} stroke="#0f172a" strokeWidth="1.8" />
            <text x="102" y="31" textAnchor="middle" fontSize="8" fontWeight="900" fill={id === 'munition_verboten_strafbar' ? '#dc2626' : id === 'munition_frei' ? '#059669' : '#b45309'}>
              {id === 'munition_frei' ? 'PM I' : id === 'munition_erlaubnis' ? 'MES' : 'VERB.'}
            </text>
          </svg>
        );
      case 'munition_betaeubung_reiz':
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="18" y="21" width="40" height="14" rx="2" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
            <path d="M58 21 L76 28 L58 35 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.6" />
            <line x1="76" y1="28" x2="88" y2="28" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="86" y="12" width="28" height="13" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
            <text x="100" y="21" textAnchor="middle" fontSize="7" fontWeight="900" fill="#dc2626">REIZ</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 120 56" className={className} fill="none">
            <rect x="20" y="16" width="80" height="24" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="60" y="31" textAnchor="middle" fontSize="9" fontWeight="900" fill="#334155">WAFFG</text>
          </svg>
        );
    }
  };

  function WaffgKnowledgeSection({ initialCategory = null, initialWeaponId = null, initialSearch = '' } = {}) {
    // Homescreen = activeCat === null (Übersichtsbilder aller Kategorien ohne oberen Slider)
    const [activeCat, setActiveCat] = useState(() => {
      if (initialCategory) return initialCategory;
      if (initialWeaponId) {
        const found = WAFFG_ITEMS.find((i) => i.id === initialWeaponId);
        if (found) return found.category;
      }
      return null;
    });
    const [searchTerm, setSearchTerm] = useState(initialSearch || '');
    const [selectedItem, setSelectedItem] = useState(() => {
      if (!initialWeaponId) return null;
      return WAFFG_ITEMS.find((i) => i.id === initialWeaponId) || null;
    });
    const [openDefGroups, setOpenDefGroups] = useState({ abschn2: true });

    const toggleDefGroup = (groupId) => {
      setOpenDefGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
    };

    const handleSelectCategory = (catId) => {
      setActiveCat(catId);
      window.scrollTo(0, 0);
    };

    const statusBadgeClass = (status) => {
      if (status === 'verboten') return 'bg-red-100 text-red-700 border-red-200';
      if (status === 'erlaubnis') return 'bg-amber-100 text-amber-800 border-amber-200';
      if (status === 'fuehrverbot') return 'bg-orange-100 text-orange-800 border-orange-200';
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    };

    const actionBoxStyle = (level) => {
      if (level === 'verboten') return { bg: 'bg-red-50 border-red-200', title: 'text-red-800', pill: 'bg-red-600 text-white', text: 'text-red-900' };
      if (level === 'erlaubnis') return { bg: 'bg-amber-50 border-amber-200', title: 'text-amber-900', pill: 'bg-amber-600 text-white', text: 'text-amber-950' };
      return { bg: 'bg-emerald-50 border-emerald-200', title: 'text-emerald-900', pill: 'bg-emerald-600 text-white', text: 'text-emerald-950' };
    };

    const levelChipClass = (level) => {
      if (level === 'verboten') return 'bg-red-50 text-red-700 border-red-200';
      if (level === 'erlaubnis') return 'bg-amber-50 text-amber-800 border-amber-200';
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    };

    // Fasst Straftaten bzw. OWis aus Besitz, Führen und Schießen sauber ohne Dopplungen zusammen
    const collectLegalEntries = (item, field) => {
      const actions = [
        { tag: 'Besitz/Erwerb', data: item.besitz },
        { tag: 'Führen', data: item.fuehren },
        { tag: 'Schießen', data: item.schiessen }
      ].filter((a) => a.data && a.data[field]);

      const activeEntries = [];
      actions.forEach(({ tag, data }) => {
        const val = data[field].trim();
        const isNegativeOnly =
          /^keine(\s+nach\s+dem\s+waffg\.?|\s+eigenständige.*)?$/i.test(val) ||
          /^nicht\s+anwendbar/i.test(val);
        if (isNegativeOnly) return;

        const existing = activeEntries.find((e) => e.text === val);
        if (existing) {
          existing.tags.push(tag);
        } else {
          activeEntries.push({ tags: [tag], text: val });
        }
      });

      return activeEntries;
    };

    const getCategoryCountLabel = (catId) => {
      if (catId === 'begriffe') {
        const count = WAFFG_DEFINITIONS.reduce((acc, g) => acc + g.items.length, 0);
        return `${count} Begriffe`;
      }
      if (catId === 'regeln') return `${WAFFG_RULES_ITEMS.length} Vorschriften`;
      const count = WAFFG_ITEMS.filter((i) => i.category === catId).length;
      return `${count} ${count === 1 ? 'Art' : 'Arten'}`;
    };

    const activeCatObj = WAFFG_CATEGORIES.find((c) => c.id === activeCat) || null;

    const filteredItems = React.useMemo(() => {
      const q = searchTerm.trim().toLowerCase();
      if (q) {
        return WAFFG_ITEMS.filter((item) => {
          const actionText = [item.besitz, item.fuehren, item.schiessen]
            .filter(Boolean)
            .map((a) => `${a.label || ''} ${a.detail || ''} ${a.straftat || ''} ${a.owi || ''}`)
            .join(' ')
            .toLowerCase();
          return (
            item.name.toLowerCase().includes(q) ||
            item.shortRef.toLowerCase().includes(q) ||
            item.definition.toLowerCase().includes(q) ||
            actionText.includes(q)
          );
        });
      }
      if (!activeCat) return [];
      return WAFFG_ITEMS.filter((item) => item.category === activeCat);
    }, [activeCat, searchTerm]);

    const filteredRules = React.useMemo(() => {
      const q = searchTerm.trim().toLowerCase();
      if (!q) return [];
      return WAFFG_RULES_ITEMS.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.shortRef.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.straftat.toLowerCase().includes(q) ||
          r.owi.toLowerCase().includes(q)
      );
    }, [searchTerm]);

    const filteredDefinitions = React.useMemo(() => {
      const q = searchTerm.trim().toLowerCase();
      if (!q) return [];
      const matches = [];
      WAFFG_DEFINITIONS.forEach((group) => {
        group.items.forEach((def) => {
          if (
            def.term.toLowerCase().includes(q) ||
            def.text.toLowerCase().includes(q) ||
            def.nr.toLowerCase().includes(q) ||
            group.groupTitle.toLowerCase().includes(q)
          ) {
            matches.push({ ...def, groupTitle: group.groupTitle, groupRef: group.groupRef });
          }
        });
      });
      return matches;
    }, [searchTerm]);

    const renderActionCard = (title, data) => {
      if (!data) return null;
      const s = actionBoxStyle(data.level);
      return (
        <div className={`p-3 rounded-xl border space-y-2 ${s.bg}`}>
          <div className="flex items-center justify-between gap-2">
            <span className={`text-[11px] font-black uppercase tracking-wide ${s.title}`}>{title}</span>
            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${s.pill}`}>{data.label}</span>
          </div>
          <p className={`text-xs leading-relaxed ${s.text}`}>{data.detail}</p>
          {(data.straftat || data.owi) && (
            <div className="pt-2 border-t border-black/10 space-y-1.5">
              {data.straftat && (
                <div className="bg-white/80 border border-red-200/80 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-red-800 mb-0.5">
                    <Gavel className="w-3 h-3 shrink-0" /> Straftat (§§ 51, 52 WaffG)
                  </div>
                  <p className="text-[11px] text-red-950 leading-snug font-medium">{data.straftat}</p>
                </div>
              )}
              {data.owi && (
                <div className="bg-white/80 border border-amber-200/80 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-amber-800 mb-0.5">
                    <AlertTriangle className="w-3 h-3 shrink-0" /> OWi (§ 53 WaffG)
                  </div>
                  <p className="text-[11px] text-amber-950 leading-snug font-medium">{data.owi}</p>
                </div>
              )}
            </div>
          )}
        </div>
      );
    };

    // Karte für jeden Gegenstand in den Unterkategorien: eigenes Bild + direkte Anzeige von Straftaten & OWis
    const renderWeaponItemCard = (item) => {
      const straftaten = collectLegalEntries(item, 'straftat');
      const owis = collectLegalEntries(item, 'owi');

      return (
        <div
          key={item.id}
          onClick={() => setSelectedItem(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedItem(item);
            }
          }}
          className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 hover:border-red-300 hover:shadow-md transition-all cursor-pointer space-y-2.5 text-left"
        >
          {/* Kopfbereich: Eigenes Bild + Titel + Status */}
          <div className="flex items-start gap-3">
            <div className="w-24 sm:w-28 shrink-0 bg-slate-50 rounded-xl p-2 border border-slate-100 flex items-center justify-center">
              <WeaponSvg id={item.id} className="w-full h-14" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${statusBadgeClass(item.status)}`}>
                  {item.badge}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              </div>
              <h4 className="font-black text-slate-800 text-xs sm:text-sm leading-snug">{item.name}</h4>
              <div className="text-[10px] font-mono text-slate-400 mt-0.5">{item.shortRef}</div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {item.besitz && (
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${levelChipClass(item.besitz.level)}`}>
                    Besitz: {item.besitz.level === 'verboten' ? 'Verboten' : item.besitz.level === 'erlaubnis' ? 'Erlaubnis' : 'Frei'}
                  </span>
                )}
                {item.fuehren && (
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${levelChipClass(item.fuehren.level)}`}>
                    Führen: {item.fuehren.level === 'verboten' ? 'Verboten' : item.fuehren.level === 'erlaubnis' ? 'Erlaubnis' : 'Frei'}
                  </span>
                )}
                {item.schiessen && (
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${levelChipClass(item.schiessen.level)}`}>
                    Schießen: {item.schiessen.level === 'verboten' ? 'Verboten' : item.schiessen.level === 'erlaubnis' ? 'Erlaubnis' : 'Frei'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Kurzbeschreibung */}
          <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50 px-2.5 py-2 rounded-xl border border-slate-100">
            {item.definition}
          </p>

          {/* Direkte Anzeige: Straftaten & OWis */}
          <div className="space-y-1.5">
            <div className="bg-red-50 border border-red-200/80 rounded-xl p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-red-800 mb-1">
                <Gavel className="w-3.5 h-3.5 shrink-0" />
                <span>Straftaten (§§ 51, 52 WaffG)</span>
              </div>
              {straftaten.length > 0 ? (
                <div className="space-y-1">
                  {straftaten.map((entry, idx) => (
                    <p key={idx} className="text-[11px] text-red-950 leading-snug">
                      <strong className="text-red-800">{entry.tags.join(' / ')}:</strong> {entry.text}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-red-900/75 italic">Keine Straftat nach dem WaffG.</p>
              )}
            </div>

            <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-amber-800 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Ordnungswidrigkeiten (§ 53 WaffG)</span>
              </div>
              {owis.length > 0 ? (
                <div className="space-y-1">
                  {owis.map((entry, idx) => (
                    <p key={idx} className="text-[11px] text-amber-950 leading-snug">
                      <strong className="text-amber-800">{entry.tags.join(' / ')}:</strong> {entry.text}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-amber-900/75 italic">Keine OWi nach dem WaffG.</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end text-[10px] font-bold text-red-600 pt-0.5">
            <span>Details (Besitz, Führen, Schießen) öffnen</span>
            <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
          </div>
        </div>
      );
    };

    // Karte für eine Regelung (§§ 41–42c, 54 WaffG) mit eigenem Bild + Straftat & OWi
    const renderRuleItemCard = (rule) => (
      <div
        key={rule.id}
        className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 space-y-2.5"
      >
        <div className="flex items-start gap-3">
          <div className="w-24 sm:w-28 shrink-0 bg-slate-50 rounded-xl p-2 border border-slate-100 flex items-center justify-center">
            <WaffgRuleSvg id={rule.id} className="w-full h-14" />
          </div>
          <div className="min-w-0 flex-1">
            <span className={`inline-block text-[9px] font-black uppercase px-2 py-0.5 rounded-full border mb-1 ${statusBadgeClass(rule.status)}`}>
              {rule.badge}
            </span>
            <h4 className="font-black text-slate-800 text-xs sm:text-sm leading-snug">{rule.name}</h4>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">{rule.shortRef}</div>
          </div>
        </div>

        <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50 px-2.5 py-2 rounded-xl border border-slate-100">
          {rule.description}
        </p>

        <div className="space-y-1.5">
          <div className="bg-red-50 border border-red-200/80 rounded-xl p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-red-800 mb-0.5">
              <Gavel className="w-3.5 h-3.5 shrink-0" />
              <span>Straftat (§§ 51, 52 WaffG)</span>
            </div>
            <p className="text-[11px] text-red-950 leading-snug">{rule.straftat}</p>
          </div>
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-amber-800 mb-0.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Ordnungswidrigkeit (§ 53 WaffG)</span>
            </div>
            <p className="text-[11px] text-amber-950 leading-snug">{rule.owi}</p>
          </div>
        </div>
      </div>
    );

    return (
      <div className="space-y-3 animate-in fade-in">
        {/* Schnellsuche */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Waffe, Begriff oder § suchen (z. B. Taser, Springmesser, 42b)..."
              className="w-full pl-9 pr-8 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ZURÜCK-LEISTE INNERHALB EINER UNTERKATEGORIE */}
        {!searchTerm && activeCat && activeCatObj && (
          <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>WaffG-Übersicht</span>
            </button>
            <div className="text-right min-w-0">
              <div className="font-black text-slate-800 text-xs truncate">{activeCatObj.label}</div>
              <div className="text-[10px] font-bold text-slate-400">{getCategoryCountLabel(activeCatObj.id)}</div>
            </div>
          </div>
        )}

        {/* WAFFG-HOMESCREEN: ÜBERSICHTSBILDER ALLER WAFFENARTEN (OHNE SLIDER) */}
        {!searchTerm && !activeCat ? (
          <div className="space-y-3 animate-in fade-in">
            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0">
                <WaffgIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Waffengesetz (WaffG – Stand 10/2026)</h3>
                <p className="text-[11px] text-slate-500">Wähle eine Waffenart aus, um alle Gegenstände inkl. Straftaten &amp; OWis anzuzeigen.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {WAFFG_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-red-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                >
                  <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                    <WaffgCategorySvg id={cat.id} className="w-full h-16" />
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                    {getCategoryCountLabel(cat.id)}
                  </span>
                  <div className="font-black text-slate-800 text-xs leading-snug">
                    {cat.label}
                  </div>
                  <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                    {cat.subtitle}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : !searchTerm && activeCat === 'begriffe' ? (
          /* UNTERKATEGORIE: BEGRIFFSBESTIMMUNGEN (ANLAGE 1 WAFFG) */
          <div className="space-y-2.5 animate-in fade-in">
            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-red-700">
                <BookOpen className="w-5 h-5 shrink-0" />
                <div>
                  <h3 className="font-black uppercase tracking-wide text-xs">Anlage 1 (zu § 1 Abs. 4) WaffG</h3>
                  <p className="text-[10px] text-slate-500 font-medium">Alle waffenrechtlichen &amp; technischen Begriffsbestimmungen</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const allOpen = WAFFG_DEFINITIONS.every((g) => openDefGroups[g.groupId]);
                  if (allOpen) {
                    setOpenDefGroups({});
                  } else {
                    const next = {};
                    WAFFG_DEFINITIONS.forEach((g) => { next[g.groupId] = true; });
                    setOpenDefGroups(next);
                  }
                }}
                className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 shrink-0 transition-colors"
              >
                {WAFFG_DEFINITIONS.every((g) => openDefGroups[g.groupId]) ? 'Alle zu' : 'Alle auf'}
              </button>
            </div>

            {WAFFG_DEFINITIONS.map((group) => {
              const isOpen = Boolean(openDefGroups[group.groupId]);
              return (
                <div key={group.groupId} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleDefGroup(group.groupId)}
                    className={`w-full p-3.5 text-left flex items-center justify-between gap-2 transition-colors ${
                      isOpen ? 'bg-red-50/70 border-b border-red-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-black text-slate-800 text-xs leading-snug">{group.groupTitle}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">{group.groupRef} · {group.items.length} Begriffe</div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-red-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-3 space-y-2 animate-in fade-in duration-150">
                      {group.items.map((def) => (
                        <div key={`${group.groupId}-${def.nr}`} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="font-black text-slate-800 text-xs leading-snug">{def.term}</span>
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500 shrink-0">
                              {def.nr}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">{def.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : !searchTerm && activeCat === 'regeln' ? (
          /* UNTERKATEGORIE: VERBOTE (§§ 41–42c, 54 WAFFG) MIT EIGENEN BILDERN, STRAFTATEN & OWIS */
          <div className="space-y-2.5 animate-in fade-in">
            {WAFFG_RULES_ITEMS.map((rule) => renderRuleItemCard(rule))}
          </div>
        ) : (
          /* UNTERKATEGORIE WAFFENARTEN ODER AKTIVE SUCHE – ALLE GEGENSTÄNDE MIT BILD, STRAFTATEN & OWIS */
          <div className="space-y-2.5 animate-in fade-in">
            {searchTerm && (
              <div className="text-[11px] font-bold text-slate-500 px-1">
                {filteredItems.length} Gegenstände · {filteredRules.length} Verbote · {filteredDefinitions.length} Begriffe für „{searchTerm}“
              </div>
            )}

            {filteredItems.length === 0 && filteredRules.length === 0 && filteredDefinitions.length === 0 ? (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
                Keine passenden Einträge im Waffengesetz gefunden.
              </div>
            ) : (
              <>
                {filteredItems.length > 0 && (
                  <div className="space-y-2.5">
                    {filteredItems.map((item) => renderWeaponItemCard(item))}
                  </div>
                )}

                {searchTerm && filteredRules.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-red-700 px-1 pt-1">
                      <ShieldAlert className="w-4 h-4" />
                      <span className="text-xs font-black uppercase tracking-wide">Verbote &amp; Regelungen (§§ 41–42c, 54)</span>
                    </div>
                    {filteredRules.map((rule) => renderRuleItemCard(rule))}
                  </div>
                )}

                {searchTerm && filteredDefinitions.length > 0 && (
                  <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
                    <div className="flex items-center gap-1.5 text-red-700 pb-1.5 border-b border-slate-100">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-xs font-black uppercase tracking-wide">Begriffsbestimmungen (Anlage 1 WaffG)</span>
                    </div>
                    {filteredDefinitions.map((def, idx) => (
                      <div key={`search-def-${idx}`} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-black text-slate-800 text-xs leading-snug">{def.term}</span>
                          <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500 shrink-0">
                            {def.nr}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-medium mb-1">{def.groupTitle}</div>
                        <p className="text-xs text-slate-700 leading-relaxed">{def.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* DETAIL-MODAL BEIM ANTIPPEN EINER WAFFE */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="bg-white w-full max-w-md max-h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-200"
              style={{ maxHeight: 'calc(100dvh - 2rem)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal-Kopf */}
              <div className="p-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50 shrink-0">
                <div>
                  <span className={`inline-block text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border mb-1 ${statusBadgeClass(selectedItem.status)}`}>
                    {selectedItem.badge}
                  </span>
                  <h3 className="font-black text-slate-900 text-base leading-tight">{selectedItem.name}</h3>
                  <div className="text-[11px] font-mono text-slate-500 mt-0.5">{selectedItem.shortRef}</div>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 bg-white rounded-full border border-slate-200 text-slate-500 hover:text-red-600 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal-Inhalt */}
              <div className="p-4 pb-6 flex-1 min-h-0 overflow-y-auto overscroll-contain space-y-3 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 flex items-center justify-center">
                  <WeaponSvg id={selectedItem.id} className="w-48 h-20" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {selectedItem.definition}
                </p>

                {/* Besitzen / Erwerben inkl. Straftat & OWi */}
                {renderActionCard('Besitzen & Erwerben', selectedItem.besitz)}

                {/* Führen inkl. Straftat & OWi */}
                {renderActionCard('Führen', selectedItem.fuehren)}

                {/* Schießen (falls einschlägig) inkl. Straftat & OWi */}
                {renderActionCard('Schießen', selectedItem.schiessen)}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // UNFALL – ÜBERSICHTSKATEGORIEN & SVG-GRAFIKEN (OHNE SLIDER, WIE WAFFG)
  // ============================================================================
  const UNFALL_CATEGORIES = [
    { id: 'bremsspur', label: 'Bremsspur → v₀', subtitle: 'Ausgangsgeschwindigkeit aus Bremsspur', badge: 'Rechner', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' },
    { id: 'driftspur', label: 'Driftspur → v', subtitle: 'Kurvengeschwindigkeit (Sehne & Pfeilhöhe)', badge: 'Rechner', accent: 'bg-emerald-50 border-emerald-100', badgeColor: 'bg-emerald-100 text-emerald-700' },
    { id: 'monobild', label: 'Monobildverfahren', subtitle: 'Maschenmaße, Hochstativ & Drohne', badge: 'Vermessung', accent: 'bg-blue-50 border-blue-100', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'pkw_person', label: 'PKW vs. Person', subtitle: 'Anstoßphasen, Wurfweite & Abwicklung', badge: 'Fußgänger-VU', accent: 'bg-orange-50 border-orange-100', badgeColor: 'bg-orange-100 text-orange-800' },
    { id: 'fotografie', label: 'Fotografie (Lumix)', subtitle: 'FZ 1000: ISO, Blende & Zeit', badge: 'Lumix FZ 1000', accent: 'bg-indigo-50 border-indigo-100', badgeColor: 'bg-indigo-100 text-indigo-700' }
  ];

  const UnfallCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'bremsspur':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Fahrbahn */}
            <line x1="8" y1="50" x2="132" y2="50" stroke="#475569" strokeWidth="1.8" />
            {/* Schwellweg gestrichelt */}
            <line x1="20" y1="48" x2="46" y2="48" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="3 2" />
            {/* Bremsspur schwarz */}
            <line x1="46" y1="48" x2="108" y2="48" stroke="#0f172a" strokeWidth="3.6" />
            {/* Geisterfahrzeug links */}
            <path d="M14 46 V39 L19 33 H32 L38 39 L43 41 V46 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="20" cy="46" r="3" fill="#94a3b8" />
            <circle cx="36" cy="46" r="3" fill="#94a3b8" />
            {/* Fahrzeug im Stillstand rechts */}
            <path d="M98 46 V39 L103 33 H116 L122 39 L127 41 V46 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="104" cy="46" r="3" fill="#0f172a" />
            <circle cx="120" cy="46" r="3" fill="#0f172a" />
            {/* Trennlinien */}
            <line x1="46" y1="22" x2="46" y2="56" stroke="#dc2626" strokeWidth="1.3" strokeDasharray="2.5 2" />
            <line x1="108" y1="22" x2="108" y2="56" stroke="#059669" strokeWidth="1.3" strokeDasharray="2.5 2" />
            {/* Maßpfeil Bremsspur */}
            <line x1="48" y1="60" x2="106" y2="60" stroke="#dc2626" strokeWidth="1.8" />
            <text x="77" y="18" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b91c1c">v = √(2·a·s)</text>
          </svg>
        );
      case 'driftspur':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Bogenförmige Driftspur */}
            <path d="M18 44 Q70 12 122 44" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M24 50 Q70 22 116 50" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 2.5" fill="none" />
            {/* Sehne S */}
            <line x1="24" y1="40" x2="116" y2="40" stroke="#2563eb" strokeWidth="2" />
            <circle cx="24" cy="40" r="2.8" fill="#2563eb" />
            <circle cx="116" cy="40" r="2.8" fill="#2563eb" />
            {/* Pfeilhöhe h */}
            <line x1="70" y1="28" x2="70" y2="40" stroke="#dc2626" strokeWidth="2" />
            <circle cx="70" cy="28" r="2.5" fill="#dc2626" />
            {/* Radius-Linien */}
            <line x1="24" y1="40" x2="70" y2="64" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3 2" />
            <line x1="116" y1="40" x2="70" y2="64" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3 2" />
            <circle cx="70" cy="64" r="2.6" fill="#059669" />
            <text x="70" y="15" textAnchor="middle" fontSize="8" fontWeight="900" fill="#047857">v = √(a_q · R)</text>
          </svg>
        );
      case 'monobild':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Perspektivische Masche */}
            <polygon points="36,14 104,14 122,52 18,52" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <line x1="36" y1="14" x2="122" y2="52" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1="104" y1="14" x2="18" y2="52" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="3 2" />
            {/* 4 Passpunkte */}
            <circle cx="36" cy="14" r="3.5" fill="#dc2626" />
            <circle cx="104" cy="14" r="3.5" fill="#dc2626" />
            <circle cx="18" cy="52" r="3.5" fill="#dc2626" />
            <circle cx="122" cy="52" r="3.5" fill="#dc2626" />
            {/* Kamera */}
            <rect x="56" y="57" width="28" height="11" rx="3" fill="#1e293b" />
            <circle cx="70" cy="62.5" r="2.8" fill="#38bdf8" />
          </svg>
        );
      case 'pkw_person':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* PKW Seitenansicht */}
            <path d="M12 48 V36 L22 25 H48 L60 36 L74 39 V48 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
            <path d="M24 27 H36 V35 H18 Z M38 27 H47 L55 35 H38 Z" fill="#dbeafe" stroke="#475569" strokeWidth="1.1" />
            <circle cx="25" cy="48" r="6" fill="#1e293b" />
            <circle cx="62" cy="48" r="6" fill="#1e293b" />
            {/* Abwickellänge rot gestrichelt */}
            <path d="M76 54 L76 39 L60 34 L48 24" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="3 2" strokeLinecap="round" />
            {/* Fußgänger */}
            <circle cx="98" cy="24" r="4.5" fill="#0f172a" />
            <line x1="98" y1="29" x2="98" y2="43" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="98" y1="33" x2="90" y2="39" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="98" y1="33" x2="106" y2="39" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="98" y1="43" x2="93" y2="54" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="98" y1="43" x2="103" y2="54" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            {/* Fahrbahn & Wurfweite */}
            <line x1="8" y1="55" x2="132" y2="55" stroke="#334155" strokeWidth="2" />
            <line x1="78" y1="63" x2="124" y2="63" stroke="#eab308" strokeWidth="2.4" />
            <polygon points="129,63 122,59.5 122,66.5" fill="#eab308" />
          </svg>
        );
      case 'fotografie':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Kamera links */}
            <rect x="14" y="20" width="54" height="36" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <path d="M26 20 L31 13 H47 L52 20 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="41" cy="38" r="12" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.5" />
            <circle cx="41" cy="38" r="6" fill="#312e81" />
            <circle cx="44" cy="35" r="2" fill="#ffffff" />
            <circle cx="58" cy="27" r="2.2" fill="#22c55e" />
            {/* Belichtungsdreieck rechts */}
            <polygon points="103,12 127,54 79,54" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" strokeLinejoin="round" />
            <text x="103" y="34" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#3730a3">BLENDE</text>
            <text x="103" y="43" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#1d4ed8">ZEIT</text>
            <text x="103" y="51" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#059669">ISO</text>
            {/* Hinweisband unten */}
            <rect x="20" y="58" width="100" height="11" rx="3" fill="#e0e7ff" stroke="#818cf8" strokeWidth="1" />
            <text x="70" y="66" textAnchor="middle" fontSize="6.8" fontWeight="900" fill="#3730a3">Lumix FZ 1000 · max. ISO 1600</text>
          </svg>
        );
      default:
        return null;
    }
  };

  const KINDERSITZ_CATEGORIES = [
    { id: 'sitz', label: 'Kindersitzpflicht', subtitle: '< 12 Jahre & < 150 cm, ECE-Normen', badge: '§ 21 StVO', accent: 'bg-pink-50 border-pink-100', badgeColor: 'bg-pink-100 text-pink-700' },
    { id: 'helm', label: 'Helmpflicht', subtitle: 'Krafträder > 20 km/h & ECE 22.05/06', badge: '§ 21a Abs. 2', accent: 'bg-indigo-50 border-indigo-100', badgeColor: 'bg-indigo-100 text-indigo-700' },
    { id: 'ausnahmen', label: 'Gurt-Ausnahmen', subtitle: 'Haus-zu-Haus, Schrittgeschw. & Bus', badge: '§ 21a Abs. 1', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'tatbestande', label: 'Tatbestände (BKat)', subtitle: 'Gurt, Kindersitz & Helm inkl. TBNRs', badge: 'Bußgelder', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' }
  ];

  const KindersitzCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'sitz':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* ISOFIX-Basis / Sockel */}
            <rect x="20" y="55" width="52" height="7" rx="3" fill="#334155" />
            <rect x="14" y="57.5" width="9" height="3.5" rx="1" fill="#64748b" />
            {/* Kindersitz-Schale mit Kopfstütze & Seitenwange */}
            <path
              d="M23 11 C23 8 27 7 32 7 C37 7 40 9.5 41 14 L45 36 C46 40 49 42 54 42 H67 C71 42 74 45 74 49 V55 H31 C25 55 21 51 20 45 L17 19 C16.5 14 19 11 23 11 Z"
              fill="#fbcfe8"
              stroke="#be185d"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Innenpolster / Rückenlehne */}
            <path
              d="M26 15 C28 13 33 13 35 16 L39 39 C40 43 44 46 49 46 H65"
              stroke="#db2777"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
            {/* Kind-Silhouette im Sitz */}
            <circle cx="48" cy="21" r="6" fill="#be185d" fillOpacity="0.22" stroke="#be185d" strokeWidth="1.8" />
            <path
              d="M42 30 C42 28 45 27 49 27 C53 27 56 29 56 34 V42 H43 Z"
              fill="#be185d"
              fillOpacity="0.18"
              stroke="#be185d"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* 5-Punkt-Gurt & zentrales Gurtschloss */}
            <path d="M40 28 L49 38 M55 29 L49 38 M49 38 V44" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="46.2" y="35.5" width="5.6" height="5" rx="1.2" fill="#e11d48" stroke="#ffffff" strokeWidth="0.9" />
            {/* Info-Plakette rechts (< 150 cm UND < 12 J.) */}
            <rect x="82" y="13" width="48" height="46" rx="7" fill="#ffffff" stroke="#ec4899" strokeWidth="1.8" />
            <rect x="82" y="13" width="48" height="12" rx="6" fill="#fce7f3" />
            <text x="106" y="21.5" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#9d174d">PFLICHT</text>
            <text x="106" y="34.5" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#be185d">&lt; 150 cm</text>
            <text x="106" y="43.5" textAnchor="middle" fontSize="6.2" fontWeight="800" fill="#94a3b8">UND</text>
            <text x="106" y="53" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#be185d">&lt; 12 J.</text>
          </svg>
        );
      case 'helm':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Integral-Motorradhelm (Schale mit Kinnpartie) */}
            <path
              d="M17 44 C15 24 29 10 49 10 C67 10 80 19 83 34 L86 45 C87 50 83 54 77 55 L52 57 C39 58 26 57 20 53 C17.5 51 17 48 17 44 Z"
              fill="#e0e7ff"
              stroke="#312e81"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Dekorstreifen oben auf der Helmschale */}
            <path d="M27 20 C37 13 54 12 67 17" stroke="#6366f1" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.6" />
            {/* Konturiertes Visier */}
            <path
              d="M52 24 C63 23 75 25 81 30 L83 39 C75 41 62 41 53 39 C49 38 47 34 48 29 C48.5 26 50 24.3 52 24 Z"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Visier-Lichtreflex */}
            <path d="M55 27.5 L72 28.5" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
            {/* Visier-Gelenk & Kinnbelüftung */}
            <circle cx="44" cy="34" r="3" fill="#ffffff" stroke="#312e81" strokeWidth="1.6" />
            <path d="M68 48 H79" stroke="#312e81" strokeWidth="2" strokeLinecap="round" />
            {/* Nackenpolster / Unterkante */}
            <path d="M21 53 C34 57 52 57 74 55" stroke="#312e81" strokeWidth="3.2" strokeLinecap="round" />
            {/* ECE R 22 Prüfsiegel rechts */}
            <circle cx="111" cy="36" r="18" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.1" />
            <circle cx="111" cy="36" r="14.5" stroke="#c7d2fe" strokeWidth="1.2" strokeDasharray="2.5 2" />
            <text x="111" y="34" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#312e81">ECE</text>
            <text x="111" y="44.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#4f46e5">R 22</text>
          </svg>
        );
      case 'ausnahmen':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Autositz mit angeschnallter Person */}
            <rect x="14" y="10" width="56" height="52" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.9" />
            {/* Kopfstütze & Kopf */}
            <rect x="27" y="14" width="18" height="10" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="1.3" />
            <circle cx="36" cy="24" r="6" fill="#ffffff" stroke="#78350f" strokeWidth="1.8" />
            {/* Oberkörper */}
            <path
              d="M23 56 V41 C23 35 28 32 36 32 C44 32 49 35 49 41 V56"
              fill="#ffffff"
              stroke="#78350f"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* 3-Punkt-Sicherheitsgurt diagonal + Beckengurt */}
            <line x1="25" y1="33" x2="48" y2="52" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
            <line x1="24" y1="52" x2="49" y2="52" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
            {/* Markantes Gurtschloss mit rotem Auslöser */}
            <rect x="49" y="46" width="14" height="11" rx="2.2" fill="#334155" stroke="#0f172a" strokeWidth="1.3" />
            <rect x="52" y="48.5" width="8" height="4.5" rx="1" fill="#ef4444" />
            {/* Paragrafen-Karte rechts (§ 21a Abs. 1) */}
            <rect x="77" y="13" width="52" height="46" rx="7" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <rect x="77" y="13" width="52" height="14" rx="6" fill="#fef3c7" />
            <text x="103" y="23" textAnchor="middle" fontSize="8" fontWeight="900" fill="#92400e">§ 21a (1)</text>
            <text x="103" y="37" textAnchor="middle" fontSize="7" fontWeight="800" fill="#78350f">Paket · Bus</text>
            <text x="103" y="48" textAnchor="middle" fontSize="7" fontWeight="800" fill="#78350f">Schrittg.</text>
          </svg>
        );
      case 'tatbestande':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Richterhammer links */}
            <g transform="rotate(-38 35 34)">
              <rect x="22" y="19" width="24" height="13" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="2.1" />
              <line x1="27" y1="19.5" x2="27" y2="31.5" stroke="#b91c1c" strokeWidth="1.6" />
              <line x1="41" y1="19.5" x2="41" y2="31.5" stroke="#b91c1c" strokeWidth="1.6" />
              <rect x="31.2" y="32" width="5.6" height="23" rx="2.4" fill="#991b1b" />
            </g>
            {/* Schlagblock */}
            <rect x="13" y="54" width="28" height="6" rx="2.5" fill="#7f1d1d" />
            {/* Bußgeld-Karte rechts */}
            <rect x="57" y="12" width="72" height="48" rx="8" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <rect x="57" y="12" width="72" height="14" rx="7" fill="#fee2e2" />
            <text x="93" y="22" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#991b1b">BKAT · TBNR</text>
            <text x="93" y="36.5" textAnchor="middle" fontSize="8.8" fontWeight="900" fontFamily="monospace" fill="#1e293b">121172 · 121600</text>
            <rect x="65" y="42" width="56" height="13" rx="4" fill="#dc2626" />
            <text x="93" y="51" textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#ffffff">15–70 € · 1 Pkt</text>
          </svg>
        );
      default:
        return null;
    }
  };

  const KZ_CATEGORIES = [
    { id: 'kurzzeit', label: 'Kurzzeitkennzeichen', subtitle: 'Gelbes Feld, Probe & Überführung', badge: '§ 42 FZV', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'ausfuhr', label: 'Ausfuhrkennzeichen', subtitle: 'Rotes Feld, fest verbunden, Export', badge: '§ 45 FZV', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' },
    { id: 'rote', label: 'Rote Kennzeichen', subtitle: '06-Händler, Scheinheft & Aufzeichnung', badge: '§ 41 FZV', accent: 'bg-rose-50 border-rose-100', badgeColor: 'bg-rose-100 text-rose-700' },
    { id: 'oldtimer', label: 'Rote Oldtimer', subtitle: '07-Kennzeichen, Brauchtum & Pflege', badge: '§ 43 FZV', accent: 'bg-orange-50 border-orange-100', badgeColor: 'bg-orange-100 text-orange-800' },
    { id: 'verskennz', label: 'Versicherungskennzeichen', subtitle: 'Farben Schwarz/Blau/Grün & PflVG', badge: 'ab 01. März', accent: 'bg-cyan-50 border-cyan-100', badgeColor: 'bg-cyan-100 text-cyan-800' }
  ];

  const KzCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'kurzzeit':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="10" y="18" width="120" height="36" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="10" y="18" width="13" height="36" rx="3" fill="#1d4ed8" />
            <text x="16.5" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">D</text>
            <text x="64" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#0f172a">FR 0412</text>
            {/* Gelbes Ablaufdatum-Feld */}
            <rect x="106" y="18" width="24" height="36" rx="2" fill="#facc15" stroke="#0f172a" strokeWidth="1.8" />
            <text x="118" y="29" textAnchor="middle" fontSize="7" fontWeight="900" fill="#0f172a">15</text>
            <line x1="110" y1="32" x2="126" y2="32" stroke="#0f172a" strokeWidth="1" />
            <text x="118" y="40" textAnchor="middle" fontSize="7" fontWeight="900" fill="#0f172a">07</text>
            <line x1="110" y1="43" x2="126" y2="43" stroke="#0f172a" strokeWidth="1" />
            <text x="118" y="51" textAnchor="middle" fontSize="7" fontWeight="900" fill="#0f172a">26</text>
          </svg>
        );
      case 'ausfuhr':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="10" y="18" width="120" height="36" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="10" y="18" width="13" height="36" rx="3" fill="#1d4ed8" />
            <text x="16.5" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">D</text>
            <text x="64" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#0f172a">FR 123A</text>
            {/* Rotes Ablaufdatum-Feld */}
            <rect x="106" y="18" width="24" height="36" rx="2" fill="#dc2626" stroke="#0f172a" strokeWidth="1.8" />
            <text x="118" y="29" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">30</text>
            <line x1="110" y1="32" x2="126" y2="32" stroke="#ffffff" strokeWidth="1" />
            <text x="118" y="40" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">08</text>
            <line x1="110" y1="43" x2="126" y2="43" stroke="#ffffff" strokeWidth="1" />
            <text x="118" y="51" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">26</text>
          </svg>
        );
      case 'rote':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="10" y="18" width="120" height="36" rx="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2.6" />
            <rect x="10" y="18" width="13" height="36" rx="3" fill="#1d4ed8" />
            <text x="16.5" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">D</text>
            <text x="76" y="42" textAnchor="middle" fontSize="15" fontWeight="900" fontFamily="monospace" fill="#dc2626">FR 06123</text>
          </svg>
        );
      case 'oldtimer':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="10" y="18" width="120" height="36" rx="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2.6" />
            <rect x="10" y="18" width="13" height="36" rx="3" fill="#1d4ed8" />
            <text x="16.5" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">D</text>
            <text x="76" y="42" textAnchor="middle" fontSize="15" fontWeight="900" fontFamily="monospace" fill="#dc2626">FR 07123</text>
          </svg>
        );
      case 'verskennz':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Drei kleine Versicherungskennzeichen (Schwarz, Blau, Grün) */}
            <rect x="16" y="14" width="32" height="44" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
            <text x="32" y="33" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#0f172a">XYZ</text>
            <text x="32" y="47" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#0f172a">789</text>

            <rect x="54" y="14" width="32" height="44" rx="4" fill="#ffffff" stroke="#2563eb" strokeWidth="2.2" />
            <text x="70" y="33" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#2563eb">DEF</text>
            <text x="70" y="47" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#2563eb">456</text>

            <rect x="92" y="14" width="32" height="44" rx="4" fill="#ffffff" stroke="#16a34a" strokeWidth="2.2" />
            <text x="108" y="33" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#16a34a">GHI</text>
            <text x="108" y="47" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="monospace" fill="#16a34a">012</text>
          </svg>
        );
      default:
        return null;
    }
  };

  const LASI_CATEGORIES = [
    { id: 'grundlagen', label: 'Grundlagen & Kippgefahr', subtitle: 'Formschluss, Winkel α & Verdrehschutz', badge: 'VDI 2700', accent: 'bg-indigo-50 border-indigo-100', badgeColor: 'bg-indigo-100 text-indigo-700' },
    { id: 'berechnung', label: 'Formeln, c- & µ-Werte', subtitle: 'Niederzurren, Gewichtsklassen & Reibwerte', badge: 'Berechnung', accent: 'bg-blue-50 border-blue-100', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'aufbau', label: 'Aufbau, Einziehung & BKat', subtitle: 'Code L/XL, >30% Einziehung & TBNRs', badge: 'DIN 12642', accent: 'bg-emerald-50 border-emerald-100', badgeColor: 'bg-emerald-100 text-emerald-700' },
    { id: 'ablegereife', label: 'Ablegereife', subtitle: 'Zurrgurte, Ketten & Antirutschmatten', badge: 'Prüfung', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' }
  ];

  const LasiCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'grundlagen':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Palette mit Zurrgurt links */}
            <rect x="18" y="24" width="44" height="30" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <line x1="12" y1="56" x2="72" y2="56" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <path d="M14 55 L18 24 H62 L66 55" stroke="#4f46e5" strokeWidth="3" strokeLinejoin="round" />
            {/* Kippgefahr-Skizze rechts */}
            <rect x="88" y="14" width="32" height="42" rx="3" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="104" cy="30" r="3.2" fill="#ef4444" />
            <line x1="104" y1="30" x2="104" y2="56" stroke="#3b82f6" strokeWidth="2" />
            <line x1="104" y1="56" x2="120" y2="56" stroke="#3b82f6" strokeWidth="2" />
            <text x="110" y="46" fontSize="8" fontWeight="900" fill="#1e293b">b&gt;c</text>
          </svg>
        );
      case 'berechnung':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Formelbox */}
            <rect x="14" y="12" width="112" height="48" rx="8" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
            <text x="26" y="40" fontSize="13" fontWeight="900" fontStyle="italic" fill="#1e3a8a">n =</text>
            <line x1="50" y1="36" x2="116" y2="36" stroke="#334155" strokeWidth="1.8" />
            <text x="83" y="30" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">F_G · (c − µ)</text>
            <text x="83" y="49" textAnchor="middle" fontSize="9" fontWeight="800" fill="#4f46e5">2 · µ · sin(α) · STF</text>
          </svg>
        );
      case 'aufbau':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* LKW-Koffer mit CODE XL */}
            <rect x="14" y="16" width="76" height="32" rx="3" fill="#d1fae5" stroke="#059669" strokeWidth="2.2" />
            <rect x="26" y="23" width="52" height="16" rx="3" fill="#059669" />
            <text x="52" y="34" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">CODE XL</text>
            {/* Zugmaschine */}
            <path d="M94 48 V26 H112 L122 36 V48 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="30" cy="54" r="6" fill="#1e293b" />
            <circle cx="46" cy="54" r="6" fill="#1e293b" />
            <circle cx="110" cy="54" r="6" fill="#1e293b" />
          </svg>
        );
      case 'ablegereife':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Gurtband mit Einschnitt */}
            <rect x="14" y="24" width="68" height="20" rx="2" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
            <polygon points="44,24 50,35 56,24" fill="#ffffff" stroke="#dc2626" strokeWidth="1.6" />
            <text x="48" y="57" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b91c1c">&gt; 10 % Riss</text>
            {/* 3 Etiketten-Farben (PES/PA/PP) */}
            <rect x="94" y="16" width="32" height="11" rx="2" fill="#3b82f6" />
            <text x="110" y="24" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">PES</text>
            <rect x="94" y="30" width="32" height="11" rx="2" fill="#10b981" />
            <text x="110" y="38" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">PA</text>
            <rect x="94" y="44" width="32" height="11" rx="2" fill="#8B4513" />
            <text x="110" y="52" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ffffff">PP</text>
          </svg>
        );
      default:
        return null;
    }
  };

  const EBIKE_CATEGORIES = [
    { id: 'pedelec25', label: 'Pedelec (25 km/h)', subtitle: 'Max. 250 W, nur mit Treten, helmfrei', badge: 'Fahrrad', accent: 'bg-emerald-50 border-emerald-100', badgeColor: 'bg-emerald-100 text-emerald-700' },
    { id: 'spedelec45', label: 'S-Pedelec (45 km/h)', subtitle: 'Kl. AM, Kennzeichen, Helm & Fahrbahn', badge: 'Kfz / 45 km/h', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' },
    { id: 'ebike25', label: 'E-Bike (ohne Treten)', subtitle: 'Gasgriff bis 25 km/h, Mofa & Helm', badge: 'Mofa ≤ 25', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' }
  ];

  const EbikeCategorySvg = ({ id, className = 'w-full h-16' }) => {
    const isSpedelec = id === 'spedelec45';
    const isMofa = id === 'ebike25';
    const badgeFill = isSpedelec ? '#fee2e2' : isMofa ? '#fef3c7' : '#d1fae5';
    const badgeStroke = isSpedelec ? '#dc2626' : isMofa ? '#d97706' : '#059669';
    const badgeText = isSpedelec ? '#b91c1c' : isMofa ? '#b45309' : '#047857';
    const speedLabel = isSpedelec ? '45 km/h' : isMofa ? 'Mofa 25' : '25 km/h';

    return (
      <svg viewBox="0 0 140 72" className={className} fill="none">
        {/* Fahrrad / Zweirad */}
        <circle cx="32" cy="48" r="13" stroke="#1e293b" strokeWidth="2.8" />
        <circle cx="80" cy="48" r="13" stroke="#1e293b" strokeWidth="2.8" />
        <path d="M32 48 L48 28 H68 L80 48 M32 48 L56 48 L68 28 M48 28 L44 20 H53 M68 28 L72 20 H64" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* E-Motor Blitz */}
        <path d="M56 39 L52 46 H57 L53 53" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Versicherungskennzeichen hinten bei S-Pedelec & E-Bike Mofa */}
        {(isSpedelec || isMofa) && (
          <rect x="10" y="34" width="11" height="14" rx="1.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.2" />
        )}
        {/* Geschwindigkeits-Badge rechts */}
        <rect x="92" y="16" width="42" height="22" rx="5" fill={badgeFill} stroke={badgeStroke} strokeWidth="1.8" />
        <text x="113" y="30" textAnchor="middle" fontSize="8.5" fontWeight="900" fill={badgeText}>{speedLabel}</text>
        <text x="113" y="50" textAnchor="middle" fontSize="7" fontWeight="800" fill="#64748b">
          {isSpedelec ? 'Kl. AM + Helm' : isMofa ? 'Ohne Treten' : 'Ohne Helm'}
        </text>
      </svg>
    );
  };

  const PKW_CATEGORIES = [
    { id: 'regeln', label: 'Regeln & Matrix', subtitle: 'Gewichtsklassen, Winkel & Spiegelung', badge: 'VDI 2700 8.1', accent: 'bg-blue-50 border-blue-100', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'sonderfaelle', label: 'Sonderfälle & Verbote', subtitle: 'Rückwärts/VB 3, Zugende & ohne Keile', badge: 'Wichtig', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' },
    { id: 'bilder', label: 'Verladebilder (1–6)', subtitle: 'Alle 6 VDI-Bilder inkl. Gurt- & Keil-Legende', badge: 'Schemata', accent: 'bg-indigo-50 border-indigo-100', badgeColor: 'bg-indigo-100 text-indigo-700' },
    { id: 'technik', label: 'Technik & Kontrolle', subtitle: 'Gurte, Controller, Keile & 6-Schritte-Check', badge: 'Checkliste', accent: 'bg-emerald-50 border-emerald-100', badgeColor: 'bg-emerald-100 text-emerald-700' }
  ];

  const PkwCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'regeln':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <rect x="16" y="12" width="108" height="48" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
            <rect x="16" y="12" width="108" height="14" rx="5" fill="#1e293b" />
            <line x1="56" y1="12" x2="56" y2="60" stroke="#cbd5e1" strokeWidth="1.4" />
            <line x1="92" y1="12" x2="92" y2="60" stroke="#cbd5e1" strokeWidth="1.4" />
            <line x1="16" y1="38" x2="124" y2="38" stroke="#cbd5e1" strokeWidth="1.4" />
            <line x1="16" y1="49" x2="124" y2="49" stroke="#cbd5e1" strokeWidth="1.4" />
            <text x="36" y="22" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#ffffff">MASSE</text>
            <text x="74" y="22" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#ffffff">WINKEL</text>
            <text x="108" y="22" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#ffffff">VB</text>
            <text x="36" y="34" textAnchor="middle" fontSize="7" fontWeight="800" fill="#334155">≤ 2 t</text>
            <text x="74" y="34" textAnchor="middle" fontSize="7" fontWeight="800" fill="#334155">±25°</text>
            <text x="108" y="34" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#4f46e5">1, 5</text>
            <text x="36" y="46" textAnchor="middle" fontSize="7" fontWeight="800" fill="#334155">2–3 t</text>
            <text x="74" y="46" textAnchor="middle" fontSize="7" fontWeight="800" fill="#334155">±25°</text>
            <text x="108" y="46" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#4f46e5">6, 5</text>
          </svg>
        );
      case 'sonderfaelle':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            <polygon points="44,12 72,58 16,58" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.4" strokeLinejoin="round" />
            <line x1="44" y1="26" x2="44" y2="41" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <circle cx="44" cy="49" r="2.2" fill="#dc2626" />
            <rect x="80" y="16" width="48" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" />
            <text x="104" y="27" textAnchor="middle" fontSize="8" fontWeight="900" fill="#b91c1c">VB 3 ≠ Rückw.</text>
            <rect x="80" y="38" width="48" height="16" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="104" y="49" textAnchor="middle" fontSize="8" fontWeight="900" fill="#92400e">Max ±25°</text>
          </svg>
        );
      case 'bilder':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* PKW Draufsicht waagerecht mit Gurten & Keilen */}
            <rect x="34" y="20" width="72" height="32" rx="4" fill="#1e293b" />
            {/* 4 Räder */}
            <rect x="44" y="12" width="16" height="7" rx="1.5" fill="#0f172a" />
            <rect x="80" y="12" width="16" height="7" rx="1.5" fill="#0f172a" />
            <rect x="44" y="53" width="16" height="7" rx="1.5" fill="#0f172a" />
            <rect x="80" y="53" width="16" height="7" rx="1.5" fill="#0f172a" />
            {/* Blaue Autotransportgurte (Diagonal VB 1) */}
            <line x1="75" y1="15.5" x2="102" y2="15.5" stroke="#3b82f6" strokeWidth="3.2" />
            <line x1="38" y1="56.5" x2="66" y2="56.5" stroke="#3b82f6" strokeWidth="3.2" />
            {/* Gelbe Radkeile */}
            <line x1="98" y1="10" x2="98" y2="21" stroke="#eab308" strokeWidth="3" />
            <line x1="42" y1="51" x2="42" y2="62" stroke="#eab308" strokeWidth="3" />
            <line x1="62" y1="51" x2="62" y2="62" stroke="#eab308" strokeWidth="3" />
            {/* Fahrtrichtungspfeil */}
            <path d="M114 36 H128 M123 31 L128 36 L123 41" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'technik':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Gurt-Etikett links */}
            <rect x="14" y="16" width="54" height="40" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="41" y="31" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1d4ed8">LC 1500</text>
            <text x="41" y="42" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#334155">STF 330</text>
            <text x="41" y="51" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#64748b">k ≥ 0,5</text>
            {/* Checkliste rechts */}
            <rect x="78" y="14" width="48" height="44" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <path d="M86 26 L90 30 L97 22 M86 42 L90 46 L97 38" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="102" y1="27" x2="119" y2="27" stroke="#065f46" strokeWidth="2" strokeLinecap="round" />
            <line x1="102" y1="43" x2="119" y2="43" stroke="#065f46" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      default:
        return null;
    }
  };

  // ============================================================================
  // UNFALLRECHNER: BREMSSPUR & KONTROLLIERTE DRIFTSPUR (OHNE ZUSATZEINGABEN)
  // ============================================================================
  const BREMSSPUR_DECEL_OPTIONS = [
    { id: 'asphalt_trocken_pkw', val: 7.5, label: 'Asphalt trocken – PKW (Standard) (7,5 m/s²)' },
    { id: 'asphalt_trocken_pkw_mod', val: 8.0, label: 'Asphalt trocken – PKW modern / sportlich (8,0 m/s²)' },
    { id: 'asphalt_trocken_lkw', val: 6.0, label: 'Asphalt trocken – LKW (6,0 m/s²)' },
    { id: 'asphalt_trocken_krad', val: 6.5, label: 'Asphalt trocken – Kraftrad (6,5 m/s²)' },
    { id: 'asphalt_nass_pkw', val: 5.5, label: 'Asphalt nass – PKW (5,5 m/s²)' },
    { id: 'asphalt_nass_lkw', val: 4.5, label: 'Asphalt nass – LKW (4,5 m/s²)' },
    { id: 'pflaster_trocken', val: 5.5, label: 'Kopfsteinpflaster trocken (5,5 m/s²)' },
    { id: 'pflaster_nass', val: 3.5, label: 'Kopfsteinpflaster nass (3,5 m/s²)' },
    { id: 'schotter', val: 4.5, label: 'Schotter / unbefestigt (4,5 m/s²)' },
    { id: 'schnee', val: 2.5, label: 'Festgefahrener Schnee (2,5 m/s²)' },
    { id: 'glatteis', val: 1.2, label: 'Glatteis (1,2 m/s²)' }
  ];

  const DRIFTSPUR_LAT_OPTIONS = [
    { id: 'asphalt_trocken_pkw', val: 7.0, label: 'Asphalt trocken – PKW Normal (7,0 m/s²)' },
    { id: 'asphalt_trocken_sport', val: 8.0, label: 'Asphalt trocken – PKW sportlich / Breitreifen (8,0 m/s²)' },
    { id: 'asphalt_trocken_lkw', val: 5.0, label: 'Asphalt trocken – LKW / Transporter (5,0 m/s²)' },
    { id: 'asphalt_nass_pkw', val: 5.0, label: 'Asphalt nass – PKW (5,0 m/s²)' },
    { id: 'pflaster_trocken', val: 5.0, label: 'Kopfsteinpflaster trocken (5,0 m/s²)' },
    { id: 'pflaster_nass', val: 3.2, label: 'Kopfsteinpflaster nass (3,2 m/s²)' },
    { id: 'schotter', val: 4.0, label: 'Schotter / unbefestigt (4,0 m/s²)' },
    { id: 'schnee', val: 2.2, label: 'Festgefahrener Schnee (2,2 m/s²)' },
    { id: 'glatteis', val: 1.2, label: 'Glatteis (1,2 m/s²)' }
  ];

  function UnfallBremsspurCalculator() {
    const [distanceStr, setDistanceStr] = useState('');
    const [selectedOptionId, setSelectedOptionId] = useState('asphalt_trocken_pkw');
    const [customDecelStr, setCustomDecelStr] = useState('');

    const selectedOption = BREMSSPUR_DECEL_OPTIONS.find(o => o.id === selectedOptionId) || null;
    const decel = selectedOptionId === 'CUSTOM'
      ? parseFloat(String(customDecelStr).replace(',', '.'))
      : (selectedOption ? selectedOption.val : 7.5);
    const distance = parseFloat(String(distanceStr).replace(',', '.'));

    const isValid = !isNaN(distance) && distance > 0 && !isNaN(decel) && decel > 0;
    const schwellzeit = 0.2; // Standard-Schwellzeit t_s = 0,2 s (ohne zusätzliches Eingabefeld)

    const calc = React.useMemo(() => {
      if (!isValid) return null;
      const vSpurMs = Math.sqrt(2 * decel * distance);
      const vSpurKmh = vSpurMs * 3.6;
      const v0Ms = vSpurMs + (decel * schwellzeit) / 2;
      const v0Kmh = v0Ms * 3.6;
      const schwellwegM = v0Ms * schwellzeit - (decel * schwellzeit * schwellzeit) / 6;
      const bremszeitS = vSpurMs / decel;
      return {
        vSpurMs,
        vSpurKmh,
        v0Ms,
        v0Kmh,
        schwellwegM,
        bremszeitS
      };
    }, [isValid, decel, distance]);

    const fmt = (n, digits = 1) => Number(n).toFixed(digits).replace('.', ',');

    return (
      <div className="space-y-3 animate-in fade-in">
        {/* Hauptkarte exakt wie Screenshot */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          {/* Header */}
          <div className="flex items-start gap-2.5 pb-3 border-b border-slate-100">
            <Gauge className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <h3 className="font-black uppercase tracking-wide text-xs sm:text-sm text-red-700 leading-tight">
                Bremsspur → Ausgangsgeschwindigkeit
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Bremsung bis zum Stillstand (ohne Kollision am Ende)
              </p>
            </div>
          </div>

          {/* Schematische Darstellung */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3">
            <div className="text-[10px] font-black uppercase tracking-wide text-slate-500 text-center mb-2 leading-snug">
              Schematische Darstellung: Bremsspur ohne Kollision (v<sub>Ende</sub> = 0)
            </div>
            <svg viewBox="0 0 340 116" className="w-full h-auto block">
              {/* Beschriftungen oben */}
              <text x="52" y="15" textAnchor="middle" fontSize="9" fontWeight="900" fill="#b45309">v₀ (Ausgang)</text>
              <text x="114" y="15" textAnchor="middle" fontSize="9" fontWeight="900" fill="#dc2626">Spurbeginn</text>
              <text x="276" y="15" textAnchor="middle" fontSize="9" fontWeight="900" fill="#059669">Stillstand (v = 0)</text>

              {/* Vertikale Referenzlinien */}
              <line x1="52" y1="21" x2="52" y2="90" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3.5 3" />
              <line x1="114" y1="21" x2="114" y2="90" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="3.5 3" />
              <line x1="276" y1="21" x2="276" y2="90" stroke="#059669" strokeWidth="1.6" strokeDasharray="3.5 3" />

              {/* Fahrzeug bei v0 (Start) */}
              <g transform="translate(42, 46)">
                <path d="M4,20 V11 L10,3 H28 L37,11 L46,14 V20 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" strokeLinejoin="round" opacity="0.85" />
                <circle cx="13" cy="20" r="4.2" fill="#94a3b8" />
                <circle cx="37" cy="20" r="4.2" fill="#94a3b8" />
              </g>

              {/* Fahrzeug im Stillstand */}
              <g transform="translate(266, 46)">
                <path d="M4,20 V11 L10,3 H28 L37,11 L46,14 V20 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M11,5 H20 V10 H7 Z M22,5 H28 L34,10 H22 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="0.9" />
                <circle cx="13" cy="20" r="4.5" fill="#0f172a" />
                <circle cx="13" cy="20" r="1.8" fill="#cbd5e1" />
                <circle cx="37" cy="20" r="4.5" fill="#0f172a" />
                <circle cx="37" cy="20" r="1.8" fill="#cbd5e1" />
              </g>

              {/* Fahrbahnlinie */}
              <line x1="34" y1="70" x2="326" y2="70" stroke="#334155" strokeWidth="1.8" />
              {/* Schwellweg gestrichelt */}
              <line x1="52" y1="67.5" x2="114" y2="67.5" stroke="#f59e0b" strokeWidth="3.2" strokeDasharray="5 4" />
              {/* Bremsspur dick schwarz */}
              <line x1="114" y1="67.5" x2="276" y2="67.5" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />

              {/* Maßpfeil Schwellweg */}
              <line x1="52" y1="86" x2="114" y2="86" stroke="#d97706" strokeWidth="1.8" />
              <text x="83" y="102" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#b45309">Schwellweg (t_s)</text>

              {/* Maßpfeil Bremsspur */}
              <line x1="120" y1="86" x2="270" y2="86" stroke="#dc2626" strokeWidth="2" />
              <polygon points="114,86 122,82.5 122,89.5" fill="#dc2626" />
              <polygon points="276,86 268,82.5 268,89.5" fill="#dc2626" />
              <text x="195" y="102" textAnchor="middle" fontSize="9" fontWeight="900" fill="#b91c1c">Bremsspur s (gemessen)</text>
            </svg>
          </div>

          {/* Eingabe 1: Gemessene Bremsspurlänge s */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Gemessene Bremsspurlänge s (in Metern)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Ruler className="w-4 h-4" />
              </div>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0"
                value={distanceStr}
                onChange={(e) => setDistanceStr(e.target.value)}
                placeholder="z.B. 24.5"
                className="w-full pl-10 pr-4 py-2.5 text-base font-medium bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Eingabe 2: Fahrbahnzustand / Verzögerung a */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
              <label className="block text-[11px] font-bold text-slate-500 uppercase">
                Fahrbahnzustand / Verzögerung a
              </label>
              <span className="text-[11px] font-mono font-bold text-red-700 bg-red-50 border border-red-100 px-2 py-0.5 rounded-md shrink-0">
                {!isNaN(decel) && decel > 0 ? `${fmt(decel, 1)} m/s²` : '— m/s²'}
              </span>
            </div>

            {selectedOptionId === 'CUSTOM' ? (
              <div className="flex gap-1.5">
                <div className="relative flex-1">
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="0"
                    value={customDecelStr}
                    onChange={(e) => setCustomDecelStr(e.target.value)}
                    placeholder="z.B. 7.2"
                    autoFocus
                    className="w-full pl-3.5 pr-12 py-2.5 text-base font-semibold bg-white border-2 border-red-500 rounded-xl text-slate-800 focus:outline-none shadow-sm"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs font-bold text-slate-400 pointer-events-none">m/s²</span>
                </div>
                <button
                  type="button"
                  onClick={() => { setSelectedOptionId('asphalt_trocken_pkw'); setCustomDecelStr(''); }}
                  className="px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                  title="Zurück zur Auswahl"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <select
                value={selectedOptionId}
                onChange={(e) => setSelectedOptionId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-semibold bg-white border-2 border-red-500 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 shadow-sm cursor-pointer"
              >
                {BREMSSPUR_DECEL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
                <option disabled>────────────────────</option>
                <option value="CUSTOM">Eigener Verzögerungswert (m/s²)...</option>
              </select>
            )}
          </div>
        </div>

        {/* Ergebniskarte */}
        {calc && (
          <div className="space-y-3 animate-in slide-in-from-bottom-3 duration-300">
            <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-2xl p-4 text-white shadow-xl">
              <div className="text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-85 mb-1">
                  Ausgangsgeschwindigkeit v₀ (inkl. t<sub>s</sub> = 0,2 s)
                </p>
                <div className="text-5xl font-black tracking-tighter">
                  {fmt(calc.v0Kmh, 1)} <span className="text-xl font-bold opacity-80">km/h</span>
                </div>
                <div className="text-xs font-mono opacity-85 mt-0.5">
                  ({fmt(calc.v0Ms, 2)} m/s)
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/20 grid grid-cols-2 gap-2 text-center">
                <div className="bg-white/15 rounded-xl p-2">
                  <div className="text-[10px] uppercase font-bold opacity-80">Ab Spurbeginn (v)</div>
                  <div className="text-base font-black">{fmt(calc.vSpurKmh, 1)} km/h</div>
                  <div className="text-[10px] font-mono opacity-80">{fmt(calc.vSpurMs, 2)} m/s</div>
                </div>
                <div className="bg-white/15 rounded-xl p-2">
                  <div className="text-[10px] uppercase font-bold opacity-80">Schwellweg / Bremszeit</div>
                  <div className="text-base font-black">{fmt(calc.schwellwegM, 1)} m</div>
                  <div className="text-[10px] font-mono opacity-80">t<sub>B</sub> ≈ {fmt(calc.bremszeitS, 2)} s</div>
                </div>
              </div>
            </div>

            <CalculationToggle>
              <div className="mt-3 p-3.5 bg-white rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 font-bold text-slate-500 uppercase text-[10px]">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Berechnungsformel (Bremsspur)</span>
                </div>
                <div className="font-mono text-[11px] bg-slate-50 border border-slate-100 rounded-xl p-2.5 space-y-1.5">
                  <div>
                    <strong>1. Spurbeginn:</strong> v = √(2 · a · s) = √(2 · {fmt(decel, 1)} · {fmt(distance, 2)}) = <strong>{fmt(calc.vSpurMs, 2)} m/s</strong> ({fmt(calc.vSpurKmh, 1)} km/h)
                  </div>
                  <div>
                    <strong>2. Mit Schwellzeit (t<sub>s</sub> = 0,2 s):</strong> v₀ = v + (a · t<sub>s</sub>) / 2 = {fmt(calc.vSpurMs, 2)} + {fmt((decel * schwellzeit) / 2, 2)} = <strong>{fmt(calc.v0Ms, 2)} m/s</strong> ({fmt(calc.v0Kmh, 1)} km/h)
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0 text-slate-400 mt-0.5" />
                  <span>Orientierungswert für ebene Fahrbahn ohne Kollisionsrestgeschwindigkeit (v<sub>Ende</sub> = 0). Ersetzt kein Sachverständigengutachten.</span>
                </div>
              </div>
            </CalculationToggle>
          </div>
        )}
      </div>
    );
  }

  function UnfallDriftspurCalculator() {
    const [chordStr, setChordStr] = useState('');
    const [sagittaStr, setSagittaStr] = useState('');
    const [sagittaUnit, setSagittaUnit] = useState('cm'); // 'cm' | 'm'
    const [selectedOptionId, setSelectedOptionId] = useState('asphalt_trocken_pkw');
    const [customLatStr, setCustomLatStr] = useState('');

    const selectedOption = DRIFTSPUR_LAT_OPTIONS.find(o => o.id === selectedOptionId) || null;
    const aq = selectedOptionId === 'CUSTOM'
      ? parseFloat(String(customLatStr).replace(',', '.'))
      : (selectedOption ? selectedOption.val : 7.0);
    const chord = parseFloat(String(chordStr).replace(',', '.'));
    const sagittaRaw = parseFloat(String(sagittaStr).replace(',', '.'));
    const sagittaM = !isNaN(sagittaRaw) ? (sagittaUnit === 'cm' ? sagittaRaw / 100 : sagittaRaw) : NaN;

    const isValid = !isNaN(chord) && chord > 0 && !isNaN(sagittaM) && sagittaM > 0 && !isNaN(aq) && aq > 0;

    const calc = React.useMemo(() => {
      if (!isValid) return null;
      const radiusM = (chord * chord) / (8 * sagittaM) + sagittaM / 2;
      const vMs = Math.sqrt(aq * radiusM);
      const vKmh = vMs * 3.6;
      const isSteepWarning = sagittaM > chord / 2;
      return {
        radiusM,
        vMs,
        vKmh,
        isSteepWarning
      };
    }, [isValid, chord, sagittaM, aq]);

    const fmt = (n, digits = 1) => Number(n).toFixed(digits).replace('.', ',');

    return (
      <div className="space-y-3 animate-in fade-in">
        {/* Hauptkarte exakt wie Screenshots */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          {/* Header */}
          <div className="flex items-start gap-2.5 pb-3 border-b border-slate-100">
            <RotateCw className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <h3 className="font-black uppercase tracking-wide text-xs sm:text-sm text-emerald-700 leading-tight">
                Kontrollierte Driftspur → Geschwindigkeit
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Kurvengeschwindigkeit aus Sehne, Pfeilhöhe &amp; Querbeschleunigung
              </p>
            </div>
          </div>

          {/* Schematische Darstellung */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3">
            <div className="text-[10px] font-black uppercase tracking-wide text-slate-500 text-center mb-2 leading-snug">
              Schematische Darstellung: Vermessung der Driftspur (Sehne S, Pfeilhöhe h, Radius R)
            </div>
            <svg viewBox="0 0 340 165" className="w-full h-auto block">
              {/* Formelbox oben links */}
              <rect x="14" y="8" width="96" height="28" rx="7" fill="#ffffff" stroke="#10b981" strokeWidth="1.8" />
              <text x="62" y="26" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#047857">v = √(a_q · R)</text>

              {/* Äußere & innere Driftspur */}
              <path d="M40,94 Q170,12 298,94" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" fill="none" />
              <path d="M52,104 Q170,29 286,104" stroke="#64748b" strokeWidth="2.4" strokeDasharray="7 4" strokeLinecap="round" fill="none" />

              {/* Radius-Linien zum Mittelpunkt M */}
              <line x1="56" y1="84" x2="170" y2="152" stroke="#10b981" strokeWidth="1.6" strokeDasharray="5 4" />
              <line x1="284" y1="84" x2="170" y2="152" stroke="#10b981" strokeWidth="1.6" strokeDasharray="5 4" />
              <circle cx="170" cy="152" r="4" fill="#059669" />
              <text x="180" y="156" fontSize="10" fontWeight="900" fill="#047857">M</text>
              <text x="108" y="128" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">Radius R</text>

              {/* Sehne S (blau) */}
              <line x1="56" y1="84" x2="284" y2="84" stroke="#2563eb" strokeWidth="2.8" />
              <circle cx="56" cy="84" r="4.2" fill="#2563eb" />
              <circle cx="284" cy="84" r="4.2" fill="#2563eb" />
              <rect x="200" y="90" width="72" height="20" rx="5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
              <text x="236" y="103" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1d4ed8">Sehne S</text>

              {/* Pfeilhöhe h (rot) */}
              <line x1="170" y1="53" x2="170" y2="84" stroke="#dc2626" strokeWidth="2.6" />
              <circle cx="170" cy="53" r="3.6" fill="#dc2626" />
              <rect x="170" y="75" width="9" height="9" fill="none" stroke="#dc2626" strokeWidth="1.3" />
              <text x="182" y="68" fontSize="9.5" fontWeight="900" fill="#dc2626">Pfeilhöhe h</text>

              {/* Schräg stehendes Fahrzeug im Drift rechts oben */}
              <g transform="translate(248, 56) rotate(36)">
                <rect x="-18" y="-11" width="36" height="22" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
                <rect x="-8" y="-7" width="16" height="14" rx="2.5" fill="#d1fae5" stroke="#059669" strokeWidth="1.4" />
                {/* Gelber Querbeschleunigungs-/Driftpfeil nach innen */}
                <line x1="0" y1="11" x2="0" y2="26" stroke="#f59e0b" strokeWidth="2.2" />
                <polygon points="0,30 -3.5,23 3.5,23" fill="#f59e0b" />
              </g>
            </svg>
          </div>

          {/* Eingabe 1: Sehnenlänge S */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Sehnenlänge S (in Metern)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Ruler className="w-4 h-4" />
              </div>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0"
                value={chordStr}
                onChange={(e) => setChordStr(e.target.value)}
                placeholder="z.B. 15"
                className="w-full pl-10 pr-4 py-2.5 text-base font-medium bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Eingabe 2: Pfeilhöhe / Bogenhöhe h mit cm / m Toggle */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
              <label className="block text-[11px] font-bold text-slate-500 uppercase">
                Pfeilhöhe / Bogenhöhe h
              </label>
              <div className="inline-flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 shrink-0">
                <button
                  type="button"
                  onClick={() => setSagittaUnit('cm')}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-black transition-all ${sagittaUnit === 'cm' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  cm
                </button>
                <button
                  type="button"
                  onClick={() => setSagittaUnit('m')}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-black transition-all ${sagittaUnit === 'm' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  m
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Ruler className="w-4 h-4" />
              </div>
              <input
                type="number"
                inputMode="decimal"
                step={sagittaUnit === 'cm' ? '1' : '0.01'}
                min="0"
                value={sagittaStr}
                onChange={(e) => setSagittaStr(e.target.value)}
                placeholder={sagittaUnit === 'cm' ? 'z.B. 45' : 'z.B. 0.45'}
                className="w-full pl-10 pr-12 py-2.5 text-base font-medium bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-sm transition-all"
              />
              <span className="absolute right-3.5 top-2.5 text-sm font-bold text-slate-400 pointer-events-none">
                {sagittaUnit}
              </span>
            </div>
          </div>

          {/* Eingabe 3: Fahrbahn / Querbeschleunigung a_q */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
              <label className="block text-[11px] font-bold text-slate-500 uppercase">
                Fahrbahn / Querbeschleunigung a<sub>q</sub>
              </label>
              <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md shrink-0">
                {!isNaN(aq) && aq > 0 ? `${fmt(aq, 1)} m/s²` : '— m/s²'}
              </span>
            </div>

            {selectedOptionId === 'CUSTOM' ? (
              <div className="flex gap-1.5">
                <div className="relative flex-1">
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="0"
                    value={customLatStr}
                    onChange={(e) => setCustomLatStr(e.target.value)}
                    placeholder="z.B. 6.5"
                    autoFocus
                    className="w-full pl-3.5 pr-12 py-2.5 text-base font-semibold bg-white border-2 border-emerald-600 rounded-xl text-slate-800 focus:outline-none shadow-sm"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs font-bold text-slate-400 pointer-events-none">m/s²</span>
                </div>
                <button
                  type="button"
                  onClick={() => { setSelectedOptionId('asphalt_trocken_pkw'); setCustomLatStr(''); }}
                  className="px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                  title="Zurück zur Auswahl"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <select
                value={selectedOptionId}
                onChange={(e) => setSelectedOptionId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-semibold bg-white border-2 border-emerald-600 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-sm cursor-pointer"
              >
                {DRIFTSPUR_LAT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
                <option disabled>────────────────────</option>
                <option value="CUSTOM">Eigener Querbeschleunigungswert (m/s²)...</option>
              </select>
            )}
          </div>
        </div>

        {/* Ergebniskarte */}
        {calc && (
          <div className="space-y-3 animate-in slide-in-from-bottom-3 duration-300">
            {calc.isSteepWarning && (
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Hinweis: Die Pfeilhöhe h ist größer als die halbe Sehnenlänge (S/2). Bitte Einheit (cm / m) prüfen!</span>
              </div>
            )}

            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-4 text-white shadow-xl">
              <div className="text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-85 mb-1">
                  Kurvengeschwindigkeit (Driftspur)
                </p>
                <div className="text-5xl font-black tracking-tighter">
                  {fmt(calc.vKmh, 1)} <span className="text-xl font-bold opacity-80">km/h</span>
                </div>
                <div className="text-xs font-mono opacity-85 mt-0.5">
                  ({fmt(calc.vMs, 2)} m/s)
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/20 grid grid-cols-2 gap-2 text-center">
                <div className="bg-white/15 rounded-xl p-2">
                  <div className="text-[10px] uppercase font-bold opacity-80">Kurvenradius R</div>
                  <div className="text-base font-black">{fmt(calc.radiusM, 1)} m</div>
                </div>
                <div className="bg-white/15 rounded-xl p-2">
                  <div className="text-[10px] uppercase font-bold opacity-80">Querbeschl. a<sub>q</sub></div>
                  <div className="text-base font-black">{fmt(aq, 1)} m/s²</div>
                </div>
              </div>
            </div>

            <CalculationToggle>
              <div className="mt-3 p-3.5 bg-white rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 font-bold text-slate-500 uppercase text-[10px]">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Berechnungsformel (Driftspur)</span>
                </div>
                <div className="font-mono text-[11px] bg-slate-50 border border-slate-100 rounded-xl p-2.5 space-y-1.5">
                  <div>
                    <strong>1. Radius R:</strong> S² / (8 · h) + h / 2 = {fmt(chord, 2)}² / (8 · {fmt(sagittaM, 3)}) + {fmt(sagittaM / 2, 3)} = <strong>{fmt(calc.radiusM, 2)} m</strong>
                  </div>
                  <div>
                    <strong>2. Geschwindigkeit v:</strong> √(a<sub>q</sub> · R) = √({fmt(aq, 1)} · {fmt(calc.radiusM, 2)}) = <strong>{fmt(calc.vMs, 2)} m/s</strong> ({fmt(calc.vKmh, 1)} km/h)
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0 text-slate-400 mt-0.5" />
                  <span>Orientierungswert für ebene Kurvenfahrt ohne Fahrbahnquerneigung. Ersetzt kein Sachverständigengutachten.</span>
                </div>
              </div>
            </CalculationToggle>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // FAHREN UNTER ALKOHOL/DROGEN – ÜBERSICHTSKATEGORIEN & SVG-GRAFIKEN
  // ============================================================================
  const ALK_DRO_CATEGORIES = [
    { id: 'ph1', label: '§ 24a StVG', subtitle: '0,5 ‰, 3,5 ng/ml THC & Anlagensubstanzen', badge: 'Grenzwerte', accent: 'bg-rose-50 border-rose-100', badgeColor: 'bg-rose-100 text-rose-700' },
    { id: 'ph2', label: '§ 24c StVG', subtitle: 'Probezeit & unter 21 J. (Alkohol / THC)', badge: 'Fahranfänger', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'ph3', label: 'Medikamentenprivileg', subtitle: 'Ärztliche Verordnung, Beikonsum & StGB', badge: 'Ausnahme', accent: 'bg-teal-50 border-teal-100', badgeColor: 'bg-teal-100 text-teal-700' },
    { id: 'bokraft', label: 'BOKraft', subtitle: '0,0-Verbot für Bus, Taxi & Mietwagen', badge: '§ 8 BOKraft', accent: 'bg-blue-50 border-blue-100', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'gefahrgut', label: 'Gefahrgut', subtitle: 'Kennzeichnungspflichtige Transporte (Alk./THC)', badge: '§ 28 Nr. 13 GGVSEB', accent: 'bg-orange-50 border-orange-100', badgeColor: 'bg-orange-100 text-orange-800' }
  ];

  const AlkDroCategorySvg = ({ id, className = 'w-full h-16' }) => {
    switch (id) {
      case 'ph1':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Alkohol-Grenzwert Karte links */}
            <rect x="10" y="12" width="56" height="48" rx="7" fill="#ffffff" stroke="#e11d48" strokeWidth="2" />
            <rect x="10" y="12" width="56" height="14" rx="6" fill="#ffe4e6" />
            <text x="38" y="22" textAnchor="middle" fontSize="7" fontWeight="900" fill="#9f1239">ALKOHOL</text>
            <text x="38" y="39" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#be123c">0,5 ‰</text>
            <text x="38" y="51" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#64748b">0,25 mg/l</text>
            {/* THC / Drogen Karte rechts */}
            <rect x="74" y="12" width="56" height="48" rx="7" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <rect x="74" y="12" width="56" height="14" rx="6" fill="#d1fae5" />
            <text x="102" y="22" textAnchor="middle" fontSize="7" fontWeight="900" fill="#065f46">THC / BTM</text>
            <text x="102" y="39" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#047857">3,5 ng</text>
            <text x="102" y="51" textAnchor="middle" fontSize="7.2" fontWeight="800" fill="#64748b">Anlage § 24a</text>
          </svg>
        );
      case 'ph2':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Fahranfänger-Plakette links */}
            <circle cx="38" cy="36" r="23" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
            <text x="38" y="33" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400e">U 21</text>
            <text x="38" y="45" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#b45309">PROBEZEIT</text>
            {/* 0,0 Verbot rechts */}
            <rect x="70" y="13" width="60" height="46" rx="7" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <rect x="70" y="13" width="60" height="14" rx="6" fill="#fee2e2" />
            <text x="100" y="23" textAnchor="middle" fontSize="7" fontWeight="900" fill="#991b1b">§ 24c STVG</text>
            <text x="100" y="38.5" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#dc2626">0,0 ‰</text>
            <text x="100" y="50.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#64748b">Alk. &amp; THC</text>
          </svg>
        );
      case 'ph3':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Ärztliches Rezept links */}
            <rect x="20" y="10" width="46" height="52" rx="6" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />
            {/* Medizinisches Kreuz */}
            <rect x="39.5" y="17" width="7" height="18" rx="1.5" fill="#0d9488" />
            <rect x="34" y="22.5" width="18" height="7" rx="1.5" fill="#0d9488" />
            <line x1="29" y1="43" x2="57" y2="43" stroke="#99f6e4" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="29" y1="50" x2="51" y2="50" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
            {/* Arznei-Kapsel & Tablette rechts */}
            <g transform="rotate(-32 98 28)">
              <rect x="79" y="21" width="38" height="14" rx="7" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
              <path d="M98 21 H110 A7 7 0 0 1 110 35 H98 Z" fill="#0d9488" />
            </g>
            <circle cx="106" cy="50" r="9.5" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />
            <line x1="99.5" y1="46.5" x2="112.5" y2="53.5" stroke="#0d9488" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'bokraft':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Bodenschatten */}
            <ellipse cx="49" cy="59.5" rx="41" ry="2.2" fill="#1d4ed8" fillOpacity="0.14" />
            {/* Dach-Klimaanlage */}
            <rect x="27" y="13.5" width="24" height="4" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.4" />
            {/* Moderner Linien-/Reisebus mit schräger Front */}
            <path
              d="M9 49.5 V21.5 C9 19 11 17.5 13.5 17.5 H78.5 C82 17.5 84.5 19.3 85.8 22.8 L89 34 C89.7 36.5 90 38.5 90 41 V49.5 C90 51 88.8 52 87.3 52 H79.5 C79.5 44.8 67.5 44.8 67.5 52 H32 C32 44.8 20 44.8 20 52 H11.5 C10 52 9 51 9 49.5 Z"
              fill="#ffffff"
              stroke="#1d4ed8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Zielanzeige oben */}
            <rect x="74" y="19.5" width="9" height="2.6" rx="0.8" fill="#1e3a8a" />
            {/* Seitenfenster */}
            <rect x="13.5" y="23" width="16.5" height="13.5" rx="2" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1.2" />
            <rect x="33" y="23" width="16.5" height="13.5" rx="2" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1.2" />
            {/* Doppeltür */}
            <rect x="52.5" y="23" width="13.5" height="25.5" rx="1.6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.2" />
            <line x1="59.25" y1="23" x2="59.25" y2="48.5" stroke="#1d4ed8" strokeWidth="1.1" />
            {/* Große abgeschrägte Frontscheibe */}
            <path d="M69 23 H82.2 L85.8 36.5 H69 Z" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Zierstreifen */}
            <line x1="10" y1="41" x2="51.5" y2="41" stroke="#3b82f6" strokeWidth="2.2" />
            <line x1="67" y1="41" x2="89" y2="41" stroke="#3b82f6" strokeWidth="2.2" />
            {/* Außenspiegel, Scheinwerfer & Rücklicht */}
            <path d="M86 24.5 H90.5 V30.5" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="86.2" y="43.5" width="3.6" height="4.2" rx="1" fill="#f59e0b" />
            <rect x="9" y="43.5" width="2.8" height="4.8" rx="0.6" fill="#ef4444" />
            {/* Räder */}
            <circle cx="26" cy="52" r="6" fill="#1e293b" />
            <circle cx="26" cy="52" r="2.6" fill="#cbd5e1" />
            <circle cx="26" cy="52" r="1" fill="#475569" />
            <circle cx="73.5" cy="52" r="6" fill="#1e293b" />
            <circle cx="73.5" cy="52" r="2.6" fill="#cbd5e1" />
            <circle cx="73.5" cy="52" r="1" fill="#475569" />
            {/* 0,0 Verbot Badge rechts */}
            <circle cx="115" cy="36" r="17.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.4" />
            <text x="115" y="34" textAnchor="middle" fontSize="10" fontWeight="900" fill="#b91c1c">0,0</text>
            <text x="115" y="44" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#991b1b">DIENST</text>
          </svg>
        );
      case 'gefahrgut':
        return (
          <svg viewBox="0 0 140 72" className={className} fill="none">
            {/* Orangefarbene ADR-Warntafel links */}
            <rect x="12" y="14" width="54" height="44" rx="4" fill="#fb923c" stroke="#0f172a" strokeWidth="2.4" />
            <line x1="12" y1="36" x2="66" y2="36" stroke="#0f172a" strokeWidth="2.2" />
            <text x="39" y="29" textAnchor="middle" fontSize="11.5" fontWeight="900" fontFamily="monospace" fill="#0f172a">33</text>
            <text x="39" y="51" textAnchor="middle" fontSize="11.5" fontWeight="900" fontFamily="monospace" fill="#0f172a">1203</text>
            {/* Grenzwerte-Karte rechts */}
            <rect x="74" y="14" width="56" height="44" rx="6" fill="#ffffff" stroke="#ea580c" strokeWidth="2" />
            <rect x="74" y="14" width="56" height="13" rx="5" fill="#ffedd5" />
            <text x="102" y="23" textAnchor="middle" fontSize="6.8" fontWeight="900" fill="#9a3412">GGVSEB</text>
            <text x="102" y="38" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#c2410c">≤ 0,49 ‰</text>
            <text x="102" y="50" textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#c2410c">≤ 3,49 ng</text>
          </svg>
        );
      default:
        return null;
    }
  };

  // ============================================================================
  // 1000-PUNKTE-REGEL (ADR 1.1.3.6) – RECHNER & PROTOKOLL
  // ============================================================================
  const ADR_TRANSPORT_CATEGORIES = [
    {
      id: '0',
      label: 'BK 0',
      title: 'Beförderungskategorie 0',
      maxQty: '0',
      factor: null,
      factorLabel: 'Keine Freistellung',
      shortHint: 'Max. 0 (sofort kennzeichnungspflichtig)',
      activeClass: 'bg-red-600 text-white border-red-600 shadow-sm',
      badgeClass: 'bg-red-100 text-red-700 border-red-200'
    },
    {
      id: '1',
      label: 'BK 1',
      title: 'Beförderungskategorie 1',
      maxQty: '20',
      factor: 50,
      factorLabel: 'Faktor 50',
      shortHint: 'Max. 20 kg/l (Menge × 50)',
      activeClass: 'bg-orange-600 text-white border-orange-600 shadow-sm',
      badgeClass: 'bg-orange-100 text-orange-800 border-orange-200'
    },
    {
      id: '2',
      label: 'BK 2',
      title: 'Beförderungskategorie 2',
      maxQty: '333',
      factor: 3,
      factorLabel: 'Faktor 3',
      shortHint: 'Max. 333 kg/l (Menge × 3)',
      activeClass: 'bg-amber-600 text-white border-amber-600 shadow-sm',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200'
    },
    {
      id: '3',
      label: 'BK 3',
      title: 'Beförderungskategorie 3',
      maxQty: '1.000',
      factor: 1,
      factorLabel: 'Faktor 1',
      shortHint: 'Max. 1.000 kg/l (Menge × 1)',
      activeClass: 'bg-blue-600 text-white border-blue-600 shadow-sm',
      badgeClass: 'bg-blue-100 text-blue-700 border-blue-200'
    },
    {
      id: '4',
      label: 'BK 4',
      title: 'Beförderungskategorie 4',
      maxQty: 'unbegrenzt',
      factor: 0,
      factorLabel: 'Faktor 0',
      shortHint: 'Unbegrenzt (0 Punkte)',
      activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
      badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    }
  ];

  const createEmptyAdrSubstance = () => ({
    id: Date.now() + Math.random(),
    unNumber: '',
    category: '',
    quantity: ''
  });

  const formatAdrNumber = (num) => {
    if (!Number.isFinite(num)) return '0';
    const rounded = Math.round(num * 100) / 100;
    return rounded.toLocaleString('de-DE', {
      minimumFractionDigits: Number.isInteger(rounded) ? 0 : 1,
      maximumFractionDigits: 2
    });
  };

  function Adr1000PointsSection() {
    const dateTime = useDateTime();
    const [substances, setSubstances] = useState([createEmptyAdrSubstance()]);
    const [showRefTable, setShowRefTable] = useState(false);

    const addSubstance = () => {
      setSubstances((prev) => [...prev, createEmptyAdrSubstance()]);
    };

    const updateSubstance = (id, field, value) => {
      setSubstances((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          if (field === 'unNumber') {
            return { ...item, unNumber: value.replace(/[^0-9]/g, '').slice(0, 4) };
          }
          return { ...item, [field]: value };
        })
      );
    };

    const removeSubstance = (id) => {
      setSubstances((prev) => {
        if (prev.length <= 1) return [createEmptyAdrSubstance()];
        return prev.filter((item) => item.id !== id);
      });
    };

    const resetAll = () => {
      setSubstances([createEmptyAdrSubstance()]);
    };

    // Berechnung pro Stoff und Gesamtsumme nach ADR 1.1.3.6.3 / 1.1.3.6.4
    const evaluated = React.useMemo(() => {
      let totalPoints = 0;
      let hasCat0WithQty = false;
      let hasCat0Selected = false;
      let hasAnyCalculated = false;

      const byCategory = {
        '0': { qty: 0, points: 0, count: 0 },
        '1': { qty: 0, points: 0, count: 0 },
        '2': { qty: 0, points: 0, count: 0 },
        '3': { qty: 0, points: 0, count: 0 },
        '4': { qty: 0, points: 0, count: 0 }
      };

      const rows = substances.map((s, idx) => {
        const catObj = ADR_TRANSPORT_CATEGORIES.find((c) => c.id === s.category) || null;
        const parsedQty = parseFloat(String(s.quantity || '').replace(',', '.'));
        const validQty = !isNaN(parsedQty) && parsedQty > 0 ? parsedQty : 0;

        let points = 0;
        let isCat0Block = false;

        if (catObj) {
          if (catObj.id === '0') {
            hasCat0Selected = true;
            if (validQty > 0) {
              hasCat0WithQty = true;
              isCat0Block = true;
              hasAnyCalculated = true;
            }
          } else {
            points = validQty * catObj.factor;
            if (validQty > 0) {
              hasAnyCalculated = true;
            }
          }

          if (validQty > 0) {
            byCategory[catObj.id].qty += validQty;
            byCategory[catObj.id].points += points;
            byCategory[catObj.id].count += 1;
          }
        }

        totalPoints += points;

        return {
          ...s,
          index: idx + 1,
          catObj,
          validQty,
          points,
          isCat0Block
        };
      });

      const isExceeded = hasCat0WithQty || totalPoints > 1000;
      const remainingPoints = Math.max(0, 1000 - totalPoints);
      const exceededBy = Math.max(0, totalPoints - 1000);
      const progressPct = hasCat0WithQty ? 100 : Math.min(100, (totalPoints / 1000) * 100);

      return {
        rows,
        byCategory,
        totalPoints,
        hasCat0WithQty,
        hasCat0Selected,
        hasAnyCalculated,
        isExceeded,
        remainingPoints,
        exceededBy,
        progressPct
      };
    }, [substances]);

    return (
      <div className="space-y-3 animate-in fade-in">
        {/* VERSTECKTER PDF-PROTOKOLL-CONTAINER */}
        <div className="print-only print-container">
          <h1 className="print-title">Gefahrgut-Protokoll (1000-Punkte-Regel / ADR 1.1.3.6)</h1>
          <div className="print-meta">Erstellt am: {dateTime}</div>

          <h2 className="print-section">1. Erfasste Gefahrgüter &amp; Punkteberechnung</h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>Pos.</th>
                <th>UN-Nr.</th>
                <th>Beförderungskat.</th>
                <th>Menge (kg / l)</th>
                <th>Faktor</th>
                <th>Punkte</th>
              </tr>
            </thead>
            <tbody>
              {evaluated.rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.index}</td>
                  <td><strong>{row.unNumber ? `UN ${row.unNumber}` : 'Nicht angegeben'}</strong></td>
                  <td>{row.catObj ? row.catObj.title : 'Nicht gewählt'}</td>
                  <td>{row.validQty > 0 ? `${formatAdrNumber(row.validQty)}` : '0'}</td>
                  <td>
                    {!row.catObj
                      ? '-'
                      : row.catObj.id === '0'
                      ? 'Keine Freistellung'
                      : `x ${row.catObj.factor}`}
                  </td>
                  <td className={row.isCat0Block ? 'print-warning' : ''}>
                    <strong>
                      {!row.catObj
                        ? '-'
                        : row.catObj.id === '0'
                        ? (row.validQty > 0 ? 'Unzulässig (BK 0)' : '0 (BK 0)')
                        : formatAdrNumber(row.points)}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="print-section">2. Summen je Beförderungskategorie (Beförderungspapier)</h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>Beförderungskategorie</th>
                <th>Höchstzul. Menge</th>
                <th>Gesamtmenge (kg / l)</th>
                <th>Faktor</th>
                <th>Teilpunkte</th>
              </tr>
            </thead>
            <tbody>
              {ADR_TRANSPORT_CATEGORIES.filter((c) => evaluated.byCategory[c.id].count > 0).map((cat) => {
                const agg = evaluated.byCategory[cat.id];
                return (
                  <tr key={cat.id}>
                    <td><strong>{cat.title}</strong></td>
                    <td>{cat.maxQty}</td>
                    <td>{formatAdrNumber(agg.qty)}</td>
                    <td>{cat.id === '0' ? 'Keine Freistellung' : `x ${cat.factor}`}</td>
                    <td className={cat.id === '0' ? 'print-warning' : ''}>
                      <strong>{cat.id === '0' ? 'Keine Freistellung' : formatAdrNumber(agg.points)}</strong>
                    </td>
                  </tr>
                );
              })}
              {ADR_TRANSPORT_CATEGORIES.every((c) => evaluated.byCategory[c.id].count === 0) && (
                <tr>
                  <td colSpan="5">Keine Mengen erfasst.</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="print-result-box">
            <div className="print-result-header">Gesamtergebnis (ADR 1.1.3.6)</div>
            <div>
              <strong>Gesamtpunktzahl:</strong>{' '}
              {evaluated.hasCat0WithQty ? (
                <span className="print-warning">
                  {formatAdrNumber(evaluated.totalPoints)} Punkte + Stoff der Beförderungskategorie 0
                </span>
              ) : (
                <strong>{formatAdrNumber(evaluated.totalPoints)} / 1.000 Punkte</strong>
              )}
            </div>
            <div>
              <strong>Bewertung:</strong>{' '}
              {evaluated.isExceeded ? (
                <span className="print-warning">
                  FREISTELLUNG ÜBERSCHRITTEN – Kennzeichnungspflichtiger Gefahrguttransport!
                  {evaluated.hasCat0WithQty
                    ? ' (Stoff der Beförderungskategorie 0 enthalten – max. zulässige Menge = 0)'
                    : ` (Überschreitung um ${formatAdrNumber(evaluated.exceededBy)} Punkte)`}
                </span>
              ) : (
                <span style={{ color: '#16a34a' }}>
                  <strong>
                    Freistellung nach ADR 1.1.3.6 zulässig (noch {formatAdrNumber(evaluated.remainingPoints)} Punkte frei).
                  </strong>
                </span>
              )}
            </div>
          </div>

          <h2 className="print-section">3. Übersicht Beförderungskategorien (ADR 1.1.3.6.3)</h2>
          <table className="print-table">
            <thead>
              <tr>
                <th>Kategorie</th>
                <th>Höchstzulässige Menge</th>
                <th>Multiplikationsfaktor</th>
              </tr>
            </thead>
            <tbody>
              {ADR_TRANSPORT_CATEGORIES.map((cat) => (
                <tr key={`ref-${cat.id}`}>
                  <td><strong>{cat.title}</strong></td>
                  <td>{cat.maxQty === 'unbegrenzt' ? 'Unbegrenzt' : `${cat.maxQty} kg / l`}</td>
                  <td>{cat.id === '0' ? 'Keine Freistellung möglich' : `Faktor ${cat.factor}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* KOPFKARTE */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2 text-orange-600">
              <Adr1000Icon className="w-5 h-5 shrink-0" />
              <h3 className="font-black uppercase tracking-wide text-xs">1000-Punkte-Regel (ADR 1.1.3.6)</h3>
            </div>
            <button
              type="button"
              onClick={() => setShowRefTable(!showRefTable)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 flex items-center gap-1 transition-colors shrink-0"
            >
              <Info className="w-3.5 h-3.5" />
              <span>{showRefTable ? 'Tabelle zu' : 'BK-Tabelle'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Gib die <strong>UN-Nummer</strong> ein, wähle die <strong>Beförderungskategorie (0–4)</strong> sowie die <strong>Menge (kg/l)</strong>. Bei mehreren Gefahrgütern werden alle Punkte automatisch addiert.
          </p>

          {showRefTable && (
            <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-top-1">
              <table className="w-full text-[11px] text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white text-[10px] uppercase">
                    <th className="p-2">Kat.</th>
                    <th className="p-2 text-center">Max. Menge</th>
                    <th className="p-2 text-right">Faktor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {ADR_TRANSPORT_CATEGORIES.map((cat) => (
                    <tr key={cat.id}>
                      <td className="p-2 font-black text-slate-800">{cat.label}</td>
                      <td className="p-2 text-center font-semibold text-slate-700">
                        {cat.maxQty === 'unbegrenzt' ? 'Unbegrenzt' : `${cat.maxQty} kg/l`}
                      </td>
                      <td className="p-2 text-right font-bold text-orange-700">
                        {cat.id === '0' ? 'Keine Freist.' : `× ${cat.factor}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* STOFF-KARTEN */}
        <div className="space-y-2.5">
          {evaluated.rows.map((row) => (
            <div
              key={row.id}
              className={`bg-white p-3.5 rounded-2xl shadow-sm border-2 transition-all space-y-3 ${
                row.isCat0Block
                  ? 'border-red-300'
                  : row.catObj && row.validQty > 0
                  ? 'border-orange-200'
                  : 'border-slate-200'
              }`}
            >
              {/* Karten-Header */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                    {row.index}
                  </span>
                  <span className="font-black text-slate-700 text-xs uppercase tracking-wide">
                    Gefahrgut {row.index}
                    {row.unNumber ? ` · UN ${row.unNumber}` : ''}
                  </span>
                </div>
                {substances.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubstance(row.id)}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 transition-colors"
                    title="Stoff entfernen"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* UN-Nummer & Menge */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">
                    UN-Nummer
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-black text-orange-600 pointer-events-none">
                      UN
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={row.unNumber}
                      onChange={(e) => updateSubstance(row.id, 'unNumber', e.target.value)}
                      placeholder="z.B. 1203"
                      className="w-full pl-10 pr-3 py-2.5 text-sm font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">
                    Menge (kg / l)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      value={row.quantity}
                      onChange={(e) => updateSubstance(row.id, 'quantity', e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2.5 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Beförderungskategorie-Auswahl */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 ml-1">
                  Beförderungskategorie (BK)
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {ADR_TRANSPORT_CATEGORIES.map((cat) => {
                    const isSelected = row.category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => updateSubstance(row.id, 'category', cat.id)}
                        className={`py-2 px-1 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? cat.activeClass
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-orange-300'
                        }`}
                      >
                        <span className="text-xs font-black leading-none">{cat.label}</span>
                        <span className={`text-[9px] font-bold mt-1 leading-none ${isSelected ? 'text-white/90' : 'text-slate-400'}`}>
                          {cat.id === '0' ? 'Max 0' : `× ${cat.factor}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {row.catObj && (
                  <div className="mt-1.5 text-[10px] text-slate-500 font-medium px-1">
                    {row.catObj.title}: <strong>{row.catObj.shortHint}</strong>
                  </div>
                )}
              </div>

              {/* Live-Ergebnis dieses Stoffes */}
              {row.catObj && (
                <div
                  className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                    row.catObj.id === '0'
                      ? 'bg-red-50 border-red-200 text-red-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {row.catObj.id === '0' ? (
                    <div className="flex items-center gap-2 font-bold">
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>
                        {row.validQty > 0
                          ? 'BK 0: Keine Freistellung möglich (sofort kennzeichnungspflichtig)!'
                          : 'BK 0 gewählt: Höchstzulässige Menge = 0 (keine Freistellung).'}
                      </span>
                    </div>
                  ) : (
                    <>
                      <span className="font-mono text-[11px] text-slate-500">
                        {formatAdrNumber(row.validQty)} × {row.catObj.factor}
                      </span>
                      <span className="font-black text-sm text-orange-700">
                        {formatAdrNumber(row.points)} Punkte
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Weiteren Stoff hinzufügen */}
          <button
            type="button"
            onClick={addSubstance}
            className="w-full py-3 bg-white border-2 border-dashed border-orange-300 hover:border-orange-500 hover:bg-orange-50 text-orange-700 rounded-2xl font-bold uppercase tracking-wide text-xs transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <Box className="w-4 h-4" />
            + Weiteren Stoff hinzufügen
          </button>
        </div>

        {/* GESAMTERGEBNIS & AUSWERTUNG */}
        {(evaluated.hasAnyCalculated || evaluated.hasCat0Selected) && (
          <div className="space-y-3 animate-in slide-in-from-bottom-3 duration-300">
            <div
              className={`rounded-2xl p-4 text-white shadow-xl border-2 transition-colors ${
                evaluated.isExceeded
                  ? 'bg-gradient-to-br from-red-600 to-red-700 border-red-500'
                  : 'bg-gradient-to-br from-emerald-600 to-teal-700 border-emerald-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  {evaluated.isExceeded ? 'Über 1.000 Punkte / BK 0' : 'Innerhalb Freigrenze'}
                </span>
                <span className="text-xs font-mono font-bold opacity-90">
                  {substances.length} {substances.length === 1 ? 'Stoff' : 'Stoffe'}
                </span>
              </div>

              <div className="text-center py-2">
                <p className="text-xs font-bold uppercase tracking-wider opacity-85 mb-1">
                  Gesamtpunktzahl
                </p>
                <div className="text-5xl font-black tracking-tighter">
                  {formatAdrNumber(evaluated.totalPoints)}{' '}
                  <span className="text-xl font-bold opacity-80">/ 1.000</span>
                </div>
                {evaluated.hasCat0WithQty && (
                  <div className="mt-2 inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-lg text-xs font-black">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Beförderungskategorie 0 enthalten!</span>
                  </div>
                )}
              </div>

              {/* Fortschrittsbalken */}
              <div className="mt-3 bg-black/20 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    evaluated.isExceeded ? 'bg-amber-300' : 'bg-white'
                  }`}
                  style={{ width: `${evaluated.progressPct}%` }}
                />
              </div>

              <div className="mt-3 pt-3 border-t border-white/20 text-xs leading-relaxed font-semibold flex items-start gap-2">
                {evaluated.isExceeded ? (
                  <>
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-200" />
                    <span>
                      <strong>Keine Freistellung nach ADR 1.1.3.6!</strong>{' '}
                      {evaluated.hasCat0WithQty
                        ? 'Wegen Beförderungskategorie 0 ist der Transport sofort kennzeichnungspflichtig.'
                        : `Freigrenze um ${formatAdrNumber(evaluated.exceededBy)} Punkte überschritten – kennzeichnungspflichtiger Gefahrguttransport!`}
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-emerald-200" />
                    <span>
                      <strong>Freistellung nach ADR 1.1.3.6 möglich!</strong> Noch{' '}
                      <strong>{formatAdrNumber(evaluated.remainingPoints)} Punkte</strong> bis zur Grenze verfügbar.
                    </span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={resetAll}
              className="w-full py-2 text-slate-400 hover:text-slate-600 text-xs font-bold uppercase tracking-wide transition-colors"
            >
              Alle Eingaben zurücksetzen
            </button>

            <PrintButton />
          </div>
        )}
      </div>
    );
  }

  // Zentrale Liste aller Handbuch-Themen (für Übersicht, Menü, Header-Titel & globale Startseiten-Suche)

function KnowledgeBaseView({ initialView = 'overview', initialWaffgCat = null, initialWaffgWeaponId = null, initialWaffgSearch = '', onBack, onGoHome }) {
    const dateTime = useDateTime();
    const [view, setView] = useState(initialView); 
    const [kzView, setKzView] = useState(null); 
    const [alkDroView, setAlkDroView] = useState(null); 
    const [kcangView, setKcangView] = useState('besitz'); 
    const [lasiView, setLasiView] = useState(null);
    const [lasiAblegereife, setLasiAblegereife] = useState('gurte'); 
    const [escooterSpeed, setEscooterSpeed] = useState('bis22'); 
    const [escooterOrigin, setEscooterOrigin] = useState('de'); 
    const [kindersitzView, setKindersitzView] = useState(null); 
    const [ebikeView, setEbikeView] = useState(null); 
    const [taxiView, setTaxiView] = useState('taxi'); 
    const [sozialView, setSozialView] = useState('gueterverkehr'); 
    const [pkwView, setPkwView] = useState(null);
    const [unfallView, setUnfallView] = useState(null);
    const [escooterTuningTab, setEscooterTuningTab] = useState('allgemein');
    const [selectedTuningBrand, setSelectedTuningBrand] = useState('Alle');
    const [expandedTuningIdx, setExpandedTuningIdx] = useState(null);
    
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [reifenExpanded, setReifenExpanded] = useState({ profil: true, winter: false, spikes: false });
  

  useEffect(() => {
      if (initialView) setView(initialView);
  }, [initialView]);

  // Beim Öffnen der Kachel-Reiter immer direkt auf die jeweilige Übersicht starten
  useEffect(() => {
      if (view === 'alk_dro') setAlkDroView(null);
      if (view === 'unfall') setUnfallView(null);
      if (view === 'kindersitz') setKindersitzView(null);
      if (view === 'kz') setKzView(null);
      if (view === 'lasi') setLasiView(null);
      if (view === 'ebike') setEbikeView(null);
      if (view === 'pkw') setPkwView(null);
  }, [view]);

  // Automatisches Scrollen nach ganz oben, wenn das Register gewechselt wird
  useEffect(() => {
      window.scrollTo(0, 0);
  }, [view, kzView, alkDroView, kcangView, lasiView, lasiAblegereife, escooterSpeed, escooterOrigin, escooterTuningTab, kindersitzView, ebikeView, taxiView, sozialView, pkwView, unfallView]);

  const tabs = KNOWLEDGE_TOPICS;
  const activeTopic = tabs.find(t => t.id === view);
  const headerTitle = view === 'overview' ? 'Handbuch' : (activeTopic ? activeTopic.label : 'Handbuch');

  const handleHeaderBack = () => {
      if (view === 'overview') {
          if (onGoHome) onGoHome();
      } else if (onBack) {
          onBack();
      } else {
          setView('overview');
      }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen relative">
      <div className="bg-teal-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-30 shadow-lg shadow-teal-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
            <HeaderBackButton
                onClick={handleHeaderBack}
                title={view === 'overview' ? 'Zurück zu Home' : onBack ? 'Zurück zum vorherigen Rechner' : 'Zurück zur Handbuch-Übersicht'}
            />
            {view !== 'overview' && (
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(true)}
                    title="Alle Handbuch-Kategorien"
                    className="p-2 bg-teal-700/50 hover:bg-teal-700 rounded-xl transition-colors border border-teal-500/30 flex items-center justify-center shadow-sm shrink-0"
                >
                    <Menu className="w-5 h-5" />
                </button>
            )}
            <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate">
                    <span className="truncate">{headerTitle}</span>
                </h1>
                <p className="text-teal-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span className="truncate">{view === 'overview' ? dateTime : `Handbuch · ${dateTime}`}</span>
                </p>
            </div>
        </div>
        <HeaderLogo />
      </div>

      {/* SLIDE-IN MENU OVERLAY */}
      {isMenuOpen && (
         <div className="fixed inset-0 z-[100] flex no-print">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsMenuOpen(false)}></div>
            <div className="relative w-[260px] max-w-[85%] bg-slate-50 h-full shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
               <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white shadow-sm z-10 shrink-0">
                  <span className="font-black text-slate-700 uppercase tracking-wide flex items-center gap-2"><BookOpen className="w-5 h-5 text-teal-600"/> Kategorien</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 hover:text-red-500 transition-colors"><X className="w-4 h-4"/></button>
               </div>
               <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-2 pb-24 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                   
                   <button
                       onClick={() => { setView('overview'); setIsMenuOpen(false); }}
                       className={`w-full text-left px-4 py-3 text-sm font-bold rounded-xl transition-all flex items-center gap-3 ${view === 'overview' ? 'bg-slate-800 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                   >
                       <div className={`p-1.5 rounded-lg ${view === 'overview' ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}><Home className="w-4 h-4" /></div>
                       Übersicht
                   </button>
                   
                   <div className="h-px bg-slate-200 w-full my-2"></div>
                   
                   {tabs.map(tab => (
                      <button
                         key={tab.id}
                         onClick={() => { setView(tab.id); setIsMenuOpen(false); }}
                         className={`w-full text-left px-4 py-3.5 text-sm font-bold rounded-xl transition-all flex items-center justify-between ${view === tab.id ? 'bg-teal-600 text-white shadow-md transform scale-[1.02]' : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-300 hover:bg-teal-50'}`}
                      >
                         <div className="flex items-center gap-3">
                             <tab.icon className={`w-4 h-4 ${view === tab.id ? 'text-teal-200' : tab.color}`} />
                             {tab.label}
                         </div>
                         {view === tab.id && <ChevronRight className="w-4 h-4 text-teal-200" />}
                      </button>
                   ))}
               </div>
            </div>
         </div>
      )}

      {/* ZURÜCK BUTTON WENN AUS RECHNER GEÖFFNET */}
      {onBack && (
          <div className="p-2 pb-0 mt-2 no-print animate-in fade-in slide-in-from-top-2">
              <button
                  onClick={onBack}
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 text-white p-3 rounded-xl text-sm font-bold shadow-md hover:bg-slate-700 active:scale-95 transition-all"
              >
                  <ChevronLeft className="w-5 h-5" />
                  Zurück zum vorherigen Rechner
              </button>
          </div>
      )}

      <div className={`p-2 animate-in fade-in duration-300 pb-20 no-print ${onBack ? 'mt-0' : 'mt-2'}`}>
            
            {/* ÜBERSICHT (Home-STYLE) */}
            {view === 'overview' && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setView(tab.id)}
                            className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md hover:border-teal-200 transition-all active:scale-95 group"
                        >
                            <div className={`p-3 rounded-2xl ${tab.bg} mb-3 shadow-inner group-hover:scale-110 transition-transform`}>
                                <tab.icon className={`w-7 h-7 ${tab.color}`} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-[13px] leading-tight">{tab.label}</h3>
                        </button>
                    ))}
                </div>
            )}

            {/* 1000-PUNKTE-REGEL (ADR 1.1.3.6) */}
            {view === 'adr1000' && (
                <Adr1000PointsSection />
            )}

            {/* FAHREN UNTER ALKOHOL/DROGEN (Kachel-Übersicht & Unterreiter) */}
            {view === 'alk_dro' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES ALKOHOL/DROGEN-UNTERREITERS */}
                    {alkDroView && (() => {
                        const activeCat = ALK_DRO_CATEGORIES.find(c => c.id === alkDroView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setAlkDroView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Alkohol/Drogen</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* ALKOHOL/DROGEN-HOMESCREEN: ÜBERSICHTSKACHELN MIT BILDERN */}
                    {!alkDroView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shrink-0">
                                    <AlkDrogenDriveIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Fahren unter Alkohol / Drogen</h3>
                                    <p className="text-[11px] text-slate-500">Wähle einen Bereich aus, um Grenzwerte, Ausnahmen &amp; Sonderregeln zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {ALK_DRO_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setAlkDroView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <AlkDroCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {alkDroView && (
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* § 24a StVG */}
                        {alkDroView === 'ph1' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <ScaleLaw className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">§ 24a StVG (0,5 Promille / Drogen)</h3>
                                </div>
                                <p className="text-xs text-slate-400 font-bold uppercase mb-3">Tatvarianten:</p>
                                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                                    <li className="flex gap-3">
                                        <div className="w-6 h-6 rounded bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">(1)</div>
                                        <div className="pt-1">mind. <strong>0,25 mg/l</strong> Alkohol im Atem oder mind. <strong>0,5 ‰</strong> Alkohol im Blut</div>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="w-6 h-6 rounded bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">(1a)</div>
                                        <div className="pt-1"><strong>3,5 ng/ml</strong> oder mehr THC (Cannabis) im Blutserum <span className="text-xs text-slate-500">(seit 22.08.2024)</span></div>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="w-6 h-6 rounded bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">(2)</div>
                                        <div className="pt-1">
                                            Wirkung einer <strong>Anlagensubstanz</strong> (Grenzwerte im Blutserum):
                                            <ul className="mt-2 space-y-1 ml-1 border-l-2 border-teal-100 pl-3">
                                                <li><strong>Morphin / Heroin:</strong> 10 ng/ml</li>
                                                <li><strong>Benzoylecgonin (Cocain-Abbauprodukt):</strong> 75 ng/ml</li>
                                                <li><strong>Cocain :</strong> 10 ng/ml</li>
                                                <li><strong>Amphetamin:</strong> 25 ng/ml</li>
                                                <li><strong>MDMA / MDE / MDA (Ecstasy):</strong> 25 ng/ml</li>
                                                <li><strong>Methamphetamin:</strong> 25 ng/ml</li>
                                            </ul>
                                            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-xs mt-3 flex gap-2 shadow-sm">
                                                <Info className="w-5 h-5 shrink-0 text-amber-500" />
                                                <span>Die Wirkung kann jedoch auch schon <strong>unterhalb des Grenzwerts</strong> vorliegen, wenn eine Ausfallerscheinung hinzukommt.<br/><span className="text-[10px] opacity-70 block mt-1">(OLG Celle, Beschluss v. 30. 3. 2009 - 322 Ss Bs 57/09)</span></span>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="w-6 h-6 rounded bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">(2a)</div>
                                        <div className="pt-1"><strong>3,5 ng/ml THC + Alkoholische Getränke</strong> während der Fahrt konsumieren oder vor der Fahrt konsumieren (mind. jedoch 0,1 mg/l oder 0,2 ‰)</div>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {/* § 24c StVG */}
                        {alkDroView === 'ph2' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <ScaleLaw className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">§ 24c StVG (Alkoholverbot Fahranfänger)</h3>
                                </div>
                                <p className="text-xs text-slate-400 font-bold uppercase mb-3">Tatvarianten / Voraussetzungen:</p>
                                <div className="space-y-3 text-sm text-slate-700 font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <div className="flex items-start gap-3">
                                        <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0 font-black text-xs mt-0.5">A</div>
                                        <div className="pt-0.5">In der <strong>Probezeit</strong> bzw. <strong>vor Vollendung des 21. Lebensjahrs</strong></div>
                                    </div>
                                    <div className="flex justify-center"><div className="w-px h-4 bg-slate-300"></div></div>
                                    <div className="flex justify-center text-teal-600 font-black text-xs uppercase tracking-widest">+ UND +</div>
                                    <div className="flex justify-center"><div className="w-px h-4 bg-slate-300"></div></div>
                                    <div className="flex items-start gap-3 w-full">
                                        <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0 font-black text-xs mt-0.5">B</div>
                                        <div className="flex-1">
                                            <div className="space-y-2.5 w-full">
                                                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm leading-snug">
                                                    Unter der Wirkung von <strong>Alkohol</strong> <span className="text-xs text-slate-500 font-normal">(mind. 0,1 mg/l / 0,2 ‰)</span><br/>
                                                    oder <strong>THC</strong> <span className="text-xs text-slate-500 font-normal">(mind. 1,0 ng/ml)</span> stehen.
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-px bg-slate-200 flex-1"></div>
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-teal-600">ODER</span>
                                                    <div className="h-px bg-slate-200 flex-1"></div>
                                                </div>
                                                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm leading-snug">
                                                    Während der Fahrt alkoholische Getränke oder THC <strong>konsumieren</strong>.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Medikamentenprivileg */}
                        {alkDroView === 'ph3' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Syringe className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Medikamentenprivileg</h3>
                                </div>
                                
                                <div className="bg-teal-50 border border-teal-200 text-teal-900 p-4 rounded-xl text-sm mb-5 leading-relaxed">
                                    <strong>§ 24a und 24c StVG greifen nicht</strong>, wenn die Anlagesubstanz ärztlich verordnet wurde und <strong>bestimmungsgemäß</strong> eingenommen wurde.
                                </div>

                                <h4 className="font-black text-slate-800 text-sm mb-3 text-red-600">Keine bestimmungsgemäße Einnahme bei:</h4>
                                <ul className="space-y-3 text-sm text-slate-700 font-medium mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <li className="flex gap-3 items-start"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div><span><strong>Falsche Dosierung:</strong> Dosierung wird nicht eingehalten oder Konsumvariante ist anders vorgegeben.</span></li>
                                    <li className="flex gap-3 items-start"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div><span><strong>Beikonsum:</strong> Sobald Beikonsum mit anderen Betäubungsmitteln vorliegt.</span></li>
                                    <li className="flex gap-3 items-start"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div><span><strong>Alkohol:</strong> Sobald Alkohol konsumiert wird. <em className="text-xs text-slate-500 block">(Bei Beikonsum von Alkohol nur die Anlagesubstanzen. THC ist explizit ausgenommen!!!)</em></span></li>
                                </ul>

                                <div className="bg-slate-800 text-white p-4 rounded-xl text-sm font-bold flex gap-3 items-center shadow-sm">
                                    <AlertTriangle className="w-8 h-8 shrink-0 text-amber-400"/>
                                    <span>Wichtig: Das Medikamentenprivileg befreit <u>nicht</u> von den Strafvorschriften der §§ 316, 315c StGB!</span>
                                </div>
                            </div>
                        )}

                        {/* BOKraft (Personenbeförderung) */}
                        {alkDroView === 'bokraft' && (
                            <div className="animate-in fade-in space-y-4">
                                <div className="flex items-center justify-between gap-2 text-blue-700 pb-2 border-b border-slate-50">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-5 h-5 shrink-0" />
                                        <h3 className="font-black uppercase tracking-wide text-xs">BOKraft (Personenbeförderung)</h3>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 shrink-0">
                                        § 8 Abs. 3–5
                                    </span>
                                </div>

                                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                    Dem im Fahrdienst eingesetzten Betriebspersonal ist es streng untersagt (<strong>0,0-Verbot</strong>):
                                </p>

                                <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                                    <li className="flex gap-2.5 items-start bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                                        <span><strong>Während des Dienstes und der Dienstbereitschaft</strong> alkoholische Getränke oder andere die dienstliche Tätigkeit beeinträchtigende Mittel zu sich zu nehmen, <strong>oder</strong></span>
                                    </li>
                                    <li className="flex gap-2.5 items-start bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                                        <span><strong>die Fahrt anzutreten</strong>, obwohl es unter der Wirkung solcher Getränke oder Mittel steht.</span>
                                    </li>
                                </ul>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1.5 text-xs text-slate-700">
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-wide">Geltungsbereich:</div>
                                    <div><strong>§ 8 Abs. 3 Nr. 1:</strong> Obusverkehr sowie Linienverkehr mit Kraftfahrzeugen</div>
                                    <div><strong>§ 8 Abs. 4:</strong> Gelegenheitsverkehr mit Kraftomnibussen (z. B. Reisebusse)</div>
                                    <div><strong>§ 8 Abs. 5:</strong> Taxen- und Mietwagenverkehr sowie sonstiger Gelegenheitsverkehr mit PKW</div>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
                                    <Gavel className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                                    <span><strong>Ordnungswidrigkeit:</strong> § 45 Abs. 2 Nr. 2a (Linienverkehr), Nr. 3a (KOM-Gelegenheitsverkehr) bzw. Nr. 4a (Taxi/Mietwagen) BOKraft i. V. m. § 61 Abs. 1 Nr. 4 PBefG (vorsätzlich oder fahrlässig).</span>
                                </div>

                                <div className="bg-slate-800 text-white p-3.5 rounded-xl text-xs font-bold flex gap-3 items-center shadow-sm">
                                    <AlertTriangle className="w-6 h-6 shrink-0 text-amber-400" />
                                    <span>Hinweis: Ab Erreichen der Grenzwerte des § 24a StVG (0,25 mg/l / 0,5 ‰ bzw. 3,5 ng/ml THC) oder bei Ausfallerscheinungen (§§ 316, 315c StGB) greifen die jeweiligen StVG-/StGB-Tatbestände.</span>
                                </div>
                            </div>
                        )}

                        {/* Gefahrgut (§ 28 Nr. 13 GGVSEB) */}
                        {alkDroView === 'gefahrgut' && (
                            <div className="animate-in fade-in space-y-4">
                                <div className="flex items-center justify-between gap-2 text-orange-600 pb-2 border-b border-slate-50">
                                    <div className="flex items-center gap-2">
                                        <Truck className="w-5 h-5 shrink-0" />
                                        <h3 className="font-black uppercase tracking-wide text-xs">Gefahrgut (§ 28 Nr. 13 GGVSEB)</h3>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800 shrink-0">
                                        § 28 S. 1 Nr. 13
                                    </span>
                                </div>

                                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                    Gilt für Fahrzeugführer im Straßenverkehr mit <strong>kennzeichnungspflichtigen Beförderungseinheiten</strong> (orangefarbene Warntafeln):
                                </p>

                                <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                                    <li className="flex gap-2.5 items-start bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></div>
                                        <span><strong>Während der Teilnahme am Straßenverkehr:</strong> Die Einnahme von alkoholischen Getränken oder der Substanz <strong>Tetrahydrocannabinol (THC)</strong> ist zu unterlassen.</span>
                                    </li>
                                    <li className="flex gap-2.5 items-start bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></div>
                                        <div className="space-y-1">
                                            <span><strong>Fahrtantrittsverbot unter Wirkung von:</strong></span>
                                            <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-0.5 pl-1">
                                                <li><strong>Alkohol:</strong> bis zu <strong>0,249 mg/l</strong> AAK oder bis zu <strong>0,49 ‰</strong> BAK</li>
                                                <li><strong>THC (Cannabis):</strong> bis zu <strong>3,49 ng/ml</strong> THC im Blutserum</li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>

                                <div className="bg-teal-50 border border-teal-200 p-3 rounded-xl text-xs text-teal-900 flex items-start gap-2.5">
                                    <Info className="w-4 h-4 shrink-0 text-teal-600 mt-0.5" />
                                    <span><strong>Medikamentenprivileg (§ 28 Satz 2 GGVSEB):</strong> Gilt <u>nicht</u>, wenn die Substanz THC aus der bestimmungsgemäßen Einnahme eines für einen konkreten Krankheitsfall verschriebenen Arzneimittels herrührt.</span>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
                                    <Gavel className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                                    <span><strong>Ordnungswidrigkeit:</strong> § 37 Abs. 1 Nr. 20 Buchst. m GGVSEB i. V. m. § 10 Abs. 1 Nr. 1 Buchst. b GGBefG (vorsätzlich oder fahrlässig).</span>
                                </div>

                                <div className="bg-slate-800 text-white p-3.5 rounded-xl text-xs font-bold flex gap-3 items-center shadow-sm">
                                    <AlertTriangle className="w-6 h-6 shrink-0 text-amber-400" />
                                    <span>Hinweis: Ab Erreichen der Grenzwerte des § 24a StVG (0,25 mg/l / 0,5 ‰ bzw. 3,5 ng/ml THC) oder bei Ausfallerscheinungen (§§ 316, 315c StGB) greifen die jeweiligen StVG-/StGB-Tatbestände.</span>
                                </div>
                            </div>
                        )}
                    </div>
                    )}
                </div>
            )}

            {/* BLUTENTNAHME */}
            {view === 'blut' && (
                <div className="space-y-4">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                            <BloodSampleIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Hinweise zur Blutentnahme</h3>
                        </div>
                        
                        <div className="mb-6">
                            <h4 className="font-black text-slate-800 text-sm mb-3">Alkohol</h4>
                            <p className="text-xs text-slate-400 font-bold uppercase mb-2">Eine <u>zweite</u> Blutentnahme ist erforderlich, wenn:</p>
                            <ul className="space-y-1.5 text-sm text-slate-700 font-medium mb-3">
                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>Nachtrunk geltend gemacht wird</li>
                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>Innerhalb 1 Stunde vor der ersten BE Alkohol getrunken wurde</li>
                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>Keine oder falsche Angaben zum Alkoholkonsum vorliegen</li>
                            </ul>
                            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm font-bold flex gap-2 items-start mt-4">
                                <Clock className="w-4 h-4 shrink-0 mt-0.5 text-amber-500"/>
                                <span>Zweite BE frühestens nach 30 und spätestens nach 40 Minuten nach der ersten BE!</span>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-black text-slate-800 text-sm mb-3">Berauschende Mittel</h4>
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex gap-3 items-center">
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                    <span className="font-black text-slate-500">2x</span>
                                </div>
                                <span className="text-sm font-bold text-slate-700">Zwei Röhrchen zwingend bei Kokain und Opiaten (z.B. Morphin).</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* KCANG (Cannabis) */}
            {view === 'kcang' && (
                 <div className="space-y-4 animate-in fade-in">
                    
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'besitz', label: 'Besitz (Erlaubt)' },
                            { id: 'strafbar', label: 'Strafbarer Besitz' },
                            { id: 'anbau', label: 'Privater Anbau' },
                            { id: 'konsum', label: 'Konsumverbote' },
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setKcangView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${kcangView === sub.id ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. BESITZ (Allgemein) */}
                        {kcangView === 'besitz' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-emerald-700 pb-2 border-b border-slate-50">
                                    <CannabisLeafIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Grundsätzliche Besitzregelungen (§ 3 KCanG)</h3>
                                </div>
                                
                                <div className="bg-red-50 border border-red-200 p-3 rounded-xl mb-5 flex gap-3 shadow-sm items-start">
                                    <ShieldAlert className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
                                    <p className="text-xs font-medium text-red-900 leading-relaxed">
                                        <strong className="text-red-700">Achtung:</strong> Der Besitz, Anbau, die Herstellung sowie der Erwerb von Cannabis bleiben nach § 2 KCanG <strong className="text-red-700 uppercase">grundsätzlich verboten</strong>.
                                    </p>
                                </div>

                                <p className="text-xs text-slate-600 font-bold mb-3">Hiervon gelten für Erwachsene (ab 18 Jahren) folgende <span className="text-emerald-600 uppercase tracking-wide">streng reglementierte Ausnahmen</span> für den reinen Eigenkonsum:</p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col items-center text-center">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2"><MapPin className="w-5 h-5 text-slate-400" /></div>
                                        <h4 className="font-black text-slate-700 text-sm mb-1">Im öffentlichen Raum</h4>
                                        <span className="text-[10px] text-slate-500 mb-3">(Mitführen unterwegs)</span>
                                        <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-lg font-black text-sm border border-emerald-200 w-full">
                                            Besitz bis zu 25 Gramm
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col items-center text-center">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2"><Home className="w-5 h-5 text-slate-400" /></div>
                                        <h4 className="font-black text-slate-700 text-sm mb-1">Am Wohnsitz</h4>
                                        <span className="text-[10px] text-slate-500 mb-3">(bzw. gewöhnlicher Aufenthalt)</span>
                                        <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-lg font-black text-sm border border-emerald-200 w-full flex flex-col gap-1">
                                            <span>Besitz von bis zu 3 Pflanzen</span>
                                            <span className="text-xs font-bold text-emerald-600">und</span>
                                            <span>bis zu 50 Gramm</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. STRAFBARER BESITZ */}
                        {kcangView === 'strafbar' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-emerald-700 pb-2 border-b border-slate-50">
                                    <AlertTriangle className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Mengenüberschreitung (Besitz)</h3>
                                </div>
                                
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4 bg-slate-50 inline-block px-2 py-1 rounded">Rechtliche Einstufung bei Erwachsenen</p>

                                <div className="space-y-4">
                                    {/* Strafmaß Info */}
                                    <div className="bg-slate-800 text-white p-3 rounded-xl text-xs font-medium leading-relaxed shadow-sm">
                                        Wird die zulässige Höchstmenge überschritten, greifen gestaffelte Sanktionen. Ab <strong className="text-red-400">30g</strong> (öffentlich) bzw. <strong className="text-red-400">60g</strong> (privat) handelt es sich um eine Straftat (Freiheitsstrafe bis zu 3 Jahre oder Geldstrafe).
                                    </div>

                                    {/* Unterwegs */}
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                                        <div className="font-black text-slate-700 text-sm mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> Unterwegs (Draußen)</div>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-amber-800 font-bold text-xs uppercase">Ordnungswidrigkeit</span><span className="text-[10px] text-amber-600 font-mono font-bold">§ 36 (1) Nr. 1a KCanG</span></div>
                                                <span className="font-black text-amber-700 text-sm">25,01 g - 30 g</span>
                                            </div>
                                            <div className="flex items-center justify-between bg-red-50 border border-red-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-red-800 font-bold text-xs uppercase">Straftat</span><span className="text-[10px] text-red-600 font-mono font-bold">§ 34 (1) Nr. 1a KCanG</span></div>
                                                <span className="font-black text-red-700 text-sm">über 30 Gramm</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Zuhause */}
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                                        <div className="font-black text-slate-700 text-sm mb-2 flex items-center gap-2"><Home className="w-4 h-4 text-slate-400"/> Am Wohnsitz</div>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-amber-800 font-bold text-xs uppercase">Ordnungswidrigkeit</span><span className="text-[10px] text-amber-600 font-mono font-bold">§ 36 (1) Nr. 1b KCanG</span></div>
                                                <span className="font-black text-amber-700 text-sm">50,01 g - 60 g</span>
                                            </div>
                                            <div className="flex items-center justify-between bg-red-50 border border-red-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-red-800 font-bold text-xs uppercase">Straftat</span><span className="text-[10px] text-red-600 font-mono font-bold">§ 34 (1) Nr. 1b KCanG</span></div>
                                                <span className="font-black text-red-700 text-sm">über 60 Gramm</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pflanzen */}
                                    <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex justify-between items-center shadow-sm">
                                        <div className="flex flex-col"><span className="text-red-800 font-black uppercase text-xs">Pflanzenbestand (Straftat)</span><span className="text-[10px] text-red-600 font-mono font-bold mt-0.5">§ 34 (1) Nr. 1c KCanG</span></div>
                                        <span className="font-black text-red-700 text-sm text-right">mehr als 3 Pflanzen</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. PRIVATER ANBAU */}
                        {kcangView === 'anbau' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-emerald-700 pb-2 border-b border-slate-50">
                                    <CannabisLeafIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Privater Eigenanbau (§ 9 KCanG)</h3>
                                </div>

                                <div className="bg-red-50 border border-red-200 p-3 rounded-xl mb-4 flex gap-3 shadow-sm items-start">
                                    <ShieldAlert className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
                                    <p className="text-[11px] font-medium text-red-900 leading-relaxed">
                                        <strong className="text-red-700">Achtung:</strong> Der Anbau, die Herstellung und die Weitergabe von Cannabis sind <strong className="text-red-700 uppercase">grundsätzlich untersagt</strong>. Für den privaten Bereich gibt es jedoch strikte Ausnahmen.
                                    </p>
                                </div>

                                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl mb-4 text-sm">
                                    <div className="font-black text-slate-800 mb-3 text-xs uppercase tracking-wide">Regelungen für Erwachsene am eigenen Wohnsitz:</div>
                                    <ul className="space-y-2 font-medium text-slate-700">
                                        <li className="flex justify-between items-center bg-white p-2 rounded border border-slate-100"><span className="text-xs">Lebende Pflanzen:</span> <strong className="text-emerald-700">bis zu 3 Pflanzen</strong></li>
                                        <li className="flex justify-between items-center bg-white p-2 rounded border border-slate-100"><span className="text-xs">Ertrag (getrocknet):</span> <strong className="text-emerald-700">bis zu 50 Gramm</strong></li>
                                    </ul>
                                    <div className="text-center mt-3 font-black text-emerald-600 uppercase tracking-widest text-xs">... Ausschließlich zum Eigenkonsum bestimmt!</div>
                                </div>

                                <div className="bg-yellow-50 border border-yellow-300 p-3 rounded-xl mb-4 text-[11px] text-yellow-900 font-medium leading-relaxed shadow-sm flex gap-2">
                                    <Info className="w-4 h-4 shrink-0 text-yellow-600 mt-0.5" />
                                    <p>
                                        <strong>Schutzmaßnahmen:</strong> Das geerntete Cannabis darf keinesfalls an Dritte weitergegeben werden (auch nicht unentgeltlich). Zudem sind Pflanzen und Ertrag zwingend <span className="underline decoration-yellow-400">vor dem Zugriff durch Kinder, Jugendliche und unbefugte Dritte zu schützen</span>.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <h4 className="font-black text-slate-700 text-sm mb-2 mt-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-slate-400"/> Strafen bei Überschreitung</h4>
                                    
                                    {/* Pflanzen */}
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                                        <div className="font-black text-slate-700 text-sm mb-2 flex items-center gap-2"><Trees className="w-4 h-4 text-slate-400"/> Pflanzenbestand</div>
                                        <div className="flex items-center justify-between bg-red-50 border border-red-200 p-2.5 rounded-lg">
                                            <div className="flex flex-col"><span className="text-red-800 font-bold text-xs uppercase">Straftat</span><span className="text-[10px] text-red-600 font-mono font-bold mt-0.5">§ 34 (1) Nr. 1c KCanG</span></div>
                                            <span className="font-black text-red-700 text-sm text-right">mehr als 3 Pflanzen</span>
                                        </div>
                                    </div>

                                    {/* Lagerung / Ertrag (entspricht Wohnsitz) */}
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                                        <div className="font-black text-slate-700 text-sm mb-2 flex items-center gap-2"><Home className="w-4 h-4 text-slate-400"/> Ertrag / Lagerung am Wohnsitz</div>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-amber-800 font-bold text-xs uppercase">Ordnungswidrigkeit</span><span className="text-[10px] text-amber-600 font-mono font-bold">§ 36 (1) Nr. 1b KCanG</span></div>
                                                <span className="font-black text-amber-700 text-sm">50,01 g - 60 g</span>
                                            </div>
                                            <div className="flex items-center justify-between bg-red-50 border border-red-200 p-2.5 rounded-lg">
                                                <div className="flex flex-col"><span className="text-red-800 font-bold text-xs uppercase">Straftat</span><span className="text-[10px] text-red-600 font-mono font-bold">§ 34 (1) Nr. 1b KCanG</span></div>
                                                <span className="font-black text-red-700 text-sm">über 60 Gramm</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 4. KONSUMVERBOTE */}
                        {kcangView === 'konsum' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-emerald-700 pb-2 border-b border-slate-50">
                                    <ShieldCheck className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Öffentlicher Konsum & Jugendschutz</h3>
                                </div>

                                <div className="space-y-4 text-sm text-slate-700 font-medium">
                                    
                                    {/* Gegenwart */}
                                    <div className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5"><X className="w-4 h-4"/></div>
                                        <div className="w-full">
                                            <div>Der Konsum in unmittelbarer Gegenwart von <strong>Personen unter 18 Jahren</strong> ist strikt <span className="text-red-600 font-bold uppercase">untersagt</span>.</div>
                                            <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between items-center">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">Ordnungswidrigkeit</span>
                                                <span className="text-[10px] text-red-600 font-mono font-bold">§ 36 (1) Nr. 4 KCanG</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 100m Regel */}
                                    <div className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5"><X className="w-4 h-4"/></div>
                                        <div className="w-full">
                                            <div>Zudem ist der Konsum in und an <strong>folgenden Orten</strong> <span className="text-red-600 font-bold uppercase">verboten</span>:</div>
                                            <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
                                                <li>in Schulen und auf Kinderspielplätzen</li>
                                                <li>in Kinder- und Jugendeinrichtungen</li>
                                                <li>in öffentlich zugänglichen Sportstätten</li>
                                            </ul>
                                            <div className="mt-3 bg-red-50 border border-red-200 text-red-800 p-2.5 rounded-lg text-xs font-bold flex items-center gap-2">
                                                <MapPin className="w-4 h-4 shrink-0" />
                                                Das Verbot erstreckt sich auch auf die Sichtweite dieser Einrichtungen (in der Regel bis zu 100 Meter Abstand vom Eingangsbereich).
                                            </div>
                                            <div className="mt-3 pt-2 border-t border-slate-200 flex justify-between items-center">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">Ordnungswidrigkeit</span>
                                                <span className="text-[10px] text-red-600 font-mono font-bold">§ 36 (1) Nr. 4 KCanG</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Fußgängerzonen */}
                                    <div className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5"><Clock className="w-4 h-4"/></div>
                                        <div className="w-full">
                                            <div className="text-xs pt-1">In Fußgängerzonen ist der Cannabis-Konsum <strong>zwischen 07:00 und 20:00 Uhr</strong> nicht gestattet!</div>
                                            <div className="mt-2.5 pt-2 border-t border-slate-200 flex justify-between items-center">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">Ordnungswidrigkeit</span>
                                                <span className="text-[10px] text-red-600 font-mono font-bold">§ 36 (1) Nr. 4 KCanG</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Allgemeines Rauchverbot */}
                                    <div className="bg-slate-800 text-white p-3.5 rounded-xl text-center text-xs font-bold shadow-sm mt-2">
                                        Darüber hinaus gelten die allgemeinen Nichtraucherschutzgesetze der Länder unverändert fort.
                                    </div>

                                </div>
                            </div>
                        )}
                        
                    </div>
                 </div>
            )}

            {/* PEDELEC / E-BIKE */}
            {view === 'ebike' && (
                 <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES PEDELEC/E-BIKE-UNTERORDNERS */}
                    {ebikeView && (() => {
                        const activeCat = EBIKE_CATEGORIES.find(c => c.id === ebikeView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setEbikeView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Pedelec-Übersicht</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* PEDELEC-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER */}
                    {!ebikeView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-green-50 text-green-600 shrink-0">
                                    <EbikeIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Pedelec &amp; E-Bike</h3>
                                    <p className="text-[11px] text-slate-500">Wähle eine Fahrzeugart aus, um Einstufung, Pflichten &amp; TBNRs zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {EBIKE_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setEbikeView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-green-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <EbikeCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {ebikeView && (
                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. PEDELEC 25 KM/H */}
                        {ebikeView === 'pedelec25' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-green-700 pb-2 border-b border-slate-50">
                                    <EbikeIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Pedelec (bis 25 km/h)</h3>
                                </div>
                                
                                <div className="bg-slate-800 text-white p-4 rounded-xl mb-5 flex gap-3 items-start shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-green-400 mt-0.5" />
                                    <p className="text-xs font-medium leading-relaxed">
                                        <strong>Definition:</strong> Der Motor (max. 250 Watt Nenndauerleistung) unterstützt <strong>nur, wenn man gleichzeitig in die Pedale tritt</strong>. Bei 25 km/h schaltet der Motor ab. Eine Schiebehilfe bis 6 km/h (ohne Treten) ist erlaubt.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl shadow-sm flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"><ShieldCheck className="w-4 h-4"/></div>
                                        <div>
                                            <h4 className="font-bold text-emerald-900 text-sm">Rechtliche Einstufung: Fahrrad</h4>
                                            <p className="text-xs text-emerald-800 mt-0.5">Es ist rechtlich einem herkömmlichen Fahrrad gleichgestellt (§ 1 Abs. 3 StVG).</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <FileText className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Zulassung & Versicherung</h4>
                                                <p className="text-xs text-slate-600"><strong>Kein</strong> Versicherungskennzeichen und <strong>keine</strong> Betriebserlaubnis erforderlich.</p>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Fahrerlaubnis</h4>
                                                <p className="text-xs text-slate-600"><strong>Kein</strong> Führerschein und <strong>keine</strong> Mofaprüfbescheinigung erforderlich. Kein Mindestalter.</p>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Helmpflicht</h4>
                                                <p className="text-xs text-slate-600">Es besteht <strong>keine Helmpflicht</strong> (freiwilliges Tragen wird empfohlen).</p>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Radwegebenutzung</h4>
                                                <p className="text-xs text-slate-600">Gekennzeichnete Radwege <strong>müssen</strong> genutzt werden (wie beim Fahrrad).</p>
                                                <BkatInlineBox tbnr="102100" title="Gehweg vorschriftswidrig benutzt" className="mt-2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. S-PEDELEC 45 KM/H */}
                        {ebikeView === 'spedelec45' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-green-700 pb-2 border-b border-slate-50">
                                    <Zap className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">S-Pedelec (bis 45 km/h)</h3>
                                </div>
                                
                                <div className="bg-slate-800 text-white p-4 rounded-xl mb-5 flex gap-3 items-start shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-yellow-400 mt-0.5" />
                                    <p className="text-xs font-medium leading-relaxed">
                                        <strong>Definition:</strong> Der Motor (max. 4.000 Watt) unterstützt das Treten <strong>bis zu 45 km/h</strong>. Sie sehen optisch oft wie normale Fahrräder aus, sind aber deutlich leistungsstärker.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl shadow-sm flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0"><AlertTriangle className="w-4 h-4"/></div>
                                        <div>
                                            <h4 className="font-bold text-red-900 text-sm">Rechtliche Einstufung: Kraftfahrzeug</h4>
                                            <p className="text-xs text-red-800 mt-0.5">Es ist ein Kraftfahrzeug (Leichtkraftrad/Kleinkraftrad der Klasse L1e-B).</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <FileText className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Zulassung & Versicherung</h4>
                                                <p className="text-xs text-slate-600"><strong>Versicherungskennzeichen</strong> und eine <strong>Betriebserlaubnis</strong> sind zwingend erforderlich! (Ansonsten Straftat § 6 PflVG / § 21 StVG iVm § 4 FZV).</p>
                                                <BkatInlineBox tbnr="804600" title="Ohne Betriebserlaubnis gefahren" className="mt-2" />
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Fahrerlaubnis</h4>
                                                <p className="text-xs text-slate-600">Führerschein der <strong>Klasse AM</strong> zwingend erforderlich (inkludiert im Autoführerschein B). (Ansonsten Straftat § 21 StVG).</p>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Helmpflicht</h4>
                                                <p className="text-xs text-slate-600"><strong>Es besteht Helmpflicht</strong> (§ 21a StVO). Es muss ein "geeigneter Kraftradschutzhelm" (ECE-Norm) getragen werden. Normale Fahrradhelme genügen in der Regel rechtlich nicht.</p>
                                                <BkatInlineBox tbnr="121178" title="Während der Fahrt keinen Helm getragen" className="mt-2" />
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Radwegebenutzung</h4>
                                                <p className="text-xs text-slate-600 text-red-600 font-bold">Verboten!</p>
                                                <p className="text-xs text-slate-600">Radwege dürfen <strong>nicht</strong> befahren werden, auch nicht außerorts und auch nicht, wenn sie für "Mofas frei" gekennzeichnet sind. Sie müssen die Fahrbahn nutzen.</p>
                                                <BkatInlineBox tbnr="102100" title="Gehweg/Radweg vorschriftswidrig benutzt" className="mt-2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

{/* 3. E-BIKE (Mofa) */}
                        {ebikeView === 'ebike25' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-green-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Bike (ohne Treten bis 25 km/h)</h3>
                                </div>
                                
                                <div className="bg-slate-800 text-white p-4 rounded-xl mb-5 flex gap-3 items-start shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-blue-400 mt-0.5" />
                                    <p className="text-xs font-medium leading-relaxed">
                                        <strong>Definition:</strong> Der Motor treibt das Zweirad <strong>auch ohne gleichzeitiges Treten</strong> an (z.B. per Gasgriff/Knopfdruck), bis zu einer bbH von max. 25 km/h. <br/><br/><em>(Hinweis: Bis max. 20 km/h spricht man vom Leichtmofa, rechtlich jedoch weitestgehend identisch zu behandeln).</em>
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl shadow-sm flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0"><AlertTriangle className="w-4 h-4"/></div>
                                        <div>
                                            <h4 className="font-bold text-amber-900 text-sm">Rechtliche Einstufung: Kraftfahrzeug</h4>
                                            <p className="text-xs text-amber-800 mt-0.5">Es handelt sich um ein Kleinkraftrad (Mofa).</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <FileText className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Zulassung & Versicherung</h4>
                                                <p className="text-xs text-slate-600"><strong>Versicherungskennzeichen</strong> und eine <strong>Betriebserlaubnis</strong> sind zwingend erforderlich! (Ansonsten Straftat § 6 PflVG).</p>
                                                <BkatInlineBox tbnr="804600" title="Ohne Betriebserlaubnis gefahren" className="mt-2" />
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Fahrerlaubnis</h4>
                                                <p className="text-xs text-slate-600">Mindestens <strong>Mofaprüfbescheinigung</strong> erforderlich (kein Führerschein im rechtl. Sinne). Fahren ohne Mofaprüfbescheinigung ist eine Owi (§ 5 FeV), keine Straftat.<br/><br/><span className="italic">Ausnahme: Vor 01.04.1965 Geborene benötigen nur einen Ausweis.</span></p>
                                                <BkatInlineBox tbnr="205000" title="Fahren ohne Mofaprüfbescheinigung" className="mt-2" />
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Helmpflicht</h4>
                                                <p className="text-xs text-slate-600"><strong>Es besteht Helmpflicht</strong> (§ 21a StVO). Geeigneter Kraftradschutzhelm erforderlich (ein reiner Fahrradhelm reicht i.d.R. nicht).</p>
                                                <BkatInlineBox tbnr="121178" title="Während der Fahrt keinen Helm getragen" className="mt-2" />
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Radwegebenutzung</h4>
                                                <p className="text-xs text-slate-600"><strong>Innerorts:</strong> Radwege dürfen nur benutzt werden, wenn diese durch Zusatzschild "Mofas frei" oder "E-Bikes frei" freigegeben sind.<br/><strong>Außerorts:</strong> Radwege dürfen/sollten benutzt werden.</p>
                                                <div className="mt-2 space-y-1">
                                                    <BkatInlineBox tbnr="102018" title="Radweg i.g.O. unzulässig befahren" />
                                                    <BkatInlineBox tbnr="102100" title="Gehweg vorschriftswidrig benutzt" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                    )}
                 </div>
            )}

            {/* BTM MENGEN */}
            {view === 'btm' && (
                 <div className="space-y-4 animate-in fade-in">
                     <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3 text-teal-700 pb-2 border-b border-slate-50">
                            <BtmIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Nicht geringe Mengen (KCanG &amp; BtMG)</h3>
                        </div>

                        <p className="text-[10px] font-bold uppercase text-slate-400 mb-2">
                            Verbindliche BGH-Wirkstoffgrenzwerte &amp; grobe Praxis-Bruttoanhaltswerte:
                        </p>

                        <ul className="space-y-3 text-sm text-slate-700 mb-4">
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Marihuana (KCanG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>7,5 g THC</strong> (BGH 1 StR 106/24)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~30 g</span>
                                    <span className="text-[10px] text-slate-400">je nach THC-%</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Haschisch (KCanG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>7,5 g THC</strong> (BGH 1 StR 106/24)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~20 g</span>
                                    <span className="text-[10px] text-slate-400">je nach THC-%</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Ecstasy / MDMA, MDE, MDA (BtMG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>30 g Base</strong> (BGHSt 42, 255)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~125 Tab.</span>
                                    <span className="text-[10px] text-slate-400">(~55 g)</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Amphetamin (BtMG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>10 g Base</strong> (BGHSt 33, 169)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~15 g</span>
                                    <span className="text-[10px] text-slate-400">je nach Reinheit</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Methamphetamin / Crystal (BtMG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>5 g Base</strong> (BGHSt 53, 89)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~6–8 g</span>
                                    <span className="text-[10px] text-slate-400">je nach Reinheit</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 border-b border-slate-100 pb-2.5">
                                <div>
                                    <span className="font-bold block">Kokain (BtMG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>5 g Hydrochlorid</strong> (BGHSt 33, 133)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~6 g</span>
                                    <span className="text-[10px] text-slate-400">je nach Reinheit</span>
                                </div>
                            </li>
                            <li className="flex justify-between items-start gap-2 pb-1">
                                <div>
                                    <span className="font-bold block">Heroin (BtMG)</span>
                                    <span className="text-[10px] text-slate-500 block">Wirkstoff: <strong>1,5 g Hydrochlorid</strong> (BGHSt 32, 162)</span>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="font-black text-teal-600 block">Brutto ~3 g</span>
                                    <span className="text-[10px] text-slate-400">je nach Reinheit</span>
                                </div>
                            </li>
                        </ul>

                        <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[11px] text-amber-900 flex gap-2 items-start">
                            <Info className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                            <span>Rechtlich maßgeblich ist stets der <strong>Wirkstoffgehalt</strong> (Gutachten). Die Bruttoangaben dienen lediglich als grober erster Anhaltswert vor Ort.</span>
                        </div>
                     </div>
                 </div>
            )}

            {/* EINZIEHUNG */}
            {view === 'einziehung' && (
                <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-amber-600 pb-2 border-b border-slate-50">
                            <ConfiscationIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Einziehung von Taterträgen (§ 29a OWiG)</h3>
                        </div>
                        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-900">
                                <strong className="block mb-1 font-black">Grundsatz bei gewerblichen Transporten:</strong>
                                Hat der Täter oder ein Dritter (Unternehmer) durch eine mit Geldbuße bedrohte Handlung etwas erlangt (z. B. ersparte Aufwendungen für ein größeres Fahrzeug oder korrekte Sicherungsmittel), kann die Einziehung eines Geldbetrages angeordnet werden.
                            </div>

                            <h4 className="font-bold text-xs uppercase text-slate-500 pt-2">Anwendungsfälle & Schwellenwerte</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 sm:col-span-2">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Überladung</span>
                                    <div className="space-y-1">
                                        <div className="font-black text-slate-800 text-sm">LKW: ab 15 %</div>
                                        <div className="font-black text-slate-800 text-sm">bis zGM 3,5 t: ab 20 %</div>
                                    </div>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Überhöhe</span>
                                    <span className="font-black text-slate-800 text-base block">ab 20 cm Überschreitung</span>
                                    <span className="text-[10px] text-slate-500 font-medium block mt-0.5">(ab 4,20 m bei Regelhöhe 4,00 m)</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Überbreite</span>
                                    <span className="font-black text-slate-800 text-base block">ab 20 cm Überschreitung</span>
                                    <span className="text-[10px] text-slate-500 font-medium block mt-0.5">(ab 2,75 m bei 2,55 m / ab 2,80 m bei Kühlfzg. 2,60 m)</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 sm:col-span-2">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Ladungssicherung</span>
                                    <span className="font-black text-slate-800 text-base block">Ab 30 % der Ladung ungesichert</span>
                                    <span className="text-xs text-slate-500 font-medium block mt-1">(nur wenn kein rutschhemmendes Material mitgeführt wird)</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Fahrzeugmängel / Einsatz</span>
                                    <span className="font-black text-slate-800 text-sm">Ungeeignetheit von Fahrzeugen</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Fahrverbote</span>
                                    <span className="font-black text-slate-800 text-sm">Sonntags- / Feiertagsfahrverbot</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* E-SCOOTER */}
            {view === 'escooter' && (
                <div className="space-y-3 animate-in fade-in">
                    
                    {/* Speed Navigation */}
                    <div className="flex gap-2">
                        {[
                            { id: 'bis22', label: 'bbH bis 22 km/h' },
                            { id: 'ab23', label: 'bbH ab 23 km/h' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => {
                                    setEscooterSpeed(sub.id);
                                    if (escooterOrigin === 'tuning') setEscooterOrigin('de');
                                }}
                                className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${escooterSpeed === sub.id && escooterOrigin !== 'tuning' ? 'bg-yellow-500 text-white border-yellow-500 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    {/* Origin Navigation */}
                    <div className="flex gap-2 mb-2">
                        {[
                            { id: 'de', label: 'Deutschland' },
                            { id: 'aus', label: 'Ausland' },
                            { id: 'tuning', label: 'Tuning' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setEscooterOrigin(sub.id)}
                                className={`flex-1 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${escooterOrigin === sub.id ? 'bg-slate-700 text-white border-slate-700 shadow-sm' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. bis 22 km/h (DE) */}
                        {escooterSpeed === 'bis22' && escooterOrigin === 'de' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-yellow-600 pb-2 border-b border-slate-50">
                                    <EscooterIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter bis 22 km/h (eKFV) - DE</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-slate-800 text-white p-4 rounded-xl shadow-sm text-sm leading-relaxed">
                                        Fahrzeuge in dieser Kategorie fallen unter die Elektrokleinstfahrzeuge-Verordnung (eKFV).<br/>
                                        <strong>Rechtliche Einstufung:</strong> E-Scooter mit bbH mehr als 6 km/h und max. 20 km/h (inkl. Toleranz 22 km/h vgl. Anlage 2 Ziff. 2.1.4 eKFV). Leistung max. 500 W. Nichtvorhandensein seines Sitzes (nach Art. 2 (2) VO (EG) Nr. 168/2013). Abmessungen nach § 1(1) Nr. 4 eKFV: Breite max. 700 mm, Höhe max. 1.400 mm, Länge max 2.000 mm
                                    </div>
                                    <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex items-center gap-3 shadow-sm">
                                        <User className="w-5 h-5 text-blue-500 shrink-0" />
                                        <span className="text-sm text-blue-900"><strong>Mindestalter: 14 Jahre</strong> (§ 3 eKFV)</span>
                                    </div>

                                    <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                        <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-red-800 text-sm">Kfz-Haftpflichtversicherung</span>
                                            <p className="text-xs text-red-900 mt-1">Die Versicherungsplakette ist obligatorisch. Bei Fehlen liegt <strong>kein</strong> Verstoß nach dem Pflichtversicherungsgesetz vor (sofern Vertrag existiert), sondern eine Owi nach eKFV. Liegt kein Vertrag vor, liegt eine Straftat vor.</p>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-slate-400"/> Pflichtausstattung</h4>
                                        <ul className="text-xs text-slate-600 list-disc list-inside space-y-1">
                                            <li>Zwei unabhängige Bremsen (§ 4 eKFV)</li>
                                            <li>Weißer Scheinwerfer & Reflektor (vorne) (§ 5 eKFV)</li>
                                            <li>Rotes Rücklicht & Reflektor (hinten) (§ 5 eKFV)</li>
                                            <li>Orange Reflektoren (seitlich) (§ 5 eKFV)</li>
                                            <li>Helltönende Glocke (Klingel) (§ 6 eKFV)</li>
                                            <li><strong>Fahrtrichtungsanzeiger (Blinker):</strong> Pflicht ab <strong>01.01.2027</strong> für neu in den Verkehr gebrachte E-Scooter (§ 15 Abs. 4 eKFV n. F.; keine Nachrüstpflicht für Bestandsfahrzeuge mit Genehmigung vor dem 01.04.2026)</li>
                                        </ul>
                                    </div>
                                    
                                    <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-emerald-900 text-sm mb-2 flex items-center gap-2"><MapPin className="w-4 h-4"/> Erlaubte Verkehrsflächen</h4>
                                        <p className="text-xs text-emerald-800 mb-2 font-medium"><strong>Zwingend zu benutzen:</strong></p>
                                        <ul className="text-xs text-emerald-800 space-y-3">
                                            <li className="flex items-center gap-2">
                                                <Sign237 className="w-8 h-8 shrink-0" />
                                                <span>Vz 237 (Radweg)</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <Sign240 className="w-8 h-8 shrink-0" />
                                                <span>Vz 240 (Gemeinsamer Geh- und Radweg)</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <Sign241 className="w-8 h-8 shrink-0" />
                                                <span>Vz 241 (Getrennter Rad- und Gehweg)</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <Sign244_1 className="w-8 h-8 shrink-0" />
                                                <span>Vz 244.1 (Fahrradstraße)</span>
                                            </li>
                                        </ul>
                                        <div className="mt-4 text-xs text-emerald-800 font-medium">
                                            <strong>Ausnahme (Fahrbahn):</strong> Nur wenn diese Radverkehrsanlagen fehlen, darf die Fahrbahn genutzt werden.
                                        </div>
                                        <div className="mt-3 pt-3 border-t border-emerald-200 text-xs text-emerald-800 font-medium">
                                            <strong>Befreiung durch Zusatzzeichen:</strong><br/>
                                            <div className="flex flex-col sm:flex-row gap-2 my-2">
                                                <div className="flex items-center gap-2">
                                                    <Sign242_1 className="w-8 h-8 shrink-0" />
                                                    <span className="text-[10px]">Vz 242.1 (Fußgängerzone)</span>
                                                </div>
                                                <span className="hidden sm:inline">oder</span>
                                                <div className="flex items-center gap-2">
                                                    <Sign239 className="w-8 h-8 shrink-0" />
                                                    <span className="text-[10px]">Vz 239 (Gehweg)</span>
                                                </div>
                                            </div>
                                            dürfen nur befahren werden, wenn das Zusatzzeichen angebracht ist:<br/>
                                            <div className="flex items-center gap-2 mt-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm w-max">
                                                <Sign1010_66 className="w-14 h-10 shrink-0" />
                                                <span className="text-[10px] font-bold">VZ 1010-68</span>
                                            </div>
                                            <span className="text-red-700 font-bold block mt-2">WICHTIG: Das Verkehrszeichen "Radverkehr frei" VZ 1022-10 reicht hierfür nicht aus!</span>
                                            <div className="mt-2 text-[10px] text-emerald-700 font-normal leading-snug">
                                                Hinweis: ab dem 01.03.2027 fallen Elektrokleinstfahrzeuge unter das Verkehrszeichen VZ 1022-10. Das VZ 1010-68 wird somit obsolet.
                                            </div>
                                        </div>
                                    </div>

                                    <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Wichtige Tatbestände (bis 22 km/h)</h4>
                                    <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100' }]} />
                                        <BkatRow title="E-Scooter mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '602018' }, { role: 'Halter', tbnr: '602024' }]} />
                                        <BkatRow title="E-Scooter ohne gültige Versicherungsplakette" fines={[{ role: 'Fahrer', tbnr: '602118' }, { role: 'Halter', tbnr: '602124' }]} />
                                        <BkatRow title="E-Scooter mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '602130' }, { role: 'Halter', tbnr: '602030' }]} />
                                        <BkatRow title="E-Scooter mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '602136' }, { role: 'Halter', tbnr: '602036' }]} />
                                        <BkatRow title="E-Scooter ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '602606' }, { role: 'Halter', tbnr: '602612' }]} />
                                        <BkatRow title="Auf dem E-Scooter eine zweite Person befördern / Mitfahrer auf einem E-Scooter nach 14 (1) OwiG" fines={[{ role: 'Fahrer', tbnr: '608000' }]} />
                                        <BkatRow title="Befahren einer nicht zulässigen Verkehrsfläche i.g.O. (z.B. Gehweg oder Fahrradverkehr frei)" fines={[{ role: 'Fahrer', tbnr: '610100' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (Rotlicht länger als 1 Sekunde)" fines={[{ role: 'Fahrer', tbnr: '137624' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines E-Scooters wenn Fahrer unter 14 J. alt ist" fines={[{ role: 'Halter', tbnr: '331612' }]} />
                                    </div>
                                    <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold shadow-sm space-y-3">
                                        <div>
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Zusätzliche Tatbestände:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Fahren ohne Versicherung: Verstoß nach §§ 6 (1), 30 PflVG oder §§ 3 (1), 18 AuslPflVG</li>
                                                <li>Nicht Mitführen der ausländischen Haftpflichtversicherungsbescheinigung nach §§ 12, 19 (1) Nr. 1 AuslPflVG (OWi)</li>
                                            </ul>
                                        </div>
                                        <div className="pt-3 border-t border-slate-700">
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Ergänzende Informationen:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Promille-/ BTM-Grenzen sind gleich wie beim PKW (§§ 24a, 24c StVG, § 316 StGB)</li>
                                                <li>Führerscheinrechtliche Maßnahmen (z.B. Beschlagnahme FS) sind ebenfalls anwendbar</li>
                                                <li>Eine Deckung innerhalb der Haftpflichtversicherung ist ausreichend, um keinen Verstoß nach dem PflVG bzw. AuslPflVG zu begehen. Bestehen Zweifel liegt ein Anfangsverdacht für eine Straftat vor und es sollte die Versicherungs-Police auf entsprechende Deckung überprüft werden.</li>
                                                <li> Das bloße Tunen eines E-Scooters zur Erhöhung der Geschwindigkeit führt <strong>nicht automatisch</strong> zu einem Fahren ohne Versicherungsschutz. Eine solche Straftat liegt erst dann vor, wenn der Versicherer von der technischen Veränderung Kenntnis erlangt und den Versicherungsvertrag daraufhin wirksam kündigt.</li>


                                                <li>Sobald ein Mangel beim Fahrzeugführer festgestellt wird, sollte nach § 2 (12) StVG eine Meldung an die zuständige Führerscheinstelle erfolgen.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. bis 22 km/h (Ausland) */}
                        {escooterSpeed === 'bis22' && escooterOrigin === 'aus' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-yellow-600 pb-2 border-b border-slate-50">
                                    <EscooterIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter bis 22 km/h (eKFV) - Ausland</h3>
                                </div>
                                <div className="space-y-4">
                                     <div className="bg-slate-800 text-white p-4 rounded-xl shadow-sm text-sm leading-relaxed">
                                        Fahrzeuge in dieser Kategorie fallen im Grundsatz unter die Vorgaben für Elektrokleinstfahrzeuge in Deutschland, sofern sie hier betrieben werden.
                                        <br/>
                                        <strong>Rechtliche Einstufung:</strong> E-Scooter mit bbH mehr als 6 km/h und max. 20 km/h (inkl. Toleranz 22 km/h vgl. Anlage 2 Ziff. 2.1.4 eKFV). Leistung max. 500 W. Nichtvorhandensein seines Sitzes (nach Art. 2 (2) VO (EG) Nr. 168/2013). Abmessungen nach § 1(1) Nr. 4 eKFV: Breite max. 700 mm, Höhe max. 1.400 mm, Länge max. 2.000 mm.
                                    </div>

                                    <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex items-center gap-3 shadow-sm">
                                        <User className="w-5 h-5 text-blue-500 shrink-0" />
                                        <span className="text-sm text-blue-900"><strong>Mindestalter: 14 Jahre</strong> (§ 3 eKFV)</span>
                                    </div>

                                    <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                        <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-red-800 text-sm">Straftat (Fehlende Versicherung)</span>
                                            <p className="text-xs text-red-900 mt-1">Fehlt der Versicherungsschutz bei ausländischen Fahrzeugen, ergibt sich die Strafbarkeit aus <strong>§ 3 AuslPflVG</strong> und nicht aus dem PflVG!</p>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-3 shadow-sm text-xs text-amber-900 font-medium">
                                        <Info className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                        <p>Versicherungsschutz muss <strong>nachgewiesen, mitgeführt und ausgehändigt</strong> werden. Führt der Fahrer keinen Nachweis mit, ergibt sich die Owi aus <strong>§ 12 AuslPflVG</strong> (vgl. Kommentierung Hentschel).</p>
                                    </div>

                                    <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-emerald-900 text-sm mb-2 flex items-center gap-2"><MapPin className="w-4 h-4"/> Erlaubte Verkehrsflächen</h4>
                                        <p className="text-xs text-emerald-800 mb-2 font-medium">Analog zur eKFV müssen Radverkehrsanlagen genutzt werden. Nur wenn diese fehlen, darf auf die Fahrbahn ausgewichen werden. Fußgängerzonen und Gehwege sind nur bei Freigabe für E-Scooter (VZ 1010-68) erlaubt.</p>
                                        <p className="text-[10px] text-emerald-700 mt-2">Hinweis: ab dem 01.03.2027 fallen Elektrokleinstfahrzeuge unter das Verkehrszeichen VZ 1022-10 ("Radverkehr frei"). Das VZ 1010-68 wird somit obsolet.</p>
                                    </div>

                                    <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Ordnungswidrigkeiten (BKat)</h4>
                                    <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100' }]} />
                                        <BkatRow title="E-Scooter mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '602018' }, { role: 'Halter', tbnr: '602024' }]} />
                                        <BkatRow title="E-Scooter ohne gültige Versicherungsplakette" fines={[{ role: 'Fahrer', tbnr: '602118' }, { role: 'Halter', tbnr: '602124' }]} />
                                        <BkatRow title="E-Scooter mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '602130' }, { role: 'Halter', tbnr: '602030' }]} />
                                        <BkatRow title="E-Scooter mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '602136' }, { role: 'Halter', tbnr: '602036' }]} />
                                        <BkatRow title="E-Scooter ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '602606' }, { role: 'Halter', tbnr: '602612' }]} />
                                        <BkatRow title="Auf dem E-Scooter eine zweite Person befördern / Mitfahrer auf einem E-Scooter nach 14 (1) OwiG" fines={[{ role: 'Fahrer', tbnr: '608000' }]} />
                                        <BkatRow title="Befahren einer nicht zulässigen Verkehrsfläche i.g.O." fines={[{ role: 'Fahrer', tbnr: '610100' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme (Fahrer < 14 J.)" fines={[{ role: 'Halter', tbnr: '331612' }]} />
                                        <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                        <p className="text-[10px] text-slate-600 leading-relaxed mt-2.5 px-1 pb-1">
                                            <strong>Hinweis zur Ahndung (Ausstattung/Versicherung):</strong> Auch wenn die Ahndung bei Ausländern fraglich erscheint, begründet die fehlende Kennzeichnung/Versicherung nach eKFV die <strong>Untersagung der Weiterfahrt</strong>, da in diesem Zustand oft keine Ermittlung des Halters möglich ist oder Versicherungsschutz unklar ist. <strong>Beachte allerdings die Verhältnismäßigkeit!</strong>
                                        </p>
                                    </div>
                                    <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold shadow-sm space-y-3">
                                        <div>
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Zusätzliche Tatbestände:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Fahren ohne Versicherung: Verstoß nach §§ 6 (1), 30 PflVG oder §§ 3 (1), 18 AuslPflVG</li>
                                                <li>Nicht Mitführen der ausländischen Haftpflichtversicherungsbescheinigung nach §§ 12, 19 (1) Nr. 1 AuslPflVG (OWi)</li>
                                            </ul>
                                        </div>
                                        <div className="pt-3 border-t border-slate-700">
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Ergänzende Informationen:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Promille-/ BTM-Grenzen sind gleich wie beim PKW (§§ 24a, 24c StVG, § 316 StGB)</li>
                                                <li>Führerscheinrechtliche Maßnahmen (z.B. Beschlagnahme FS) sind ebenfalls anwendbar</li>
                                                <li>Eine Deckung innerhalb der Haftpflichtversicherung ist ausreichend, um keinen Verstoß nach dem PflVG bzw. AuslPflVG zu begehen. Bestehen Zweifel liegt ein Anfangsverdacht für eine Straftat vor und es sollte die Versicherungs-Police auf entsprechende Deckung überprüft werden.</li>
                                                <li> Das bloße Tunen eines E-Scooters zur Erhöhung der Geschwindigkeit führt <strong>nicht automatisch</strong> zu einem Fahren ohne Versicherungsschutz. Eine solche Straftat liegt erst dann vor, wenn der Versicherer von der technischen Veränderung Kenntnis erlangt und den Versicherungsvertrag daraufhin wirksam kündigt.</li>


                                                <li>Sobald ein Mangel beim Fahrzeugführer festgestellt wird, sollte nach § 2 (12) StVG eine Meldung an die zuständige Führerscheinstelle erfolgen.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. ab 23 km/h (DE) */}
                        {escooterSpeed === 'ab23' && escooterOrigin === 'de' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-yellow-600 pb-2 border-b border-slate-50">
                                    <EscooterIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter ab 23 km/h - DE</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-slate-800 text-white p-3.5 rounded-xl shadow-sm text-xs flex items-start gap-3">
                                        <Gauge className="w-6 h-6 shrink-0 text-yellow-400 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-sm text-yellow-400">eKFV gilt nicht mehr!</span>
                                            <p className="font-normal opacity-90 mt-1 leading-relaxed">Fahrzeuge mit einer bbH über 20 km/h fallen aus der eKFV heraus. Es gilt allerdings eine Messtoleranz von 2 km/h zu beachten vgl. Anlage 2 Ziff. 2.1.4 eKFV (somit ab 23 km/h brutto).</p>
                                        </div>
                                    </div>

                                    <div className="bg-red-50 border border-red-200 p-3 rounded-xl shadow-sm text-xs text-red-900">
                                        <div className="flex items-center gap-2 mb-2">
                                            <AlertTriangle className="w-5 h-5 text-red-600" />
                                            <strong className="text-red-800 text-sm">Hinweis des BMDV zur Zulässigkeit</strong>
                                        </div>
                                        <p className="leading-relaxed">Für Fahrzeuge mit einer bbH von über 20 km/h (zweirädrig, einspurig, kein Sitzplatz) kann grundsätzlich keine Allgemeine Betriebserlaubnis (ABE) oder Einzelbetriebserlaubnis (EBE) erteilt werden. Eine Inbetriebnahme auf öffentlichen Straßen in Deutschland ist somit <strong>unzulässig</strong>. Daher werden, um diese Regelungslücke zu schließen, die Bestimmungen für Kleinkrafträder zwecks Fahrzeugausstattung angewendet.</p>
                                        {(() => {
                                            const fDriver = lookupTbnr('804600', { fallbackCost: '—', zeroPointsLabel: '', pointsSuffix: 'Pkt.' });
                                            const fOwner = lookupTbnr('804512', { fallbackCost: '—', zeroPointsLabel: '', pointsSuffix: 'Pkt.' });
                                            return (
                                                <div className="mt-2.5 bg-white/80 border border-red-200 p-2 rounded-lg text-xs text-red-900">
                                                    <span className="font-black text-red-700">TBNr. 804600 (Fahrer):</span> Ohne Betriebserlaubnis gefahren (<strong>{fDriver.cost}</strong>{fDriver.points ? <>, <strong>{fDriver.points}</strong></> : null}) <span className="text-red-700/80">| Halter: TBNr. 804512 ({fOwner.cost}{fOwner.points ? `, ${fOwner.points}` : ''})</span>
                                                </div>
                                            );
                                        })()}
                                    </div>

                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-slate-400"/> Pflichten</h4>
                                        <ul className="text-xs text-slate-600 list-disc list-inside space-y-1">
                                            <li>Zum Führen des Fahrzeugs muss eine gültige <strong>Haftpflichtversicherung</strong> vorliegen.</li>
                                            <li>Der Fahrzeugführer muss einen geeigneten <strong>Schutzhelm</strong> nach § 21a StVO tragen.</li>
                                            <li>Die Fahrzeugausstattung wird mangels Vorschriften analog den Vorschriften eines Kleinkraftrads angewendet.</li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> Erlaubte Verkehrsflächen</h4>
                                        <p className="text-xs text-red-600 font-bold mb-2">Grundsätzlich ist jede Fahrt innerhalb der BRD illegal.</p>
                                        <p className="text-xs text-slate-600 mb-2">Fahrten auf den folgenden Verkehrsflächen sind jedoch zudem bußgeldbewährt: Radweg, Gemeinsamer Geh-/Radweg, Getrennter Rad-/Gehweg, Fußgängerzone, Gehweg, Autobahn, Kraftfahrstraße.</p>
                                    </div>

                                    <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Wichtige Tatbestände (über 22 km/h Inland)</h4>
                                    <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '341000' }, { role: 'Halter', tbnr: '331024' }]} />
                                        <BkatRow title="Kleinkraftrad ohne gültige Vers.Plakette" fines={[{ role: 'Fahrer', tbnr: '804118' }, { role: 'Halter', tbnr: '804006' }]} />
                                        <BkatRow title="Kleinkraftrad mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '349130' }, { role: 'Halter', tbnr: '331054' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '355000' }, { role: 'Halter', tbnr: '331006' }]} />
                                        <BkatRow title="E-Scooter (ab 23 km/h) / Kleinkraftrad ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '804600' }, { role: 'Halter', tbnr: '804512' }]} />
                                        <BkatRow title="Auf dem Kleinkraftrad eine zweite Person befördern / Mitfahrer" fines={[{ role: 'Fahrer', tbnr: '121100' }]} />
                                        <BkatRow title="Befahren des Gehwegs" fines={[{ role: 'Fahrer', tbnr: '102100' }]} />
                                        <BkatRow title="Befahren des Radwegs" fines={[{ role: 'Fahrer', tbnr: '141154' }]} />
                                        <BkatRow title="Benutzen des linksseitig angelegten Radwegs entgegen der Fahrtrichtung" fines={[{ role: 'Fahrer', tbnr: '102126' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines Kleinkraftrads wenn Fahrer keine FE hat" fines={[{ role: 'Halter', tbnr: '331612' }]} />
                                        <BkatRow title="Führerscheinmitführpflicht" fines={[{ role: 'Fahrer', tbnr: '204100' }]} />
                                        <BkatRow title="Helmpflicht" fines={[{ role: 'Fahrer', tbnr: '121178' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624' }]} />
                                    </div>
                                    <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold shadow-sm space-y-3">
                                        <div>
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Zusätzliche Tatbestände:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Fahren ohne Fahrerlaubnis: Verstoß nach §§ 2 (1), 21 (1) StVG</li>
                                                <li>Fahren ohne Versicherung: Verstoß nach §§ 6 (1), 30 PflVG</li>
                                            </ul>
                                        </div>
                                        <div className="pt-3 border-t border-slate-700">
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Ergänzende Informationen:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Promille-/ BTM-Grenzen sind gleich wie beim PKW (§§ 24a, 24c StVG, § 316 StGB)</li>
                                                <li>Führerscheinrechtliche Maßnahmen (z.B. Beschlagnahme FS) sind ebenfalls anwendbar</li>
                                                <li>Eine Deckung innerhalb der Haftpflichtversicherung ist ausreichend, um keinen Verstoß nach dem PflVG zu begehen. Im Zweifelsfall Versicherung prüfen.</li>
                                                <li> Das bloße Tunen eines E-Scooters zur Erhöhung der Geschwindigkeit führt <strong>nicht automatisch</strong> zu einem Fahren ohne Versicherungsschutz. Eine solche Straftat liegt erst dann vor, wenn der Versicherer von der technischen Veränderung Kenntnis erlangt und den Versicherungsvertrag daraufhin wirksam kündigt.</li>

                                                <li>Sobald ein Mangel beim Fahrzeugführer festgestellt wird, sollte nach § 2 (12) StVG eine Meldung an die zuständige Führerscheinstelle erfolgen.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 4. ab 23 km/h (Ausland) */}
                        {escooterSpeed === 'ab23' && escooterOrigin === 'aus' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-yellow-600 pb-2 border-b border-slate-50">
                                    <EscooterIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter ab 23 km/h - Ausland (z.B. Schweiz)</h3>
                                </div>
                                <div className="space-y-4">
                                     <div className="bg-slate-800 text-white p-3.5 rounded-xl shadow-sm text-xs flex items-start gap-3">
                                        <Gauge className="w-6 h-6 shrink-0 text-yellow-400 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-sm text-yellow-400">eKFV gilt nicht mehr!</span>
                                            <p className="font-normal opacity-90 mt-1 leading-relaxed">Fahrzeuge mit einer bbH über 20 km/h fallen aus der eKFV heraus. Es gilt allerdings eine Messtoleranz von 2 km/h zu beachten vgl. Anlage 2 Ziff. 2.1.4 eKFV (somit ab 23 km/h brutto).</p>
                                        </div>
                                    </div>

                                    <div className="bg-red-50 border border-red-200 p-3 rounded-xl shadow-sm text-xs text-red-900">
                                        <div className="flex items-center gap-2 mb-2">
                                            <AlertTriangle className="w-5 h-5 text-red-600" />
                                            <strong className="text-red-800 text-sm">Hinweis des BMDV zur Zulässigkeit</strong>
                                        </div>
                                        <p className="leading-relaxed">Für Fahrzeuge mit einer bbH von über 20 km/h (zweirädrig, einspurig, kein Sitzplatz) kann grundsätzlich keine Allgemeine Betriebserlaubnis (ABE) oder Einzelbetriebserlaubnis (EBE) erteilt werden. Eine Inbetriebnahme auf öffentlichen Straßen in Deutschland ist somit <strong>unzulässig</strong>. Daher werden, um diese Regelungslücke zu schließen, die Bestimmungen für Kleinkrafträder zwecks Fahrzeugausstattung angewendet.</p>
                                        {(() => {
                                            const fDriver = lookupTbnr('804600', { fallbackCost: '—', zeroPointsLabel: '', pointsSuffix: 'Pkt.' });
                                            const fOwner = lookupTbnr('804512', { fallbackCost: '—', zeroPointsLabel: '', pointsSuffix: 'Pkt.' });
                                            return (
                                                <div className="mt-2.5 bg-white/80 border border-red-200 p-2 rounded-lg text-xs text-red-900">
                                                    <span className="font-black text-red-700">TBNr. 804600 (Fahrer):</span> Ohne Betriebserlaubnis gefahren (<strong>{fDriver.cost}</strong>{fDriver.points ? <>, <strong>{fDriver.points}</strong></> : null}) <span className="text-red-700/80">| Halter: TBNr. 804512 ({fOwner.cost}{fOwner.points ? `, ${fOwner.points}` : ''})</span>
                                                </div>
                                            );
                                        })()}
                                    </div>

                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-slate-400"/> Pflichten</h4>
                                        <ul className="text-xs text-slate-600 list-disc list-inside space-y-1">
                                            <li>Zum Führen des Fahrzeugs muss eine gültige <strong>Haftpflichtversicherung</strong> vorliegen.</li>
                                            <li>Der Fahrzeugführer muss einen geeigneten <strong>Schutzhelm</strong> nach § 21a StVO tragen.</li>
                                            <li>Die Fahrzeugausstattung wird mangels Vorschriften analog den Vorschriften eines Kleinkraftrads angewendet. <strong className="text-red-600">Die StVZO ist in der Regel nicht auf ausländische Fahrzeuge anwendbar. Um diese Regelungslücke zu schließen wird auf die StVO zurückgegriffen. Bei dem Auffangtatbestand handelt es sich um die TBNr.: 123112.</strong> Das Bußgeld muss dann manuell von den voreingestellten 25 € auf die StVZO Buße angepasst werden.</li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> Erlaubte Verkehrsflächen</h4>
                                        <p className="text-xs text-red-600 font-bold mb-2">Grundsätzlich ist jede Fahrt innerhalb der BRD illegal.</p>
                                        <p className="text-xs text-slate-600 mb-2">Fahrten auf den folgenden Verkehrsflächen sind jedoch zudem bußgeldbewährt: Radweg, Gemeinsamer Geh-/Radweg, Getrennter Rad-/Gehweg, Fußgängerzone, Gehweg, Autobahn, Kraftfahrstraße.</p>
                                    </div>

                                    <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Wichtige Tatbestände (über 22 km/h Ausland)</h4>
                                    <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                        <div className="mb-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg text-[10px] text-yellow-800 leading-snug">
                                            <strong>Ahndung von Ausstattungsverstößen:</strong> Die StVZO ist in der Regel auf ausländische Fahrzeuge nicht anwendbar. Es muss auf die StVO ausgewichen werden (Auffangtatbestand TBNr. 123112). Bußgeld manuell anpassen!
                                        </div>
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Bremse (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '25 €', overrideCost: true }, { role: 'Halter', tbnr: '331006', cost: '25 €', overrideCost: true }]} />
                                        <BkatRow title="Kleinkraftrad ohne gültige Vers.Plakette" fines={[{ role: 'Fahrer', tbnr: '804118' }, { role: 'Halter', tbnr: '804006' }]} />
                                        <BkatRow title="Kleinkraftrad mit defektem Licht (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '5 €', overrideCost: true }, { role: 'Halter', tbnr: '331006', cost: '15 €', overrideCost: true }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Klingel (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '15 €', overrideCost: true }, { role: 'Halter', tbnr: '331006', cost: '25 €', overrideCost: true }]} />
                                        <BkatRow title="E-Scooter (ab 23 km/h) / Kleinkraftrad ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '804600' }, { role: 'Halter', tbnr: '804512' }]} />
                                        <BkatRow title="Auf dem Kleinkraftrad eine zweite Person befördern / Mitfahrer" fines={[{ role: 'Fahrer', tbnr: '121100' }]} />
                                        <BkatRow title="Befahren des Gehwegs" fines={[{ role: 'Fahrer', tbnr: '102100' }]} />
                                        <BkatRow title="Befahren des Radwegs" fines={[{ role: 'Fahrer', tbnr: '141154' }]} />
                                        <BkatRow title="Benutzen des linksseitig angelegten Radwegs entgegen der Fahrtrichtung" fines={[{ role: 'Fahrer', tbnr: '102126' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines Kleinkraftrads wenn Fahrer keine FE hat" fines={[{ role: 'Halter', tbnr: '331612' }]} />
                                        <BkatRow title="Führerscheinmitführpflicht" fines={[{ role: 'Fahrer', tbnr: '204100' }]} />
                                        <BkatRow title="Helmpflicht" fines={[{ role: 'Fahrer', tbnr: '121178' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624' }]} />
                                    </div>
                                    <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold shadow-sm space-y-3">
                                        <div>
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Zusätzliche Tatbestände:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Fahren ohne Fahrerlaubnis: Verstoß nach §§ 2 (1), 21 (1) StVG</li>
                                                <li>Fahren ohne Versicherung: Verstoß nach §§ 6 (1), 30 PflVG</li>
                                                <li>Nicht Mitführen der ausländischen Haftpflichtversicherungsbescheinigung nach §§ 12, 19 (1) Nr. 1 AuslPflVG (OWi)</li>
                                            </ul>
                                        </div>
                                        <div className="pt-3 border-t border-slate-700">
                                            <div className="uppercase tracking-wider text-slate-400 text-[10px] mb-1">Ergänzende Informationen:</div>
                                            <ul className="list-disc list-inside space-y-1 font-normal">
                                                <li>Promille-/ BTM-Grenzen sind gleich wie beim PKW (§§ 24a, 24c StVG, § 316 StGB)</li>
                                                <li>Führerscheinrechtliche Maßnahmen (z.B. Beschlagnahme FS) sind ebenfalls anwendbar</li>
                                                <li>Eine Deckung innerhalb der Haftpflichtversicherung ist ausreichend, um keinen Verstoß nach dem PflVG bzw. AuslPflVG zu begehen. Im Zweifelsfall Polizei/Versicherung prüfen.</li>
                                                <li> Das bloße Tunen eines E-Scooters zur Erhöhung der Geschwindigkeit führt <strong>nicht automatisch</strong> zu einem Fahren ohne Versicherungsschutz. Eine solche Straftat liegt erst dann vor, wenn der Versicherer von der technischen Veränderung Kenntnis erlangt und den Versicherungsvertrag daraufhin wirksam kündigt.</li>

                                                <li>Sobald ein Mangel beim Fahrzeugführer festgestellt wird, sollte nach § 2 (12) StVG eine Meldung an die zuständige Führerscheinstelle erfolgen.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 5. Tuning */}
                        {escooterOrigin === 'tuning' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-3 text-yellow-600 pb-2 border-b border-slate-50">
                                    <Settings className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter mit Verdacht auf illegales Tuning</h3>
                                </div>

                                {/* Sub-Navigation für Tuning */}
                                <div className="flex gap-1.5 mb-4 bg-slate-100 p-1 rounded-xl">
                                    {[
                                        { id: 'allgemein', label: 'Allgemein & Erkennen' },
                                        { id: 'kombis', label: 'Tastenkombis' },
                                        { id: 'modelle', label: 'Hersteller-Liste' }
                                    ].map(sub => (
                                        <button
                                            key={sub.id}
                                            onClick={() => setEscooterTuningTab(sub.id)}
                                            className={`flex-1 py-2 px-2 rounded-lg text-[11px] font-bold transition-all ${escooterTuningTab === sub.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                        >
                                            {sub.label}
                                        </button>
                                    ))}
                                </div>
                                
                                {/* Unterreiter 1: Allgemein & Erkennen */}
                                {escooterTuningTab === 'allgemein' && (
                                    <div className="space-y-4 animate-in fade-in duration-200">
                                        {/* Wie erfolgt das Tuning */}
                                        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
                                            <h4 className="font-black text-slate-800 text-sm mb-2 flex items-center gap-2">
                                                <Zap className="w-4 h-4 text-yellow-500 shrink-0" />
                                                Wie erfolgt das Tuning bei E-Scootern?
                                            </h4>
                                            <p className="text-xs text-slate-600 mb-3">
                                                Eine unzulässige Erhöhung der bauartbedingten Höchstgeschwindigkeit (bbH) kann auf unterschiedliche Weise erfolgen:
                                            </p>
                                            <div className="space-y-2.5 text-xs text-slate-700">
                                                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <strong className="text-slate-900 block mb-0.5">1. Ab Werk:</strong>
                                                    Das Fahrzeug hat bereits herstellerbedingt eine höhere bbH als in Deutschland erlaubt. <span className="italic text-slate-500">(per se kein Tuning, da nichts verändert)</span>
                                                </div>
                                                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <strong className="text-slate-900 block mb-0.5">2. Software-Tuning per App:</strong>
                                                    Verbindung per Bluetooth. Oft kostenlos und reversibel, wird jedoch durch Hersteller-Updates regelmäßig blockiert.
                                                </div>
                                                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <strong className="text-slate-900 block mb-0.5">3. Lizenz-Codes / Browser-Tuning:</strong>
                                                    Neuestes Verfahren. Ein gekaufter Code wird über einen Web-Bluetooth-Browser (z. B. Chrome…) ohne App-Installation eingespielt.
                                                </div>
                                                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <strong className="text-slate-900 block mb-0.5">4. Tuning-Chips & Module:</strong>
                                                    Zwischenstecker, die im Lenker oder Trittbrett verbaut werden. Aktivierung meist per Tastenkombination, der Tacho zeigt weiterhin korrekte Werte an. Einbau einer zusätzlichen Spule ➔ Erzeugung eines Magnetfelds am Antriebsrad, wirkt dem bestehenden entgegen, wodurch die bbH erhöht wird.
                                                </div>
                                                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <strong className="text-slate-900 block mb-0.5">5. Controller- / Display-Tausch:</strong>
                                                    Komplettaustausch der Steuereinheit. Ermöglicht maximale Geschwindigkeiten (40–60 km/h), ist jedoch teuer und aufwendig.
                                                </div>
                                            </div>
                                        </div>

                                        {/* Woran erkennt man eine Manipulation */}
                                        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                            <h4 className="font-black text-slate-800 text-sm mb-2 flex items-center gap-2">
                                                <Search className="w-4 h-4 text-teal-600 shrink-0" />
                                                Woran erkennt man eine Manipulation?
                                            </h4>
                                            <p className="text-xs text-slate-600 mb-3">
                                                Oft ergeben sich erste Verdachtsmomente bereits im laufenden Verkehr.
                                            </p>
                                            <ul className="space-y-2 text-xs text-slate-700">
                                                <li className="flex gap-2.5 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                                    <div><strong>Im Verkehr:</strong> Das Fahrzeug fällt durch eine augenscheinlich zu hohe Geschwindigkeit auf.</div>
                                                </li>
                                                <li className="flex gap-2.5 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                                    <div><strong>Am Fahrzeug:</strong> Werkzeugspuren an Schrauben der Lenkstange oder dem Trittbrett.</div>
                                                </li>
                                                <li className="flex gap-2.5 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                                    <div><strong>Durch Aussagen:</strong> Der Fahrer räumt die Manipulation in seiner Einlassung selbst ein.</div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {/* Unterreiter 2: Tastenkombinationen / Temporäres Tuning */}
                                {escooterTuningTab === 'kombis' && (
                                    <div className="animate-in fade-in duration-200">
                                        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-sm">
                                            <h4 className="font-black text-amber-900 text-sm mb-2 flex items-center gap-2">
                                                <Key className="w-4 h-4 text-amber-600 shrink-0" />
                                                Temporäres Tuning („German Maneuver“)
                                            </h4>
                                            <p className="text-xs text-amber-900 leading-relaxed mb-4">
                                                Viele technische oder softwareseitige Veränderungen sind so programmiert, dass sie sich beim Ausschalten des E-Scooters automatisch deaktivieren. Wird das Fahrzeug wieder eingeschaltet, fährt es zunächst mit der gesetzmäßig erlaubten Geschwindigkeit. Das Tuning muss dann durch bestimmte Abläufe neu aktiviert werden.
                                            </p>
                                            <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wide mb-2">Häufige Kombinationen zum Prüfen:</div>
                                            <ul className="space-y-2 text-xs text-amber-950 font-medium">
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span><strong>6x Einschaltknopf</strong> schnell drücken</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span><strong>6x Gashebel + 6x Bremshebel</strong> betätigen</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span><strong>Bremshebel und Gashebel gleichzeitig</strong> betätigen</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span>Zündung aus, Gasdrehgriff und rechten Bremshebel voll ziehen, Zündung an und warten, bis die Ganganzeige aufleuchtet.</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span>Zündung aus, Gasdrehgriff und rechten Bremshebel voll ziehen, Gangwechseltaster drücken, Zündung an und warten auf die Ganganzeige.</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span>Während der Fahrt den Gasdrehgriff schnell loslassen und sofort wieder betätigen.</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span>Aktivierung über eine <strong>Funkfernbedienung</strong> nach dem Ausschalten der Zündung (diverse Varianten).</span>
                                                </li>
                                                <li className="flex gap-2 items-start bg-white p-2.5 rounded-lg border border-amber-200/80 shadow-sm">
                                                    <ChevronRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                                    <span>Je nach Hersteller kann auch eine <strong>freie Kombination</strong> vergeben werden.</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {/* Unterreiter 3: Bekannte Tuningvarianten nach Hersteller & Modell */}
                                {escooterTuningTab === 'modelle' && (
                                    <div className="animate-in fade-in duration-200">
                                        <div className="mb-3">
                                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Nach Hersteller filtern:</label>
                                            <div className="flex overflow-x-auto gap-1.5 pb-2 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                                                {['Alle', ...Array.from(new Set(ESCOOTER_TUNING_MODELS.map(m => m.brand)))].map(brand => (
                                                    <button
                                                        key={brand}
                                                        onClick={() => { setSelectedTuningBrand(brand); setExpandedTuningIdx(null); }}
                                                        className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${selectedTuningBrand === brand ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                                                    >
                                                        {brand}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <p className="text-[11px] text-slate-500 mb-2.5">
                                            Tippe auf ein Modell, um Methode und Erkennungsmerkmale aufzuklappen:
                                        </p>

                                        <div className="space-y-2">
                                            {ESCOOTER_TUNING_MODELS
                                                .filter(item => selectedTuningBrand === 'Alle' || item.brand === selectedTuningBrand)
                                                .map((item, idx) => {
                                                    const isOpen = expandedTuningIdx === idx;
                                                    const hasData = item.method !== '-';
                                                    return (
                                                        <div key={idx} className={`border rounded-xl transition-all overflow-hidden ${isOpen ? 'border-indigo-400 bg-indigo-50/20 shadow-sm' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}>
                                                            <button
                                                                onClick={() => setExpandedTuningIdx(isOpen ? null : idx)}
                                                                className="w-full p-3 text-left flex items-center justify-between gap-2"
                                                            >
                                                                <div className="flex flex-col">
                                                                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-500">{item.brand}</span>
                                                                    <span className="text-xs font-bold text-slate-800">{item.model}</span>
                                                                </div>
                                                                <div className="flex items-center gap-2 shrink-0">
                                                                    {hasData ? (
                                                                        <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md border border-amber-200">
                                                                            {item.speed}
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-[10px] font-bold bg-slate-200 text-slate-500 px-2 py-0.5 rounded-md">
                                                                            Keine Daten
                                                                        </span>
                                                                    )}
                                                                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                                                                </div>
                                                            </button>
                                                            {isOpen && (
                                                                <div className="px-3 pb-3 pt-2 border-t border-slate-200/80 bg-white text-xs space-y-2.5 animate-in fade-in duration-200">
                                                                    <div>
                                                                        <span className="font-bold text-slate-400 uppercase text-[10px] block mb-0.5">Methode:</span>
                                                                        <span className="text-slate-800 font-medium">{item.method === '-' ? 'Derzeit keine bekannte Tuning-Methode hinterlegt' : item.method}</span>
                                                                    </div>
                                                                    <div>
                                                                        <span className="font-bold text-slate-400 uppercase text-[10px] block mb-0.5">Tempo (getunt):</span>
                                                                        <span className="text-red-600 font-bold">{item.speed}</span>
                                                                    </div>
                                                                    <div className="bg-amber-50/70 p-2.5 rounded-lg border border-amber-100">
                                                                        <span className="font-bold text-amber-800 uppercase text-[10px] block mb-0.5">Erkennen / Aktivierung:</span>
                                                                        <span className="text-slate-800 font-medium leading-relaxed block">{item.detection === '-' ? '-' : item.detection}</span>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            )}
            
            {/* HAUPTUNTERSUCHUNG (HU) */}
            {view === 'hu' && (
                <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                            <HuPlaketteIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Hauptuntersuchung (HU)</h3>
                        </div>

                        {/* Plaketten-Farben (2026 - 2031) */}
                        <div className="flex overflow-x-auto gap-4 pb-4 mb-2 px-2 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                            {[
                                { year: 2026, bg: 'bg-blue-400', short: '26' },
                                { year: 2027, bg: 'bg-yellow-400', short: '27' },
                                { year: 2028, bg: 'bg-[#8B4513]', short: '28' }, // Braun
                                { year: 2029, bg: 'bg-pink-300', short: '29' },  // Rosa
                                { year: 2030, bg: 'bg-green-500', short: '30' },
                                { year: 2031, bg: 'bg-orange-500', short: '31' }
                            ].map((plakette) => (
                                <div key={plakette.year} className="flex flex-col items-center gap-1.5 shrink-0">
                                    <div className={`w-10 h-10 rounded-full ${plakette.bg} border-2 border-slate-800 shadow-sm flex items-center justify-center font-bold text-slate-800 text-[10px] relative`}>
                                        <div className="absolute top-0 w-2 h-2 bg-slate-800 rounded-b-sm"></div>
                                        <div className="bg-white/80 w-5 h-5 rounded-full flex items-center justify-center z-10 border border-slate-800">{plakette.short}</div>
                                    </div>
                                    <span className={`text-[10px] font-bold ${plakette.year === new Date().getFullYear() ? 'text-teal-600' : 'text-slate-500'}`}>{plakette.year}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 text-sm text-slate-700 leading-relaxed">
                            <p>Am <strong>oberen Rand</strong> der Plakette (in der Mitte auf "12 Uhr") steht die Zahl des Monats, in dem die HU fällig ist. Um dies auch aus größeren Distanzen ablesen zu können, ist links und rechts der Zahl 12 eine schwarze Markierung angebracht.</p>
                        </div>

                        <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Tatbestände (HU-Fristüberschreitung)</h4>
                        <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                            <BkatRow title="mehr als 2 Monate bis zu 4 Monate" fines={[{ tbnr: '329113' }]} />
                            <BkatRow title="mehr als 4 Monate bis zu 8 Monate" fines={[{ tbnr: '329119' }]} />
                            <BkatRow title="mehr als 8 Monate" fines={[{ tbnr: '329610' }]} />
                        </div>
                    </div>
                </div>
            )}
            {/* JUGENDSCHUTZ */}
            {view === 'juschg' && (
                <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-1.5 sm:p-4 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        
                        <div className="flex justify-between items-start mb-3 px-1 pt-1">
                            <div className="text-[9px] sm:text-[10px] text-slate-500 font-bold leading-tight max-w-[50%]">
                                (Dieses Gesetz gilt nicht für<br/>verheiratete Jugendliche)
                            </div>
                            <div className="flex flex-col gap-1 text-[9px] sm:text-[10px] font-bold text-slate-600">
                                <span className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 bg-emerald-500 rounded-sm shadow-inner"></div> erlaubt
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 bg-red-500 rounded-sm shadow-inner"></div> nicht erlaubt
                                </span>
                            </div>
                        </div>

                        <div className="w-full">
                            <table className="w-full text-left border-collapse border border-slate-200 table-fixed">
                                <thead>
                                    <tr className="bg-slate-800 text-white">
                                        <th className="p-1.5 sm:p-3 text-[7.5px] sm:text-[10px] font-medium leading-tight sm:leading-relaxed border-b border-r border-slate-700 w-[46%] text-slate-300 align-middle">
                                            
                                        </th>
                                        <th className="p-1 sm:p-2 text-[8px] sm:text-[10px] font-black uppercase border-b border-r border-slate-700 text-center leading-tight w-[18%] align-middle">
                                            Kinder<br/>unter<br/>14 J.
                                        </th>
                                        <th className="p-1 sm:p-2 text-[8px] sm:text-[10px] font-black uppercase border-b border-r border-slate-700 text-center leading-tight w-[18%] align-middle">
                                            Jugendl.<br/>unter<br/>16 J.
                                        </th>
                                        <th className="p-1 sm:p-2 text-[8px] sm:text-[10px] font-black uppercase border-b border-slate-700 text-center leading-tight w-[18%] align-middle">
                                            Jugendl.<br/>unter<br/>18 J.
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="align-top">
                                    
                                    {/* § 4 Gaststätten */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 4</span>
                                                <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Aufenthalt in Gaststätten</span>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>24 Uhr</span></div></td>
                                    </tr>

                                    {/* § 4 Nachtbars */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 4</span>
                                                <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Aufenthalt in Nachtbars, Nachtclubs oder vergleichbaren Vergnügungsbetrieben</span>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 5 Disco */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 5</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Anwesenheit bei öffentlichen Tanzveranstaltungen, u. a. Disco</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">(Ausnahmegenehmigung durch zuständige Behörde möglich)</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>24 Uhr</span></div></td>
                                    </tr>

                                    {/* § 5 Jugendhilfe */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 5</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Anwesenheit bei Tanzveranstaltungen von anerkannten Trägern der Jugendhilfe.</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">Bei künstl. Betätigung o. zur Brauchtumspflege</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>22 Uhr</span></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>24 Uhr</span></div></td>
                                        <td className="p-1 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>24 Uhr</span></div></td>
                                    </tr>

                                    {/* § 6 & § 7 */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 leading-tight text-[9px] sm:text-[11px]">§ 6<br/>§ 7</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Anwesenheit in öffentlichen Spielhallen. Teiln. an Spielen mit Gewinnmöglichkeiten<br/>Anwesenheit bei jugendgefährdenden Veranstaltungen und in Betrieben</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">(Die zuständige Behörde kann Alters- und Zeitbegrenzungen sowie andere Auflagen anordnen.)</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 8 */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 8</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Aufenthalt an jugendgefährdenden Orten</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">(Die zuständige Behörde kann Maßnahmen zur Gefahrenabwehr treffen.)</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 9 Bier/Wein */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 9</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Abgabe/Verzehr von Bier, Wein, Schaumwein, Mischungen mit Bier, Wein o.ä.</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">(Ausnahme: Erlaubt bei 14- u. 15-Jährigen in Begleitung einer personensorgeberechtigten Person [Eltern])</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-emerald-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 9 Spirituosen */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5"></span>
                                                <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Abgabe / Verzehr von anderen alkoholischen Getränken oder Lebensmitteln z. B. Spirituosen</span>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 10 Rauchen */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 10</span>
                                                <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Abgabe/Konsum von Tabakwaren, E-Zigaretten/E-Shishas (auch nikotinfrei)</span>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                        <td className="p-1 align-middle"><div className="bg-red-500 w-full h-7 sm:h-8 rounded-sm shadow-inner mx-auto max-w-[32px] sm:max-w-[45px]"></div></td>
                                    </tr>

                                    {/* § 11 Kinobesuche */}
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-1.5 sm:p-2 border-r border-slate-200 break-words">
                                            <div className="flex gap-1.5 sm:gap-2">
                                                <span className="font-bold text-slate-500 w-4 sm:w-6 shrink-0 mt-0.5 text-[9px] sm:text-[11px]">§ 11</span>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-700 text-[9px] sm:text-[11px] leading-tight">Kinobesuche<br/>Nur bei Freigabe des Films und Vorspanns: "ohne Altersbeschr. / ab 6/12/16 Jahren"</span>
                                                    <span className="text-[7.5px] sm:text-[9px] text-slate-500 mt-0.5 leading-tight">(Kinder unter 6 Jahren nur mit einer erziehungsbeauftragten Person. Die Anwesenheit ist grundsätzlich an die Altersfreigabe gebunden! Ausnahme: "Filme ab 12 Jahren": Anwesenheit ab 6 Jahren in Begleitung einer personensorgeberechtigten Person [Eltern] gestattet.)</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>20 Uhr</span></div></td>
                                        <td className="p-1 border-r border-slate-200 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>22 Uhr</span></div></td>
                                        <td className="p-1 align-middle"><div className="bg-emerald-500 text-white font-bold text-[7.5px] sm:text-[9px] w-full h-7 sm:h-8 flex flex-col items-center justify-center rounded-sm mx-auto max-w-[32px] sm:max-w-[45px] shadow-inner leading-[1.1]"><span>bis</span><span>24 Uhr</span></div></td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* KINDERSITZE & GURT */}
            {view === 'kindersitz' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES SITZ/GURT/HELM-UNTERORDNERS */}
                    {kindersitzView && (() => {
                        const activeCat = KINDERSITZ_CATEGORIES.find(c => c.id === kindersitzView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setKindersitzView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Sitz/Gurt/Helm</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* SITZ/GURT/HELM-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER */}
                    {!kindersitzView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-pink-50 text-pink-600 shrink-0">
                                    <SeatBeltHelmetIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Sitz, Gurt &amp; Helm (§§ 21, 21a StVO)</h3>
                                    <p className="text-[11px] text-slate-500">Wähle einen Bereich aus, um Vorschriften, Ausnahmen &amp; TBNRs zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {KINDERSITZ_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setKindersitzView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-pink-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <KindersitzCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {kindersitzView && (
                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. Kindersitzpflicht */}
                        {kindersitzView === 'sitz' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-pink-700 pb-2 border-b border-slate-50">
                                    <Baby className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Pflicht (§ 21 StVO)</h3>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                     <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col justify-center items-center text-center shadow-sm">
                                        <span className="font-black text-slate-700 text-sm mb-0.5">Unter 12 Jahre</span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase mb-1">UND</span>
                                        <span className="font-black text-slate-700 text-sm">Unter 150 cm</span>
                                     </div>
                                     <div className="bg-pink-50 border border-pink-200 p-3 rounded-xl flex flex-col justify-center items-center text-center shadow-sm">
                                        <CheckCircle className="w-6 h-6 text-pink-500 mb-1" />
                                        <span className="font-black text-pink-800 text-xs uppercase text-center leading-tight">Kindersitz<br/>zwingend!</span>
                                     </div>
                                </div>
                                <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 text-[11px] text-amber-900 font-medium mb-5 shadow-sm flex items-start gap-2">
                                    <Info className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                                    <span>Ist <strong>eine</strong> der Grenzen überschritten (älter als 12 <em>oder</em> größer als 150 cm), entfällt die Pflicht und der reguläre Gurt reicht aus.</span>
                                </div>

                                <div className="flex items-center gap-2 mb-3 text-pink-700 pb-2 border-b border-slate-50">
                                    <ShieldCheck className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Zulässige Prüfnormen</h3>
                                </div>
                                
                                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                                    <li className="flex gap-3 items-center bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"><div className="w-6 h-6 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><CheckCircle className="w-4 h-4"/></div> <span className="pt-0.5"><strong>UN Reg. 129</strong> ("i-Size" - nach Größe)</span></li>
                                    <li className="flex gap-3 items-center bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"><div className="w-6 h-6 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><CheckCircle className="w-4 h-4"/></div> <span className="pt-0.5"><strong>UN ECE Reg. 44/03</strong> oder <strong>44/04</strong> (nach Gewicht)</span></li>
                                    <li className="flex gap-3 items-start bg-red-50 p-3 rounded-xl border border-red-100 text-red-900 shadow-sm"><div className="w-6 h-6 rounded bg-red-200 text-red-700 flex items-center justify-center shrink-0 mt-0.5"><AlertTriangle className="w-4 h-4"/></div> <div className="pt-1"><strong>Verboten:</strong> Alte Normen 44/01 und 44/02 dürfen im Straßenverkehr nicht mehr verwendet werden!</div></li>
                                </ul>
                            </div>
                        )}

                        {/* NEU: Helmpflicht */}
                        {kindersitzView === 'helm' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-pink-700 pb-2 border-b border-slate-50">
                                    <ShieldCheck className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Helmpflicht (§ 21a Abs. 2 StVO)</h3>
                                </div>

                                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl mb-4 text-sm text-slate-700 leading-relaxed shadow-sm">
                                    <p>Wer <strong>Krafträder oder offene drei- oder mehrrädrige Kraftfahrzeuge</strong> mit einer bauartbedingten Höchstgeschwindigkeit von <strong>über 20 km/h</strong> führt sowie auf oder in ihnen mitfährt, muss während der Fahrt einen <strong>geeigneten Schutzhelm</strong> tragen.</p>
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Wichtige Ausnahmen</h4>
                                <ul className="space-y-2.5 text-[13px] text-slate-700 font-medium mb-5">
                                    <li className="flex gap-3 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle className="w-4 h-4"/></div>
                                        <div className="pt-0.5">Die Helmpflicht gilt <strong>nicht</strong>, wenn vorgeschriebene Sicherheitsgurte angelegt sind (z. B. BMW C1 Roller).</div>
                                    </li>
                                </ul>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">"Geeigneter" Schutzhelm</h4>
                                <div className="space-y-3">
                                    <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 text-[12px] text-amber-900 font-medium shadow-sm flex items-start gap-3">
                                        <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" />
                                        <div>
                                            <p>Amtlich genehmigt sind Helme, die nach der <strong>ECE-Regelung Nr. 22</strong> gebaut, geprüft und genehmigt wurden.</p>
                                            <p className="mt-1">Auch andere Helme können rechtlich "geeignet" sein, wenn sie eine ausreichende Schutzwirkung aufweisen (die Bauart muss als Schutzhelm ausgelegt sein, z. B. reicht ein Bauhelm oder Fahrradhelm <u>nicht</u> aus!).</p>
                                        </div>
                                    </div>

                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                        <h5 className="font-bold text-slate-700 text-sm mb-3 border-b border-slate-100 pb-2 flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-slate-400" />
                                            Die ECE-Norm (Economic Commission for Europe)
                                        </h5>
                                        
                                        <div className="space-y-3">
                                            <div className="flex gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                                                <div className="text-xs text-slate-700 leading-relaxed">
                                                    <strong>ECE-R 22.06:</strong> Die aktuelle Prüfnorm (geprüft seit Juni 2022).
                                                </div>
                                            </div>
                                            <div className="flex gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                                                <div className="text-xs text-slate-700 leading-relaxed">
                                                    <strong>ECE-R 22.05:</strong> Die Vorgängernorm (Produktion seit Juni 2023 eingestellt). <span className="font-bold text-emerald-700">Dürfen weiterhin uneingeschränkt verwendet werden! (Keine Austauschpflicht)</span>. Bei Neuanschaffungen sollte jedoch auf die aktuelle Norm geachtet werden.
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-slate-100">
                                            <h6 className="font-bold text-slate-600 text-xs mb-1.5">Kennzeichnung (Kinnriemen / Futter):</h6>
                                            <p className="text-xs text-slate-600 leading-relaxed mb-2">
                                                Auf dem Prüflabel muss nicht zwingend der Text "ECE" oder "ECE-R 22" stehen! Ausreichend ist das <strong>"E" in einem Kreis</strong> zusammen mit der zugehörigen Prüfnummer.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Ausnahmen Anschnallpflicht */}
                        {kindersitzView === 'ausnahmen' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-pink-700 pb-2 border-b border-slate-50">
                                    <ShieldCheck className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Ausnahmen (§ 21a Abs. 1 StVO)</h3>
                                </div>
                                
                                <p className="text-xs text-slate-400 font-bold uppercase mb-3">Keine Gurtpflicht für:</p>
                                
                                <ul className="space-y-2.5 text-[13px] text-slate-700 font-medium">
                                    <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">1</div>
                                        <div className="pt-0.5">Personen beim <strong>Haus-zu-Haus-Verkehr</strong> (z. B. Paketdienste), wenn in kurzen Abständen verlassen werden muss.</div>
                                    </li>
                                    <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">2</div>
                                        <div className="pt-0.5">Fahrten mit <strong>Schrittgeschwindigkeit</strong> (z.B. Rückwärtsfahren, Parkplätze).</div>
                                    </li>
                                    <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">3</div>
                                        <div className="pt-0.5">Fahrten in Kraftomnibussen, bei denen <strong>stehende Fahrgäste</strong> zugelassen sind.</div>
                                    </li>
                                    <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">4</div>
                                        <div className="pt-0.5">Betriebspersonal in Omnibussen & <strong>Begleitpersonal</strong> von Pflegebedürftigen (während der Dienstleistung).</div>
                                    </li>
                                    <li className="flex gap-3 items-start bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-6 h-6 rounded bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 font-black text-[10px] mt-0.5">5</div>
                                        <div className="pt-0.5">Fahrgäste in Bussen über 3,5 t beim <strong>kurzzeitigen Verlassen</strong> des Sitzplatzes.</div>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {/* 3. Tatbestände */}
                        {kindersitzView === 'tatbestande' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-pink-700 pb-2 border-b border-slate-50">
                                    <Gavel className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Tatbestände & Bußgelder</h3>
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Gurt- & Kindersitzpflicht</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 mb-5 space-y-1">
                                    <BkatRow title="Sicherheitsgurt nicht angelegt" fines={[{ tbnr: '121172' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind angeschnallt, aber ohne Kindersitz" fines={[{ tbnr: '121118' }]} />
                                    <BkatRow title="Mehrere Kinder angeschnallt, ohne Kindersitz" fines={[{ tbnr: '121124' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind ohne jegliche Sicherung befördert" fines={[{ tbnr: '121600' }]} />
                                    <BkatRow title="Mehrere Kinder ohne jegliche Sicherung" fines={[{ tbnr: '121606' }]} />
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Helmpflicht (Motorrad etc.)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Fahren ohne Schutzhelm" fines={[{ tbnr: '121178' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind befördert ohne Schutzhelm" fines={[{ tbnr: '121612' }]} />
                                    <BkatRow title="Mehrere Kinder befördert ohne Schutzhelm" fines={[{ tbnr: '121618' }]} />
                                </div>
                            </div>
                        )}
                    </div>
                    )}
                </div>
            )}

            {/* KENNZEICHEN */}
            {view === 'kz' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES KENNZEICHEN-UNTERORDNERS */}
                    {kzView && (() => {
                        const activeCat = KZ_CATEGORIES.find(c => c.id === kzView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setKzView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Kennzeichen-Übersicht</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* KENNZEICHEN-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER */}
                    {!kzView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-cyan-50 text-cyan-600 shrink-0">
                                    <LicensePlateIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Besondere Kennzeichen (FZV)</h3>
                                    <p className="text-[11px] text-slate-500">Wähle eine Kennzeichenart aus, um Fahrtzwecke, Regeln &amp; TBNRs zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {KZ_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setKzView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-teal-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <KzCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {kzView && (
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. Kurzzeitkennzeichen */}
                        {kzView === 'kurzzeit' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Kurzzeitkennzeichen (§ 42 FZV)</h3>
                                </div>

                                <FahrtzweckeDropdown purposes={['probe', 'ueberfuehrung', 'reparatur']} />

                                <div className="flex items-start gap-3 bg-teal-50 p-3 rounded-xl border border-teal-100 mb-4 text-xs text-teal-900 font-medium shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-teal-600 mt-0.5" />
                                    <div>
                                        Müssen <strong>nicht fest</strong> mit dem Fahrzeug verbunden sein.<br/>
                                        ➔ Eine Urkundenfälschung ist in diesem Fall <strong>nicht</strong> möglich.
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-xl border border-amber-100 mb-5 text-xs text-amber-900 font-medium shadow-sm">
                                    <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                    <div>
                                        Liegt kein gültiger Fahrtzweck vor, handelt es sich um <strong>Fahren ohne Zulassung/Fahrtzweck nach § 42 FZV</strong>.
                                    </div>
                                </div>
                                
                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Häufige Tatbestände (BKat)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '842100' }, { role: 'Halter', tbnr: '842000' }]} />
                                    <BkatRow title="Fahrzeugschein nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '842124' }]} />
                                    <BkatRow title="Fahren ohne Fahrtzweck" fines={[{ role: 'Fahrer', tbnr: '842106' }]} />
                                    <BkatRow title="Kennzeichen an anderem Fahrzeug" fines={[{ role: 'Fahrer', tbnr: '842112' }]} />
                                    <BkatRow title="Datum abgelaufen" fines={[{ role: 'Fahrer', tbnr: '842118' }]} />
                                    <BkatRow title="Ohne Kennzeichen gefahren" fines={[{ role: 'Fahrer', tbnr: '842506' }, { role: 'Halter', tbnr: '842500' }]} />
                                </div>
                            </div>
                        )}

                        {/* 2. Ausfuhrkennzeichen */}
                        {kzView === 'ausfuhr' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Ausfuhrkennzeichen (§ 45 FZV)</h3>
                                </div>

                                <FahrtzweckeDropdown purposes={['ueberfuehrung']} />

                                <div className="flex items-start gap-3 bg-red-50 p-3 rounded-xl border border-red-100 mb-4 text-xs text-red-900 font-medium shadow-sm">
                                    <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                                    <div>
                                        Müssen <strong>fest</strong> mit dem Fahrzeug verbunden sein!<br/>
                                        ➔ Eine Urkundenfälschung ist hier <strong>MÖGLICH</strong>.
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-xl border border-amber-100 mb-5 text-xs text-amber-900 font-medium shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                    <div>
                                        Ist die Gültigkeit überschritten, handelt es sich um <strong>Fahren ohne Zulassung nach § 3 FZV</strong>.
                                    </div>
                                </div>
                                
                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Häufige Tatbestände (BKat)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '845100' }]} />
                                    <BkatRow title="Gültigkeit abgelaufen (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600' }, { role: 'Halter', tbnr: '803500' }]} />
                                </div>
                            </div>
                        )}

                        {/* 3. Rote Kennzeichen */}
                        {kzView === 'rote' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Rote Kennzeichen (§ 41 FZV)</h3>
                                </div>

                                <FahrtzweckeDropdown purposes={['probe', 'ueberfuehrung', 'reparatur']} />

                                <div className="flex items-start gap-3 bg-teal-50 p-3 rounded-xl border border-teal-100 mb-3 text-xs text-teal-900 font-medium shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-teal-600 mt-0.5" />
                                    <div>
                                        Müssen <strong>nicht fest</strong> mit dem Fahrzeug verbunden sein. (Urkundenfälschung nicht möglich).
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4 text-xs text-slate-700 font-medium">
                                    <BookOpen className="w-5 h-5 shrink-0 text-slate-400 mt-0.5" />
                                    <div className="space-y-1">
                                        <p><strong>Fahrzeugscheinheft</strong> vor Fahrtantritt ausfüllen & mitführen.</p>
                                        <p><strong>Aufzeichnungen</strong> im Betrieb führen & der Polizei auf Verlangen aushändigen.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-xl border border-amber-100 mb-5 text-xs text-amber-900 font-medium shadow-sm">
                                    <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                    <div>
                                        Liegt kein gültiger Fahrtzweck vor, ist es <strong>Fahren ohne Zulassung nach § 3 FZV</strong>.
                                    </div>
                                </div>
                                
                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Häufige Tatbestände (BKat)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '841124' }, { role: 'Halter', tbnr: '841006' }]} />
                                    <BkatRow title="Mitführpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Fahrer', tbnr: '841118' }]} />
                                    <BkatRow title="Ausfüllpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Halter', tbnr: '841106' }]} />
                                    <BkatRow title="Aufzeichnung im Betrieb fehlt" fines={[{ role: 'Halter', tbnr: '841112' }]} />
                                    <BkatRow title="Kein Fahrtzweck (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600' }, { role: 'Halter', tbnr: '803500' }]} />
                                </div>
                            </div>
                        )}

                        {/* 4. Rote Oldtimerkennzeichen */}
                        {kzView === 'oldtimer' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Rote Oldtimerkennzeichen (§ 43 FZV)</h3>
                                </div>

                                <FahrtzweckeDropdown purposes={['probe', 'ueberfuehrung', 'reparatur', 'brauchtum']} />

                                <div className="flex items-start gap-3 bg-teal-50 p-3 rounded-xl border border-teal-100 mb-3 text-xs text-teal-900 font-medium shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-teal-600 mt-0.5" />
                                    <div>
                                        Müssen <strong>nicht fest</strong> mit dem Fahrzeug verbunden sein. (Urkundenfälschung nicht möglich).
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4 text-xs text-slate-700 font-medium">
                                    <BookOpen className="w-5 h-5 shrink-0 text-slate-400 mt-0.5" />
                                    <div>
                                        <strong>Fahrzeugscheinheft</strong> vor Fahrtantritt ausfüllen & bei jeder Fahrt mitführen.
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-xl border border-amber-100 mb-5 text-xs text-amber-900 font-medium shadow-sm">
                                    <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                    <div>
                                        Liegt kein gültiger Fahrtzweck vor, ist es <strong>Fahren ohne Zulassung nach § 3 FZV</strong>.
                                    </div>
                                </div>
                                
                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Häufige Tatbestände (BKat)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '843100' }, { role: 'Halter', tbnr: '843000' }]} />
                                    <BkatRow title="Mitführpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Fahrer', tbnr: '843112' }]} />
                                    <BkatRow title="Ausfüllpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Halter', tbnr: '843112' }]} />
                                    <BkatRow title="Kein Fahrtzweck (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600' }, { role: 'Halter', tbnr: '803500' }]} />
                                </div>
                            </div>
                        )}

                        {/* 5. Versicherungskennzeichen */}
                        {kzView === 'verskennz' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <Shield className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Versicherungskennzeichen</h3>
                                </div>

                                <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl mb-6 text-sm text-teal-900 leading-relaxed">
                                    <strong>Gültigkeitszeitraum:</strong> Die Versicherungskennzeichen (für Mofas, E-Scooter, S-Pedelecs etc.) gelten immer vom <strong>01. März</strong> bis zum Ende des Monats Februar des Folgejahres. Die Farben wiederholen sich alle drei Jahre.
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-xl">
                                        <div>
                                            <div className="text-xs text-slate-400 font-bold uppercase mb-0.5">ab März 2026</div>
                                            <div className="font-black text-slate-700">Schwarz</div>
                                        </div>
                                        <div className="w-12 h-14 rounded bg-slate-900 border border-slate-300 shadow-sm flex flex-col items-center justify-center text-white font-mono font-bold leading-none py-1">
                                            <span className="text-xs">XYZ</span>
                                            <span className="text-xs">789</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-xl">
                                        <div>
                                            <div className="text-xs text-slate-400 font-bold uppercase mb-0.5">ab März 2027</div>
                                            <div className="font-black text-slate-700">Blau</div>
                                        </div>
                                        <div className="w-12 h-14 rounded bg-blue-600 border border-slate-300 shadow-sm flex flex-col items-center justify-center text-white font-mono font-bold leading-none py-1">
                                            <span className="text-xs">DEF</span>
                                            <span className="text-xs">456</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-xl">
                                        <div>
                                            <div className="text-xs text-slate-400 font-bold uppercase mb-0.5">ab März 2028</div>
                                            <div className="font-black text-slate-700">Grün</div>
                                        </div>
                                        <div className="w-12 h-14 rounded bg-green-600 border border-slate-300 shadow-sm flex flex-col items-center justify-center text-white font-mono font-bold leading-none py-1">
                                            <span className="text-xs">GHI</span>
                                            <span className="text-xs">012</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-xl">
                                        <div>
                                            <div className="text-xs text-slate-400 font-bold uppercase mb-0.5">ab März 2029</div>
                                            <div className="font-black text-slate-700">Schwarz</div>
                                        </div>
                                        <div className="w-12 h-14 rounded bg-slate-900 border border-slate-300 shadow-sm flex flex-col items-center justify-center text-white font-mono font-bold leading-none py-1">
                                            <span className="text-xs">JKL</span>
                                            <span className="text-xs">345</span>
                                        </div>
                                    </div>
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Tatbestände & Rechtsfolgen</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow title="Ohne Versicherungsschutz gefahren" fines={[{ role: 'Fahrer', tbnr: '§ 6 (1) PflVG', cost: 'Straftat' }, { role: 'Halter', tbnr: '§ 6 (4) PflVG', cost: 'Straftat' }]} />
                                    <BkatRow title="Bescheinigung nicht mitgeführt" fines={[{ tbnr: '852100' }]} />
                                    <BkatRow title="Kennzeichen nicht richtig angebracht" fines={[{ tbnr: '853100' }]} />
                                </div>
                            </div>
                        )}
                    </div>
                    )}
                </div>
            )}

            {/* LASI WISSEN */}
            {view === 'lasi' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES LASI-UNTERORDNERS */}
                    {lasiView && (() => {
                        const activeCat = LASI_CATEGORIES.find(c => c.id === lasiView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setLasiView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>LaSi-Übersicht</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* LASI-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER */}
                    {!lasiView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                                    <LasiKnowledgeIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Ladungssicherung (VDI 2700)</h3>
                                    <p className="text-[11px] text-slate-500">Wähle ein Thema aus, um Formeln, Aufbauwerte &amp; Ablegereife zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {LASI_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setLasiView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <LasiCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* UNTERREITER 1: GRUNDLAGEN & KIPPGEFAHR */}
                    {lasiView === 'grundlagen' && (
                        <div className="space-y-4 animate-in fade-in">
                            {/* Allgemein & Verdrehschutz */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <LasiKnowledgeIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">LaSi - Allgemein & Verdrehschutz</h3>
                                </div>
                                <ol className="space-y-3 text-sm text-slate-700 font-medium list-decimal list-inside">
                                    <li className="pl-1"><strong>Formschluss</strong> besteht bis zu einem Abstand von 3 cm (Praxistoleranz im Rechner: 5 cm) in alle Richtungen außer hinten, dort maximal 30 cm.</li>
                                    <li className="pl-1 leading-relaxed"><strong>Rutschhemmendes Material</strong> kann nur bezüglich des Reibwerts (µ = 0,60) angenommen werden, wenn die Ladung gänzlich durch das rutschhemmende Material vom Boden angehoben wird.</li>
                                    <li className="pl-1 leading-relaxed"><strong>Teil-Formschluss (Verdrehschutz):</strong> Wenn die Ladung aufgrund der Reibung bzw. teilweisem Formschluss rechnerisch 0 Gurte benötigt, muss dennoch <strong>mindestens 1 Gurt</strong> als Niederhalter / Verdrehschutz angelegt werden.</li>
                                    <li className="pl-1 leading-relaxed"><strong>Freistehende Ladung (Verdrehschutz):</strong> Liegt keinerlei Formschluss vor, müssen <strong>mindestens 2 Zurrgurte</strong> verwendet werden – auch dann, wenn rechnerisch 0 oder 1 Gurt ausreichen würde.</li>
                                </ol>
                            </div>

                            {/* Einfluss von Winkel Alpha & Vorspannkraft STF */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-indigo-700 pb-2 border-b border-slate-50">
                                    <Gauge className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Wirkung von Winkel α & Vorspannkraft S<sub>TF</sub></h3>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                                    Beim Niederzurren wirkt die Vorspannkraft <strong>S<sub>TF</sub></strong> (Standard-Ratsche meist 250–500 daN) nur über den Sinus des Vertikalwinkels <strong>α</strong> senkrecht auf die Ladefläche. Je flacher der Gurt verläuft, desto weniger Anpresskraft bleibt übrig:
                                </p>
                                <div className="grid grid-cols-4 gap-2 text-center mb-3">
                                    {[
                                        { deg: '90°', pct: '100 %', color: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
                                        { deg: '60°', pct: '87 %', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                                        { deg: '45°', pct: '71 %', color: 'bg-amber-50 border-amber-200 text-amber-800' },
                                        { deg: '30°', pct: '50 %', color: 'bg-red-50 border-red-200 text-red-700' }
                                    ].map((item, idx) => (
                                        <div key={idx} className={`p-2 rounded-xl border ${item.color}`}>
                                            <div className="text-xs font-black">{item.deg}</div>
                                            <div className="text-[10px] font-bold mt-0.5">{item.pct}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[11px] text-amber-900 flex gap-2 items-start">
                                    <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                    <span>Unter <strong>30°</strong> ist das Niederzurren unwirtschaftlich – hier sollte auf <strong>Formschluss</strong> oder <strong>Direkt-/Diagonalzurren</strong> ausgewichen werden.</span>
                                </div>
                            </div>

                            {/* Kippgefahr Karte */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <RotateCw className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Kippgefahr</h3>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 justify-between">
                                    <div className="flex-1 text-sm text-slate-700 leading-relaxed font-medium space-y-3">
                                        <p>1. Wenn <strong>b größer c</strong>, dann besteht <strong className="text-red-600">Kippgefahr</strong>.</p>
                                        <p>2. Gemäß VDI 2700 Blatt 2 werden die Beschleunigungswerte <strong>zu den Seiten und nach hinten</strong> mit dem Faktor <strong>1,2</strong> erhöht. Der Beschleunigungswert <strong>nach vorne bleibt unverändert</strong>.</p>
                                    </div>
                                    <div className="flex-shrink-0 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm w-[160px] sm:w-[180px]">
                                        <svg viewBox="0 0 200 240" className="w-full h-auto mx-auto block">
                                            <rect x="20" y="20" width="160" height="200" fill="#ffffff" stroke="#f59e0b" strokeWidth="4" rx="4" />
                                            <circle cx="100" cy="100" r="5" fill="#ef4444" />
                                            <text x="115" y="105" fontSize="16" fontFamily="sans-serif" fill="#334155" fontWeight="bold">a</text>
                                            <line x1="100" y1="100" x2="100" y2="220" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                                            <text x="115" y="165" fontSize="16" fontFamily="sans-serif" fill="#334155" fontWeight="bold">b</text>
                                            <line x1="100" y1="220" x2="180" y2="220" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                                            <text x="140" y="238" fontSize="16" fontFamily="sans-serif" fill="#334155" fontWeight="bold">c</text>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* UNTERREITER 2: FORMELN, C- & µ-WERTE */}
                    {lasiView === 'berechnung' && (
                        <div className="space-y-4 animate-in fade-in">
                            {/* Gewichtsklassen & c-Werte */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-3 text-indigo-700 pb-2 border-b border-slate-50">
                                    <Scale className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Gewichtsklassen & Beschleunigungsbeiwerte (c)</h3>
                                </div>
                                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                                    Die anzusetzenden Massenkräfte hängen von der zulässigen Gesamtmasse (zGM) des beladenen Fahrzeugs ab (leichtere Fahrzeuge bremsen stärker und erreichen höhere Querbeschleunigungen):
                                </p>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-xs text-left border-collapse border border-slate-200">
                                        <thead>
                                            <tr className="bg-slate-100 text-slate-600">
                                                <th className="p-2 border border-slate-200 font-bold">zGM Fahrzeug</th>
                                                <th className="p-2 border border-slate-200 font-bold text-center">Vorne (c<sub>x</sub>)</th>
                                                <th className="p-2 border border-slate-200 font-bold text-center">Seite (c<sub>y</sub>)</th>
                                                <th className="p-2 border border-slate-200 font-bold text-center">Hinten (c<sub>x</sub>)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white">
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold text-slate-700">&lt; 2.000 kg <span className="block text-[9px] font-normal text-slate-400">(PKW / Standard)</span></td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,90 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,70 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,50 g</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold text-slate-700">2.000 – 3.500 kg <span className="block text-[9px] font-normal text-slate-400">(Transporter)</span></td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,80 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,60 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,50 g</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold text-slate-700">&gt; 3.500 kg <span className="block text-[9px] font-normal text-slate-400">(LKW / Anhänger)</span></td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,80 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,50 g</td>
                                                <td className="p-2 border border-slate-200 text-center font-black text-indigo-600">0,50 g</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="mt-3 bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[11px] text-amber-900 flex gap-2 items-start">
                                    <RotateCw className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                    <span><strong>Kippgefährdete Ladung (VDI 2700 Blatt 2):</strong> Nur die Beschleunigungsbeiwerte <strong>zur Seite</strong> und <strong>nach hinten</strong> werden mit dem Faktor <strong>1,2</strong> multipliziert; der Wert <strong>nach vorne</strong> bleibt unverändert.</span>
                                </div>
                            </div>

                            {/* Berechnungsformeln Niederzurren */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                                <div className="flex items-center gap-2 text-indigo-700 pb-2 border-b border-slate-50">
                                    <Calculator className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Berechnungsformeln (Niederzurren)</h3>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <div className="text-[10px] font-black uppercase text-indigo-600 mb-2 text-center">1. Bis 3.500 kg zGM (Spezialformel ≤ 3,5 t)</div>
                                    <FormulaFraction
                                        label={<span className="italic">n</span>}
                                        equals="="
                                        numerator={<span>(F<sub>G</sub> · c) − F<sub>Form</sub> − (F<sub>G</sub> · µ)</span>}
                                        denominator={<span>1,8 · µ · sin(α) · S<sub>TF</sub></span>}
                                    />
                                    <p className="text-[10px] text-slate-500 text-center mt-2">
                                        Übertragungsbeiwert k = <strong>1,8</strong> | kein zusätzlicher Sicherheitsbeiwert (f<sub>s</sub> = 1,0).
                                    </p>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <div className="text-[10px] font-black uppercase text-indigo-600 mb-2 text-center">2. Über 3.500 kg zGM (VDI 2700 / DIN EN 12195-1)</div>
                                    <FormulaFraction
                                        label={<span className="italic">n</span>}
                                        equals="="
                                        numerator={<span>((F<sub>G</sub> · c) − F<sub>Form</sub> − (F<sub>G</sub> · µ)) · f<sub>s</sub></span>}
                                        denominator={<span>2 · µ · sin(α) · S<sub>TF</sub></span>}
                                    />
                                    <div className="text-[10px] text-slate-600 text-center mt-2 bg-white py-1 px-2 rounded border border-slate-200 font-mono">
                                        Sicherheitsbeiwert f<sub>s</sub>: Vorne = <strong>1,25</strong> | Seite &amp; Hinten = <strong>1,10</strong>
                                    </div>
                                </div>

                                <div className="text-[11px] text-slate-500 bg-indigo-50/60 border border-indigo-100 p-3 rounded-xl space-y-1">
                                    <div><strong>F<sub>G</sub></strong> = Gewichtskraft in Newton (m · 9,81 m/s²)</div>
                                    <div><strong>F<sub>Form</sub></strong> = Blockierkraft des Aufbaus (1 daN = 10 N)</div>
                                    <div><strong>Rundung:</strong> Das Ergebnis <em>n</em> wird stets auf ganze Gurte <strong>aufgerundet</strong>.</div>
                                </div>
                            </div>

                            {/* Gleit-Reibbeiwerte */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-3 text-indigo-700 pb-2 border-b border-slate-50">
                                    <Box className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Gleit-Reibbeiwerte (µ) im Rechner</h3>
                                </div>
                                <div className="space-y-1.5 text-xs">
                                    {[
                                        { mu: '0,20', desc: 'Nicht besenrein (verschmutzt) / Metall auf Metall / Kunststoffpalette auf Siebdruckboden' },
                                        { mu: '0,25', desc: 'Gitterbox / Kunststoffpalette / unverpackte Papierrolle auf Siebdruckboden' },
                                        { mu: '0,30', desc: 'Holzpalette (Mehrweg) / verpackte Papierrolle auf Siebdruckboden / Papierrolle auf Metallboden' },
                                        { mu: '0,35', desc: 'Papierrolle mit Joloda / Strohballen auf Siebdruckboden' },
                                        { mu: '0,40', desc: 'Kantholz auf Siebdruckboden' },
                                        { mu: '0,45', desc: 'Holzpalette (Einweg) / Stahlkiste / Gummireifen auf Siebdruckboden' },
                                        { mu: '0,55', desc: 'Betonware auf Siebdruckboden' },
                                        { mu: '0,60', desc: 'Antirutschmatte (ARM) – bei vollständiger Auflage' }
                                    ].map((row, idx) => (
                                        <div key={idx} className="flex gap-2.5 items-start bg-slate-50 p-2 rounded-lg border border-slate-100">
                                            <span className="font-mono font-black text-indigo-700 bg-white px-2 py-0.5 rounded border border-indigo-100 shrink-0">{row.mu} µ</span>
                                            <span className="text-slate-700 leading-snug">{row.desc}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* UNTERREITER 3: AUFBAU, EINZIEHUNG & BKAT */}
                    {lasiView === 'aufbau' && (
                        <div className="space-y-4 animate-in fade-in">
                            {/* Aufbaubelastbarkeit */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-3 text-indigo-700 pb-2 border-b border-slate-50">
                                    <ShieldCheck className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Aufbaubelastbarkeit (DIN EN 12642)</h3>
                                </div>

                                <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-xl text-xs text-indigo-900 mb-4 leading-relaxed">
                                    <strong>Bezugsgröße Nutzlast (zGM − Leergewicht):</strong> Immer die Werte des Fahrzeugteils ansetzen, auf dem die Ladung tatsächlich steht (LKW, Auflieger oder Anhänger – <u>nicht</u> Gesamtzug!).
                                </div>

                                <div className="space-y-3 text-xs">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <div className="font-black text-slate-800 uppercase mb-1">1. Kein geprüfter Aufbau</div>
                                        <p className="text-slate-600">z. B. Kleintransporter mit geschlossenem Kastenaufbau ohne Zertifikat: Standardmäßig <strong>0 daN</strong> in alle Richtungen (nur anrechenbar bei konkretem Herstellernachweis).</p>
                                    </div>

                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <div className="font-black text-indigo-700 uppercase mb-1.5">2. Code L (Standardaufbau)</div>
                                        <ul className="space-y-1 text-slate-700 list-disc list-inside">
                                            <li><strong>Stirnwand:</strong> 40 % der Nutzlast (max. <strong>5.000 daN</strong>)</li>
                                            <li><strong>Heck:</strong> 25 % der Nutzlast (max. <strong>3.100 daN</strong>)</li>
                                            <li><strong>Seite – Planenauflieger:</strong> mit Einstecklatten / Spriegel = <strong>30 %</strong> | ohne Einstecklatten / Spriegel = <strong>15 %</strong> der Nutzlast</li>
                                            <li><strong>Seite – Hamburger Verdeck / Polensprinter (ab Erstzulassung 2017):</strong> Formschluss Ladebordwand = <strong>24 %</strong> | Formschluss Planenaufbau = <strong>6 %</strong> (kombiniert = <strong>30 %</strong>)</li>
                                        </ul>
                                    </div>

                                    <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200">
                                        <div className="font-black text-emerald-800 uppercase mb-1.5">3. Code XL (Zertifizierter Aufbau)</div>
                                        <ul className="space-y-1 text-emerald-900 list-disc list-inside">
                                            <li><strong>Stirnwand:</strong> 50 % der Nutzlast (ohne Deckelung)</li>
                                            <li><strong>Seite:</strong> 40 % der Nutzlast</li>
                                            <li><strong>Heck:</strong> 30 % der Nutzlast</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Prüfung Einziehung (Ungesicherte Ladung in %) */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-3 text-red-600 pb-2 border-b border-slate-50">
                                    <AlertTriangle className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Prüfung Einziehung (Ungesicherte Ladung in %)</h3>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                                    Im Kontroll-Modus berechnet der Rechner aus den vor Ort tatsächlich angebrachten Gurten die verbleibende fehlende Sicherungskraft und rechnet diese in den prozentualen Anteil der ungesicherten Ladungsmasse um:
                                </p>
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3 mb-3">
                                    <FormulaFraction
                                        label={<span className="italic">m<sub>ungesichert</sub></span>}
                                        equals="="
                                        numerator="Restliche fehlende Kraft (N)"
                                        denominator="g · (c − µ)"
                                    />
                                    <FormulaFraction
                                        label={<span className="italic">Anteil (%)</span>}
                                        equals="="
                                        numerator={<><span className="italic">m<sub>ungesichert</sub></span> · 100</>}
                                        denominator={<span className="italic">m<sub>gesamt</sub></span>}
                                    />
                                </div>
                                <div className="bg-red-50 border border-red-200 p-3 rounded-xl text-xs text-red-900 font-medium leading-relaxed">
                                    <strong className="text-red-700 block mb-0.5">Schwellenwert § 29a OWiG:</strong>
                                    Sind <strong>ab 30 % der Ladung ungesichert</strong> (und wird kein rutschhemmendes Material mitgeführt), kommt bei gewerblichen Transporten die <strong>Einziehung von Taterträgen</strong> in Betracht.
                                </div>
                            </div>

                            {/* Mögliche Tatbestände (BKat) */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-3 text-slate-700 pb-2 border-b border-slate-50">
                                    <Gavel className="w-5 h-5 text-slate-500" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Mögliche Bußgeldtatbestände (BKat)</h3>
                                </div>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                    <BkatRow
                                        title="PKW bzw. dessen Anhänger (≤ 3,5 t ohne Code L/XL)"
                                        fines={[
                                            { role: 'Fahrer', tbnr: '122100' },
                                            { role: 'Halter', tbnr: '331630', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                                        ]}
                                    />
                                    <BkatRow
                                        title="LKW bzw. dessen Anhänger (> 3,5 t oder Code L/XL)"
                                        fines={[
                                            { role: 'Fahrer', tbnr: '122600' },
                                            { role: 'Halter', tbnr: '331618', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                                        ]}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* UNTERREITER 4: ABLEGEREIFE */}
                    {lasiView === 'ablegereife' && (
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in">
                            <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                <AlertTriangle className="w-5 h-5" />
                                <h3 className="font-black uppercase tracking-wide text-xs">Ablegereife</h3>
                            </div>

                            <div className="mb-4 relative">
                                <select 
                                    value={lasiAblegereife}
                                    onChange={(e) => setLasiAblegereife(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none shadow-sm cursor-pointer"
                                >
                                    <option value="gurte">1. Zurrgurte (VDI 2700 Blatt 3.1)</option>
                                    <option value="ketten">2. Zurrketten (VDI 2700 Blatt 3.1)</option>
                                    <option value="rutsch">3. Rutschhemmendes Material (VDI 2700 Blatt 15)</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
                                    <ChevronDown className="w-4 h-4" />
                                </div>
                            </div>
                            
                            {/* 1. Zurrgurte */}
                            {lasiAblegereife === 'gurte' && (
                                <div className="animate-in fade-in">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3">
                                        <div>
                                            <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-1">Gewebegurtband:</strong>
                                            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                                <li>Einschnitte größer als 10 %</li>
                                                <li>Verformungen</li>
                                            </ul>
                                        </div>
                                        <div className="border-t border-slate-200 pt-2">
                                            <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-1">Endbeschlagteil:</strong>
                                            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                                <li>Verformung</li>
                                                <li>Risse</li>
                                                <li>Rost</li>
                                            </ul>
                                        </div>
                                        <div className="border-t border-slate-200 pt-2">
                                            <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-1">Etikett:</strong>
                                            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                                <li>fehlt</li>
                                                <li>unleserlich</li>
                                                <li>CE Kennzeichnung vorhanden</li>
                                                <li>Belastbarkeit in kg angegeben</li>
                                            </ul>
                                            <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-1.5 text-xs text-slate-700 font-medium">
                                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-blue-500 shrink-0 shadow-sm border border-blue-600/20"></div>PES (Polyester) = blaues Etikett</div>
                                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-emerald-500 shrink-0 shadow-sm border border-emerald-600/20"></div>PA (Polyamid) = grünes Etikett</div>
                                                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#8B4513] shrink-0 shadow-sm border border-black/20"></div>PP (Polypropylen) = braunes Etikett</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 2. Zurrketten */}
                            {lasiAblegereife === 'ketten' && (
                                <div className="animate-in fade-in">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3">
                                        <div>
                                            <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-1">Rundstahlkette:</strong>
                                            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                                <li>Oberflächenrisse</li>
                                                <li>Dehnung von mehr als 3 %</li>
                                                <li>Verformungen</li>
                                                <li>Verschleiß von mehr als 10 % der Nenndicke</li>
                                            </ul>
                                        </div>
                                        <div className="border-t border-slate-200 pt-2">
                                            <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-1">Verbindungsstellen / Spannelemente:</strong>
                                            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                                <li>Verformungen</li>
                                                <li>Risse</li>
                                                <li>viel Rost</li>
                                                <li className="leading-snug">Sicherung des Zurrhakens darf fehlen, wenn die Tiefe der Nut mind. dem 5-fachen Wert der Nenndicke der Rundstahlkette entspricht</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 3. Rutschhemmendes Material */}
                            {lasiAblegereife === 'rutsch' && (
                                <div className="animate-in fade-in">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                        <strong className="text-xs text-teal-700 uppercase tracking-wide block mb-2">Rutschhemmendes Material:</strong>
                                        <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                                            <li>ausgebrochene Materialien</li>
                                            <li>bleibende Druckstellen oder Verformungen</li>
                                            <li>Risse</li>
                                            <li>Schäden durch Kontakt mit aggressiven Stoffen</li>
                                            <li>Verschmutzung die Funktion beeinträchtigt</li>
                                            <li>Versprödung</li>
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* PKW TRANSPORTER */}
            {view === 'pkw' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES PKW-TRANSPORTER-UNTERORDNERS */}
                    {pkwView && (() => {
                        const activeCat = PKW_CATEGORIES.find(c => c.id === pkwView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setPkwView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>PKW-Transp. Übersicht</span>
                                </button>
                                {activeCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* PKW-TRANSPORTER-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER */}
                    {!pkwView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                                    <CarTransporterIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">PKW-Transporter (VDI 2700 Blatt 8.1)</h3>
                                    <p className="text-[11px] text-slate-500">Wähle einen Bereich aus, um Matrix, Sonderfälle, Verladebilder &amp; Technik zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {PKW_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setPkwView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <PkwCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {pkwView && (
                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-5 text-blue-700 pb-2 border-b border-slate-50">
                            <CarTransporterIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">PKW-Transporter (VDI 2700 Blatt 8.1)</h3>
                        </div>

                        {/* 1. REGELN & MATRIX */}
                        {pkwView === 'regeln' && (
                            <div className="space-y-5 animate-in fade-in">
                                <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-xs text-blue-900 leading-relaxed shadow-sm">
                                    <strong className="block text-blue-800 uppercase tracking-wide mb-1">Grundprinzip der Auswahl</strong>
                                    Maßgeblich für das zulässige Verladebild sind das <strong>Fahrzeuggewicht</strong>, der <strong>Anstellwinkel der Fahrbahn</strong> (Steigung/Gefälle in Fahrtrichtung), die <strong>Verladerichtung</strong> (vorwärts/rückwärts) sowie die <strong>Position am Zugende</strong>.
                                </div>

                                {/* Korrigierte Zuordnungsmatrix */}
                                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                    <span className="font-black text-slate-800 text-xs uppercase tracking-wide block mb-2.5">Zulässige Verladebilder (Matrix)</span>
                                    <table className="w-full text-[11px] text-left text-slate-700 border-collapse">
                                        <thead>
                                            <tr className="bg-slate-800 text-white text-[10px] uppercase">
                                                <th className="p-2 border border-slate-700">Fahrzeugmasse</th>
                                                <th className="p-2 border border-slate-700">Anstellwinkel</th>
                                                <th className="p-2 border border-slate-700">Zulässige VB</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white">
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold" rowSpan="3">0 – 2.000 kg</td>
                                                <td className="p-2 border border-slate-200">max. ±25°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">1*, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200">max. +10° / -25°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">1*, 2, 3, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200">max. ±10°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">1*, 2, 3, 4, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold" rowSpan="3">&gt; 2.000 – 3.000 kg</td>
                                                <td className="p-2 border border-slate-200">max. ±25°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">6*, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200">max. +10° / -25°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">6*, 3, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200">max. ±10°</td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">6*, 3, 5**</td>
                                            </tr>
                                            <tr>
                                                <td className="p-2 border border-slate-200 font-bold">&gt; 3.000 – 4.500 kg</td>
                                                <td className="p-2 border border-slate-200">max. ±10°<br/><span className="font-normal text-[9px] text-red-600">(Über ±10° unzulässig!)</span></td>
                                                <td className="p-2 border border-slate-200 font-black text-indigo-600">5**</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <div className="mt-3 text-[10px] text-slate-600 leading-relaxed space-y-1.5">
                                        <p><strong className="text-slate-800">* Regel-Verladebilder (VB 1 &amp; VB 6):</strong> Im Bereich bis 2.000 kg ist grundsätzlich <strong>VB 1</strong>, im Bereich &gt; 2.000 – 3.000 kg grundsätzlich <strong>VB 6</strong> anzuwenden. Ein Ausweichen auf andere zulässige Bilder erfolgt nur, wenn technisch nicht anders machbar.</p>
                                        <p><strong className="text-slate-800">** Verladebild 5 (Pflicht am Zugende):</strong> Verpflichtend anzuwenden, wenn der Masseschwerpunkt hinter der letzten Achse des Transporters/Anhängers liegt (0 – 3.000 kg) sowie immer bei Fahrzeugen &gt; 3.000 – 4.500 kg.</p>
                                    </div>
                                </div>

                                {/* Logiken aus dem Rechner */}
                                <div className="space-y-2.5">
                                    <h4 className="font-black text-slate-700 text-xs uppercase tracking-wide">Wichtige Prüf- &amp; Anwendungslogiken</h4>
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm flex gap-3 items-start">
                                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <div className="text-xs text-slate-700 leading-relaxed">
                                            <strong className="block text-slate-800 mb-0.5">Bezug auf die LKW-Fahrtrichtung</strong>
                                            Alle Vorgaben („Achse in Fahrtrichtung“ / „Achse gegen Fahrtrichtung“) beziehen sich immer auf die <strong>Fahrtrichtung des Transporters (LKW)</strong> – unabhängig davon, ob der PKW vorwärts oder rückwärts aufgefahren wurde.
                                        </div>
                                    </div>
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm flex gap-3 items-start">
                                        <RotateCw className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                        <div className="text-xs text-slate-700 leading-relaxed">
                                            <strong className="block text-slate-800 mb-0.5">Spiegelung (Links / Rechts) zulässig</strong>
                                            Asymmetrische Verladebilder (VB 1, VB 2, VB 5, VB 6) dürfen <strong>spiegelverkehrt</strong> angewendet werden (z. B. bei VB 1 entweder VL + HR oder VR + HL).
                                        </div>
                                    </div>
                                    <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-sm flex gap-3 items-start">
                                        <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                        <div className="text-xs text-slate-700 leading-relaxed">
                                            <strong className="block text-slate-800 mb-0.5">Höherwertige Sicherung deckt flachere Winkel ab</strong>
                                            Ein stärkeres Verladebild (z. B. VB 1, VB 5 oder VB 6) ist auch bei flacheren Neigungswinkeln zulässig. Eine Übererfüllung (zusätzliche Gurte/Keile) schadet nicht.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. SONDERFÄLLE & VERBOTE */}
                        {pkwView === 'sonderfaelle' && (
                            <div className="space-y-3.5 animate-in fade-in">
                                {/* Rückwärtsverladung & VB 3 */}
                                <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-red-800 font-black text-xs uppercase mb-1.5">
                                        <AlertTriangle className="w-4 h-4 shrink-0" />
                                        <span>Verbot bei Rückwärtsverladung: VB 3</span>
                                    </div>
                                    <p className="text-xs text-red-900 leading-relaxed">
                                        <strong>Verladebild 3</strong> darf ausschließlich bei <strong>vorwärts</strong> verladenen Fahrzeugen angewendet werden! Steht ein PKW rückwärts auf der Ladefläche, ist VB 3 unzulässig.
                                    </p>
                                </div>

                                {/* Winkelgrenzen */}
                                <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-red-800 font-black text-xs uppercase mb-1.5">
                                        <Gauge className="w-4 h-4 shrink-0" />
                                        <span>Absolute Winkelgrenzen (±25° / ±10°)</span>
                                    </div>
                                    <ul className="text-xs text-red-900 space-y-1.5 list-disc list-inside leading-relaxed">
                                        <li><strong>Generell:</strong> Ein Anstellwinkel von über <strong>+25°</strong> oder unter <strong>-25°</strong> ist grundsätzlich unzulässig.</li>
                                        <li><strong>Schwere Fahrzeuge (&gt; 3.000 – 4.500 kg):</strong> Maximal <strong>±10°</strong> zulässig! Jeder steilere Winkel ist unzulässig.</li>
                                        <li><strong>Winkel-Zuordnung bei Messung:</strong> &gt; +10° bis +25° → Bereich ±25° | -10° bis +10° → Bereich ±10° | -25° bis &lt; -10° → Bereich +10° / -25°.</li>
                                    </ul>
                                </div>

                                {/* Schwerpunkt hinter letzter Achse */}
                                <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-amber-900 font-black text-xs uppercase mb-1.5">
                                        <Truck className="w-4 h-4 shrink-0 text-amber-600" />
                                        <span>Letztes Fahrzeug / Schwerpunkt hinter letzter Achse</span>
                                    </div>
                                    <ul className="text-xs text-amber-950 space-y-1.5 list-disc list-inside leading-relaxed">
                                        <li>Liegt der Masseschwerpunkt des PKW hinter der letzten Achse des Transporters/Anhängers, ist zwingend <strong>VB 5</strong> (mind. 3 Räder mit Gurt + je 2 Keilen beidseitig) erforderlich.</li>
                                        <li><strong>Ausschluss &gt; 3.000 kg:</strong> Für Fahrzeuge über 3.000 kg ist diese Position am Zugende laut VDI-Tabelle <strong>nicht definiert / nicht zulässig</strong>.</li>
                                    </ul>
                                </div>

                                {/* Keine Keile möglich */}
                                <div className="bg-indigo-50 border border-indigo-200 p-3.5 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-indigo-900 font-black text-xs uppercase mb-1.5">
                                        <ShieldAlert className="w-4 h-4 shrink-0 text-indigo-600" />
                                        <span>Sonderregel: Keine Keile möglich (Fußnote *)</span>
                                    </div>
                                    <ul className="text-xs text-indigo-950 space-y-1.5 list-disc list-inside leading-relaxed">
                                        <li>Können aus technischen Gründen keine Radvorleger gesetzt werden, dürfen diese durch weitere Gurte ersetzt werden: <strong>Alle 4 Räder müssen zwingend gegurtet sein!</strong></li>
                                        <li><strong>Gewichtsgrenze:</strong> Diese Ausnahme ohne Keile gilt <strong>nur für Fahrzeuge bis 2.000 kg</strong>! Bei Fahrzeugen über 2.000 kg ist eine Sicherung gänzlich ohne Keile unzulässig.</li>
                                    </ul>
                                </div>

                                {/* Keilposition & Radmulde */}
                                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl shadow-sm">
                                    <div className="flex items-center gap-2 text-slate-800 font-black text-xs uppercase mb-1.5">
                                        <Box className="w-4 h-4 shrink-0 text-yellow-500" />
                                        <span>Keilposition „Vorne“ &amp; Radmulde / Brille</span>
                                    </div>
                                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                                        <li><strong>Einzelkeil (VB 1, VB 2, VB 6):</strong> Der Keil an der Achse in Fahrtrichtung muss zwingend <strong>VOR dem Reifen</strong> (in LKW-Fahrtrichtung) anliegen. Ein Keil nur hinter dem Reifen genügt nicht!</li>
                                        <li><strong>Beidseitige Keilung / Mulde:</strong> Wo 2 Keile (vor und hinter dem Reifen) vorgeschrieben sind, ist eine <strong>Radmulde / Brille</strong> (formschlüssiges Einsinken des Rades) als gleichwertig anzuerkennen.</li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* 3. VERLADEBILDER (1–6) */}
                        {pkwView === 'bilder' && (
                            <div className="space-y-6 animate-in fade-in">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    {/* VB 1 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 1 (Standard 0–2 t)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: true, chock: 'front' }, fr: { strap: false, chock: 'none' }, rl: { strap: false, chock: 'none' }, rr: { strap: true, chock: 'both' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Diagonalsicherung (bis ±25°):</strong><br/>1 Rad in FR (Gurt + 1 Keil <strong>vorne</strong>).<br/>1 Rad diagonal gegen FR (Gurt + 2 Keile / Mulde).
                                        </p>
                                    </div>

                                    {/* VB 2 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 2 (0–2 t)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: false, chock: 'none' }, fr: { strap: false, chock: 'front' }, rl: { strap: true, chock: 'both' }, rr: { strap: true, chock: 'none' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Alternative (+10° / -25°):</strong><br/>Achse in FR: mind. 1 Keil <strong>vorne</strong>.<br/>Achse gegen FR: 2 Gurte + mind. 1 Rad beidseitig gekeilt.
                                        </p>
                                    </div>

                                    {/* VB 3 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 3 (0–3 t)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: false, chock: 'none' }, fr: { strap: false, chock: 'none' }, rl: { strap: true, chock: 'both' }, rr: { strap: true, chock: 'both' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Achsweise (+10° / -25°):</strong><br/>Beide Räder der Achse gegen FR erhalten Gurt + 2 Keile beidseitig. Vorne frei.<br/>
                                            <strong className="text-red-600 mt-1 block">Nur bei Vorwärtsverladung!</strong>
                                        </p>
                                    </div>

                                    {/* VB 4 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 4 (0–2 t)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: true, chock: 'none' }, fr: { strap: true, chock: 'none' }, rl: { strap: true, chock: 'none' }, rr: { strap: true, chock: 'none' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Flacher Winkel (max. ±10°):</strong><br/>Alle 4 Räder mit Gurt gesichert. Radvorleger nicht zwingend erforderlich.
                                        </p>
                                    </div>

                                    {/* VB 5 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 5 (Max. / Zugende)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: true, chock: 'both' }, fr: { strap: false, chock: 'none' }, rl: { strap: true, chock: 'both' }, rr: { strap: true, chock: 'both' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Maximale Sicherung:</strong><br/>Mind. 3 Räder mit Gurt + je 2 Keilen beidseitig. Pflicht bei Schwerpunkt hinten (0–3 t) &amp; bei &gt;3–4,5 t (max. ±10°).
                                        </p>
                                    </div>

                                    {/* VB 6 */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col h-full shadow-sm">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase mb-2 text-center tracking-widest">Verladebild 6 (Standard &gt;2–3 t)</div>
                                        <StaticCarDiagram carConfig={{ fl: { strap: true, chock: 'front' }, fr: { strap: false, chock: 'none' }, rl: { strap: true, chock: 'both' }, rr: { strap: true, chock: 'both' } }} />
                                        <p className="text-[10px] text-slate-600 mt-2 text-center leading-snug flex-grow">
                                            <strong className="text-slate-800">Schwere PKW (bis ±25°):</strong><br/>1 Rad in FR (Gurt + 1 Keil <strong>vorne</strong>) &amp; beide Räder gegen FR voll sichern (Gurt + 2 Keile / Mulde).
                                        </p>
                                    </div>
                                </div>

                                {/* Legende */}
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                    <h5 className="font-black text-slate-800 text-xs uppercase tracking-wide mb-3">Legende für Abbildungen</h5>
                                    <ul className="space-y-2 text-xs text-slate-700 font-bold flex flex-wrap gap-x-5 gap-y-2">
                                        <li className="flex items-center gap-2">
                                            <div className="w-5 h-1 bg-[#fde047] shadow-sm"></div>
                                            = Radkeil / Vorleger
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-6 h-3 border-2 border-slate-400 border-t-0 rounded-b-sm shadow-sm"></div> 
                                            = Mulde / Brille
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-6 h-1 bg-[#3b82f6] shadow-sm"></div> 
                                            = Autotransportgurt
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-3 h-5 bg-[#0f172a] rounded-[2px] shadow-sm"></div>
                                            = Rad
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* 4. TECHNIK & KONTROLLE */}
                        {pkwView === 'technik' && (
                            <div className="space-y-4 animate-in fade-in">
                                <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                    <Info className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                                    <div className="text-xs text-amber-900 font-medium leading-relaxed">
                                        <strong className="block mb-1 text-amber-800">Hinweis zum Zertifikat (Übereinstimmungserklärung)</strong>
                                        Ein Zertifikat ist <strong>kein amtliches Dokument</strong> und es besteht <strong>keine behördliche Mitführpflicht</strong>! Es erleichtert lediglich die Kontrolle, um die Kompatibilität der Fahrbahnelemente mit den Sicherungsmitteln nachzuweisen.
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex gap-3 items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                        <div className="w-5 h-5 shrink-0 mt-0.5"><LashingStrapIcon className="w-5 h-5 text-indigo-500" /></div>
                                        <div>
                                            <span className="font-bold text-slate-800 text-xs uppercase block mb-1">Drei-Punkt-Zurrgurte &amp; Controller</span>
                                            <ul className="text-xs text-slate-600 list-disc list-inside space-y-0.5">
                                                <li><strong className="text-slate-700">LC:</strong> mind. 1.500 daN | <strong className="text-slate-700">STF:</strong> mind. 330 daN</li>
                                                <li><strong className="text-slate-700">Gurtband-Dehnung:</strong> ≤ 4 %</li>
                                                <li><strong className="text-slate-700">Controller (ETA-Wert):</strong> Übertragungswert k ≥ 0,5</li>
                                                <li><strong className="text-slate-700">Controller-Länge:</strong> mind. halber Radumfang (180°)</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                        <Box className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-slate-800 text-xs uppercase block mb-1">Radvorleger (Anfahrbügel)</span>
                                            <ul className="text-xs text-slate-600 list-disc list-inside space-y-0.5">
                                                <li><strong className="text-slate-700">Höhe:</strong> ≥ 1/6 des Raddurchmessers (mind. 120 mm)</li>
                                                <li><strong className="text-slate-700">Blockierkraft (BC):</strong> ≥ 500 daN</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                        <SpiritLevelIcon className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-bold text-slate-800 text-xs uppercase block mb-1">Winkelmessung vor Ort</span>
                                            <p className="text-xs text-slate-600 leading-relaxed">
                                                Referenz zunächst auf der ebenen Fahrbahn / Standfläche nullen. Anschließend flach auf das <strong>Lochblech / die Fahrbahn unter dem PKW</strong> auflegen (Geräteoberkante zeigt in <strong>Fahrtrichtung des LKW</strong>).
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Kurze Kontroll-Checkliste */}
                                <div className="bg-slate-800 text-white p-4 rounded-xl shadow-sm">
                                    <h4 className="font-black text-xs uppercase tracking-wider text-blue-300 mb-2.5 flex items-center gap-2">
                                        <CheckSquare className="w-4 h-4" /> Kontroll-Checkliste (6 Schritte)
                                    </h4>
                                    <ol className="text-xs space-y-1.5 list-decimal list-inside text-slate-200 leading-relaxed">
                                        <li><strong>Gewichtsklasse</strong> des PKW feststellen (≤ 2 t / &gt; 2–3 t / &gt; 3–4,5 t).</li>
                                        <li><strong>Position am Zugende</strong> prüfen (Schwerpunkt hinter letzter Achse → zwingend VB 5).</li>
                                        <li><strong>Verladerichtung</strong> prüfen (bei Rückwärtsverladung ist VB 3 verboten).</li>
                                        <li><strong>Anstellwinkel</strong> messen/prüfen (max. ±25°, über 3 t max. ±10°).</li>
                                        <li><strong>Gurte &amp; Keile/Mulden</strong> je Rad prüfen (Einzelkeil in FR zwingend <em>vor</em> dem Reifen).</li>
                                        <li><strong>Ablegereife &amp; Etiketten</strong> von Gurten, Controllern und Radvorlegern sichten.</li>
                                    </ol>
                                </div>
                            </div>
                        )}
                    </div>
                    )}
                </div>
            )}

            {/* RAUCHVERBOT */}
            {view === 'rauchverbot' && (
                 <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-slate-700 pb-2 border-b border-slate-50">
                            <NoSmokingIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Landesnichtraucherschutzgesetz (LNRSchG BW)</h3>
                        </div>

                        <div className="bg-red-50 border border-red-200 p-4 rounded-xl mb-5 text-sm text-red-900 leading-relaxed shadow-sm flex items-start gap-3">
                            <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-red-600" />
                            <div>
                                <strong className="block mb-1 text-red-800 text-base uppercase tracking-wide">Neues Rauchverbot (seit 1. Juni 2026)</strong>
                                Die Regelungen gelten <strong>unabhängig vom Nikotin- oder Cannabisgehalt</strong> für klassische Tabakprodukte, E-Zigaretten, Tabakerhitzer und vergleichbare Produkte. Ausnahmen sind in § 4 LNRSchG geregelt.
                            </div>
                        </div>

                        <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Das Rauchverbot gilt insbesondere:</h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                <Home className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-slate-800 text-sm block mb-0.5">In öffentlich zugänglichen Innenräumen</span>
                                    <span className="text-xs text-slate-600">z. B. in Behörden, Geschäften, Restaurants, Kultureinrichtungen, Krankenhäusern u. v. m.</span>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                <Baby className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-slate-800 text-sm block mb-0.5">Auf öffentlichen Kinderspielplätzen</span>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                <Caravan className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-slate-800 text-sm block mb-0.5">An Haltestellen des ÖPNV</span>
                                    <span className="text-xs text-slate-600">An Bus- und Straßenbahnhaltestellen des öffentlichen Personennahverkehrs.</span>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start gap-3 shadow-sm">
                                <BookOpen className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-slate-800 text-sm block mb-0.5">Auf Schulgeländen</span>
                                    <span className="text-xs text-slate-600">Einschließlich der Schulhöfe.</span>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start gap-3 shadow-sm sm:col-span-2">
                                <Sun className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-slate-800 text-sm block mb-0.5">In bestimmten Außenbereichen</span>
                                    <span className="text-xs text-slate-600">z. B. in Zoos, Freizeitparks und Freibädern.</span>
                                </div>
                            </div>
                        </div>

                        <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Kontrollen & Bußgelder</h4>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-3 text-sm">
                            <p className="text-slate-600 text-xs mb-2">Für die Kontrollen sind die jeweils Verantwortlichen der Bereiche und Einrichtungen beziehungsweise die Ortspolizeibehörden zuständig.</p>
                            
                            <div className="flex gap-2">
                                 <div className="flex-1 bg-white border border-slate-200 p-3 rounded-lg text-center shadow-sm">
                                    <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Verstoß (erstmalig)</span>
                                    <span className="text-lg font-black text-red-600">bis zu 200 €</span>
                                 </div>
                                 <div className="flex-1 bg-white border border-slate-200 p-3 rounded-lg text-center shadow-sm">
                                    <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Wiederholungsfall</span>
                                    <span className="text-lg font-black text-red-600">bis zu 500 €</span>
                                 </div>
                            </div>
                            
                            <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg flex gap-3 items-start text-xs text-amber-900 mt-3 shadow-sm">
                                <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                                <span><strong>Betreiberpflichten:</strong> Betreiberinnen und Betreiber, die ihren Kennzeichnungs- und Kontrollpflichten nicht nachkommen, müssen mit <strong>höheren Bußgeldern</strong> rechnen.</span>
                            </div>
                        </div>
                    </div>
                 </div>
            )}

            {/* REIFEN */}
            {view === 'reifen' && (
                <div className="space-y-3 animate-in fade-in">
                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                        <div className="flex items-center gap-2 text-slate-700 pb-2 border-b border-slate-50">
                            <TireIcon className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Bereifung (§ 36 StVZO / § 2 Abs. 3a StVO)</h3>
                        </div>

                        {/* 1. Profiltiefe */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setReifenExpanded(prev => ({ ...prev, profil: !prev.profil }))}
                                className="w-full p-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left"
                            >
                                <span className="font-black text-xs uppercase text-slate-700">1. Mindestprofiltiefe (§ 36 Abs. 3 StVZO)</span>
                                {reifenExpanded.profil ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                            </button>
                            {reifenExpanded.profil && (
                                <div className="p-3 bg-white space-y-2.5 text-xs text-slate-700">
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                                            <div className="text-[10px] font-bold uppercase text-slate-400">PKW / LKW / Krad</div>
                                            <div className="text-lg font-black text-slate-800">1,6 mm</div>
                                        </div>
                                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                                            <div className="text-[10px] font-bold uppercase text-slate-400">Leichtkraftrad / Mofa</div>
                                            <div className="text-lg font-black text-slate-800">1,0 mm</div>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed">
                                        Gemessen wird in den <strong>Hauptrillen</strong> im mittleren Bereich der Lauffläche (etwa <strong>3/4 der Laufflächenbreite</strong>).
                                    </p>
                                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                        <BkatRow title="Unzureichendes Reifenprofil (PKW/LKW)" fines={[{ role: 'Fahrer', tbnr: '336606' }, { role: 'Halter', tbnr: '331660' }]} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 2. Winterreifenpflicht */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setReifenExpanded(prev => ({ ...prev, winter: !prev.winter }))}
                                className="w-full p-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left"
                            >
                                <span className="font-black text-xs uppercase text-slate-700">2. Situative Winterreifenpflicht (§ 2 Abs. 3a StVO)</span>
                                {reifenExpanded.winter ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                            </button>
                            {reifenExpanded.winter && (
                                <div className="p-3 bg-white space-y-2.5 text-xs text-slate-700 leading-relaxed">
                                    <p>
                                        Bei <strong>Glatteis, Schneeglätte, Schneematsch, Eis- oder Reifglätte</strong> darf ein Kraftfahrzeug nur mit Reifen gefahren werden, die das <strong>Alpine-Symbol</strong> (Bergpiktogramm mit Schneeflocke, 3PMSF) tragen.
                                    </p>
                                    <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-amber-900">
                                        <strong>Wichtig:</strong> Reine <strong>M+S-Reifen</strong> ohne Alpine-Symbol sind seit dem <strong>01.10.2024</strong> nicht mehr als Winterreifen anerkannt!
                                    </div>
                                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                        <BkatRow title="Fahren ohne Winterreifen bei Glätte" fines={[{ role: 'Fahrer', tbnr: '102618' }, { role: 'Halter', tbnr: '102624' }]} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 3. Spikes */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setReifenExpanded(prev => ({ ...prev, spikes: !prev.spikes }))}
                                className="w-full p-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left"
                            >
                                <span className="font-black text-xs uppercase text-slate-700">3. Spikes (§ 36 Abs. 1 StVZO)</span>
                                {reifenExpanded.spikes ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                            </button>
                            {reifenExpanded.spikes && (
                                <div className="p-3 bg-white space-y-2 text-xs text-slate-700 leading-relaxed">
                                    <p>
                                        Reifen mit Spikes sind in Deutschland <strong>grundsätzlich verboten</strong> (Ausnahme: kleines deutsches Eck im Transitverkehr Österreich–Österreich sowie Einsatzfahrzeuge nach Ausnahmegenehmigung).
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* SOZIALVORSCHRIFTEN */}
            {view === 'sozial' && (
                <div className="space-y-4 animate-in fade-in">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-2 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'gueterverkehr', label: 'Güterverkehr' },
                            { id: 'fahrer', label: 'Verstöße Fahrer' },
                            { id: 'unternehmer', label: 'Verstöße Unternehmer' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setSozialView(sub.id)}
                                className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${sozialView === sub.id ? 'bg-orange-600 text-white border-orange-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    {/* 1. GÜTERVERKEHR */}
                    {sozialView === 'gueterverkehr' && (
                        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4 animate-in fade-in">
                            <div className="flex items-center gap-2 text-orange-600 pb-2 border-b border-slate-100">
                                <SozialIcon className="w-5 h-5 shrink-0" />
                                <h3 className="font-black uppercase tracking-wide text-xs">Lenk- und Ruhezeiten (VO (EG) 561/2006 &amp; FPersV)</h3>
                            </div>

                            {/* Geltungsbereich */}
                            <div className="bg-orange-50/70 border border-orange-200 p-3.5 rounded-xl space-y-2.5 text-xs text-amber-950">
                                <div className="font-black text-amber-900">Geltungsbereich (Güterverkehr)</div>
                                <div className="space-y-1.5 leading-relaxed">
                                    <p>
                                        <strong>FPersV (National):</strong> Fahrzeuge über 2,8 t bis 3,5 t zGM (innerdeutsch, soweit nicht VO (EG) 561/2006 gilt).
                                    </p>
                                    <p>
                                        <strong>VO (EG) 561/2006 (EU / EWR / CH):</strong> Fahrzeuge über 3,5 t zGM sowie seit <strong>01.07.2026 auch über 2,5 t bis 3,5 t zGM</strong> im grenzüberschreitenden gewerblichen Güterverkehr und bei Kabotage (Art. 2 Abs. 1 lit. aa).
                                    </p>
                                    <p>
                                        <strong>AETR (Drittstaaten):</strong> Fahrzeuge über 3,5 t zGM.
                                    </p>
                                </div>

                                <div className="bg-yellow-50/90 border border-dashed border-emerald-500 p-3 rounded-xl space-y-2 text-[11px] leading-relaxed text-slate-800">
                                    <p>
                                        <strong className="text-slate-900">AETR-Drittstaaten (außerhalb EU/EWR/CH):</strong> Albanien, Andorra, Armenien, Aserbaidschan, Bosnien und Herzegowina, Georgien, Kasachstan, Moldau, Monaco, Montenegro, Nordmazedonien, Russische Föderation, San Marino, Serbien, Tadschikistan, Türkei, Turkmenistan, Ukraine, Usbekistan, Vereinigtes Königreich (UK) und Weißrussland.
                                    </p>
                                    <p className="text-slate-700">
                                        <strong className="text-slate-800">Hinweis EU / EWR / Schweiz:</strong> Bei Fahrten innerhalb der EU sowie zwischen EU, EWR (Norwegen, Island, Liechtenstein) und der Schweiz gilt die VO (EG) 561/2006 – nicht AETR! <strong>Die VO (EG) 561/2006 wurde von der Schweiz ratifiziert.</strong>
                                    </p>
                                    <p className="font-bold text-red-700">
                                        Sobald ein Teil der Beförderungsstrecke ein AETR-Drittland berührt, gilt das AETR auf der gesamten Fahrtstrecke.
                                    </p>
                                </div>
                            </div>

                            {/* Lenkzeiten */}
                            <div className="bg-white border border-slate-200 p-3.5 rounded-xl space-y-2.5 shadow-sm">
                                <div className="flex items-center gap-2 font-black text-slate-800 text-xs">
                                    <Gauge className="w-4 h-4 text-slate-500 shrink-0" />
                                    <span>Lenkzeiten</span>
                                </div>
                                <div className="divide-y divide-slate-100 text-xs">
                                    <div className="py-2 flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Tageslenkzeit</span>
                                        <span className="text-right text-slate-800">
                                            <strong>Max. 9 Stunden</strong> <span className="text-[11px] text-slate-500">(2x wöchentlich: 10 h)</span>
                                        </span>
                                    </div>
                                    <div className="py-2 flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Wochenlenkzeit</span>
                                        <span className="font-black text-slate-800">Max. 56 Stunden</span>
                                    </div>
                                    <div className="py-2 flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Doppelwochenlenkzeit (2 Wochen)</span>
                                        <span className="font-black text-slate-800">Max. 90 Stunden</span>
                                    </div>
                                </div>
                            </div>

                            {/* Lenkzeitunterbrechung (Pause) */}
                            <div className="bg-white border border-slate-200 p-3.5 rounded-xl space-y-3 shadow-sm">
                                <div className="flex items-center gap-2 font-black text-slate-800 text-xs">
                                    <Coffee className="w-4 h-4 text-slate-500 shrink-0" />
                                    <span>Lenkzeitunterbrechung (Pause)</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    Nach spätestens <strong>4,5 Stunden</strong> Lenkzeit muss eine Unterbrechung eingelegt werden.
                                </p>
                                <div className="grid grid-cols-2 gap-2.5">
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center flex flex-col justify-center">
                                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1">Am Stück</span>
                                        <span className="text-xs font-black text-slate-800">mind. 45 Minuten</span>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-center flex flex-col justify-center">
                                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1">Aufgeteilt (in der genauen Reihenfolge)</span>
                                        <span className="text-xs font-black text-slate-800 leading-snug">mind. 15 Min. + den Rest der 45 Min.</span>
                                    </div>
                                </div>
                            </div>

                            {/* Tägliche Ruhezeit (TRZ) */}
                            <div className="bg-white border border-slate-200 p-3.5 rounded-xl space-y-2.5 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-2 font-black text-slate-800 text-xs">
                                        <Moon className="w-4 h-4 text-slate-500 shrink-0" />
                                        <span>Tägliche Ruhezeit (TRZ)</span>
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                                        Innerhalb eines 24-Stunden-Zeitraums nach Ende der letzten Ruhezeit
                                    </div>
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="bg-slate-50 border-l-4 border-emerald-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Regulär (Am Stück)</span>
                                        <span className="font-black text-slate-800 shrink-0">Min. 11 Stunden</span>
                                    </div>
                                    <div className="bg-slate-50 border-l-4 border-emerald-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Regulär (Aufgeteilt)</span>
                                        <span className="font-black text-slate-800 shrink-0">Min. 3 h + Min. 9 h (12 h)</span>
                                    </div>
                                    <div className="bg-amber-50/70 border-l-4 border-amber-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <span className="font-bold text-amber-950">Reduziert (Max. 3x zw. 2 wöchtl. RZ)</span>
                                        <span className="font-black text-amber-950 shrink-0">Min. 9 Stunden</span>
                                    </div>
                                    <div className="bg-blue-50/70 border-l-4 border-blue-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <span className="font-bold text-blue-950">Mehrfahrerbetrieb (Innerhalb 30h)</span>
                                        <span className="font-black text-blue-950 shrink-0">Min. 9 Stunden</span>
                                    </div>
                                </div>
                            </div>

                            {/* Wöchentliche Ruhezeit (WRZ) */}
                            <div className="bg-white border border-slate-200 p-3.5 rounded-xl space-y-2.5 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-2 font-black text-slate-800 text-xs">
                                        <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                                        <span>Wöchentliche Ruhezeit (WRZ)</span>
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                                        Spätestens nach sechs 24h-Zeiträumen
                                    </div>
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="bg-slate-50 border-l-4 border-emerald-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-700">Regulär</span>
                                        <span className="font-black text-slate-800 shrink-0">Min. 45 Stunden</span>
                                    </div>
                                    <div className="bg-amber-50/70 border-l-4 border-amber-500 px-3 py-2.5 rounded-r-xl flex items-center justify-between gap-2">
                                        <div>
                                            <span className="font-bold text-amber-950 block">Verkürzte WRZ</span>
                                            <span className="text-[10px] text-amber-800">Ausgleich bis Ende der 3. Folgewoche</span>
                                        </div>
                                        <span className="font-black text-amber-950 shrink-0">Min. 24 Stunden</span>
                                    </div>
                                </div>

                                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-[11px] text-slate-700 leading-relaxed">
                                    <strong className="block text-slate-900 mb-0.5">Ausgleich der reduzierten WRZ (Art. 8 (6b) VO (EG) 561/2006):</strong>
                                    Der Ausgleich muss zusammenhängend vor dem Ende der dritten Woche erfolgen, die auf die betreffende Woche folgt, und an eine andere Ruhezeit von mindestens 9 Stunden angehängt werden (Regelfall: <strong>max. 1 reduzierte, dann wieder regelmäßige WRZ</strong>).
                                </div>

                                <div className="bg-indigo-50/70 border border-indigo-200 p-3 rounded-xl flex items-start gap-2.5 text-[11px] text-indigo-950 leading-relaxed">
                                    <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                                    <div>
                                        <strong>Grenzüberschreitender Güterverkehr:</strong> Wenn die Firma des Fahrers einen anderen Wohnort (Land) hat als der Fahrer, gilt:
                                        <div className="mt-1">1. Woche: regelmäßige WRZ</div>
                                        <div>2. und 3. Woche: reduzierte WRZ (max. 2 reduzierte, dann wieder regelmäßige WRZ erforderlich).</div>
                                    </div>
                                </div>

                                <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-start gap-2.5 text-[11px] text-red-900 leading-relaxed">
                                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                                    <span>
                                        In zwei aufeinanderfolgenden Wochen müssen mind. <strong>zwei reguläre (45h) ODER eine reguläre (45h) und eine reduzierte (24h)</strong> wöchentliche Ruhezeit eingelegt werden.
                                    </span>
                                </div>

                                <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-start gap-2.5 text-[11px] text-red-900 leading-relaxed">
                                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                                    <span>
                                        Die <strong>reguläre wöchentliche Ruhezeit (45h)</strong> darf <u className="font-bold">nicht</u> im Fahrzeug verbracht werden.
                                    </span>
                                </div>
                            </div>

                            {/* Nachrüstpflicht Digitales Kontrollgerät */}
                            <div className="bg-white border border-slate-200 p-3.5 rounded-xl space-y-2.5 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-2 font-black text-slate-800 text-xs">
                                        <Server className="w-4 h-4 text-slate-500 shrink-0" />
                                        <span>Nachrüstpflicht Digitales Kontrollgerät (in Kraft)</span>
                                    </div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                                        Für den internationalen gewerblichen Verkehr
                                    </div>
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center justify-between gap-3">
                                        <span className="font-bold text-slate-700 leading-snug">KFZ mit analogem / digitalem DiKO <strong>über 3,5 t</strong></span>
                                        <div className="text-right shrink-0">
                                            <span className="inline-block bg-slate-200/80 text-slate-800 font-black text-[10px] px-2 py-0.5 rounded-md">seit 31.12.2024</span>
                                            <span className="block text-[9px] text-slate-500 mt-0.5">mit intelligentem DiKO (Version 2)</span>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center justify-between gap-3">
                                        <span className="font-bold text-slate-700 leading-snug">KFZ mit intelligentem DiKO <strong>über 3,5 t</strong></span>
                                        <div className="text-right shrink-0">
                                            <span className="inline-block bg-slate-200/80 text-slate-800 font-black text-[10px] px-2 py-0.5 rounded-md">seit 18.08.2025</span>
                                            <span className="block text-[9px] text-slate-500 mt-0.5">mit intelligentem DiKO (Version 2)</span>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center justify-between gap-3">
                                        <span className="font-bold text-slate-700 leading-snug">KFZ <strong>über 2,5 t bis 3,5 t</strong> (grenzüberschreitend / Kabotage)</span>
                                        <div className="text-right shrink-0">
                                            <span className="inline-block bg-slate-200/80 text-slate-800 font-black text-[10px] px-2 py-0.5 rounded-md">seit 01.07.2026</span>
                                            <span className="block text-[9px] text-slate-500 mt-0.5">mit intelligentem DiKO (Version 2)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl flex items-start gap-2 text-[11px] text-amber-900 font-bold leading-snug">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                    <span>Achtung: Die Nachrüstfristen des AETR wurden an die VO (EU) 165/2014 nicht angepasst!</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 2. VERSTÖSSE FAHRER */}
                    {sozialView === 'fahrer' && (
                        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4 animate-in fade-in">
                            <div className="flex items-center gap-2 text-orange-600 pb-2 border-b border-slate-100">
                                <User className="w-5 h-5 shrink-0" />
                                <h3 className="font-black uppercase tracking-wide text-xs">Verstöße Fahrer (Auszug Bußgeldkatalog LASI LV 48 Auflage 4)</h3>
                            </div>

                            <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                <BkatRow
                                    title="Tageskontrollblatt nicht ausgefüllt / falsch ausgefüllt (§ 1 (6) FPersV – Mitführpflicht 28 Tage)"
                                    fines={[{ tbnr: 'TBNr.: 515 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Urlaubsbescheinigung / Bescheinigung über berücksichtigungsfreie Tage nicht mitgeführt (§ 20 (1) FPersV – 28 Tage)"
                                    fines={[{ tbnr: 'TBNr.: 547 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Abgelaufene Fahrerkarte (EU seit 31.12.2024: mind. 56 Tage mitführen; national 2,8–3,5 t: mind. 28 Tage) (§ 6 FPersV / Art. 36 VO 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 543 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Abgelaufene/keine Berufskraftfahrerqualifikation (§ 2 (1) BKrFQG)"
                                    fines={[{ tbnr: 'TBNr (BKrFQG).: 3', cost: '500 €', note: 'Klassen C1, C1E, C, CE, D1, D1E, D, DE' }]}
                                />
                                <div className="my-2 bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded-lg text-[10px] font-bold leading-snug">
                                    Drittstaatler braucht Fahrerbescheinigung bei Beschäftigung bei einer EU-Firma (auch Beifahrer zur Berufsausbildung)
                                </div>
                                <BkatRow
                                    title="Manueller Nachtrag nicht getätigt (Kontrolle nicht möglich) (Art. 34 (3b) VO (EU) 165/2014 / § 2 (2) FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 315 (EU) / 531 (FPersV)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Manueller Nachtrag nicht getätigt (Kontrolle erschwert) (Art. 34 (3b) VO (EU) 165/2014 / § 2 (2) FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 315 (EU) / 531 (FPersV)', cost: '75 €', note: 'erster 24 h Zeitraum, danach 37,50 €' }]}
                                />
                                <BkatRow
                                    title="EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) nicht mitgeführt (§ 19 (1) Nr. 5, § 7 (2) GüKG)"
                                    fines={[{ tbnr: 'TBNr.: (GüKG) II-1.1', cost: '125 €', note: 'ab 21.05.2022 > über 2,5 t im grenzüberschreitenden Güterverkehr' }]}
                                />
                                <BkatRow
                                    title="Länderkennung nicht gesetzt (Beginn / Ende / Grenzübertritt) (Art. 34 (7) VO (EU) 165/2014 / AETR Art. 12 (5), § 8 (4) FPersG)"
                                    fines={[{ tbnr: 'TBNr.: 320 (FPersG)', cost: '75 €', note: 'erster 24 h Zeitraum, danach 37,50 €' }]}
                                />
                                <div className="my-2 bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded-lg text-[10px] font-bold leading-snug">
                                    Bei VO (EU) 165/2014 (Art. 34 Abs. 7): Ahndung nur innerhalb Deutschlands möglich (Beginn/Ende sowie nach jedem Grenzübertritt, sofern kein Smart Tacho 2 automatisch speichert). Bei AETR innerhalb/außerhalb Deutschlands möglich (Beginn/Ende).
                                </div>
                                <BkatRow
                                    title="56 Tage (EU seit 31.12.2024; analoger Tachograph / national: 28 Tage) Tachoscheiben/Nachweise nicht vorweisen (Art. 36 (1,2) VO (EU) 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 322 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="DiKO verbaut, jedoch nicht benutzt (Deutsches Fahrzeug) (§ 2 (1) FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 530 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="DiKO verbaut, jedoch nicht benutzt (EU) (Art. 3 (1) VO (EU) 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 301 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="DiKO verbaut, jedoch nicht benutzt (AETR) (§ 19 S. 2 FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 546 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Fahrerkarte nicht mitgeführt (§ 5 (4) S. 2 FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 542 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <BkatRow
                                    title="Fahrerkarte von einem anderen benutzt (§ 23 (2) Nr. 1a FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 302 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                                <div className="my-2 bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded-lg text-[10px] font-bold leading-snug">
                                    Verdacht Straftat § 269 StGB &gt; Fahren auf fremder Fahrerkarte
                                </div>
                                <BkatRow
                                    title="Fahren ohne eingelegte Fahrerkarte (Art. 34 (1) VO (EU) 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 313 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]}
                                />
                            </div>

                            <div className="bg-slate-800 text-white p-4 rounded-xl text-center text-xs font-bold leading-relaxed shadow-sm space-y-1">
                                <p>Alle Tatbestände beruhen auf Vorsatz. Bei Vorlage von Fahrlässigkeit um 50 % reduzieren (vgl. Nr. 2 LASI LV 48 4. Auflage).</p>
                                <p>Liegen mehrere Verstöße vor, so ist der teuerste Verstoß zu 100 % und alle weiteren zu 50 % zu ahnden (vgl. Nr. 4 LASI LV 48 4. Auflage).</p>
                            </div>
                        </div>
                    )}

                    {/* 3. VERSTÖSSE UNTERNEHMER */}
                    {sozialView === 'unternehmer' && (
                        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4 animate-in fade-in">
                            <div className="flex items-center gap-2 text-orange-600 pb-2 border-b border-slate-100">
                                <Briefcase className="w-5 h-5 shrink-0" />
                                <h3 className="font-black uppercase tracking-wide text-xs">Verstöße Unternehmer (Auszug Bußgeldkatalog LASI LV 48 4. Auflage)</h3>
                            </div>

                            <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                                <BkatRow
                                    title="Tageskontrollblatt nicht mitgegeben (§ 1 (6) FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 517 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 € (Schwierig, da nicht formgebunden)' }]}
                                />
                                <BkatRow
                                    title="Unternehmenssperre nicht gesetzt (§ 9 (3) FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 544 (FPersG)', cost: '250 €', note: 'Mietfahrzeug: TBNr. 533 (FPersG) · Nur bei DiKO möglich (Hinweise LASI LV 48 S. 70 (8.1.1) – 72 (8.3))' }]}
                                />
                                <BkatRow
                                    title="Download länger als 90 Tage her (§ 2 (5) S. 1/2 FPersV + Art. 1 (3) VO (EG) Nr. 581/2010)"
                                    fines={[{ tbnr: 'TBNr.: 535 (FPersG)', cost: '750 €', note: 'erster 24 h Zeitraum, danach 375 €' }]}
                                />
                                <div className="my-2 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-2 rounded-lg text-[10px] font-bold leading-snug">
                                    Vorsicht: Das hinterlegte Datum im Fahrtenschreiber muss nicht korrekt sein!
                                </div>
                                <BkatRow
                                    title="Fahrer hat keine Berufskraftfahrerqualifikation (§ 2 (1) BKrFQG)"
                                    fines={[{ tbnr: 'TBNr BKrFQG.: 3', cost: '1.000 €' }]}
                                />
                                <BkatRow
                                    title="DiKO nicht eingebaut (EU) (Art. 3 (1) VO (EU) 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 301a (FPersG)', cost: '1.500 €' }]}
                                />
                                <BkatRow
                                    title="DiKO nicht eingebaut (AETR) (§ 19 S. 1 FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 545 (FPersG)', cost: '1.500 €', note: 'Achtung: Fristen des AETR an VO (EU) 165/2014 nicht angepasst' }]}
                                />
                                <BkatRow
                                    title="Keine EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) über 2,5 t im grenzüberschreitenden Güterverkehr (Art. 1 (5) ca) VO (EG) 1072/2009, § 19 (1) Nr. 1b, § 3 (1) GüKG)"
                                    fines={[{ tbnr: 'TBNr (GüKG).: I - 1.1.1/1.1.4', cost: '1.250 €', note: 'ab 21.05.2022 > über 2,5 t · Achtung: bei Schweizer Fahrzeugen erst über 3,5 t' }]}
                                />
                                <BkatRow
                                    title="EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) nicht mitgeführt (§ 19 (1) Nr. 3, § 7 (1) S. 1 GüKG)"
                                    fines={[{ tbnr: 'TBNr (GüKG).: I - 2.1/2.2', cost: '180 €', note: 'ab 21.05.2022 > über 2,5 t im grenzüberschreitenden Güterverkehr' }]}
                                />
                                <BkatRow
                                    title="Defektes DiKO muss innerhalb von 7 Tagen repariert werden (Art. 37 VO (EU) 165/2014)"
                                    fines={[{ tbnr: 'TBNr.: 311, 312 (FPersG)', cost: '250 €' }]}
                                />
                                <BkatRow
                                    title="Regelmäßige wöchentliche Ruhezeit nicht außerhalb des LKWs verbracht (über 2,8 t bis 3,5 t) (Art. 8 (8) VO (EG) Nr. 561/2006 + § 8 (1) Nr. 1a FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 511a (FPersV)', cost: '1.500 €', note: 'Ahndung bei AETR nicht möglich' }]}
                                />
                                <BkatRow
                                    title="Regelmäßige wöchentliche Ruhezeit nicht außerhalb der SZM verbracht (über 3,5 t) (Art. 8 (8) VO (EG) Nr. 561/2006 + § 8 (1) Nr. 1a FPersV)"
                                    fines={[{ tbnr: 'TBNr.: 113 (VO (EG) Nr. 561/2006)', cost: '1.500 €', note: 'Ahndung bei AETR nicht möglich' }]}
                                />

                                <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-slate-200/60">
                                    <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-center shadow-sm">
                                        <div className="text-[10px] font-black text-slate-800">Unternehmerhaftung:</div>
                                        <div className="text-[10px] font-medium text-slate-600 mt-0.5">Art. 10 VO (EG) 561/2006</div>
                                    </div>
                                    <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-center shadow-sm">
                                        <div className="text-[10px] font-black text-slate-800">Unternehmerhaftung:</div>
                                        <div className="text-[10px] font-medium text-slate-600 mt-0.5">Art. 33 VO (EG) 165/2014</div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-800 text-white p-4 rounded-xl text-center text-xs font-bold leading-relaxed shadow-sm space-y-1">
                                <p>Alle Tatbestände beruhen auf Vorsatz. Bei Vorlage von Fahrlässigkeit um 50 % reduzieren (vgl. Nr. 2 LASI LV 48 4. Auflage).</p>
                                <p>Liegen mehrere Verstöße vor, so ist der teuerste Verstoß zu 100 % und alle weiteren zu 50 % zu ahnden (vgl. Nr. 4 LASI LV 48 4. Auflage).</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* TAXI / MIETWAGEN */}
            {view === 'taxi' && (
                 <div className="space-y-4 animate-in fade-in">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'taxi', label: 'Taxi (§ 47 PBefG)' },
                            { id: 'mietwagen', label: 'Mietwagen (§ 49 PBefG)' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setTaxiView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${taxiView === sub.id ? (sub.id === 'taxi' ? 'bg-yellow-400 text-slate-900 border-yellow-400 shadow-md' : 'bg-blue-600 text-white border-blue-600 shadow-md') : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. TAXI */}
                        {taxiView === 'taxi' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-yellow-600 pb-2 border-b border-slate-50">
                                    <TaxiIcon className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Verkehr mit Taxen (§ 47 PBefG)</h3>
                                </div>
                                
                                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl mb-5 text-sm text-yellow-900 leading-relaxed shadow-sm">
                                    <strong>Definition:</strong> Taxenverkehr ist die Beförderung von Personen mit Personenkraftwagen, die der Unternehmer an behördlich zugelassenen Stellen bereithält und mit denen er Fahrten zu einem vom Fahrgast bestimmten Ziel durchführt.
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                        <MapPin className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-sm mb-1">Bereithalten an Taxiständen</h4>
                                            <p className="text-xs text-slate-600">Taxen dürfen sich nur an behördlich zugelassenen Stellen innerhalb der Betriebssitzgemeinde zum Einsteigen bereithalten.</p>
                                        </div>
                                    </div>
                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                        <CreditCard className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-sm mb-1">Tarifpflicht (§ 51 PBefG)</h4>
                                            <p className="text-xs text-slate-600">Es gelten die behördlich festgelegten Beförderungsentgelte. Die Nutzung eines geeichten <strong>Fahrpreisanzeigers (Taxameter)</strong> ist zwingend vorgeschrieben, wenn die Beförderung innerhalb der Genehmigungsgemeinde erfolgt. Falls nicht, können auch Fixpreise vereinbart werden.</p>
                                        </div>
                                    </div>
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-6">Dokumente & Fahrerlaubnis</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Führerschein nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '204100' }]} />
                                    <BkatRow title="Führerschein zur Fahrgastbeförderung nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '248100' }]} />
                                    <BkatRow title="Fahrzeugschein (ZB I) nicht mitgeführt (§ 13 Abs. 6 FZV)" fines={[{ role: 'Fahrer', tbnr: '813124', note: 'Im Inland erfüllt auch der digitale Fahrzeugschein (i-Kfz-App) die Mitführpflicht (seit 11/2025; seit 03/2026 auch für Unternehmen).' }]} />
                                    <BkatRow title="Genehmigungsurkunde (Gelb) nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: 'P21800', cost: 'Anzeige' }]} />
                                    <BkatRow title="Genehmigungsurkunde (Gelb) abgelaufen / nicht vorhanden" fines={[{ role: 'Fahrer', tbnr: 'P20600', cost: 'Anzeige' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="Fahren ohne Führerschein zur Fahrgastbeförderung (Weiterfahrt untersagen!)" fines={[{ role: 'Fahrer', tbnr: '248600' }, { role: 'Halter', tbnr: '248606' }]} />
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Verhalten & Beförderung</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Taxischild beleuchtet, obwohl Fahrgast im Taxi" fines={[{ role: 'Fahrer', tbnr: 'P26000', cost: 'Anzeige' }]} />
                                    <BkatRow title="Taxischild unbeleuchtet, obwohl kein Fahrgast im Taxi" fines={[{ role: 'Fahrer', tbnr: 'P25700', cost: 'Anzeige' }]} />
                                    <BkatRow title="Unerlaubtes Bereithalten außerhalb Betriebssitzgemeinde" fines={[{ role: 'Fahrer', tbnr: 'P22400', cost: 'Anzeige' }]} />
                                    <BkatRow title="Rauchen im Taxi" fines={[{ role: 'Fahrer', tbnr: 'Z60002', cost: 'Anzeige' }]} />
                                    <BkatRow title="Taxiverordnung (z.B. Lörrach) nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '000000', cost: 'Anzeige' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="Alkoholeinwirkung bis 0,249 mg/l (0,5 Promille)" fines={[{ role: 'Fahrer', tbnr: '000000', cost: 'Anzeige' }]} />
                                    <BkatRow title="Alkoholeinwirkung ab 0,25 mg/l" fines={[{ role: 'Fahrer', tbnr: '424612' }]} />
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Fahrzeug & Ausrüstung</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Taxischild fehlt / defekt" fines={[{ role: 'Halter', tbnr: '000000', cost: 'Anzeige' }]} />
                                    <BkatRow title="Unvorschriftsmäßiges / ungeeichtes Taxameter" fines={[{ role: 'Halter', tbnr: '000000', cost: 'Anzeige' }]} />
                                    <BkatRow title="Ordnungsnummer (Gelb) nicht / falsch angebracht" fines={[{ role: 'Halter', tbnr: 'P21600', cost: 'Anzeige' }]} />
                                    <BkatRow title="Taxi ohne wirksame Alarmanlage" fines={[{ role: 'Halter', tbnr: '000000', cost: 'Anzeige' }]} />
                                </div>
                            </div>
                        )}

                        {/* 2. MIETWAGEN */}
                        {taxiView === 'mietwagen' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-blue-700 pb-2 border-b border-slate-50">
                                    <Briefcase className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Verkehr mit Mietwagen (§ 49 PBefG)</h3>
                                </div>
                                
                                <div className="bg-slate-800 text-white p-4 rounded-xl mb-5 text-sm leading-relaxed shadow-sm">
                                    <strong>Definition:</strong> Mietwagenverkehr ist die Beförderung von Personen, bei der der Fahrgast das Fahrzeug als Ganzes mietet und den Zweck, das Ziel sowie den Ablauf der Fahrt bestimmt.
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-amber-900 text-sm mb-1">Rückkehrpflicht</h4>
                                            <p className="text-xs text-amber-800">Nach Beförderung hat der Mietwagen <strong>unverzüglich zum Betriebssitz zurückzukehren</strong>, es sei denn, es ist vorher ein neuer Auftrag eingegangen.</p>
                                        </div>
                                    </div>
                                    <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                        <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-red-900 text-sm mb-1">Kein Bereithalten</h4>
                                            <p className="text-xs text-red-800">Mietwagen dürfen nicht auf öffentlichen Straßen und Plätzen bereitgehalten werden. Aufträge dürfen nicht direkt vom Fahrer angenommen werden.</p>
                                        </div>
                                    </div>
                                    <div className="bg-white border border-slate-200 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                                        <Gauge className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-sm mb-1">Wegstreckenzähler vs. Taxameter</h4>
                                            <p className="text-xs text-slate-600">Im Mietwagen ist ein (geeichter) Wegstreckenzähler vorgeschrieben (nicht zu verwechseln mit dem Taxameter).</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                 </div>
            )}

            {/* UNFALL */}
            {view === 'unfall' && (
                <div className="space-y-3 animate-in fade-in">
                    {/* ZURÜCK-LEISTE INNERHALB EINES UNFALL-UNTERORDNERS */}
                    {unfallView && (() => {
                        const activeUnfallCat = UNFALL_CATEGORIES.find(c => c.id === unfallView);
                        return (
                            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setUnfallView(null)}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold transition-all shadow-sm shrink-0"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Unfall-Übersicht</span>
                                </button>
                                {activeUnfallCat && (
                                    <div className="text-right min-w-0">
                                        <div className="font-black text-slate-800 text-xs truncate">{activeUnfallCat.label}</div>
                                        <div className="text-[10px] font-bold text-slate-400 truncate">{activeUnfallCat.badge}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* UNFALL-HOMESCREEN: ÜBERSICHTSKACHELN OHNE SLIDER (WIE WAFFG) */}
                    {!unfallView && (
                        <div className="space-y-3 animate-in fade-in">
                            <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0">
                                    <AccidentIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xs uppercase tracking-wide">Unfallaufnahme</h3>
                                    <p className="text-[11px] text-slate-500">Wähle einen Themenbereich aus, um Checklisten, Abläufe und Skizzen zu öffnen.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {UNFALL_CATEGORIES.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setUnfallView(cat.id)}
                                        className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 hover:border-red-300 hover:shadow-md transition-all active:scale-[0.98] flex flex-col items-center text-center group"
                                    >
                                        <div className={`w-full rounded-xl p-2 mb-2 border ${cat.accent} group-hover:scale-[1.02] transition-transform`}>
                                            <UnfallCategorySvg id={cat.id} className="w-full h-16" />
                                        </div>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${cat.badgeColor}`}>
                                            {cat.badge}
                                        </span>
                                        <div className="font-black text-slate-800 text-xs leading-snug">
                                            {cat.label}
                                        </div>
                                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-2">
                                            {cat.subtitle}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 1. BREMSSPUR -> AUSGANGSGESCHWINDIGKEIT */}
                    {unfallView === 'bremsspur' && <UnfallBremsspurCalculator />}

                    {/* 2. KONTROLLIERTE DRIFTSPUR -> GESCHWINDIGKEIT */}
                    {unfallView === 'driftspur' && <UnfallDriftspurCalculator />}

                    {/* 4. MONOBILDVERFAHREN */}
                    {unfallView === 'monobild' && (
                        <div className="space-y-4 animate-in fade-in">
                            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                                <div className="flex items-center gap-2 text-red-700 pb-2 border-b border-slate-50">
                                    <Ruler className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Monobildverfahren – Sinnvolle Maschenmaße</h3>
                                </div>

                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
                                    Beim <strong>Monobildverfahren</strong> werden Fotos einer ebenen Unfallstelle über genau eingemessene Passpunkte (<strong>Maschen</strong>) perspektivisch entzerrt, um maßstabsgetreue Unfallskizzen zu erzeugen. Je höher die Kameraposition, desto größer dürfen Breite und Tiefe (Länge) einer Masche gewählt werden.
                                </div>

                                {/* Schematische Skizze: Maschenbreite & Maschentiefe (Länge) */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <div className="text-[10px] font-black uppercase tracking-wide text-slate-500 mb-2 text-center">
                                        Orientierung: Breite vs. Tiefe (Länge)
                                    </div>
                                    <svg viewBox="0 0 280 118" className="w-full max-w-[280px] h-auto mx-auto block">
                                        {/* Perspektivische Masche */}
                                        <polygon
                                            points="75,24 205,24 235,84 45,84"
                                            fill="#fef2f2"
                                            stroke="#dc2626"
                                            strokeWidth="2"
                                        />
                                        {/* Kontroll-Diagonalen */}
                                        <line x1="75" y1="24" x2="235" y2="84" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="4 3" />
                                        <line x1="205" y1="24" x2="45" y2="84" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="4 3" />
                                        {/* 4 Passpunkte */}
                                        <circle cx="75" cy="24" r="4" fill="#dc2626" />
                                        <circle cx="205" cy="24" r="4" fill="#dc2626" />
                                        <circle cx="45" cy="84" r="4" fill="#dc2626" />
                                        <circle cx="235" cy="84" r="4" fill="#dc2626" />
                                        {/* Maßlinie Breite */}
                                        <line x1="75" y1="13" x2="205" y2="13" stroke="#1e293b" strokeWidth="1.5" />
                                        <text x="140" y="10" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e293b">
                                            Max. Maschenbreite
                                        </text>
                                        {/* Maßlinie Tiefe / Länge */}
                                        <line x1="248" y1="24" x2="248" y2="84" stroke="#2563eb" strokeWidth="1.5" />
                                        <text x="255" y="51" fontSize="8.5" fontWeight="800" fill="#1d4ed8">
                                            Tiefe
                                        </text>
                                        <text x="255" y="61" fontSize="7.5" fontWeight="700" fill="#3b82f6">
                                            (Länge)
                                        </text>
                                        {/* Kameraposition unten */}
                                        <rect x="122" y="96" width="36" height="16" rx="4" fill="#1e293b" />
                                        <circle cx="140" cy="104" r="4" fill="#38bdf8" />
                                        <text x="140" y="92" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#64748b">
                                            Blickrichtung Kamera
                                        </text>
                                    </svg>
                                </div>

                                {/* Tabelle: Sinnvolle Maschenmaße */}
                                <div className="rounded-xl border border-slate-200 overflow-hidden">
                                    <table className="w-full table-fixed text-[11px] text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-800 text-white text-[9px] uppercase leading-tight">
                                                <th className="w-[28%] px-1.5 py-2 border-r border-slate-700 font-black">
                                                    Aufnahme&shy;art
                                                </th>
                                                <th className="w-[22%] px-1 py-2 border-r border-slate-700 font-black text-center">
                                                    Kamera-<br />höhe
                                                </th>
                                                <th className="w-[25%] px-1 py-2 border-r border-slate-700 font-black text-center">
                                                    Max.<br />Maschen-<br />breite
                                                </th>
                                                <th className="w-[25%] px-1 py-2 font-black text-center">
                                                    Max.<br />Maschen-<br />tiefe
                                                    <span className="block text-[8.5px] font-semibold text-slate-300 normal-case mt-0.5">(Länge)</span>
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 bg-white">
                                            <tr className="hover:bg-slate-50">
                                                <td className="px-1.5 py-2 border-r border-slate-200 font-bold text-slate-800 leading-tight">
                                                    Aus Hand /<br />Stehhöhe
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center font-semibold text-slate-700 whitespace-nowrap">
                                                    ca. 1,50 m
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center font-black text-xs text-red-700 whitespace-nowrap">
                                                    5,00 m
                                                </td>
                                                <td className="px-1 py-2 text-center font-black text-xs text-indigo-700 whitespace-nowrap">
                                                    7,00 m
                                                </td>
                                            </tr>
                                            <tr className="hover:bg-slate-50">
                                                <td className="px-1.5 py-2 border-r border-slate-200 font-bold text-slate-800 leading-tight">
                                                    Hochstativ /<br />Rüstwagen
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center font-semibold text-slate-700 whitespace-nowrap">
                                                    ca. 5,00 m
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center font-black text-xs text-red-700 whitespace-nowrap">
                                                    10,00 m
                                                </td>
                                                <td className="px-1 py-2 text-center font-black text-xs text-indigo-700 whitespace-nowrap">
                                                    15,00 m
                                                </td>
                                            </tr>
                                            <tr className="hover:bg-slate-50">
                                                <td className="px-1.5 py-2 border-r border-slate-200 font-bold text-slate-800 align-top">
                                                    Drohne
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center font-semibold text-slate-700 align-top whitespace-nowrap">
                                                    Bis 120 m
                                                </td>
                                                <td className="px-1 py-2 border-r border-slate-200 text-center">
                                                    <div className="font-black text-xs text-red-700">30,00 m</div>
                                                    <div className="text-[9px] text-slate-500 leading-tight mb-1">(100 Pixel/m)</div>
                                                    <div className="font-black text-xs text-red-700 pt-1 border-t border-slate-100">60,00 m</div>
                                                    <div className="text-[9px] text-slate-500 leading-tight">(50 Pixel/m)</div>
                                                </td>
                                                <td className="px-1 py-2 text-center">
                                                    <div className="font-black text-xs text-indigo-700">40,00 m</div>
                                                    <div className="text-[9px] text-slate-500 leading-tight mb-1">(100 Pixel/m)</div>
                                                    <div className="font-black text-xs text-indigo-700 pt-1 border-t border-slate-100">80,00 m</div>
                                                    <div className="text-[9px] text-slate-500 leading-tight">(50 Pixel/m)</div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Praxishinweise */}
                                <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl space-y-1.5 text-xs text-amber-950">
                                    <div className="font-black text-amber-900 uppercase text-[11px] flex items-center gap-1.5">
                                        <Info className="w-4 h-4 text-amber-600 shrink-0" />
                                        <span>Praxishinweise zur Messung</span>
                                    </div>
                                    <ul className="list-disc list-inside space-y-1 leading-relaxed">
                                        <li><strong>4 Passpunkte pro Masche</strong> sauber markieren (alle 4 Seiten + mindestens eine Diagonale einmessen).</li>
                                        <li>Bei <strong>flachem Aufnahmewinkel</strong> (Stehhöhe ca. 1,50 m) nimmt die Messgenauigkeit in der Tiefe schnell ab – Masche nicht über 5 m × 7 m strecken.</li>
                                        <li>Spuren sollten möglichst <strong>innerhalb</strong> der aufgespannten Masche auf einer <strong>ebenen Fläche</strong> liegen (starke Gefällewechsel/Kuppen über separate Maschen trennen).</li>
                                        <li>Bei <strong>Drohnenaufnahmen</strong> bestimmt die benötigte Bodenauflösung (100 Pixel/m für feine Details vs. 50 Pixel/m für größere Übersichten) die maximale Maschengröße.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 5. PKW GEGEN PERSON (FUSSGÄNGERUNFALL) */}
                    {unfallView === 'pkw_person' && (
                        <div className="space-y-4 animate-in fade-in">
                            {/* Karte 1: Anstoßphasen & Querversatz (Draufsicht) */}
                            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3.5">
                                <div className="flex items-center gap-2 text-red-700 pb-2 border-b border-slate-50">
                                    <Car className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">1. Anstoßphasen &amp; Spurenlage am PKW</h3>
                                </div>

                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <svg viewBox="0 0 340 165" className="w-full h-auto block">
                                        {/* Fahrtrichtung PKW links */}
                                        <text x="10" y="64" fontSize="9" fontWeight="800" fill="#1e293b">Fahrtrichtung</text>
                                        <text x="10" y="75" fontSize="9" fontWeight="700" fill="#475569">PKW</text>
                                        <line x1="10" y1="83" x2="58" y2="83" stroke="#0f172a" strokeWidth="2.4" />
                                        <polygon points="64,83 55,78 55,88" fill="#0f172a" />

                                        {/* PKW-Draufsicht (Fahrtrichtung nach rechts) */}
                                        {/* Karosserie */}
                                        <path
                                            d="M78,34 C82,24 102,22 145,22 H218 C252,22 274,28 281,40 C285,52 285,104 281,116 C274,128 252,134 218,134 H145 C102,134 82,132 78,122 C74,106 74,50 78,34 Z"
                                            fill="#ffffff"
                                            stroke="#1e293b"
                                            strokeWidth="2"
                                        />
                                        {/* Dach */}
                                        <rect x="112" y="38" width="84" height="80" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
                                        {/* Heckscheibe */}
                                        <path d="M88,42 L110,44 V112 L88,114 C84,96 84,60 88,42 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" />
                                        {/* Frontscheibe */}
                                        <path d="M198,38 L228,33 C235,54 235,102 228,123 L198,118 Z" fill="#dbeafe" stroke="#334155" strokeWidth="1.5" />
                                        {/* Motorhauben-Linien */}
                                        <path d="M233,34 L277,42 M233,122 L277,114" stroke="#94a3b8" strokeWidth="1.2" />
                                        {/* Außenspiegel */}
                                        <rect x="208" y="13" width="8" height="10" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.2" />
                                        <rect x="208" y="133" width="8" height="10" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.2" />

                                        {/* Bezugslinien (Frontlinie & 0-cm-Kante) */}
                                        <line x1="291" y1="20" x2="291" y2="138" stroke="#334155" strokeWidth="1.3" />
                                        <line x1="252" y1="138" x2="291" y2="138" stroke="#dc2626" strokeWidth="1.5" />
                                        <text x="272" y="150" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#dc2626">0 cm</text>

                                        {/* Maßlinien von den 4 Kontaktpunkten zur Front-Bezugslinie */}
                                        <line x1="216" y1="68" x2="291" y2="68" stroke="#dc2626" strokeWidth="1.4" />
                                        <line x1="252" y1="84" x2="291" y2="84" stroke="#dc2626" strokeWidth="1.4" />
                                        <line x1="272" y1="108" x2="291" y2="108" stroke="#dc2626" strokeWidth="1.4" />
                                        <line x1="280" y1="122" x2="291" y2="122" stroke="#dc2626" strokeWidth="1.4" />

                                        {/* Beispielmaße rechts */}
                                        <text x="295" y="71" fontSize="8.5" fontWeight="900" fill="#1d4ed8">105 cm</text>
                                        <text x="295" y="87" fontSize="8.5" fontWeight="900" fill="#1d4ed8">82 cm</text>
                                        <text x="295" y="111" fontSize="8.5" fontWeight="900" fill="#1d4ed8">36 cm</text>
                                        <text x="295" y="125" fontSize="8.5" fontWeight="900" fill="#1d4ed8">18 cm</text>

                                        {/* Kontaktpunkte 1–4 */}
                                        <circle cx="280" cy="122" r="7.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
                                        <text x="280" y="125" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">1</text>

                                        <circle cx="272" cy="108" r="7.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
                                        <text x="272" y="111" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">2</text>

                                        <circle cx="252" cy="84" r="7.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
                                        <text x="252" y="87" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">3</text>

                                        <circle cx="216" cy="68" r="7.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.4" />
                                        <text x="216" y="71" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">4</text>

                                        {/* Gehrichtung Fußgänger rechts unten */}
                                        <line x1="308" y1="160" x2="308" y2="140" stroke="#0f172a" strokeWidth="2.2" />
                                        <polygon points="308,134 303,142 313,142" fill="#0f172a" />
                                        <text x="316" y="147" fontSize="7.5" fontWeight="800" fill="#1e293b">Gehrichtung</text>
                                        <text x="316" y="156" fontSize="7.5" fontWeight="700" fill="#475569">Fußgänger</text>
                                    </svg>
                                </div>

                                {/* Legende 1–4 */}
                                <div className="grid grid-cols-1 gap-2 text-xs">
                                    {[
                                        { nr: 1, title: 'Primäranstoß', desc: 'PKW-Stoßfänger gegen die Beine des Fußgängers (z. B. 18 cm ab Außenkante)' },
                                        { nr: 2, title: 'Beckenanstoß', desc: 'Anstoß des Beckens an der Motorhaubenvorderkante (z. B. 36 cm)' },
                                        { nr: 3, title: 'Oberkörperaufprall', desc: 'Aufprall / Delle / Wischspur des Oberkörpers auf der Motorhaube (z. B. 82 cm)' },
                                        { nr: 4, title: 'Kopfeinschlag', desc: 'Einschlag des Kopfes in die Frontscheibe bzw. Dachkante (z. B. 105 cm)' }
                                    ].map(step => (
                                        <div key={step.nr} className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                                            <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                                                {step.nr}
                                            </span>
                                            <div className="leading-snug">
                                                <strong className="text-slate-800">{step.title}:</strong>{' '}
                                                <span className="text-slate-600">{step.desc}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl text-[11px] text-blue-950 flex items-start gap-2">
                                    <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Spuren-Tipp:</strong> Alle 4 Kontaktstellen von der gleichen Fahrzeugaußenkante (0 cm) quer einmessen! Der seitliche Versatz zwischen Punkt 1 und Punkt 4 zeigt die <strong>Gehrichtung</strong> und lässt Rückschlüsse auf die <strong>Gehgeschwindigkeit</strong> des Fußgängers zu.
                                    </span>
                                </div>
                            </div>

                            {/* Karte 2: Wurfweite, Abwurfweite & Rutschstrecke */}
                            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3.5">
                                <div className="flex items-center gap-2 text-red-700 pb-2 border-b border-slate-50">
                                    <Ruler className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">2. Wurfweite, Abwurfweite &amp; Rutschstrecke</h3>
                                </div>

                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <svg viewBox="0 0 340 138" className="w-full h-auto block">
                                        {/* Wurfweite (Gelb / Amber oben) */}
                                        <line x1="72" y1="16" x2="294" y2="16" stroke="#eab308" strokeWidth="3.5" />
                                        <polygon points="66,16 76,11 76,21" fill="#eab308" />
                                        <polygon points="300,16 290,11 290,21" fill="#eab308" />
                                        <text x="183" y="30" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#a16207">Wurfweite</text>

                                        {/* PKW bei Kollision */}
                                        <g transform="translate(8, 38)">
                                            <path d="M4,24 V14 L12,5 H33 L42,14 L54,17 V24 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
                                            <path d="M13,7 H22 V13 H8 Z M24,7 H32 L38,13 H24 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="0.9" />
                                            <circle cx="14" cy="24" r="5" fill="#1e293b" />
                                            <circle cx="14" cy="24" r="2" fill="#cbd5e1" />
                                            <circle cx="44" cy="24" r="5" fill="#1e293b" />
                                            <circle cx="44" cy="24" r="2" fill="#cbd5e1" />
                                        </g>

                                        {/* PKW Ghost 1 */}
                                        <g transform="translate(84, 38)" opacity="0.28">
                                            <path d="M4,24 V14 L12,5 H33 L42,14 L54,17 V24 Z" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" strokeLinejoin="round" />
                                            <circle cx="14" cy="24" r="5" fill="#64748b" />
                                            <circle cx="44" cy="24" r="5" fill="#64748b" />
                                        </g>

                                        {/* Fußgänger stehend an Kollisionsstelle */}
                                        <circle cx="67" cy="40" r="3.5" fill="#0f172a" />
                                        <line x1="67" y1="44" x2="67" y2="57" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
                                        <line x1="67" y1="47" x2="60" y2="53" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                                        <line x1="67" y1="47" x2="74" y2="53" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                                        <line x1="67" y1="57" x2="63" y2="66" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
                                        <line x1="67" y1="57" x2="71" y2="66" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />

                                        {/* Fußgänger Erstkontakt Fahrbahn */}
                                        <circle cx="191" cy="61" r="3.2" fill="#0f172a" />
                                        <line x1="164" y1="64" x2="188" y2="63" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
                                        <line x1="184" y1="62" x2="179" y2="55" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />

                                        {/* Fußgänger Endlage */}
                                        <circle cx="294" cy="63" r="3.2" fill="#0f172a" />
                                        <line x1="264" y1="65" x2="290" y2="64" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />

                                        {/* Fahrbahnlinie */}
                                        <line x1="6" y1="68" x2="332" y2="68" stroke="#0f172a" strokeWidth="2.2" />

                                        {/* Abwurfweite (Blau) */}
                                        <line x1="74" y1="79" x2="174" y2="79" stroke="#2563eb" strokeWidth="3.2" />
                                        <polygon points="68,79 77,74 77,84" fill="#2563eb" />
                                        <polygon points="180,79 171,74 171,84" fill="#2563eb" />
                                        <text x="124" y="93" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#1d4ed8">Abwurfweite</text>

                                        {/* Rutschstrecke (Rot) */}
                                        <line x1="190" y1="79" x2="292" y2="79" stroke="#dc2626" strokeWidth="3.2" />
                                        <polygon points="184,79 193,74 193,84" fill="#dc2626" />
                                        <polygon points="298,79 289,74 289,84" fill="#dc2626" />
                                        <text x="241" y="93" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#b91c1c">Rutschstrecke</text>

                                        {/* Vertikale Markierungspfeile & Beschriftung */}
                                        <line x1="67" y1="108" x2="67" y2="85" stroke="#0f172a" strokeWidth="2" />
                                        <polygon points="67,79 63,87 71,87" fill="#0f172a" />
                                        <text x="67" y="119" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#0f172a">Kollisionsstelle</text>

                                        <line x1="182" y1="108" x2="182" y2="85" stroke="#0f172a" strokeWidth="2" />
                                        <polygon points="182,79 178,87 186,87" fill="#0f172a" />
                                        <text x="182" y="118" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#0f172a">Erstkontakt</text>
                                        <text x="182" y="127" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">Fußgänger mit</text>
                                        <text x="182" y="135" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">der Fahrbahn</text>

                                        <line x1="300" y1="108" x2="300" y2="85" stroke="#0f172a" strokeWidth="2" />
                                        <polygon points="300,79 296,87 304,87" fill="#0f172a" />
                                        <text x="300" y="119" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#0f172a">Endlage</text>
                                    </svg>
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl">
                                        <strong className="text-amber-900">Wurfweite (Gesamtstrecke):</strong>{' '}
                                        <span className="text-amber-950">Strecke von der <strong>Kollisionsstelle</strong> bis zur <strong>Endlage</strong> des Fußgängers (= Abwurfweite + Rutschstrecke). Wichtigster Anhaltspunkt für Gutachter zur Berechnung der Kollisionsgeschwindigkeit!</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                                            <strong className="text-blue-900 block mb-0.5">Abwurfweite</strong>
                                            <span className="text-[11px] text-blue-950 leading-snug block">Kollisionsstelle bis zum <strong>Erstkontakt</strong> des Fußgängers mit der Fahrbahn (Aufprall-/Flugphase).</span>
                                        </div>
                                        <div className="bg-red-50 border border-red-200 p-2.5 rounded-xl">
                                            <strong className="text-red-900 block mb-0.5">Rutschstrecke</strong>
                                            <span className="text-[11px] text-red-950 leading-snug block"><strong>Erstkontakt</strong> mit der Fahrbahn bis zur <strong>Endlage</strong> (Schleif-, Kleidungs- &amp; Blutspuren sichern).</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Karte 3: Abwickellänge */}
                            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3.5">
                                <div className="flex items-center gap-2 text-red-700 pb-2 border-b border-slate-50">
                                    <Ruler className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">3. Abwickellänge (Vermessung am PKW)</h3>
                                </div>

                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-1.5">
                                    <p>
                                        Die <strong>Abwickellänge</strong> ist die Länge zwischen der <strong>Fahrbahn</strong> und der <strong>Kopfaufprallstelle</strong> entlang der Fahrzeugkontur.
                                    </p>
                                    <p>
                                        Ermittelt wird die sogenannte Abwicklung des Fußgängers unter Verwendung eines <strong>Bandmaßes</strong>. Das Bandmaß wird von der Fahrbahn über die Kontaktstellen entlang der Fahrzeugkontur bis zur <strong>Mitte der Kopfanprallstelle</strong> geführt.
                                    </p>
                                </div>

                                {/* Schematische Grafik: Abwickellänge mit rot-weißem Maßband */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <div className="text-[10px] font-black uppercase tracking-wide text-slate-500 mb-2 text-center">
                                        Messung entlang der Fahrzeugkontur (Seitenansicht)
                                    </div>
                                    <svg viewBox="0 0 320 128" className="w-full h-auto block">
                                        {/* Fahrbahn */}
                                        <line x1="10" y1="108" x2="310" y2="108" stroke="#0f172a" strokeWidth="2.2" />
                                        <text x="20" y="121" fontSize="8" fontWeight="800" fill="#475569">Fahrbahn (0 cm)</text>

                                        {/* PKW-Front & Scheibe (Seitenansicht) */}
                                        <path
                                            d="M68,94 V72 L78,60 L152,50 L214,22 H292 V94 Z"
                                            fill="#ffffff"
                                            stroke="#1e293b"
                                            strokeWidth="2"
                                            strokeLinejoin="round"
                                        />
                                        {/* Windschutzscheibe & Fenster */}
                                        <path d="M158,50 L215,25 H225 L170,52 Z" fill="#dbeafe" stroke="#334155" strokeWidth="1.2" />
                                        <rect x="225" y="29" width="52" height="22" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
                                        {/* Vorderrad */}
                                        <circle cx="118" cy="94" r="14" fill="#1e293b" />
                                        <circle cx="118" cy="94" r="6" fill="#cbd5e1" />

                                        {/* Kopfeinschlag-Mitte (Spinnennetz-Symbol) */}
                                        <circle cx="192" cy="33" r="6.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
                                        <line x1="186" y1="33" x2="198" y2="33" stroke="#dc2626" strokeWidth="1.2" />
                                        <line x1="192" y1="27" x2="192" y2="39" stroke="#dc2626" strokeWidth="1.2" />

                                        {/* Maßband (rot-weiß gestrichelt entlang der Kontur: Fahrbahn -> Stoßfänger -> Motorhaube -> Mitte Kopfeinschlag) */}
                                        <path
                                            d="M64,108 L64,71 L76,56 L151,46 L192,33"
                                            fill="none"
                                            stroke="#ffffff"
                                            strokeWidth="5.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M64,108 L64,71 L76,56 L151,46 L192,33"
                                            fill="none"
                                            stroke="#dc2626"
                                            strokeWidth="4.2"
                                            strokeDasharray="7 5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        {/* Startpunkt Fahrbahn */}
                                        <circle cx="64" cy="108" r="3.5" fill="#dc2626" />

                                        {/* Beschriftung */}
                                        <text x="192" y="15" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#dc2626">
                                            Mitte Kopfanprallstelle
                                        </text>
                                        <text x="108" y="39" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#dc2626" transform="rotate(-11 108 39)">
                                            Bandmaß (Abwickellänge)
                                        </text>
                                    </svg>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl space-y-1 text-xs text-amber-950">
                                    <div className="font-black text-amber-900 uppercase text-[11px] flex items-center gap-1.5">
                                        <CheckSquare className="w-4 h-4 text-amber-600 shrink-0" />
                                        <span>Tipps für die Fotodokumentation</span>
                                    </div>
                                    <ul className="list-disc list-inside space-y-1 leading-relaxed">
                                        <li>Bandmaß <strong>straff entlang der Kontur</strong> (von der Fahrbahn über Stoßfänger &amp; Haube bis zur Mitte des Kopfeinschlags) anlegen und ablesbar fotografieren.</li>
                                        <li>Zusätzlich ein <strong>zweites Maßband quer</strong> über das Fahrzeug legen (z. B. am Scheibenansatz), um den seitlichen Abstand jeder Kontaktstelle eindeutig festzuhalten.</li>
                                        <li>Bei der Einmessung auch die <strong>Körpergröße</strong> und Schuhhöhe des Fußgängers für das spätere Gutachten vermerken.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 7. DIGITALE FOTOGRAFIE (LUMIX FZ 1000 – KOMPAKT) */}
                    {unfallView === 'fotografie' && (
                        <div className="space-y-3 animate-in fade-in">
                            {/* Karte 1: Die 3 Kerneinstellungen der Lumix FZ 1000 */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3.5">
                                <div className="flex items-center justify-between gap-2 text-indigo-700 pb-2 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <Eye className="w-5 h-5 shrink-0" />
                                        <h3 className="font-black uppercase tracking-wide text-xs">Lumix FZ 1000 – Kurzreferenz</h3>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                                        F2.8–F8 · max. ISO 1600
                                    </span>
                                </div>

                                {/* 1. ISO */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-black text-emerald-700 text-xs uppercase flex items-center gap-1.5">
                                            <Sun className="w-4 h-4 shrink-0" /> 1. ISO (Helligkeit &amp; Rauschen)
                                        </span>
                                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-600 text-white">Optimal: 100</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono font-bold">
                                        <div className="bg-emerald-600 text-white py-1 px-1.5 rounded-lg">ISO 100<span className="block font-sans text-[8px] font-normal">beste Qualität</span></div>
                                        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 py-1 px-1.5 rounded-lg">125 – 1600<span className="block font-sans text-[8px] font-normal">nutzbar</span></div>
                                        <div className="bg-red-50 text-red-700 border border-red-200 py-1 px-1.5 rounded-lg">ab 1600<span className="block font-sans text-[8px] font-normal">starkes Rauschen</span></div>
                                    </div>
                                    <div className="bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg text-[11px] text-red-900 flex items-start gap-2">
                                        <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                                        <span><strong>FZ 1000 Tipp:</strong> Im Kameramenü festes <strong>ISO-Limit auf 1600</strong> setzen, damit Nachtbilder nicht verrauschen.</span>
                                    </div>
                                </div>

                                {/* 2. Blende */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                                    <div className="font-black text-indigo-700 text-xs uppercase flex items-center gap-1.5">
                                        <CircleDashed className="w-4 h-4 shrink-0" /> 2. Blende (Schärfentiefe: F2.8 – F8)
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                                        <div className="bg-indigo-50 border border-indigo-200 p-2.5 rounded-lg text-indigo-950">
                                            <strong className="text-indigo-900 block">F8 (kleine Blende)</strong>
                                            <span className="leading-snug block mt-0.5">Großer scharfer Bereich – ideal für <strong>Übersichtsaufnahmen</strong>.</span>
                                        </div>
                                        <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-slate-700">
                                            <strong className="text-slate-900 block">F2.8 (große Blende)</strong>
                                            <span className="leading-snug block mt-0.5">Kleiner scharfer Bereich – mehr Licht &amp; <strong>Detailaufnahmen</strong>.</span>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Belichtungszeit */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                                    <div className="font-black text-blue-700 text-xs uppercase flex items-center gap-1.5">
                                        <Clock className="w-4 h-4 shrink-0" /> 3. Belichtungszeit (Bewegung &amp; Licht)
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                                        <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-lg text-blue-950">
                                            <strong className="text-blue-900 block">Kurz (1/250 – 1/1000 s)</strong>
                                            <span className="leading-snug block mt-0.5">Bewegung <strong>eingefroren</strong>, kein Verwackeln aus der Hand.</span>
                                        </div>
                                        <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-slate-700">
                                            <strong className="text-slate-900 block">Lang (1/15 – 1/4 s)</strong>
                                            <span className="leading-snug block mt-0.5">Macht stationäre Objekte bei <strong>Dunkelheit heller</strong> → <strong>Stativ / Auflage</strong>!</span>
                                        </div>
                                    </div>
                                </div>

                                {/* 4. Brennweite */}
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                                    <div className="font-black text-purple-700 text-xs uppercase flex items-center gap-1.5">
                                        <Search className="w-4 h-4 shrink-0" /> 4. Brennweite (StA &amp; Gutachter)
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                                        <div className="bg-purple-50 border border-purple-200 p-2.5 rounded-lg text-purple-950">
                                            <strong className="text-purple-900 block">StA: immer 50 mm</strong>
                                            <span className="leading-snug block mt-0.5">Bilder für die <strong>Staatsanwaltschaft</strong> stets mit <strong>50 mm Brennweite</strong>.</span>
                                        </div>
                                        <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-slate-700">
                                            <strong className="text-slate-900 block">Gutachter: mind. 100 mm</strong>
                                            <span className="leading-snug block mt-0.5">Für den <strong>Gutachter</strong> mind. <strong>100 mm</strong> – <strong>besser noch größer</strong>!</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Karte 2: Aufnahmemodi (M / A / S) */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-2.5">
                                <div className="flex items-center gap-2 text-indigo-700 pb-2 border-b border-slate-100">
                                    <Gauge className="w-5 h-5 shrink-0" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Aufnahmemodi (Wahlrad M / A / S)</h3>
                                </div>

                                <div className="space-y-2 text-xs">
                                    <div className="flex items-start gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                                        <span className="w-8 h-8 rounded-lg bg-slate-800 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                                            M
                                        </span>
                                        <div className="leading-snug">
                                            <strong className="text-slate-800 block">Manuell</strong>
                                            <span className="text-slate-600">Alles (Blende, Belichtungszeit &amp; ISO) kann komplett manuell eingestellt werden.</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 bg-indigo-50/70 p-2.5 rounded-xl border border-indigo-200">
                                        <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                                            A
                                        </span>
                                        <div className="leading-snug">
                                            <strong className="text-indigo-950 block">Zeitautomatik</strong>
                                            <span className="text-indigo-900">Man wählt die <strong>Blende</strong> aus – die <strong>Belichtungszeit</strong> wird automatisch angepasst.</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 bg-blue-50/70 p-2.5 rounded-xl border border-blue-200">
                                        <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                                            S
                                        </span>
                                        <div className="leading-snug">
                                            <strong className="text-blue-950 block">Blendenautomatik</strong>
                                            <span className="text-blue-900">Man wählt die <strong>Belichtungszeit</strong> aus – die <strong>Blende</strong> wird automatisch angepasst.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Karte 3: Einstellungen für die Nacht */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                                <div className="flex items-center justify-between gap-2 text-indigo-700 pb-2 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <Moon className="w-5 h-5 shrink-0" />
                                        <h3 className="font-black uppercase tracking-wide text-xs">Einstellungen für die Nacht</h3>
                                    </div>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-white">
                                        Langzeitbelichtung
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
                                        <span className="text-[10px] font-black uppercase text-slate-400 block">Standfestigkeit</span>
                                        <strong className="text-slate-800 text-sm block mt-0.5">Stativ</strong>
                                    </div>
                                    <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl">
                                        <span className="text-[10px] font-black uppercase text-emerald-700 block">Empfindlichkeit</span>
                                        <strong className="text-emerald-900 text-sm block mt-0.5">ISO 100</strong>
                                    </div>
                                    <div className="bg-indigo-50 border border-indigo-200 p-2.5 rounded-xl">
                                        <span className="text-[10px] font-black uppercase text-indigo-700 block">Blende</span>
                                        <strong className="text-indigo-950 text-sm block mt-0.5">Blende 8</strong>
                                        <span className="text-[10px] text-indigo-800 block leading-tight">hohe Schärfentiefe</span>
                                    </div>
                                    <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                                        <span className="text-[10px] font-black uppercase text-blue-700 block">Belichtungszeit</span>
                                        <strong className="text-blue-950 text-sm block mt-0.5">15 / 30 / 60 Sek.</strong>
                                        <span className="text-[10px] text-blue-800 block leading-tight">lange Belichtungszeit</span>
                                    </div>
                                </div>
                            </div>

                            {/* Karte 4: Sinnvolle Kameraeinstellungen (Grundsetup FZ 1000) */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                                <div className="flex items-center gap-2 text-indigo-700 pb-2 border-b border-slate-100">
                                    <Settings className="w-5 h-5 shrink-0" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Sinnvolle Kameraeinstellungen</h3>
                                </div>

                                <ul className="space-y-2 text-xs text-slate-700">
                                    {[
                                        { title: 'Selbstauslöser auf 2 Sekunden', detail: 'Verhindert Verwackeln beim Drücken des Auslösers (besonders auf dem Stativ).' },
                                        { title: 'Max. ISO 1600 einstellen', detail: 'Begrenzt die ISO-Automatik gegen starkes Bildrauschen.' },
                                        { title: 'Gitterlinien einschalten', detail: 'Hilft beim geraden Ausrichten der Kamera (Horizont / Fluchtlinien).' },
                                        { title: 'Auslöseton ausschalten', detail: 'Lautloses Arbeiten an der Unfallstelle.' },
                                        { title: 'Langzeitrauschen ausschalten', detail: 'Keine lange Wartezeit (Schwarzbild-Abzug) nach Nachtaufnahmen.' },
                                        { title: 'Direktfokusbereich aktivieren', detail: 'Ermöglicht das direkte Auswählen und freie Verschieben des Fokusfelds.' },
                                        { title: 'Fokus in die Mitte des Bildes setzen', detail: 'Schnelleinstellung über Taste Fn3 und dann ganz nach rechts.' }
                                    ].map((setting, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200 leading-snug">
                                            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                            <div>
                                                <strong className="text-slate-800 block">{setting.title}</strong>
                                                <span className="text-[11px] text-slate-500">{setting.detail}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* WAFFENGESETZ */}
            {view === 'waffg' && (
                <WaffgKnowledgeSection
                    initialCategory={initialWaffgCat}
                    initialWeaponId={initialWaffgWeaponId}
                    initialSearch={initialWaffgSearch}
                />
            )}
      </div>
      <AppVersionFooter />
    </div>
  );
}
export default KnowledgeBaseView;
