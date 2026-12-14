/**
 * Vollständiges Auslagerungs-Skript für RoadTool (StackBlitz / Vite)
 * ------------------------------------------------------------------
 * Lagert JEDES Symbol des Home-Screens in eine eigene Lazy-Loading-Datei aus,
 * sodass beim Öffnen der Startseite nur noch der kleine Startbildschirm geladen wird.
 *
 * Bereits vorhandene Auslagerungen (StayCalculator.jsx & WaffgSection.jsx)
 * werden automatisch erkannt und unverändert beibehalten.
 *
 * Neu angelegte / genutzte Dateien in src/:
 *   - src/shared.jsx              (Gemeinsame Bausteine, Kontexte & 2-Stufen-BKat-Loader)
 *   - src/pdfExport.jsx           (PDF-Protokoll-Generator – lädt erst bei Rechner-Aufruf)
 *   - src/AgeCalculator.jsx       (Altersrechner)
 *   - src/StayCalculator.jsx      (Aufenthaltsrechner – bleibt erhalten)
 *   - src/BkatModule.jsx          (Bußgeldkatalog)
 *   - src/DriverLicenseModule.jsx (Führerschein)
 *   - src/SpeedCalculator.jsx     (Geschwindigkeit)
 *   - src/WeightModule.jsx        (Gewichte & Holz)
 *   - src/LashingCalculator.jsx   (Ladungssicherung)
 *   - src/KnowledgeBaseView.jsx   (Wissensdatenbank)
 *   - src/WaffgSection.jsx        (Waffengesetz – bleibt erhalten)
 *
 * Ausführung im StackBlitz-Terminal:
 *   node auslagern.mjs
 */

import fs from 'fs';

const APP_PATH = 'src/App.jsx';

/**
 * Sucht die Zeilennummer eines Markers und bezieht optional direkt
 * davor stehende Kommentarzeilen (//) mit ein.
 */
function findBlockStartLine(lines, marker, includeLeadingComments = true) {
  const idx = lines.findIndex((line) => line.includes(marker));
  if (idx === -1) {
    throw new Error(`Marker nicht gefunden: "${marker}"`);
  }
  if (!includeLeadingComments) return idx;

  let start = idx;
  while (start > 0) {
    const prev = lines[start - 1].trim();
    if (prev.startsWith('//')) {
      start -= 1;
    } else {
      break;
    }
  }
  return start;
}

/**
 * Sucht das Ende eines Blocks direkt vor dem nächsten Abschnitt.
 */
function findBlockEndLine(lines, nextSectionMarker, includeNextComments = true) {
  const nextStart = findBlockStartLine(lines, nextSectionMarker, includeNextComments);
  let end = nextStart;
  while (end > 0 && lines[end - 1].trim() === '') {
    end -= 1;
  }
  return end;
}

/**
 * Schneidet einen Abschnitt zwischen zwei Markern sauber heraus.
 */
function sliceBetween(lines, startMarker, nextMarker, includeStartComments = true, includeNextComments = true) {
  const start = findBlockStartLine(lines, startMarker, includeStartComments);
  const end = nextMarker ? findBlockEndLine(lines, nextMarker, includeNextComments) : lines.length;
  if (end <= start) {
    throw new Error(`Abschnitt "${startMarker}" -> "${nextMarker}" konnte nicht abgegrenzt werden.`);
  }
  return lines.slice(start, end).join('\n');
}

/**
 * Liest alle aus lucide-react importierten Icons (inkl. Aliase wie "Scale as ScaleLaw")
 * aus der bestehenden App.jsx ein.
 */
function parseLucideIcons(src) {
  const match = src.match(/import\s*\{([\s\S]*?)\}\s*from\s*['"]lucide-react['"]\s*;/);
  if (!match) {
    throw new Error('lucide-react-Import in src/App.jsx nicht gefunden.');
  }
  return match[1]
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((raw) => {
      const aliasParts = raw.split(/\s+as\s+/);
      const localName = (aliasParts[1] || aliasParts[0]).trim();
      return { raw, localName };
    });
}

/**
 * Erzeugt für eine ausgelagerte Datei exakt den benötigten lucide-react-Import
 * (verhindert sowohl fehlende Icons als auch unnötigen Ballast).
 */
function buildLucideImport(code, allIcons) {
  const used = allIcons.filter(({ localName }) => new RegExp(`\\b${localName}\\b`).test(code));
  if (used.length === 0) return '';
  return `import {\n  ${used.map((u) => u.raw).join(', ')}\n} from 'lucide-react';`;
}

try {
  if (!fs.existsSync(APP_PATH)) {
    throw new Error(`Datei "${APP_PATH}" wurde nicht gefunden. Bitte im Projekt-Hauptordner ausführen.`);
  }

  const rawOriginal = fs.readFileSync(APP_PATH, 'utf8');
  const origBytes = Buffer.byteLength(rawOriginal, 'utf8');

  // Schutz gegen doppeltes Ausführen der Komplett-Auslagerung
  if (rawOriginal.includes("from './shared.jsx'") && rawOriginal.includes('LazyKnowledgeBaseView')) {
    console.log('Hinweis: Alle Home-Screen-Module wurden bereits vollständig ausgelagert.');
    process.exit(0);
  }

  const src = rawOriginal.replace(/\r\n/g, '\n');
  const lines = src.split('\n');
  const lucideIcons = parseLucideIcons(src);

  const hasEmbeddedWaffg = lines.some((l) => l.includes('const WAFFG_CATEGORIES = ['));
  const hasEmbeddedStay = lines.some((l) => l.includes('const EU_VISA_COUNTRIES = ['));
  const hasStayPlaceholder = lines.some((l) => l.includes('StayCalculator wurde für Lazy Loading'));

  // ==========================================================================
  // 1. ALLE ABSCHNITTE AUS SRC/APP.JSX SAUBER EXTRAHIEREN (NOCH KEIN SCHREIBEN)
  // ==========================================================================
  const bkatLoaderBlock = sliceBetween(lines, 'importTatbestaendeAuszugChunk', 'const ThemeContext =', true, true);
  const themeAndPrintStylesBlock = sliceBetween(lines, 'const ThemeContext =', 'const JSPDF_CDN_URLS =', true, true);
  const pdfGeneratorBlock = sliceBetween(lines, 'const JSPDF_CDN_URLS =', 'const LashingStrapIcon =', true, true);

  const lashingStrapIconBlock = sliceBetween(lines, 'const LashingStrapIcon =', 'const DiagonalLashingIcon =', true, false);
  const diagonalLashingIconBlock = sliceBetween(lines, 'const DiagonalLashingIcon =', 'const ConstructionConeIcon =', false, false);
  const constructionConeIconBlock = sliceBetween(lines, 'const ConstructionConeIcon =', 'const BkatHomeIcon =', false, true);
  const homeIconsBlock = sliceBetween(lines, 'const BkatHomeIcon =', 'const SpiritLevelIcon =', true, false);
  const spiritLevelIconBlock = sliceBetween(lines, 'const SpiritLevelIcon =', 'const TruckTrailerIcon =', false, false);
  const weightIconsBlock = sliceBetween(lines, 'const TruckTrailerIcon =', 'const CarWithTrailerIcon =', false, false);
  const speedIconsBlock = sliceBetween(lines, 'const CarWithTrailerIcon =', 'const BtmIcon =', false, true);
  const topicIconsBlock = sliceBetween(lines, 'const BtmIcon =', 'const VanBoxSvg =', true, true);
  const lashingVehicleSvgsBlock = sliceBetween(lines, 'const VanBoxSvg =', 'const Sign237 =', true, false);
  const kbSignsBlock = sliceBetween(lines, 'const Sign237 =', 'const TrafficSign =', false, false);
  const trafficSignBlock = sliceBetween(lines, 'const TrafficSign =', 'const HeaderLogo =', false, false);
  const headerAndFooterBlock = sliceBetween(lines, 'const HeaderLogo =', 'const PrintButton =', false, false);
  const printButtonBlock = sliceBetween(lines, 'const PrintButton =', 'const FormulaFraction =', false, false);
  const formulaFractionBlock = sliceBetween(lines, 'const FormulaFraction =', 'const LashingDetailTable =', false, false);
  const lashingDetailTableBlock = sliceBetween(lines, 'const LashingDetailTable =', 'const CalculationToggle =', false, false);
  const calculationToggleBlock = sliceBetween(lines, 'const CalculationToggle =', 'const LashingFormulaDisplay =', false, false);
  const lashingFormulaDisplayBlock = sliceBetween(lines, 'const LashingFormulaDisplay =', 'const WoodFormulaDisplay =', false, false);
  const weightFormulasBlock = sliceBetween(lines, 'const WoodFormulaDisplay =', 'const InputWithIcon =', false, false);
  const sharedHelpersBlock = sliceBetween(lines, 'const InputWithIcon =', 'const AnglePictogram =', false, false);
  const lashingHelpersBlock = sliceBetween(lines, 'const AnglePictogram =', 'function AgeCalculator(', false, false);

  const ageBlock = sliceBetween(lines, 'function AgeCalculator(', 'function SpeedCalculator(', false, false);
  const speedBlock = sliceBetween(lines, 'function SpeedCalculator(', 'function WoodCalculator(', false, false);
  const weightBlock = sliceBetween(lines, 'function WoodCalculator(', 'function LashingCalculator(', false, true);
  const lashingBlock = sliceBetween(lines, 'function LashingCalculator(', 'const StaticCarDiagram =', true, false);

  const waffgStartMarker = hasEmbeddedWaffg ? 'const WAFFG_CATEGORIES = [' : 'const WAFFG_ITEMS = [';
  const kbPreWaffgBlock = sliceBetween(lines, 'const StaticCarDiagram =', waffgStartMarker, false, true);

  let compactWaffgBlock = '';
  let newWaffgFileContent = null;

  if (hasEmbeddedWaffg) {
    const waffgRawBlock = sliceBetween(lines, 'const WAFFG_CATEGORIES = [', 'const UNFALL_CATEGORIES = [', true, true);
    const itemsStartIdx = waffgRawBlock.indexOf('const WAFFG_ITEMS = [');
    const defsStartIdx = waffgRawBlock.indexOf('const WAFFG_DEFINITIONS = [');
    const svgStartIdx = waffgRawBlock.indexOf('const WaffgCategorySvg =');

    if (itemsStartIdx === -1 || defsStartIdx === -1 || svgStartIdx === -1) {
      throw new Error('WAFFG_ITEMS oder WAFFG_DEFINITIONS wurden im WaffG-Block nicht gefunden.');
    }

    const { WAFFG_ITEMS, WAFFG_DEFINITIONS } = new Function(
      `${waffgRawBlock.slice(itemsStartIdx, defsStartIdx)}\n${waffgRawBlock.slice(defsStartIdx, svgStartIdx)}\nreturn { WAFFG_ITEMS, WAFFG_DEFINITIONS };`
    )();

    const compactWaffgItems = WAFFG_ITEMS.map(({ id, name, shortRef, badge, status, definition }) => ({
      id,
      name,
      shortRef,
      badge,
      status,
      definition
    }));
    const compactWaffgDefs = WAFFG_DEFINITIONS.map(({ groupTitle, items }) => ({
      groupTitle,
      items: items.map(({ nr, term, text }) => ({ nr, term, text }))
    }));

    compactWaffgBlock = [
      '// Kompakter Suchindex für die Startseiten-Schnellsuche (vollständiges WaffG lädt lazy aus ./WaffgSection.jsx)',
      `const WAFFG_ITEMS = ${JSON.stringify(compactWaffgItems)};`,
      `const WAFFG_DEFINITIONS = ${JSON.stringify(compactWaffgDefs)};`
    ].join('\n');

    const waffgSig =
      /function\s+WaffgKnowledgeSection\s*\(\s*\{\s*initialCategory\s*=\s*null\s*,\s*initialWeaponId\s*=\s*null\s*,\s*initialSearch\s*=\s*''\s*\}\s*=\s*\{\}\s*\)\s*\{/;
    if (!waffgSig.test(waffgRawBlock)) {
      throw new Error('Funktionskopf von WaffgKnowledgeSection nicht gefunden.');
    }
    const waffgBody = waffgRawBlock.replace(
      waffgSig,
      "export default function WaffgKnowledgeSection({ initialCategory = null, initialWeaponId = null, initialSearch = '', WaffgIcon } = {}) {"
    );
    newWaffgFileContent = `import React, { useState } from 'react';\n${buildLucideImport(waffgBody, lucideIcons)}\n\n${waffgBody}\n`;
  } else {
    compactWaffgBlock = sliceBetween(lines, 'const WAFFG_ITEMS = [', 'const UNFALL_CATEGORIES = [', true, true);
  }

  const kbMidBlock = sliceBetween(lines, 'const UNFALL_CATEGORIES = [', 'const KNOWLEDGE_TOPICS = [', true, true);
  const knowledgeTopicsBlock = sliceBetween(lines, 'const KNOWLEDGE_TOPICS = [', 'function KnowledgeBaseView(', true, false);
  let knowledgeBaseViewBlock = sliceBetween(lines, 'function KnowledgeBaseView(', 'function InfoView(', false, true);

  // Falls WaffgKnowledgeSection in KnowledgeBaseView noch nicht auf LazyWaffgSection umgestellt war
  const oldWaffgCallRegex =
    /<WaffgKnowledgeSection\s+initialCategory=\{initialWaffgCat\}\s+initialWeaponId=\{initialWaffgWeaponId\}\s+initialSearch=\{initialWaffgSearch\}\s*\/>/;
  if (oldWaffgCallRegex.test(knowledgeBaseViewBlock)) {
    knowledgeBaseViewBlock = knowledgeBaseViewBlock.replace(
      oldWaffgCallRegex,
      `<Suspense fallback={<LazyModuleLoader label="Waffengesetz wird geladen..." color="text-red-600" />}>
                    <LazyWaffgSection
                        initialCategory={initialWaffgCat}
                        initialWeaponId={initialWaffgWeaponId}
                        initialSearch={initialWaffgSearch}
                        WaffgIcon={WaffgIcon}
                    />
                </Suspense>`
    );
  }

  const infoAndDonateBlock = sliceBetween(lines, 'function InfoView(', 'const FEV_CLASSES = [', true, true);
  const fevDataBlock = sliceBetween(lines, 'const FEV_CLASSES = [', 'function DriverLicenseModule(', true, false);

  const afterLicenseMarker = hasEmbeddedStay
    ? 'const EU_VISA_COUNTRIES = ['
    : hasStayPlaceholder
    ? 'StayCalculator wurde für Lazy Loading'
    : 'const HomeView = (';
  const driverLicenseBlock = sliceBetween(lines, 'function DriverLicenseModule(', afterLicenseMarker, false, true);

  let newStayFileContent = null;
  if (hasEmbeddedStay) {
    const stayRawBlock = sliceBetween(lines, 'const EU_VISA_COUNTRIES = [', 'const HomeView = (', true, true);
    const staySig = /function\s+StayCalculator\s*\(\s*\{\s*onBack\s*\}\s*\)\s*\{/;
    if (!staySig.test(stayRawBlock)) {
      throw new Error('Funktionskopf von StayCalculator nicht gefunden.');
    }
    const stayBody = stayRawBlock
      .replace(
        staySig,
        "export default function StayCalculator({ onBack, dateTime = '', HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter }) {"
      )
      .replace(/const\s+dateTime\s*=\s*useDateTime\(\)\s*;/, '// dateTime wird direkt als Prop übergeben');
    newStayFileContent = `import React, { useState } from 'react';\n${buildLucideImport(stayBody, lucideIcons)}\n\n${stayBody}\n`;
  }

  const homeViewBlock = sliceBetween(lines, 'const HomeView = (', 'function BkatModule(', true, false);
  const bkatModuleBlock = sliceBetween(lines, 'function BkatModule(', 'function TbnrAuszugExporterModal(', false, true);
  let exporterAndAppBlock = sliceBetween(lines, 'function TbnrAuszugExporterModal(', null, true, false);

  // ==========================================================================
  // 2. ZUSAMMENBAU ALLER MODULE (SCHREIBFERTIGE INHALTE)
  // ==========================================================================

  // 2a. src/shared.jsx (Gemeinsame Bausteine, Kontexte, BKat-Loader & Icons)
  const sharedBody = [
    bkatLoaderBlock,
    themeAndPrintStylesBlock,
    lashingStrapIconBlock,
    constructionConeIconBlock,
    spiritLevelIconBlock,
    topicIconsBlock,
    headerAndFooterBlock,
    formulaFractionBlock,
    calculationToggleBlock,
    sharedHelpersBlock,
    `const LazyModuleLoader = ({ label = 'Modul wird geladen...', color = 'text-indigo-600' }) => (
  <div className="max-w-md mx-auto p-6">
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center flex flex-col items-center gap-3">
      <RotateCw className={\`w-7 h-7 animate-spin \${color}\`} />
      <div className="text-sm font-bold text-slate-700">{label}</div>
    </div>
  </div>
);`,
    knowledgeTopicsBlock,
    fevDataBlock
  ].join('\n\n');

  const sharedFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(sharedBody, lucideIcons)}

${sharedBody}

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
`;

  // 2b. src/pdfExport.jsx (PDF-Generator & PrintButton – lädt nicht auf Home!)
  const pdfBody = `${pdfGeneratorBlock}\n\n${printButtonBlock}`;
  const pdfFileContent = `import React, { useState } from 'react';
${buildLucideImport(pdfBody, lucideIcons)}
import { isTatbestaendeAuszugLoaded, loadTatbestaendeAuszug } from './shared.jsx';

${pdfBody}

export { PrintButton };
`;

  // 2c. src/AgeCalculator.jsx
  const ageBody = ageBlock.replace(/function\s+AgeCalculator\s*\(/, 'export default function AgeCalculator(');
  const ageFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(ageBody, lucideIcons)}
import {
  useDateTime, HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter
} from './shared.jsx';

${ageBody}
`;

  // 2d. src/SpeedCalculator.jsx
  const speedBody = [
    speedIconsBlock,
    trafficSignBlock,
    speedBlock.replace(/function\s+SpeedCalculator\s*\(/, 'export default function SpeedCalculator(')
  ].join('\n\n');
  const speedFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(speedBody, lucideIcons)}
import {
  useDateTime, useTatbestaende, lookupTbnr, isTatbestaendeAuszugLoaded,
  loadTatbestaendeAuszug, HeaderLogo, HeaderBackButton, InputWithIcon, AppVersionFooter
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

${speedBody}
`;

  // 2e. src/WeightModule.jsx (Überladung + Holzgewicht)
  const weightBody = [
    weightIconsBlock,
    weightFormulasBlock,
    weightBlock.replace(/function\s+WeightModule\s*\(/, 'export default function WeightModule(')
  ].join('\n\n');
  const weightFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(weightBody, lucideIcons)}
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  InputWithIcon, AppVersionFooter, FormulaFraction, CalculationToggle
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

${weightBody}
`;

  // 2f. src/LashingCalculator.jsx (Niederzurren, Diagonalzurren & PKW-Transporter)
  const lashingBody = [
    diagonalLashingIconBlock,
    lashingVehicleSvgsBlock,
    lashingDetailTableBlock,
    lashingFormulaDisplayBlock,
    lashingHelpersBlock,
    lashingBlock.replace(/function\s+LashingCalculator\s*\(/, 'export default function LashingCalculator(')
  ].join('\n\n');
  const lashingFileContent = `import React, { useState, useEffect, useRef } from 'react';
${buildLucideImport(lashingBody, lucideIcons)}
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  InputWithIcon, AppVersionFooter, FormulaFraction, CalculationToggle,
  BkatRow, LashingStrapIcon, SpiritLevelIcon
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

${lashingBody}
`;

  // 2g. src/KnowledgeBaseView.jsx (Komplette Wissensdatenbank inkl. Lazy-WaffG)
  const kbBody = [
    kbSignsBlock,
    kbPreWaffgBlock,
    kbMidBlock,
    knowledgeBaseViewBlock.replace(/function\s+KnowledgeBaseView\s*\(/, 'export default function KnowledgeBaseView(')
  ].join('\n\n');
  const kbFileContent = `import React, { useState, useEffect, Suspense, lazy } from 'react';
${buildLucideImport(kbBody, lucideIcons)}
import {
  useDateTime, useTatbestaende, lookupTbnr, HeaderLogo, HeaderBackButton,
  AppVersionFooter, FormulaFraction, CalculationToggle, BkatRow, BkatInlineBox,
  LazyModuleLoader, KNOWLEDGE_TOPICS, LashingStrapIcon, SpiritLevelIcon,
  BtmIcon, EscooterIcon, AlkDrogenDriveIcon, HuPlaketteIcon, JugendschutzIcon,
  CannabisLeafIcon, SeatBeltHelmetIcon, LicensePlateIcon, CarTransporterIcon,
  TireIcon, TaxiIcon, WaffgIcon, AccidentIcon, NoSmokingIcon, ConfiscationIcon,
  BloodSampleIcon, LasiKnowledgeIcon, EbikeIcon, SozialIcon, Adr1000Icon
} from './shared.jsx';
import { PrintButton } from './pdfExport.jsx';

const LazyWaffgSection = lazy(() => import('./WaffgSection.jsx'));

${kbBody}
`;

  // 2h. src/DriverLicenseModule.jsx (Führerschein)
  const licenseBody = driverLicenseBlock.replace(
    /function\s+DriverLicenseModule\s*\(/,
    'export default function DriverLicenseModule('
  );
  const licenseFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(licenseBody, lucideIcons)}
import {
  useDateTime, HeaderLogo, HeaderBackButton, AppVersionFooter,
  FEV_CLASSES, FEV_KEYS, matchesFevKey
} from './shared.jsx';

${licenseBody}
`;

  // 2i. src/BkatModule.jsx (Bußgeldkatalog)
  const bkatBody = bkatModuleBlock.replace(/function\s+BkatModule\s*\(/, 'export default function BkatModule(');
  const bkatFileContent = `import React, { useState, useEffect } from 'react';
${buildLucideImport(bkatBody, lucideIcons)}
import {
  useDateTime, useTatbestaende, HeaderLogo, HeaderBackButton, AppVersionFooter
} from './shared.jsx';

${bkatBody}
`;

  // ==========================================================================
  // 3. SCHLANKE SRC/APP.JSX MIT REACT.LAZY FÜR ALLE 8 HOME-SCREEN-MODULE BAUEN
  // ==========================================================================

  // State in App() auf generisches openedTabs-Tracking umstellen (ersetzt auch ggf. altes hasOpenedStay)
  const activeTabWithStayRegex =
    /const\s+\[activeTab,\s*setActiveTab\]\s*=\s*useState\(['"]home['"]\);\s*(?:const\s+\[hasOpenedStay,\s*setHasOpenedStay\]\s*=\s*useState\(false\);\s*useEffect\(\(\)\s*=>\s*\{\s*if\s*\(activeTab\s*===\s*['"]stay['"]\)\s*setHasOpenedStay\(true\);\s*\},\s*\[activeTab\]\);)?/;

  if (!activeTabWithStayRegex.test(exporterAndAppBlock)) {
    throw new Error('activeTab-State in App() nicht gefunden.');
  }

  exporterAndAppBlock = exporterAndAppBlock.replace(
    activeTabWithStayRegex,
    `const [activeTab, setActiveTab] = useState('home');
  const [openedTabs, setOpenedTabs] = useState({});
  useEffect(() => {
    if (activeTab !== 'home') {
      setOpenedTabs((prev) => (prev[activeTab] ? prev : { ...prev, [activeTab]: true }));
    }
  }, [activeTab]);`
  );

  // Tab-Container in App() komplett auf On-Demand-Mounting + Suspense umstellen
  const tabsBlockRegex =
    /<div className=\{activeTab === 'home' \? 'h-full' : 'hidden'\}>[\s\S]*?<BkatModule\s+onBack=\{\(\)\s*=>\s*handleTabChange\('home'\)\}\s+deepLink=\{bkatDeepLink\}\s+isActive=\{activeTab === 'bkat'\}\s*\/>\s*<\/div>/;

  if (!tabsBlockRegex.test(exporterAndAppBlock)) {
    throw new Error('Tab-Container in App() konnte nicht eindeutig gefunden werden.');
  }

  exporterAndAppBlock = exporterAndAppBlock.replace(
    tabsBlockRegex,
    `<div className={activeTab === 'home' ? 'h-full' : 'hidden'}>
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
            </div>`
  );

  const appMainBody = [
    homeIconsBlock,
    compactWaffgBlock,
    infoAndDonateBlock,
    homeViewBlock,
    exporterAndAppBlock
  ].join('\n\n');

  const newAppFileContent = `import React, { useState, useEffect, Suspense, lazy } from 'react';
${buildLucideImport(appMainBody, lucideIcons)}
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

${appMainBody}
`;

  // ==========================================================================
  // 4. ALLE DATEIEN SCHREIBEN & ERGEBNIS-ÜBERSICHT AUSGEBEN
  // ==========================================================================
  const filesToWrite = [
    ['src/shared.jsx', sharedFileContent],
    ['src/pdfExport.jsx', pdfFileContent],
    ['src/AgeCalculator.jsx', ageFileContent],
    ['src/SpeedCalculator.jsx', speedFileContent],
    ['src/WeightModule.jsx', weightFileContent],
    ['src/LashingCalculator.jsx', lashingFileContent],
    ['src/KnowledgeBaseView.jsx', kbFileContent],
    ['src/DriverLicenseModule.jsx', licenseFileContent],
    ['src/BkatModule.jsx', bkatFileContent]
  ];

  if (newWaffgFileContent) filesToWrite.push(['src/WaffgSection.jsx', newWaffgFileContent]);
  if (newStayFileContent) filesToWrite.push(['src/StayCalculator.jsx', newStayFileContent]);

  filesToWrite.push([APP_PATH, newAppFileContent]);

  filesToWrite.forEach(([filePath, content]) => {
    fs.writeFileSync(filePath, content, 'utf8');
  });

  const newAppBytes = Buffer.byteLength(newAppFileContent, 'utf8');
  const sharedBytes = Buffer.byteLength(sharedFileContent, 'utf8');
  const startBundleBytes = newAppBytes + sharedBytes;
  const savedPct = ((1 - startBundleBytes / origBytes) * 100).toFixed(1);

  console.log('==============================================================');
  console.log('Alle 8 Home-Screen-Module erfolgreich ausgelagert!');
  console.log('--------------------------------------------------------------');
  console.log(
    `Start-Code vorher (src/App.jsx):     ${(origBytes / 1024).toFixed(1)} KB`
  );
  console.log(
    `Start-Code neu (App.jsx+shared.jsx): ${(startBundleBytes / 1024).toFixed(1)} KB (-${savedPct} %)`
  );
  console.log('--------------------------------------------------------------');
  filesToWrite.forEach(([filePath, content]) => {
    const kb = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1).padStart(6);
    console.log(`  ${filePath.padEnd(28)} ${kb} KB`);
  });
  if (!newStayFileContent) console.log('  src/StayCalculator.jsx       (bereits vorhanden – beibehalten)');
  if (!newWaffgFileContent) console.log('  src/WaffgSection.jsx         (bereits vorhanden – beibehalten)');
  console.log('==============================================================');
} catch (err) {
  console.error('Fehler beim Auslagern:', err.message);
  process.exit(1);
}