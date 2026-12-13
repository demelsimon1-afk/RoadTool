import React from 'react';

// --- HELPER COMPONENTS ---
export const LashingStrapIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 12h20" />
    <rect x="8" y="7" width="8" height="10" rx="2" fill="currentColor" fillOpacity="0.1" />
    <path d="M8 12h8" />
    <path d="M2 12l2 2" />
    <path d="M22 12l-2 2" />
  </svg>
);

export const DiagonalLashingIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <path d="M2 2l4 4" />
    <path d="M22 2l-4 4" />
    <path d="M2 22l4-4" />
    <path d="M22 22l-4-4" />
  </svg>
);

export const ConstructionConeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11.3 3.6c.3-.8 1.4-.8 1.7 0l8.4 16.8c.4.8-.2 1.6-1 1.6H3.6c-.8 0-1.4-.8-1-1.6l8.7-16.8z" fill="currentColor" fillOpacity="0.2" />
    <path d="M11.3 3.6c.3-.8 1.4-.8 1.7 0l8.4 16.8c.4.8-.2 1.6-1 1.6H3.6c-.8 0-1.4-.8-1-1.6l8.7-16.8z" />
    <path d="M7 14h10" />
    <path d="M9 10h6" />
  </svg>
);

// Startbildschirm-Icon für den Bußgeldkatalog (Kräftiger Richterhammer auf Sockel mit großer €-Plakette)
export const BkatHomeIcon = ({ className }) => (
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
export const StayPassportIcon = ({ className }) => (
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
export const AgeHomeIcon = ({ className }) => (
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
export const DriverLicenseHomeIcon = ({ className }) => (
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
export const SpeedHomeIcon = ({ className }) => (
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
export const WeightWoodHomeIcon = ({ className }) => (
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
export const LashingHomeIcon = ({ className }) => (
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
export const KnowledgeHomeIcon = ({ className }) => (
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

export const SpiritLevelIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="8" width="20" height="8" rx="2" />
      <line x1="7" y1="8" x2="7" y2="16" />
      <line x1="17" y1="8" x2="17" y2="16" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
);

export const TruckTrailerIcon = ({ className }) => (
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

export const WoodTruckIcon = ({ className }) => (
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

export const WoodTrainIcon = ({ className }) => (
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

export const CarWithTrailerIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 10H8" /> 
        <path d="M2 10H1a1 1 0 0 0-1 1v3" />
        <path d="M8 15H1" />
        <circle cx="3.5" cy="16" r="1.5" />
        <path d="M2 10l1.2-2.4A1 1 0 0 1 4 7h3a1 1 0 0 1 .9.6l.7 1.4" />
        <line x1="9" y1="14" x2="15" y2="14" strokeWidth="1.5" />
        <circle cx="15" cy="14" r="0.5" fill="currentColor" />
        <rect x="15" y="9" width="8" height="6" rx="1" />
        <circle cx="19" cy="16" r="1.5" />
    </svg>
);

export const AutobahnIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 22 10 2" />
        <path d="M20 22 14 2" />
        <path d="M6 12h12" />
        <path d="M5 16h14" />
    </svg>
);

// --- THEMEN-SPEZIFISCHE SYMBOLE FÜR DIE WISSENSDATENBANK ---
// BtM-Mengen: Kapsel & Tablette mit Bruchrille
export const BtmIcon = ({ className }) => (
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
export const EscooterIcon = ({ className }) => (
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
export const AlkDrogenDriveIcon = ({ className }) => (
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
export const HuPlaketteIcon = ({ className }) => (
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
export const JugendschutzIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2.5 4.2 5.8v5.7c0 5.1 3.3 9.2 7.8 10.5 4.5-1.3 7.8-5.4 7.8-10.5V5.8L12 2.5Z" fill="currentColor" fillOpacity="0.14" />
    <text x="12" y="14.8" textAnchor="middle" fontSize="8.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">18</text>
  </svg>
);

// KCanG (Cannabis): 5-fingriges Hanfblatt
export const CannabisLeafIcon = ({ className }) => (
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
export const SeatBeltHelmetIcon = ({ className }) => (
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
export const LicensePlateIcon = ({ className }) => (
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
export const CarTransporterIcon = ({ className }) => (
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
export const TireIcon = ({ className }) => (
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
export const TaxiIcon = ({ className }) => (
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
export const WaffgIcon = ({ className }) => (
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
export const AccidentIcon = ({ className }) => (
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
export const NoSmokingIcon = ({ className }) => (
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
export const ConfiscationIcon = ({ className }) => (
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
export const BloodSampleIcon = ({ className }) => (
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
export const LasiKnowledgeIcon = ({ className }) => (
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
export const EbikeIcon = ({ className }) => (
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
export const SozialIcon = ({ className }) => (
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
export const Adr1000Icon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2.2" y="4.5" width="19.6" height="15" rx="2.2" fill="currentColor" fillOpacity="0.16" />
    <line x1="2.2" y1="11.2" x2="21.8" y2="11.2" strokeWidth="1.5" />
    <text x="12" y="9.5" textAnchor="middle" fontSize="5.2" fontWeight="900" fontFamily="sans-serif" fill="currentColor" stroke="none">ADR</text>
    <text x="12" y="17.3" textAnchor="middle" fontSize="6.4" fontWeight="900" fontFamily="monospace" fill="currentColor" stroke="none">1000</text>
  </svg>
);

// --- FAHRZEUGAUFBAU GRAFIKEN (NIEDERZURREN) ---
export const VanBoxSvg = ({ className = "w-28 h-12" }) => (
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

export const FlatbedConstructionTruckSvg = ({ className = "w-32 h-12" }) => (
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

export const TautlinerSemiSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-32 h-12" }) => (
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

export const HamburgerVerdeckTruckSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-32 h-12" }) => (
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

export const PolensprinterSvg = ({ codeLabel = "CODE L", badgeColor = "#4f46e5", className = "w-28 h-12" }) => (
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

export const BoxSemiSvg = ({ codeLabel = "CODE XL", badgeColor = "#059669", className = "w-32 h-12" }) => (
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

export const Sign237 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <circle cx="50" cy="50" r="50" fill="#005293"/>
        <g transform="translate(10, 15) scale(0.8)" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="65" r="14"/>
            <circle cx="72" cy="65" r="14"/>
            <path d="M28 65 L45 38 L65 38 L72 65"/>
            <path d="M28 65 L65 38"/>
            <path d="M45 38 L40 25 M33 25 L45 25"/>
            <path d="M65 38 L60 20 M53 25 L65 15"/>
        </g>
    </svg>
);

export const Sign239 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <circle cx="50" cy="50" r="50" fill="#005293"/>
        <g fill="#fff">
            <circle cx="40" cy="30" r="6" />
            <path d="M40 40 C35 40 30 45 30 55 L35 80 L42 80 L42 60 L45 60 L45 80 L52 80 L50 55 C50 45 45 40 40 40 Z" />
            <circle cx="65" cy="45" r="5" />
            <path d="M65 53 C62 53 58 56 58 63 L61 80 L66 80 L66 68 L68 68 L68 80 L73 80 L71 63 C71 56 68 53 65 53 Z" />
        </g>
    </svg>
);

export const Sign240 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <circle cx="50" cy="50" r="50" fill="#005293"/>
        <line x1="15" y1="50" x2="85" y2="50" stroke="#fff" strokeWidth="3" />
        <g transform="translate(30, -10) scale(0.55)" fill="#fff">
            <circle cx="40" cy="30" r="6" />
            <path d="M40 40 C35 40 30 45 30 55 L35 80 L42 80 L42 60 L45 60 L45 80 L52 80 L50 55 C50 45 45 40 40 40 Z" />
            <circle cx="65" cy="45" r="5" />
            <path d="M65 53 C62 53 58 56 58 63 L61 80 L66 80 L66 68 L68 68 L68 80 L73 80 L71 63 C71 56 68 53 65 53 Z" />
        </g>
        <g transform="translate(30, 48) scale(0.55)" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="65" r="14"/><circle cx="72" cy="65" r="14"/>
            <path d="M28 65 L45 38 L65 38 L72 65"/><path d="M28 65 L65 38"/>
            <path d="M45 38 L40 25 M33 25 L45 25"/><path d="M65 38 L60 20 M53 25 L65 15"/>
        </g>
    </svg>
);

export const Sign241 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <circle cx="50" cy="50" r="50" fill="#005293"/>
        <line x1="50" y1="15" x2="50" y2="85" stroke="#fff" strokeWidth="3" />
        <g transform="translate(-10, 15) scale(0.55)" fill="#fff">
            <circle cx="40" cy="30" r="6" />
            <path d="M40 40 C35 40 30 45 30 55 L35 80 L42 80 L42 60 L45 60 L45 80 L52 80 L50 55 C50 45 45 40 40 40 Z" />
            <circle cx="65" cy="45" r="5" />
            <path d="M65 53 C62 53 58 56 58 63 L61 80 L66 80 L66 68 L68 68 L68 80 L73 80 L71 63 C71 56 68 53 65 53 Z" />
        </g>
        <g transform="translate(45, 20) scale(0.55)" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="65" r="14"/><circle cx="72" cy="65" r="14"/>
            <path d="M28 65 L45 38 L65 38 L72 65"/><path d="M28 65 L65 38"/>
            <path d="M45 38 L40 25 M33 25 L45 25"/><path d="M65 38 L60 20 M53 25 L65 15"/>
        </g>
    </svg>
);

export const Sign244_1 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <rect x="2" y="2" width="96" height="96" fill="#fff" stroke="#000" strokeWidth="2" rx="4"/>
        <circle cx="50" cy="40" r="32" fill="#005293"/>
        <g transform="translate(18, 10) scale(0.65)" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="65" r="14"/><circle cx="72" cy="65" r="14"/>
            <path d="M28 65 L45 38 L65 38 L72 65"/><path d="M28 65 L65 38"/>
            <path d="M45 38 L40 25 M33 25 L45 25"/><path d="M65 38 L60 20 M53 25 L65 15"/>
        </g>
        <text x="50" y="86" fontSize="12" fontFamily="sans-serif" textAnchor="middle" fill="#000" fontWeight="bold">Fahrradstraße</text>
    </svg>
);

export const Sign242_1 = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <rect x="2" y="2" width="96" height="96" fill="#fff" stroke="#000" strokeWidth="2" rx="4"/>
        <circle cx="50" cy="40" r="32" fill="#005293"/>
        <g transform="translate(20, 7) scale(0.6)" fill="#fff">
            <circle cx="40" cy="30" r="6" />
            <path d="M40 40 C35 40 30 45 30 55 L35 80 L42 80 L42 60 L45 60 L45 80 L52 80 L50 55 C50 45 45 40 40 40 Z" />
            <circle cx="65" cy="45" r="5" />
            <path d="M65 53 C62 53 58 56 58 63 L61 80 L66 80 L66 68 L68 68 L68 80 L73 80 L71 63 C71 56 68 53 65 53 Z" />
        </g>
        <text x="50" y="82" fontSize="10.5" fontFamily="sans-serif" textAnchor="middle" fill="#000" fontWeight="bold">Fußgänger-</text>
        <text x="50" y="94" fontSize="10.5" fontFamily="sans-serif" textAnchor="middle" fill="#000" fontWeight="bold">zone</text>
    </svg>
);

export const Sign1010_66 = ({ className }) => (
    <svg viewBox="0 0 100 80" className={className}>
        <rect x="2" y="2" width="96" height="76" fill="#fff" stroke="#000" strokeWidth="2" rx="4"/>
        <g transform="translate(15, 5) scale(0.7)" stroke="#000" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="25" cy="45" r="6" />
            <circle cx="75" cy="45" r="6" />
            <path d="M25 45 L75 45" />
            <path d="M65 45 L55 15" />
            <path d="M45 15 L65 15" />
        </g>
        <text x="50" y="65" fontSize="18" fontFamily="sans-serif" textAnchor="middle" fill="#000" fontWeight="bold">frei</text>
    </svg>
);
