import React, { useState, useEffect, useRef } from 'react';
import { 
  Scale, AlertTriangle, CheckCircle, Info, Box, Truck, ShieldCheck, 
  ShieldAlert, Trees, Ruler, Clock, CheckSquare, Settings, ChevronRight, ChevronDown, ChevronUp, ChevronLeft,
  Droplets, Weight, Gavel, User, Briefcase, FileText, X, Edit3, 
  Calculator, Smartphone, RotateCw, Lock, MapPin, Gauge, Car, Zap, Wand2,
  Copyright, Caravan, Calendar, UserPlus, Eye, EyeOff, Globe, Server, Cookie, UserCheck, Printer,
  List, Heart, Coffee, BookOpen, AlertCircle, Syringe, Fingerprint, Scale as ScaleLaw, Key, Download,
  Menu, Sun, Moon, Home, Search, Shield, Users, CreditCard, CircleDashed, Baby, Bike, CigaretteOff
} from 'lucide-react';

// ============================================================================
// SCHRITT FÜR VS CODE / VERCEL:
// Lösche in VS Code einfach die zwei Schrägstriche (//) vor der nächsten Zeile:
import tatbestaendeData from './Tatbestaende.json';
//const tatbestaendeData = [];
// ============================================================================

// --- THEME CONTEXT & STYLES ---
const ThemeContext = React.createContext({ isDarkMode: false, toggleDarkMode: () => {} });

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

// --- DIREKTER A4-VEKTOR-PDF-GENERATOR (FÜR iOS & ANDROID OHNE DRUCKVORSCHAU) ---
const JSPDF_CDN_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
];

let jsPdfLoadPromise = null;

// Prüft, ob jsPDF bereits synchron im Speicher verfügbar ist (wichtig für iOS Safari User-Gesture)
const getLoadedJsPdf = () => {
  if (typeof window === 'undefined') return null;
  if (window.jspdf && typeof window.jspdf.jsPDF === 'function') return window.jspdf.jsPDF;
  if (typeof window.jsPDF === 'function') return window.jsPDF;
  return null;
};

// Lädt jsPDF einmalig im Hintergrund vor, damit der Download-Klick auf iOS sofort synchron ausgelöst wird
const preloadJsPdf = () => {
  const existing = getLoadedJsPdf();
  if (existing) return Promise.resolve(existing);
  if (jsPdfLoadPromise) return jsPdfLoadPromise;

  jsPdfLoadPromise = new Promise((resolve, reject) => {
    const loadFromIndex = (idx) => {
      if (idx >= JSPDF_CDN_URLS.length) {
        jsPdfLoadPromise = null;
        reject(new Error('PDF-Bibliothek konnte nicht geladen werden. Bitte Internetverbindung prüfen.'));
        return;
      }
      const script = document.createElement('script');
      script.src = JSPDF_CDN_URLS[idx];
      script.async = true;
      script.onload = () => {
        const ctor = getLoadedJsPdf();
        if (ctor) resolve(ctor);
        else loadFromIndex(idx + 1);
      };
      script.onerror = () => {
        script.remove();
        loadFromIndex(idx + 1);
      };
      document.head.appendChild(script);
    };
    loadFromIndex(0);
  });

  return jsPdfLoadPromise;
};

// Wandelt Sonderzeichen außerhalb des PDF-Standardzeichensatzes (WinAnsi) sauber um
const sanitizePdfText = (rawText) => {
  if (!rawText) return '';
  return String(rawText)
    .replace(/\u00A0/g, ' ')
    .replace(/⚠️|⚠/g, 'ACHTUNG: ')
    .replace(/α/g, 'alpha')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/−/g, '-')
    .replace(/➔|→/g, '->')
    .replace(/˜/g, '~')
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(ch)))
    .replace(/\s+/g, ' ')
    .trim();
};

// Parst Hex- oder RGB-Farbangaben in [r, g, b]
const parseCssColor = (colorStr, fallback = [15, 23, 42]) => {
  if (!colorStr || colorStr === 'none' || colorStr === 'transparent') return null;
  const s = colorStr.trim().toLowerCase();
  if (s === 'white') return [255, 255, 255];
  if (s === 'black') return [0, 0, 0];
  if (s.startsWith('#')) {
    let hex = s.slice(1);
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }
  }
  const rgbMatch = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  return fallback;
};

// Erzeugt einen sauberen, betriebssystem- und iOS-sicheren PDF-Dateinamen
const buildPdfFilename = (titleText) => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}`;
  const cleanTitle = (titleText || 'Protokoll')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'Protokoll';
  return `${cleanTitle}_${stamp}.pdf`;
};

// Zeichnet SVG-Grafiken (z. B. PKW-Transporter) synchron und gestochen scharf als Vektorgrafik ins PDF
const renderSvgToJsPdf = (doc, svgEl, boxX, boxY, boxW, boxH, options = {}) => {
  const { label = '', variant = '' } = options;
  const headerH = label ? 7.5 : 0;

  const isSoll = variant === 'soll';
  const borderRgb = isSoll ? [16, 185, 129] : [148, 163, 184];
  const headerBgRgb = isSoll ? [236, 253, 245] : [241, 245, 249];
  const headerTextRgb = isSoll ? [6, 95, 70] : [30, 41, 59];

  // Weißer Kartenhintergrund
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(boxX, boxY, boxW, boxH, 2, 2, 'F');

  // Optionaler farbiger Kopfbalken für die Gegenüberstellung (Ist- vs. Soll-Zustand)
  if (label) {
    doc.setFillColor(...headerBgRgb);
    doc.roundedRect(boxX, boxY, boxW, headerH, 2, 2, 'F');
    doc.rect(boxX, boxY + headerH - 2, boxW, 2, 'F');

    doc.setDrawColor(...borderRgb);
    doc.setLineWidth(0.25);
    doc.line(boxX, boxY + headerH, boxX + boxW, boxY + headerH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...headerTextRgb);
    doc.text(sanitizePdfText(label).toUpperCase(), boxX + boxW / 2, boxY + 5.1, { align: 'center' });
  }

  // Rahmen sauber über Karte & Kopfbalken zeichnen
  doc.setDrawColor(...borderRgb);
  doc.setLineWidth(0.35);
  doc.roundedRect(boxX, boxY, boxW, boxH, 2, 2, 'S');

  const innerPadX = 3;
  const innerPadY = 2.5;
  const svgAreaX = boxX + innerPadX;
  const svgAreaY = boxY + headerH + innerPadY;
  const svgAreaW = Math.max(10, boxW - innerPadX * 2);
  const svgAreaH = Math.max(10, boxH - headerH - innerPadY * 2);

  const vbAttr = svgEl.getAttribute('viewBox') || '0 0 130 200';
  const vbParts = vbAttr.trim().split(/[\s,]+/).map(Number);
  const vbX = vbParts[0] || 0;
  const vbY = vbParts[1] || 0;
  const vbW = vbParts[2] || 130;
  const vbH = vbParts[3] || 200;

  const scale = Math.min(svgAreaW / vbW, svgAreaH / vbH);
  const drawW = vbW * scale;
  const drawH = vbH * scale;
  const baseX = svgAreaX + (svgAreaW - drawW) / 2;
  const baseY = svgAreaY + (svgAreaH - drawH) / 2;

  const sx = (x) => baseX + (x - vbX) * scale;
  const sy = (y) => baseY + (y - vbY) * scale;

  const walkSvgNode = (node, ox, oy) => {
    if (!node || node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();

    let tx = ox;
    let ty = oy;
    const transformAttr = node.getAttribute('transform');
    if (transformAttr) {
      const m = transformAttr.match(/translate\(\s*([-\d.]+)(?:[\s,]+([-\d.]+))?\s*\)/);
      if (m) {
        tx += parseFloat(m[1]) || 0;
        ty += parseFloat(m[2]) || 0;
      }
    }

    if (tag === 'g' || tag === 'svg') {
      Array.from(node.children).forEach((child) => walkSvgNode(child, tx, ty));
      return;
    }

    const fillAttr = node.getAttribute('fill');
    const strokeAttr = node.getAttribute('stroke');
    const strokeWidthAttr = parseFloat(node.getAttribute('stroke-width') || '1');
    const dashAttr = node.getAttribute('stroke-dasharray');

    // Gelbe Radkeile (#fde047) im PDF etwas satter zeichnen, damit sie auf weißem Papier gut sichtbar sind
    const normalizedStroke = strokeAttr && strokeAttr.toLowerCase() === '#fde047' ? '#eab308' : strokeAttr;
    const fillRgb = parseCssColor(fillAttr, null);
    const strokeRgb = parseCssColor(normalizedStroke, null);

    if (dashAttr && typeof doc.setLineDashPattern === 'function') {
      doc.setLineDashPattern([1, 1], 0);
    }

    if (tag === 'rect') {
      const x = (parseFloat(node.getAttribute('x')) || 0) + tx;
      const y = (parseFloat(node.getAttribute('y')) || 0) + ty;
      const w = parseFloat(node.getAttribute('width')) || 0;
      const h = parseFloat(node.getAttribute('height')) || 0;
      const rx = parseFloat(node.getAttribute('rx')) || 0;

      let style = '';
      if (fillRgb) {
        doc.setFillColor(...fillRgb);
        style += 'F';
      }
      if (strokeRgb) {
        doc.setDrawColor(...strokeRgb);
        doc.setLineWidth(Math.max(0.18, strokeWidthAttr * scale));
        style += 'D';
      }
      if (style) {
        if (rx > 0) {
          doc.roundedRect(sx(x), sy(y), w * scale, h * scale, rx * scale, rx * scale, style);
        } else {
          doc.rect(sx(x), sy(y), w * scale, h * scale, style);
        }
      }
    } else if (tag === 'line') {
      const x1 = (parseFloat(node.getAttribute('x1')) || 0) + tx;
      const y1 = (parseFloat(node.getAttribute('y1')) || 0) + ty;
      const x2 = (parseFloat(node.getAttribute('x2')) || 0) + tx;
      const y2 = (parseFloat(node.getAttribute('y2')) || 0) + ty;
      if (strokeRgb) {
        doc.setDrawColor(...strokeRgb);
        doc.setLineWidth(Math.max(0.22, strokeWidthAttr * scale));
        doc.line(sx(x1), sy(y1), sx(x2), sy(y2));
      }
    } else if (tag === 'path') {
      const d = node.getAttribute('d') || '';
      const tokens = d.match(/[MLHVZmlhvz]|-?\d*\.?\d+/g) || [];
      if (strokeRgb && tokens.length > 0) {
        doc.setDrawColor(...strokeRgb);
        doc.setLineWidth(Math.max(0.22, strokeWidthAttr * scale));
        let i = 0;
        let cmd = '';
        let cx = 0;
        let cy = 0;
        let startX = 0;
        let startY = 0;
        while (i < tokens.length) {
          if (/^[MLHVZmlhvz]$/.test(tokens[i])) {
            cmd = tokens[i++];
          }
          if (cmd === 'M' || cmd === 'm') {
            const nx = parseFloat(tokens[i++]);
            const ny = parseFloat(tokens[i++]);
            cx = cmd === 'm' ? cx + nx : nx;
            cy = cmd === 'm' ? cy + ny : ny;
            startX = cx;
            startY = cy;
            cmd = cmd === 'm' ? 'l' : 'L';
          } else if (cmd === 'L' || cmd === 'l') {
            const nx = parseFloat(tokens[i++]);
            const ny = parseFloat(tokens[i++]);
            const ex = cmd === 'l' ? cx + nx : nx;
            const ey = cmd === 'l' ? cy + ny : ny;
            doc.line(sx(cx + tx), sy(cy + ty), sx(ex + tx), sy(ey + ty));
            cx = ex;
            cy = ey;
          } else if (cmd === 'Z' || cmd === 'z') {
            doc.line(sx(cx + tx), sy(cy + ty), sx(startX + tx), sy(startY + ty));
            cx = startX;
            cy = startY;
          } else {
            i++;
          }
        }
      }
    } else if (tag === 'text') {
      const x = (parseFloat(node.getAttribute('x')) || 0) + tx;
      const y = (parseFloat(node.getAttribute('y')) || 0) + ty;
      const fontSizeAttr = parseFloat(node.getAttribute('font-size') || '8');
      const isBold = (node.getAttribute('font-weight') || '').includes('bold');
      const isUpper = (node.getAttribute('class') || '').includes('uppercase');
      const anchor = node.getAttribute('text-anchor') || 'start';
      const txtColor = parseCssColor(fillAttr, [51, 65, 85]);
      let txt = sanitizePdfText(node.textContent);
      if (isUpper) txt = txt.toUpperCase();

      if (txt) {
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(Math.max(5.5, fontSizeAttr * scale * 2.65));
        doc.setTextColor(...(txtColor || [51, 65, 85]));
        const align = anchor === 'middle' ? 'center' : anchor === 'end' ? 'right' : 'left';
        doc.text(txt, sx(x), sy(y), { align });
      }
    }

    if (dashAttr && typeof doc.setLineDashPattern === 'function') {
      doc.setLineDashPattern([], 0);
    }
  };

  walkSvgNode(svgEl, 0, 0);
};

// Löst den reinen Datei-Download auf iOS (Safari/Chrome) und Android (Chrome/Firefox) ohne Vorschau aus
const triggerPdfBlobDownload = (doc, filename) => {
  const pdfArrayBuffer = doc.output('arraybuffer');
  const blob = new Blob([pdfArrayBuffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // URL erst verzögert freigeben, damit iOS nach Bestätigung des nativen "Laden"-Dialogs sicher darauf zugreifen kann
  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60000);
};

// Erstellt aus dem jeweiligen .print-container ein sauberes mehrseitiges A4-Vektor-PDF
const generateProtocolPdf = (JsPDFCtor, containerEl) => {
  const doc = new JsPDFCtor({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const marginTop = 14;
  const maxY = pageHeight - 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const titleEl = containerEl.querySelector('h1.print-title');
  const titleText = sanitizePdfText(titleEl ? titleEl.textContent : 'Protokoll');
  const metaEl = containerEl.querySelector('.print-meta');
  const footerMetaText = sanitizePdfText(metaEl ? metaEl.textContent : '');

  const ensureSpace = (neededMm) => {
    if (y + neededMm > maxY) {
      doc.addPage();
      y = marginTop;
      return true;
    }
    return false;
  };

  // Zeichnet den Dokumentkopf
  const drawDocumentHeader = (mainTitle, subtitleLine, rightMetaLine) => {
    ensureSpace(18);
    if (subtitleLine) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(subtitleLine.toUpperCase(), marginX, y);
      y += 4.5;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14.5);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(mainTitle.toUpperCase(), rightMetaLine ? contentWidth - 48 : contentWidth);
    doc.text(titleLines, marginX, y);

    if (rightMetaLine) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(rightMetaLine, marginX + contentWidth, y, { align: 'right' });
    }

    y += titleLines.length * 5.8;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.65);
    doc.line(marginX, y, marginX + contentWidth, y);
    y += 4.5;
  };

  // Zeichnet eine Abschnittsüberschrift (h2.print-section)
  const drawSectionHeading = (text) => {
    const clean = sanitizePdfText(text).toUpperCase();
    if (!clean) return;
    ensureSpace(16);
    y += 2;
    const h = 7.2;
    doc.setFillColor(241, 245, 249);
    doc.rect(marginX, y, contentWidth, h, 'F');
    doc.setFillColor(51, 65, 85);
    doc.rect(marginX, y, 1.4, h, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(clean, marginX + 4, y + 4.9);
    y += h + 3;
  };

  // Zeichnet die PKW-Legende mit echten farbigen Symbolen
  const drawPkwLegend = (startX, availW) => {
    ensureSpace(12);
    const items = [
      { label: 'Radkeil', type: 'chock' },
      { label: 'Autotransportgurt', type: 'strap' },
      { label: 'Mulde / Brille', type: 'mulde' },
      { label: 'Rad', type: 'wheel' }
    ];
    const colW = availW / items.length;
    items.forEach((item, idx) => {
      const ix = startX + idx * colW;
      const cy = y + 3.5;
      if (item.type === 'chock') {
        doc.setFillColor(234, 179, 8);
        doc.setDrawColor(202, 138, 4);
        doc.setLineWidth(0.2);
        doc.rect(ix, cy - 0.8, 6, 1.6, 'FD');
      } else if (item.type === 'strap') {
        doc.setFillColor(59, 130, 246);
        doc.setDrawColor(29, 78, 216);
        doc.setLineWidth(0.2);
        doc.rect(ix, cy - 0.8, 6, 1.6, 'FD');
      } else if (item.type === 'mulde') {
        doc.setDrawColor(148, 163, 184);
        doc.setLineWidth(0.55);
        doc.line(ix, cy - 1.5, ix, cy + 1.5);
        doc.line(ix, cy + 1.5, ix + 6, cy + 1.5);
        doc.line(ix + 6, cy + 1.5, ix + 6, cy - 1.5);
      } else if (item.type === 'wheel') {
        doc.setFillColor(15, 23, 42);
        doc.roundedRect(ix + 1.5, cy - 2.3, 2.8, 4.6, 0.5, 0.5, 'F');
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(item.label, ix + 8, cy + 1.1);
    });
    y += 8;
  };

  // Zeichnet eine strukturierte Tabelle (mit colSpan, Umbruch & wiederholter Kopfzeile)
  const drawTable = (tableEl, xOffset = marginX, availWidth = contentWidth) => {
    const theadRows = Array.from(tableEl.querySelectorAll(':scope > thead > tr'));
    const tbodyRows = Array.from(tableEl.querySelectorAll(':scope > tbody > tr'));
    const allRows = [...theadRows, ...tbodyRows];
    if (allRows.length === 0) return;

    // Prüfen, ob es sich um die farbige PKW-Legendentabelle handelt
    const firstRowCells = Array.from(allRows[0].children);
    const isLegendTable = firstRowCells.some((c) => c.querySelector('div') && !sanitizePdfText(c.textContent));
    if (isLegendTable) {
      drawPkwLegend(xOffset, availWidth);
      return;
    }

    let numCols = 1;
    allRows.forEach((tr) => {
      let spanSum = 0;
      Array.from(tr.children).forEach((cell) => {
        spanSum += parseInt(cell.getAttribute('colspan') || '1', 10);
      });
      if (spanSum > numCols) numCols = spanSum;
    });

    // Intelligente Spaltenbreitenverteilung
    let colWidths = [];
    if (numCols === 2) {
      colWidths = [availWidth * 0.40, availWidth * 0.60];
    } else if (numCols === 4 && theadRows.length === 0) {
      colWidths = [availWidth * 0.27, availWidth * 0.23, availWidth * 0.27, availWidth * 0.23];
    } else {
      colWidths = Array(numCols).fill(availWidth / numCols);
    }

    const renderRow = (tr, isHeaderRow) => {
      const cells = Array.from(tr.children);
      let colCursor = 0;
      const preparedCells = cells.map((cell) => {
        const span = parseInt(cell.getAttribute('colspan') || '1', 10);
        let w = 0;
        for (let k = 0; k < span; k++) {
          w += colWidths[colCursor + k] || (availWidth / numCols);
        }
        const cellX = xOffset + colWidths.slice(0, colCursor).reduce((a, b) => a + b, 0);
        colCursor += span;

        const isTh = cell.tagName.toLowerCase() === 'th';
        const isWarning = cell.classList.contains('print-warning') || Boolean(cell.querySelector('.print-warning'));
        const inlineStyle = (cell.getAttribute('style') || '').toLowerCase();
        const isGreen = inlineStyle.includes('#16a34a') || inlineStyle.includes('22, 163, 74');
        const isBold = isHeaderRow || isTh || isWarning || isGreen || Boolean(cell.querySelector('strong'));
        const isCenter = inlineStyle.includes('text-align: center') || inlineStyle.includes('text-align:center');
        const text = sanitizePdfText(cell.textContent);

        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(8.2);
        const lines = text ? doc.splitTextToSize(text, Math.max(10, w - 3.6)) : [''];

        return { cellX, w, isTh, isHeaderRow, isWarning, isGreen, isBold, isCenter, lines };
      });

      const maxLines = Math.max(1, ...preparedCells.map((c) => c.lines.length));
      const rowH = Math.max(6.8, maxLines * 3.9 + 3.0);

      const addedPage = ensureSpace(rowH);
      if (addedPage && !isHeaderRow && theadRows.length > 0) {
        theadRows.forEach((hr) => renderRow(hr, true));
      }

      preparedCells.forEach((c) => {
        if (c.isHeaderRow || c.isTh) {
          doc.setFillColor(241, 245, 249);
        } else {
          doc.setFillColor(255, 255, 255);
        }
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.22);
        doc.rect(c.cellX, y, c.w, rowH, 'FD');

        doc.setFont('helvetica', c.isBold ? 'bold' : 'normal');
        doc.setFontSize(8.2);
        if (c.isWarning) {
          doc.setTextColor(220, 38, 38);
        } else if (c.isGreen) {
          doc.setTextColor(22, 163, 74);
        } else if (c.isHeaderRow || c.isTh) {
          doc.setTextColor(15, 23, 42);
        } else {
          doc.setTextColor(30, 41, 59);
        }

        const textX = c.isCenter ? c.cellX + c.w / 2 : c.cellX + 1.8;
        const textAlign = c.isCenter ? 'center' : 'left';
        c.lines.forEach((line, lineIdx) => {
          doc.text(line, textX, y + 4.3 + lineIdx * 3.9, { align: textAlign });
        });
      });

      y += rowH;
    };

    theadRows.forEach((tr) => renderRow(tr, true));
    tbodyRows.forEach((tr) => renderRow(tr, false));
    y += 3.5;
  };

  // Zeichnet den eingerückten Rechenweg innerhalb einer Ergebniskarte (z. B. Überladungsrechner)
  const drawFormulaSubBlock = (blockEl, innerX, innerW) => {
    const styleStr = (blockEl.getAttribute('style') || '').toLowerCase();
    const isRed = styleStr.includes('#dc2626') || styleStr.includes('220, 38, 38');
    const isGreen = styleStr.includes('#16a34a') || styleStr.includes('22, 163, 74');
    const accentRgb = isRed ? [220, 38, 38] : isGreen ? [22, 163, 74] : [100, 116, 139];

    const startPage = doc.getNumberOfPages();
    const startY = y;
    const textX = innerX + 3.5;
    const valRightX = innerX + innerW - 2;

    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    doc.text('Rechenweg:', textX, y + 3.5);
    y += 5;

    const rows = Array.from(blockEl.querySelectorAll('table tr'));
    rows.forEach((tr) => {
      const cells = Array.from(tr.children);
      if (cells.length === 0) return;
      const leftTxt = sanitizePdfText(cells[0]?.textContent);
      const rightTxt = sanitizePdfText(cells[1]?.textContent);
      const cellStyle = (cells[0]?.getAttribute('style') || '').toLowerCase();
      const isBold = cellStyle.includes('bold') || leftTxt.startsWith('=');
      const hasBottomBorder = cellStyle.includes('border-bottom');

      ensureSpace(4.8);
      doc.setFont('courier', isBold ? 'bold' : 'normal');
      doc.setFontSize(8);
      if (isBold && cellStyle.includes('#dc2626')) {
        doc.setTextColor(220, 38, 38);
      } else if (isBold && cellStyle.includes('#16a34a')) {
        doc.setTextColor(22, 163, 74);
      } else {
        doc.setTextColor(30, 41, 59);
      }

      if (leftTxt) doc.text(leftTxt, textX, y + 3.2);
      if (rightTxt) doc.text(rightTxt, valRightX, y + 3.2, { align: 'right' });
      y += 4.2;

      if (hasBottomBorder) {
        doc.setDrawColor(148, 163, 184);
        doc.setLineWidth(0.2);
        doc.line(textX, y - 0.5, valRightX, y - 0.5);
        y += 0.8;
      }
    });

    // Eventuelle prozentuale Formel unterhalb der Rechentabelle
    const extraDivs = Array.from(blockEl.children).filter((c) => c.tagName.toLowerCase() === 'div');
    extraDivs.forEach((div) => {
      const txt = sanitizePdfText(div.textContent);
      if (!txt) return;
      doc.setFont('courier', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(51, 65, 85);
      const lines = doc.splitTextToSize(txt, innerW - 5);
      ensureSpace(lines.length * 3.8 + 1.5);
      doc.text(lines, textX, y + 3.2);
      y += lines.length * 3.8 + 1.5;
    });

    if (doc.getNumberOfPages() === startPage) {
      doc.setFillColor(...accentRgb);
      doc.rect(innerX, startY, 1.1, Math.max(4, y - startY), 'F');
    }
    y += 2;
  };

  // Zeichnet eine gerahmte Ergebniskarte (.print-result-box)
  const drawResultBox = (boxEl) => {
    ensureSpace(24);
    const startPage = doc.getNumberOfPages();
    const startY = y;
    const innerX = marginX + 3.5;
    const innerW = contentWidth - 7;
    y += 3.5;

    const processBoxChild = (child) => {
      if (!child || child.nodeType !== 1) return;
      const tag = child.tagName.toLowerCase();

      if (child.classList.contains('print-result-header')) {
        const hdrTxt = sanitizePdfText(child.textContent);
        if (hdrTxt) {
          const hasWarn = Boolean(child.querySelector('.print-warning'));
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          doc.setTextColor(...(hasWarn ? [220, 38, 38] : [15, 23, 42]));
          const lines = doc.splitTextToSize(hdrTxt, innerW);
          ensureSpace(lines.length * 4.4 + 3);
          doc.text(lines, innerX, y + 3.4);
          y += lines.length * 4.4 + 1.2;
          doc.setDrawColor(226, 232, 240);
          doc.setLineWidth(0.25);
          doc.line(innerX, y, innerX + innerW, y);
          y += 2.2;
        }
        return;
      }

      if (tag === 'table') {
        drawTable(child, innerX, innerW);
        return;
      }

      // Verschachtelter Rechenweg (PrintFormulaDisplay)
      if (child.querySelector('table') && !child.querySelector('table.print-table')) {
        drawFormulaSubBlock(child, innerX, innerW);
        return;
      }

      // Gelbe Verdrehschutz-Hinweisbox
      const styleStr = (child.getAttribute('style') || '').toLowerCase();
      if (styleStr.includes('#fef3c7') || styleStr.includes('254, 243, 199')) {
        const txt = sanitizePdfText(child.textContent);
        if (txt) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.2);
          const lines = doc.splitTextToSize(txt, innerW - 6);
          const h = lines.length * 4 + 4;
          ensureSpace(h + 2);
          doc.setFillColor(254, 243, 199);
          doc.rect(innerX, y, innerW, h, 'F');
          doc.setFillColor(217, 119, 6);
          doc.rect(innerX, y, 1.3, h, 'F');
          doc.setTextColor(146, 64, 14);
          doc.text(lines, innerX + 3.5, y + 4.2);
          y += h + 2.5;
        }
        return;
      }

      // Falls der Container mehrere innere Zeilen-Divs hat (z. B. PrintFineDisplay)
      const directDivChildren = Array.from(child.children).filter((c) => c.tagName.toLowerCase() === 'div' || c.tagName.toLowerCase() === 'p');
      if (directDivChildren.length > 0 && !child.classList.contains('print-warning')) {
        directDivChildren.forEach((sub) => processBoxChild(sub));
        return;
      }

      const txt = sanitizePdfText(child.textContent);
      if (!txt) return;
      const isWarn = child.classList.contains('print-warning') || Boolean(child.querySelector('.print-warning'));
      const isBold = isWarn || Boolean(child.querySelector('strong') && child.children.length === 1);

      doc.setFont('helvetica', isBold ? 'bold' : 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...(isWarn ? [220, 38, 38] : [30, 41, 59]));
      const lines = doc.splitTextToSize(txt, innerW);
      ensureSpace(lines.length * 4.2 + 2);
      doc.text(lines, innerX, y + 3.5);
      y += lines.length * 4.2 + 1.5;
    };

    Array.from(boxEl.children).forEach(processBoxChild);
    y += 1.5;

    // Außenrahmen der Ergebniskarte zeichnen
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.45);
    if (doc.getNumberOfPages() === startPage) {
      doc.roundedRect(marginX, startY, contentWidth, Math.max(10, y - startY), 1.8, 1.8, 'S');
    } else {
      doc.line(marginX, y, marginX + contentWidth, y);
    }
    y += 4.5;
  };

  // Zeichnet einen Berechnungsnachweis-Block (Niederzurren & Diagonalzurren)
  const drawProofCard = (cardEl) => {
    const linesToDraw = [];
    const collectLines = (node, forceMono = false) => {
      if (!node || node.nodeType !== 1) return;
      const cls = node.getAttribute('class') || '';
      const stl = (node.getAttribute('style') || '').toLowerCase();
      const isMono = forceMono || cls.includes('font-mono') || stl.includes('monospace');
      const blockChildren = Array.from(node.children).filter((c) => ['div', 'p', 'h3', 'h4'].includes(c.tagName.toLowerCase()));
      if (blockChildren.length > 0) {
        blockChildren.forEach((c) => collectLines(c, isMono));
      } else {
        const txt = sanitizePdfText(node.textContent);
        if (txt) {
          const isHeading = node.tagName.toLowerCase() === 'h3' || stl.includes('uppercase') || stl.includes('800');
          linesToDraw.push({ txt, isMono, isHeading });
        }
      }
    };
    collectLines(cardEl);
    if (linesToDraw.length === 0) return;

    ensureSpace(28);
    const startPage = doc.getNumberOfPages();
    const startY = y;
    const innerX = marginX + 3.5;
    const innerW = contentWidth - 7;
    y += 3.5;

    linesToDraw.forEach((entry, idx) => {
      doc.setFont(entry.isMono ? 'courier' : 'helvetica', entry.isHeading || idx === 0 ? 'bold' : 'normal');
      doc.setFontSize(entry.isHeading || idx === 0 ? 9 : entry.isMono ? 7.8 : 8.5);
      doc.setTextColor(...(entry.isHeading || idx === 0 ? [30, 41, 59] : [51, 65, 85]));
      const wrapped = doc.splitTextToSize(entry.txt, innerW);
      ensureSpace(wrapped.length * 4 + 2);
      doc.text(wrapped, innerX, y + 3);
      y += wrapped.length * 4 + (idx === 0 ? 2.5 : 1.3);
      if (idx === 0) {
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.25);
        doc.line(innerX, y - 1, innerX + innerW, y - 1);
      }
    });

    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    if (doc.getNumberOfPages() === startPage) {
      doc.roundedRect(marginX, startY, contentWidth, Math.max(10, y - startY), 1.8, 1.8, 'S');
    }
    y += 4;
  };

  // Berechnet die optimale Zeilenhöhe für nebeneinanderliegende SVG-Karten (Ist vs. Soll)
  const calcSvgRowHeight = (svgs, hasLabels) => {
    const gap = 6;
    const slotW = (contentWidth - gap * (svgs.length - 1)) / svgs.length;
    const targetSvgW = Math.min(slotW - 6, 62);
    const headerExtra = hasLabels ? 12.5 : 5;
    const desiredHeights = svgs.map((svg) => {
      const vb = (svg.getAttribute('viewBox') || '0 0 130 200').trim().split(/[\s,]+/).map(Number);
      const ratio = (vb[3] || 200) / (vb[2] || 130);
      return Math.min(215, Math.max(68, targetSvgW * ratio)) + headerExtra;
    });
    return Math.max(...desiredHeights);
  };

  // Zeichnet nebeneinanderliegende SVG-Grafiken (z. B. PKW-Transporter: Ist-Zustand links, Soll-Zustand rechts)
  const drawSvgRow = (svgs) => {
    if (!svgs || svgs.length === 0) return;
    const gap = 6;
    const slotW = (contentWidth - gap * (svgs.length - 1)) / svgs.length;
    const items = svgs.map((svg) => {
      const wrapper = svg.closest('[data-pdf-label]');
      return {
        svg,
        label: wrapper ? wrapper.getAttribute('data-pdf-label') || '' : '',
        variant: wrapper ? wrapper.getAttribute('data-pdf-variant') || '' : ''
      };
    });
    const hasLabels = items.some((item) => Boolean(item.label));
    const rowH = calcSvgRowHeight(svgs, hasLabels);
    ensureSpace(rowH + 4);

    items.forEach((item, idx) => {
      const x = marginX + idx * (slotW + gap);
      renderSvgToJsPdf(doc, item.svg, x, y, slotW, rowH, {
        label: item.label,
        variant: item.variant
      });
    });
    y += rowH + 5;
  };

  // Rekursiver DOM-Durchlauf durch den .print-container
  let headerAlreadyDrawn = false;
  const walkContainer = (parentEl) => {
    Array.from(parentEl.children).forEach((el) => {
      if (!el || el.nodeType !== 1) return;
      const tag = el.tagName.toLowerCase();

      if (tag === 'style' || tag === 'script') return;

      // 1. Direkter Dokumenttitel
      if (tag === 'h1' && el.classList.contains('print-title')) {
        if (!headerAlreadyDrawn) {
          drawDocumentHeader(sanitizePdfText(el.textContent), '', '');
          headerAlreadyDrawn = true;
        }
        return;
      }

      // 2. Zeitstempel unter dem Titel
      if (el.classList.contains('print-meta')) {
        const metaTxt = sanitizePdfText(el.textContent);
        if (metaTxt) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(71, 85, 105);
          doc.text(metaTxt, marginX, y);
          y += 5;
        }
        return;
      }

      // 3. Abschnittsüberschrift (bleibt bei direkter SVG-Zeile zusammen auf derselben Seite)
      if (tag === 'h2' && el.classList.contains('print-section')) {
        const nextEl = el.nextElementSibling;
        const nextSvgs = nextEl ? Array.from(nextEl.querySelectorAll('svg.print-safe')) : [];
        if (nextSvgs.length > 0) {
          const nextHasLabels = nextSvgs.some((s) => Boolean(s.closest('[data-pdf-label]')));
          const neededH = 14 + calcSvgRowHeight(nextSvgs, nextHasLabels);
          if (neededH <= maxY - marginTop) {
            ensureSpace(neededH);
          }
        }
        drawSectionHeading(el.textContent);
        return;
      }

      // 4. Tabelle
      if (tag === 'table') {
        drawTable(el);
        return;
      }

      // 5. Ergebniskarte
      if (el.classList.contains('print-result-box')) {
        drawResultBox(el);
        return;
      }

      // 6. Verschachtelter Flex-Kopf (z. B. Niederzurren-Protokoll)
      if (el.querySelector('h1.print-title')) {
        const h1 = el.querySelector('h1.print-title');
        const mainTitle = sanitizePdfText(h1 ? h1.textContent : titleText);
        const allTextParts = Array.from(el.querySelectorAll('div'))
          .filter((d) => d.children.length === 0 || (d.children.length === 1 && d.children[0].tagName === 'STRONG'))
          .map((d) => sanitizePdfText(d.textContent))
          .filter((t) => t && t !== mainTitle);
        const subtitle = allTextParts.find((t) => !t.toLowerCase().includes('datum')) || '';
        const rightMeta = allTextParts.find((t) => t.toLowerCase().includes('datum')) || '';
        drawDocumentHeader(mainTitle, subtitle, rightMeta);
        headerAlreadyDrawn = true;
        return;
      }

      // 7. Container mit Struktur-Kindern (z. B. Abschnitt 5 / 6 im Niederzurren-Protokoll)
      if (el.querySelector('h2.print-section, table.print-table, .print-result-box')) {
        walkContainer(el);
        return;
      }

      // 8. Container mit SVG-Diagrammen (PKW-Transporter: Ist-Zustand links, Soll-Zustand rechts)
      const svgs = Array.from(el.querySelectorAll('svg.print-safe'));
      if (svgs.length > 0) {
        drawSvgRow(svgs);
        return;
      }

      // 9. Sonstige Info- oder Berechnungsnachweis-Boxen
      if (sanitizePdfText(el.textContent)) {
        drawProofCard(el);
      }
    });
  };

  walkContainer(containerEl);

  // Einheitliche Fußzeile mit Seitenzahl auf jeder A4-Seite
  const totalPages = doc.getNumberOfPages();
  const stampLabel = footerMetaText || `Erstellt am: ${new Date().toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })} Uhr`;
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 13, marginX + contentWidth, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(stampLabel, marginX, pageHeight - 8.5);
    doc.text(`Seite ${p} von ${totalPages}`, marginX + contentWidth, pageHeight - 8.5, { align: 'right' });
  }

  const filename = buildPdfFilename(titleText);
  triggerPdfBlobDownload(doc, filename);
  return filename;
};

// Findet ausgehend vom geklickten Button den exakt zugehörigen versteckten Protokoll-Container
const findProtocolContainer = (triggerEl) => {
  let node = triggerEl;
  while (node && node !== document.body) {
    const found = node.querySelector(':scope > .print-container, .print-container');
    if (found) return found;
    node = node.parentElement;
  }
  return document.querySelector('.print-container');
};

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

const DiagonalLashingIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <path d="M2 2l4 4" />
    <path d="M22 2l-4 4" />
    <path d="M2 22l4-4" />
    <path d="M22 22l-4-4" />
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

// Startbildschirm-Icon für den Bußgeldkatalog (Richterhammer mit Euro-Plakette)
const BkatHomeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" className={className}>
    {/* Richterhammer */}
    <g transform="rotate(-40 11 11)">
      <rect x="7" y="5.5" width="8.5" height="5.2" rx="1.2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
      <line x1="6.4" y1="4.8" x2="6.4" y2="11.4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="16.1" y1="4.8" x2="16.1" y2="11.4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <rect x="10.1" y="10.7" width="2.3" height="11.5" rx="1.15" fill="currentColor" />
    </g>
    {/* Sockel */}
    <rect x="2.8" y="21.5" width="11.2" height="2.8" rx="1.4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" />
    {/* Euro-Bußgeld-Plakette */}
    <circle cx="21" cy="8.5" r="4.8" fill="currentColor" />
    <path d="M22.7 7.0 A2.1 2.1 0 1 0 22.7 10.0" stroke="#ffffff" strokeWidth="1.45" strokeLinecap="round" />
    <line x1="18.4" y1="7.9" x2="21.7" y2="7.9" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="18.4" y1="9.1" x2="21.3" y2="9.1" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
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

const SpiritLevelIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="8" width="20" height="8" rx="2" />
      <line x1="7" y1="8" x2="7" y2="16" />
      <line x1="17" y1="8" x2="17" y2="16" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
);

const TruckTrailerIcon = ({ className }) => (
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

const WoodTruckIcon = ({ className }) => (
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

const WoodTrainIcon = ({ className }) => (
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

const CarWithTrailerIcon = ({ className }) => (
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

const AutobahnIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 22 10 2" />
        <path d="M20 22 14 2" />
        <path d="M6 12h12" />
        <path d="M5 16h14" />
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

const Sign237 = ({ className }) => (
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

const Sign239 = ({ className }) => (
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

const Sign240 = ({ className }) => (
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

const Sign241 = ({ className }) => (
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

const Sign244_1 = ({ className }) => (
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

const Sign242_1 = ({ className }) => (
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

const Sign1010_66 = ({ className }) => (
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

const TrafficSign = ({ value, selected, onClick }) => {
    if (value === 'VB') {
        return (
            <button 
                onClick={onClick}
                title="Verkehrsberuhigter Bereich (intern 10 km/h)"
                className={`traffic-sign relative flex items-center justify-center w-12 h-12 rounded-lg bg-blue-600 border-2 border-white shadow-md transition-all duration-200 ${selected ? 'scale-110 ring-2 ring-blue-300 z-10' : 'scale-100 opacity-80 hover:opacity-100 hover:scale-105'}`}
            >
                <div className="relative w-full h-full">
                    <Home className="w-[18px] h-[18px] text-white absolute top-0.5 left-0.5" strokeWidth={2.5} />
                    <User className="w-3.5 h-3.5 text-white absolute top-1.5 right-1" strokeWidth={2.5} />
                    <Car className="w-[18px] h-[18px] text-white absolute bottom-1 right-0.5" strokeWidth={2.5} />
                    <div className="w-2.5 h-2.5 bg-white rounded-full absolute bottom-1.5 left-1.5 flex items-center justify-center">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                    </div>
                </div>
            </button>
        );
    }
    
    return (
        <button 
            onClick={onClick}
            className={`traffic-sign relative flex items-center justify-center w-12 h-12 rounded-full border-4 bg-white shadow-md transition-all duration-200 ${selected ? 'border-red-600 scale-110 ring-2 ring-red-200 z-10' : 'border-red-600/80 scale-100 opacity-70 hover:opacity-100 hover:scale-105'}`}
        >
            <span className="font-black text-slate-900 text-sm tracking-tighter">{value}</span>
        </button>
    );
};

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

const PrintButton = () => {
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'done' | 'error'
    const [errorText, setErrorText] = useState('');

    const handleDownload = async (e) => {
        const containerEl = findProtocolContainer(e.currentTarget);
        if (!containerEl) {
            setStatus('error');
            setErrorText('Protokolldaten konnten nicht gefunden werden.');
            return;
        }

        setErrorText('');

        try {
            // Synchroner Schnellpfad: Wenn jsPDF bereits vorgeladen ist, bleibt auf iOS Safari der User-Click erhalten
            const syncJsPdf = getLoadedJsPdf();
            if (syncJsPdf) {
                generateProtocolPdf(syncJsPdf, containerEl);
                setStatus('done');
                setTimeout(() => setStatus('idle'), 2500);
                return;
            }

            // Fallback: Falls jsPDF noch lädt, kurz warten und danach herunterladen
            setStatus('loading');
            const loadedJsPdf = await preloadJsPdf();
            generateProtocolPdf(loadedJsPdf, containerEl);
            setStatus('done');
            setTimeout(() => setStatus('idle'), 2500);
        } catch (err) {
            console.error('PDF-Export fehlgeschlagen:', err);
            setStatus('error');
            setErrorText(err?.message || 'PDF konnte nicht erstellt werden.');
        }
    };

    return (
        <div className="w-full mt-8 mb-4 no-print">
            <button
                type="button"
                onClick={handleDownload}
                disabled={status === 'loading'}
                className={`w-full py-3 rounded-xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] ${
                    status === 'done'
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-800 text-white hover:bg-slate-700'
                } ${status === 'loading' ? 'opacity-75 cursor-wait' : ''}`}
            >
                {status === 'loading' ? (
                    <>
                        <RotateCw className="w-5 h-5 animate-spin" />
                        PDF wird erstellt...
                    </>
                ) : status === 'done' ? (
                    <>
                        <CheckCircle className="w-5 h-5" />
                        PDF heruntergeladen
                    </>
                ) : (
                    <>
                        <Download className="w-5 h-5" />
                        Protokoll als PDF herunterladen
                    </>
                )}
            </button>
            {status === 'error' && errorText && (
                <div className="mt-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                </div>
            )}
        </div>
    );
};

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

const LashingDetailTable = ({ data }) => (
  <div className="mt-4 border-t border-slate-200 pt-3">
    <div className="mb-2 text-[10px] text-slate-400 font-bold uppercase tracking-wide">Detaillierte Berechnungswerte</div>
    <table className="w-full text-xs text-left">
      <thead>
        <tr className="text-slate-400 border-b border-slate-100">
          <th className="pb-1 font-bold">Richtung</th>
          <th className="pb-1 font-bold hidden sm:table-cell">Gleit-Reib. µ</th>
          <th className="pb-1 font-bold">Beschl. c</th>
          <th className="pb-1 font-bold hidden sm:table-cell">Winkel a</th>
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
                    denominator={<span>{factor} · µ · sin(a) · STF</span>} 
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

const WoodFormulaDisplay = ({ values }) => {
    if (!values) return null;
    const { totalVol, factor, solidVol, density, weight } = values;
    return (
    <CalculationToggle>
        <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2 mb-2 font-bold text-slate-500 uppercase text-[10px]"><Calculator className="w-3 h-3" /><span>Berechnungsformel (Holzgewicht)</span></div>
            <div className="grid grid-cols-1 gap-3">
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>1. Raummaß (Gesamt)</span><span>V1 + V2</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center text-emerald-800">Summe = <strong>{totalVol} m³</strong></div></div>
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>2. Festmeter</span><span>Raummaß · Faktor</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center text-emerald-800">{totalVol} m³ · {factor} = <strong>{solidVol} m³</strong></div></div>
                <div><div className="flex justify-between text-[10px] uppercase font-bold text-slate-400"><span>3. Gewicht</span><span>Festmeter · Dichte</span></div><div className="font-mono bg-white border border-slate-100 p-1.5 rounded mt-0.5 text-center font-bold text-emerald-700 text-sm">{solidVol} m³ · {density} kg/m³ ˜ {weight.toLocaleString()} kg</div></div>
            </div>
        </div>
    </CalculationToggle>
    );
};

const OverloadFormulaDisplay = ({ values, isTotal = false }) => {
    if (!values) return null;
    const { actual, tolerance, net, allowed, diff, percent } = values;
    return (
    <CalculationToggle>
        <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2 mb-2 font-bold text-slate-500 uppercase text-[10px]"><Calculator className="w-3 h-3" /><span>Berechnungsformel ({isTotal ? 'Gesamtzug' : 'Fahrzeug'})</span></div>
            <div className="space-y-3 font-mono text-[11px]">
                {isTotal ? (
                    <div><div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">1. Nettogewicht (Summe der Einzel-Nettos)</div><div className="pl-2 border-l-2 border-blue-200">Netto1 + Netto2 = {net.toLocaleString()} kg</div></div>
                ) : (
                    <div><div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">1. Nettogewicht (Vorwerfbar)</div><div className="pl-2 border-l-2 border-blue-200">{actual.toLocaleString()} - {tolerance} = {net.toLocaleString()} kg</div></div>
                )}
                <div><div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">2. Differenz zum zGM</div><div className="pl-2 border-l-2 border-blue-200">{net.toLocaleString()} - {allowed.toLocaleString()} = {diff.toLocaleString()} kg</div></div>
                <div><div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">3. Prozentuale Überladung</div><div className="pl-2 border-l-2 border-blue-200">({diff.toLocaleString()} / {allowed.toLocaleString()}) · 100 = {percent.toFixed(2)} %</div></div>
            </div>
        </div>
    </CalculationToggle>
    );
};

const InputWithIcon = ({ icon: Icon, label, value, onChange, placeholder, type="number", disabled=false, onBlur }) => (
  <div className="relative group">
    <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1 transition-colors group-focus-within:text-indigo-500">{label}</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors"><Icon className="h-5 w-5" /></div>
      <input type={type} inputMode={type === 'number' ? 'decimal' : 'text'} className={`block w-full pl-10 pr-3 py-2.5 text-base border rounded-xl transition-all shadow-sm ${disabled ? 'bg-slate-100 border-slate-200 text-slate-400' : 'bg-white border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700 font-medium'}`} placeholder={placeholder} value={value} onChange={onChange} onBlur={onBlur} disabled={disabled} />
    </div>
  </div>
);

// Einheitliches Design für BKat-Einträge & Tatbestände
const BkatRow = ({ title, fines }) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-b border-slate-200/60 last:border-0 gap-2">
        <span className="text-xs font-bold text-slate-700 leading-tight flex-1">{title}</span>
        <div className="flex flex-row flex-wrap gap-1.5 shrink-0">
            {fines.map((fine, idx) => (
                <div key={idx} className="flex flex-col bg-white border border-slate-200 text-slate-600 rounded shadow-sm overflow-hidden">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono px-2 py-1">
                        {fine.role && <span className="font-bold text-slate-400 uppercase">{fine.role}</span>}
                        <span>{fine.tbnr}</span>
                        <span>- <strong className={`${fine.cost === 'Straftat' ? 'text-purple-600' : 'text-red-600'}`}>{fine.cost}</strong></span>
                        {fine.points && fine.points !== '' && fine.points !== '-' && (
                            <span className="text-[9px] font-bold text-amber-500 uppercase ml-0.5">{fine.points}</span>
                        )}
                    </div>
                    {fine.note && (
                        <div className="bg-slate-50 px-2 py-1 text-[9px] text-slate-500 border-t border-slate-100 leading-tight max-w-[200px] whitespace-normal">
                            {fine.note}
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
);

const useDateTime = () => {
  const [dateTime, setDateTime] = useState('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr');
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);
  return dateTime;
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
        <text x="79" y="83" className="text-[8px] fill-indigo-600 font-bold">ß</text>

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
                            PKW {index + 1} {isExpanded ? '' : <span className="text-slate-400 font-medium ml-1">o {!isConfigComplete ? 'Eingaben unvollständig' : `${car.weightClass === '2000' ? '= 2t' : car.weightClass === '3000' ? '> 2-3t' : '> 3-4,5t'} o ${car.exactAngle != null ? (car.exactAngle > 0 ? '+' : '') + car.exactAngle + '°' : (car.angle === '25' ? '±25°' : car.angle === '10_25' ? '+10°/-25°' : '±10°')} o ${car.orientation === 'forward' ? 'Vorwärts' : 'Rückwärts'}`}</span>}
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

function AgeCalculator({ onBack }) {
    const [birthDate, setBirthDate] = useState('');
    const [ageInfo, setAgeInfo] = useState(null);
    const dateTime = useDateTime();

    useEffect(() => {
        if (!birthDate) { setAgeInfo(null); return; }
        const today = new Date();
        const birth = new Date(birthDate);
        if (isNaN(birth.getTime())) return;
        let years = today.getFullYear() - birth.getFullYear();
        let months = today.getMonth() - birth.getMonth();
        let days = today.getDate() - birth.getDate();
        if (days < 0) { months--; const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0); days += prevMonth.getDate(); }
        if (months < 0) { years--; months += 12; }
        setAgeInfo({ years, months, days, birthDate: birth });
    }, [birthDate]);

    return (
        <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
             <div className="bg-purple-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-purple-900/10 no-print">
                <div className="flex items-center gap-2 min-w-0">
                    {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Calendar className="w-5 h-5 shrink-0" /><span className="truncate">Altersrechner</span></h1>
                        <p className="text-purple-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
                    </div>
                </div>
                <HeaderLogo />
            </div>
            <div className="p-2 space-y-2 mt-4 no-print">
                 <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                     <div className="flex items-center gap-2 mb-2 text-purple-700"><UserPlus className="w-5 h-5" /><span className="text-sm font-black uppercase tracking-wide">Personendaten</span></div>
                     <InputWithIcon icon={Calendar} label="Geburtsdatum" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
                 </div>
                 {ageInfo && (
                     <div className="space-y-3">
                         <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-4 text-center text-white shadow-xl">
                             <p className="text-sm font-bold opacity-70 uppercase tracking-wider mb-1">Berechnetes Alter</p>
                             <div className="text-6xl font-black tracking-tighter">{ageInfo.years} <span className="text-2xl font-medium opacity-80">Jahre</span></div>
                         </div>
                         <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center text-sm font-mono text-slate-600">
                             <span>Detailgenau:</span>
                             <span className="font-bold text-purple-700">{ageInfo.years} Jahre, {ageInfo.months} Monate, {ageInfo.days} Tage</span>
                         </div>
                     </div>
                 )}
            </div>
            <AppVersionFooter />
        </div>
    );
}

function SpeedCalculator({ onBack }) {
    const [mode, setMode] = useState('laser'); 
    const [location, setLocation] = useState('autobahn'); // NEU: 'igo' (Innerorts), 'ago' (Außerorts) oder 'autobahn' (Autobahn)
    const [vehicleType, setVehicleType] = useState('pkw'); 
    const [allowedSpeed, setAllowedSpeed] = useState('');
    const [measuredSpeedRaw, setMeasuredSpeedRaw] = useState('');
    const [followDistance, setFollowDistance] = useState('');
    const [followGap, setFollowGap] = useState('');
    const [result, setResult] = useState(null);
    const dateTime = useDateTime();

    const getViolation = (exceedance, type, loc, allowedSpeedVal) => {
        if (exceedance <= 0) return null;

        if (loc === 'igo') {
            if (type === 'pkw_trailer') {
                if (exceedance <= 10) return { cost: '40 €', points: '-', ban: '-', id: '141224' };
                if (exceedance <= 15) return { cost: '60 €', points: '-', ban: '-', id: '141664' };
                if (exceedance <= 20) return { cost: '160 €', points: '1', ban: '-', id: '141665' };
                if (exceedance <= 25) return { cost: '175 €', points: '1', ban: '-', id: '141666' };
                if (exceedance <= 30) return { cost: '235 €', points: '2', ban: '1 M', id: '141667' };
                if (exceedance <= 40) return { cost: '340 €', points: '2', ban: '1 M', id: '141668' };
                if (exceedance <= 50) return { cost: '560 €', points: '2', ban: '2 M', id: '141669' };
                if (exceedance <= 60) return { cost: '700 €', points: '2', ban: '3 M', id: '141670' };
                return { cost: '800 €', points: '2', ban: '3 M', id: '141671' };
            }
            if (allowedSpeedVal === '10') { // Verkehrsberuhigter Bereich
                if (exceedance <= 10) return { cost: '30 €', points: '-', ban: '-', id: '142130' };
                if (exceedance <= 15) return { cost: '50 €', points: '-', ban: '-', id: '142131' };
                if (exceedance <= 20) return { cost: '70 €', points: '-', ban: '-', id: '142629' };
                if (exceedance <= 25) return { cost: '115 €', points: '1', ban: '-', id: '142630'};
                if (exceedance <= 30) return { cost: '180 €', points: '1', ban: '-', id: '142631'};
                if (exceedance <= 40) return { cost: '260 €', points: '2', ban: '1 M', id: '142632'};
                if (exceedance <= 50) return { cost: '400 €', points: '2', ban: '1 M', id: '142633'};
                if (exceedance <= 60) return { cost: '560 €', points: '2', ban: '2 M', id: '142634'};
                if (exceedance <= 70) return { cost: '700 €', points: '2', ban: '3 M', id: '142635'};
                return { cost: '800 €', points: '2', ban: '3 M', id: '142636', };
            }
            
            // Normal innerorts
            if (exceedance <= 10) return { cost: '30 €', points: '-', ban: '-', id: '141236' };
            if (exceedance <= 15) return { cost: '50 €', points: '-', ban: '-', id: '141237' };
            if (exceedance <= 20) return { cost: '70 €', points: '-', ban: '-', id: '141711' };
            if (exceedance <= 25) return { cost: '115 €', points: '1', ban: '-', id: '141712'};
            if (exceedance <= 30) return { cost: '180 €', points: '1', ban: '-', id: '141713'};
            if (exceedance <= 40) return { cost: '260 €', points: '2', ban: '1 M', id: '141714'};
            if (exceedance <= 50) return { cost: '400 €', points: '2', ban: '1 M', id: '141715'};
            if (exceedance <= 60) return { cost: '560 €', points: '2', ban: '2 M', id: '141716'};
            if (exceedance <= 70) return { cost: '700 €', points: '2', ban: '3 M', id: '141717'};
            return { cost: '800 €', points: '2', ban: '3 M', id: '141718'};
        }

        if (type === 'pkw_trailer') {
            if (loc === 'ago') {
                if (exceedance <= 10) return { cost: '30 €', points: '-', ban: '-', id: '141227' };
                if (exceedance <= 15) return { cost: '50 €', points: '-', ban: '-', id: '141228' };
                if (exceedance <= 20) return { cost: '140 €', points: '1', ban: '-', id: '141677' };
                if (exceedance <= 25) return { cost: '150 €', points: '1', ban: '-', id: '141678' };
                if (exceedance <= 30) return { cost: '175 €', points: '1', ban: '-', id: '141679' };
                if (exceedance <= 40) return { cost: '255 €', points: '2', ban: '1 M', id: '141680' };
                if (exceedance <= 50) return { cost: '480 €', points: '2', ban: '1 M', id: '141681' };
                if (exceedance <= 60) return { cost: '600 €', points: '2', ban: '2 M', id: '141682' };
                return { cost: '700 €', points: '2', ban: '3 M', id: '141683' };
            }
            if (loc === 'autobahn') {
                if (exceedance <= 10) return { cost: '30 €', points: '-', ban: '-', id: '118160' };
                if (exceedance <= 15) return { cost: '50 €', points: '-', ban: '-', id: '118161' };
                if (exceedance <= 20) return { cost: '140 €', points: '1', ban: '-', id: '118632'};
                if (exceedance <= 25) return { cost: '150 €', points: '1', ban: '-', id: '118633'};
                if (exceedance <= 30) return { cost: '175 €', points: '1', ban: '-', id: '118634'};
                if (exceedance <= 40) return { cost: '255 €', points: '2', ban: '1 M', id: '118635'};
                if (exceedance <= 50) return { cost: '480 €', points: '2', ban: '1 M', id: '118636'};
                if (exceedance <= 60) return { cost: '600 €', points: '2', ban: '2 M', id: '118637'}; 
                return { cost: '700 €', points: '2', ban: '3 M', id: '118638'}; 
            }
        }
        
        // Für PKW (loc ist hier 'ago' oder 'autobahn')
        if (exceedance < 16) return null;
        if (exceedance <= 20) return { cost: '60 €', points: '-', ban: '-', id: '141720' };
        if (exceedance <= 25) return { cost: '100 €', points: '1', ban: '-', id: '141721'};
        if (exceedance <= 30) return { cost: '150 €', points: '1', ban: '-', id: '141722'};
        if (exceedance <= 40) return { cost: '200 €', points: '1', ban: '-', id: '141723'};
        if (exceedance <= 50) return { cost: '320 €', points: '2', ban: '1 M', id: '141724'};
        if (exceedance <= 60) return { cost: '480 €', points: '2', ban: '1 M', id: '141725'};
        if (exceedance <= 70) return { cost: '600 €', points: '2', ban: '2 M', id: '141726'};
        return { cost: '700 €', points: '2', ban: '3 M', id: '141727'};
    };

    useEffect(() => {
        const measured = parseFloat(measuredSpeedRaw);
        const allowed = parseFloat(allowedSpeed);
        if (!measured || !allowed) { setResult(null); return; }
        let netSpeed = 0, tolerance = 0, formula = '';
        let calcDetails = [];
        if (mode === 'laser') {
            if (measured <= 100) {
                tolerance = 3;
                calcDetails.push({ label: 'Bruttowert', value: `${measured} km/h` });
                calcDetails.push({ label: 'Toleranzabzug (pauschal)', value: `- 3 km/h` });
                calcDetails.push({ label: 'Vorwerfbar (Netto)', value: `= ${measured - tolerance} km/h`, isBold: true });
            } else {
                tolerance = Math.ceil(measured * 0.03);
                const tolRaw = (measured * 0.03).toFixed(2).replace('.', ',');
                calcDetails.push({ label: 'Bruttowert', value: `${measured} km/h` });
                calcDetails.push({ label: `Toleranz (3% von ${measured})`, value: `${tolRaw} ➔ - ${tolerance} km/h` });
                calcDetails.push({ label: 'Vorwerfbar (Netto)', value: `= ${measured - tolerance} km/h`, isBold: true });
            }
            netSpeed = measured - tolerance;
            formula = `${measured} - ${tolerance} (Tol.) = ${netSpeed}`;
        } else {
            const tol1 = (measured * 0.10);
            const step1 = measured - tol1; 
            const step2 = step1 - 4; 
            const tol3 = (step2 * 0.03);
            const step3 = step2 - tol3;
            netSpeed = Math.floor(step3); 
            tolerance = measured - netSpeed; 
            
            calcDetails.push({ label: 'Abgelesener Tacho-Wert', value: `${measured} km/h` });
            calcDetails.push({ label: '1. Abzug (10%)', value: `- ${tol1.toFixed(1).replace('.', ',')} km/h` });
            calcDetails.push({ label: '2. Abzug (pauschal)', value: `- 4,0 km/h` });
            calcDetails.push({ label: `3. Abzug (3% von ${step2.toFixed(1).replace('.', ',')})`, value: `- ${tol3.toFixed(2).replace('.', ',')} km/h` });
            calcDetails.push({ label: 'Vorwerfbar (abgerundet)', value: `= ${netSpeed} km/h`, isBold: true });
            
            formula = `((${measured} - 10%) - 4) - 3% = ${netSpeed.toFixed(0)}`;
        }
        const exceedance = Math.max(0, netSpeed - allowed);
        const violation = getViolation(exceedance, vehicleType, location, allowedSpeed);
        
        // Gauge Logik (Für den visuellen Tacho)
        const gaugeMax = allowed * 1.6; // Skala geht bis 160% der erlaubten Geschwindigkeit
        const gaugePercentNet = Math.min(100, (netSpeed / gaugeMax) * 100);
        const gaugePercentAllowed = Math.min(100, (allowed / gaugeMax) * 100);
        
        setResult({ netSpeed: Math.round(netSpeed), tolerance: tolerance, exceedance: Math.round(exceedance), violation: violation, formula: formula, gaugePercentNet, gaugePercentAllowed, calcDetails });
    }, [mode, location, allowedSpeed, measuredSpeedRaw, vehicleType]);

    return (
        <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
            <div className="bg-amber-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-amber-900/10 no-print">
                <div className="flex items-center gap-2 min-w-0">
                    {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Gauge className="w-5 h-5 shrink-0" /><span className="truncate">Geschwindigkeitsrechner</span></h1>
                        <p className="text-amber-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
                    </div>
                </div>
                <HeaderLogo />
            </div>

            <div className="p-2 space-y-2 no-print">
                <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
                    <button onClick={() => setMode('laser')} className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${mode === 'laser' ? 'bg-amber-100 text-amber-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Laser</button>
                    <button onClick={() => setMode('follow')} className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${mode === 'follow' ? 'bg-amber-100 text-amber-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Hinterherfahren</button>
                </div>

                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                    <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Ort der Messung</label>
                        <div className="flex gap-2">
                            <button onClick={() => { setLocation('igo'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'igo' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><Home className="w-4 h-4" /><span className="text-[10px] font-bold">Innerorts</span></button>
                            <button onClick={() => { setLocation('ago'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'ago' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><Trees className="w-4 h-4" /><span className="text-[10px] font-bold">Außerorts</span></button>
                            <button onClick={() => { setLocation('autobahn'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex items-center justify-center gap-1 transition-all ${location === 'autobahn' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}><AutobahnIcon className="w-4 h-4" /><span className="text-[10px] font-bold">Autobahn</span></button>
                        </div>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Fahrzeugtyp</label>
                        <div className="flex gap-2">
                            <button onClick={() => { setVehicleType('pkw'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${vehicleType === 'pkw' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                                <Car className="w-6 h-6" />
                                <span className="text-[10px] font-bold">PKW</span>
                            </button>
                            <button onClick={() => { setVehicleType('pkw_trailer'); setAllowedSpeed(''); }} className={`flex-1 p-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${vehicleType === 'pkw_trailer' ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                                <div className="flex items-center gap-1.5 h-8">
                                    <Truck className="w-6 h-6" />
                                    <span className="text-slate-300 text-[10px] font-black">/</span>
                                    <CarWithTrailerIcon className="w-8 h-8" />
                                </div>
                                <span className="text-[10px] font-bold text-center">LKW / PKW<br/>mit Anhänger</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4 mb-4">
                        <label className="block text-xs font-bold text-slate-400 uppercase mb-0.5 ml-1">Zulässige Höchstgeschwindigkeit</label>
                        <div className="flex flex-wrap justify-center gap-2 px-1">
                            {(location === 'igo' ? ['VB', 20, 30, 40, 50] : location === 'ago' ? (vehicleType === 'pkw_trailer' ? [30, 50, 60, 70, 80] : [30, 50, 60, 70, 80, 100]) : (vehicleType === 'pkw_trailer' ? [60, 70, 80, 100] : [60, 70, 80, 100, 120, 130])).map(v => (<TrafficSign key={v} value={v} selected={allowedSpeed == (v === 'VB' ? '10' : v)} onClick={() => setAllowedSpeed(v === 'VB' ? '10' : v.toString())} />))}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <InputWithIcon icon={Gauge} label={mode === 'laser' ? "Gemessener Wert (Brutto)" : "Abgelesener Tacho-Wert"} value={measuredSpeedRaw} onChange={(e) => setMeasuredSpeedRaw(e.target.value)} placeholder="0" />
                        {mode === 'follow' && (
                            <>
                                <InputWithIcon icon={Ruler} label="Nachfahrstrecke (ca. Meter)" value={followDistance} onChange={(e) => setFollowDistance(e.target.value)} placeholder="z.B. 500" />
                                <InputWithIcon icon={Car} label="Abstand zum Betroffenen (von - bis in m)" type="text" value={followGap} onChange={(e) => setFollowGap(e.target.value)} placeholder="z.B. 50 - 80" />
                            </>
                        )}
                    </div>
                </div>

                {result && (
                    <div className="space-y-3">
                        <div className="bg-white border-2 border-amber-100 rounded-2xl p-4 shadow-xl relative overflow-hidden">
                            
                            {/* DYNAMISCHER TACHO (UX Upgrade) */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
                                <div className="absolute top-0 left-0 h-full bg-amber-500 transition-all duration-1000 ease-out" style={{ width: `${result.gaugePercentNet}%` }}></div>
                                <div className="absolute top-0 h-full w-1 bg-red-600 shadow-[0_0_5px_rgba(220,38,38,0.8)] z-10" style={{ left: `${result.gaugePercentAllowed}%` }}></div>
                            </div>

                            <div className="flex justify-between items-center mb-2 border-b border-slate-50 pb-2 mt-1">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Vorwerfbar</span>
                                <span className="text-3xl font-black text-amber-600">{result.netSpeed} <span className="text-sm text-slate-400">km/h</span></span>
                            </div>
                            
                            <div className="bg-slate-50 rounded-xl p-3 mb-3 text-xs text-slate-600 border border-slate-100">
                                <div className="font-bold text-slate-400 uppercase mb-2 text-[10px] flex items-center gap-1.5"><Calculator className="w-3 h-3"/> Detaillierte Toleranzberechnung</div>
                                <div className="space-y-1.5 font-mono">
                                    {result.calcDetails.map((step, idx) => (
                                        <div key={idx} className={`flex justify-between items-center ${step.isBold ? 'pt-1.5 mt-1.5 border-t border-slate-200 font-bold text-slate-800' : ''}`}>
                                            <span>{step.label}:</span>
                                            <span className="text-right">{step.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between bg-red-50 p-3 rounded-xl border border-red-100 mt-2">
                                <span className="text-xs font-bold text-red-400 uppercase">Überschreitung</span>
                                <span className="text-xl font-black text-red-600">+{result.exceedance} km/h</span>
                            </div>
                        </div>
                        {result.violation ? (
                            <div className="bg-slate-800 text-white p-4 rounded-2xl shadow-lg">
                                <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2"><Gavel className="w-5 h-5 text-amber-400" /><h3 className="font-bold uppercase tracking-wide text-sm">Folgen des Verstoßes</h3></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld</div><div className="text-2xl font-black text-amber-400">{result.violation.cost}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-xl font-bold flex items-center gap-1.5">{result.violation.points} {result.violation.fap && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded uppercase tracking-widest shadow-sm">FaP {result.violation.fap}</span>}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">Fahrverbot</div><div className="text-xl font-bold">{result.violation.ban}</div></div>
                                    <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-sm font-mono bg-slate-700 px-2 py-0.5 rounded inline-block mt-0.5">{result.violation.id}</div></div>
                                </div>
                            </div>
                        ) : (<div className="bg-green-50 text-green-700 p-3 rounded-xl text-center text-xs font-bold border border-green-200">{location === 'igo' ? 'Keine Maßnahmen im hinterlegten Bereich' : 'Keine Maßnahmen im hinterlegten Bereich (< 16 km/h)'}</div>)}
                    </div>
                )}
            </div>
            <AppVersionFooter />
        </div>
    );
}

function WoodCalculator({ onSwitch, onBack }) {
  const [vehicleType, setVehicleType] = useState('semi'); 
  const [allowedWeight, setAllowedWeight] = useState('');
  const [emptyWeight, setEmptyWeight] = useState('');
  const [tractorWeight, setTractorWeight] = useState('');
  const [trailerWeight, setTrailerWeight] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [length2, setLength2] = useState('');
  const [width2, setWidth2] = useState('');
  const [height2, setHeight2] = useState('');
  const [woodType, setWoodType] = useState('Akazie ganz frisch'); 
  const dateTime = useDateTime();

  useEffect(() => {
    const tractor = parseFloat(tractorWeight) || 0;
    const trailer = parseFloat(trailerWeight) || 0;
    const total = tractor + trailer;
    if (tractor > 0 || trailer > 0) setEmptyWeight(total > 0 ? total.toString() : '');
  }, [tractorWeight, trailerWeight]);

  const woodTypes = [
    { name: 'Akazie ganz frisch', density: 950 },
    { name: 'Akazie waldtrocken', density: 800 },
    { name: 'Akazie lufttrocken', density: 750 },
    { name: 'Akazie Darr-Gewicht', density: 700 },
    { name: 'Apfelbaum ganz frisch', density: 980 },
    { name: 'Apfelbaum waldtrocken', density: 830 },
    { name: 'Apfelbaum lufttrocken', density: 750 },
    { name: 'Apfelbaum Darr-Gewicht', density: 700 },
    { name: 'Aspe ganz frisch', density: 800 },
    { name: 'Aspe waldtrocken', density: 650 },
    { name: 'Aspe lufttrocken', density: 500 },
    { name: 'Aspe Darr-Gewicht', density: 400 },
    { name: 'Bergahorn ganz frisch', density: 950 },
    { name: 'Bergahorn waldtrocken', density: 800 },
    { name: 'Bergahorn lufttrocken', density: 660 },
    { name: 'Bergahorn Darr-Gewicht', density: 600 },
    { name: 'Birke ganz frisch', density: 900 },
    { name: 'Birke waldtrocken', density: 800 },
    { name: 'Birke lufttrocken', density: 650 },
    { name: 'Birke Darr-Gewicht', density: 575 },
    { name: 'Birnbaum ganz frisch', density: 950 },
    { name: 'Birnbaum waldtrocken', density: 820 },
    { name: 'Birnbaum lufttrocken', density: 750 },
    { name: 'Birnbaum Darr-Gewicht', density: 700 },
    { name: 'Edelkastanie ganz frisch', density: 850 },
    { name: 'Edelkastanie waldtrocken', density: 700 },
    { name: 'Edelkastanie lufttrocken', density: 625 },
    { name: 'Edelkastanie Darr-Gewicht', density: 575 },
    { name: 'Eibe ganz frisch', density: 1000 },
    { name: 'Eibe waldtrocken', density: 850 },
    { name: 'Eibe lufttrocken', density: 750 },
    { name: 'Eibe Darr-Gewicht', density: 650 },
    { name: 'Eiche ganz frisch', density: 1150 },
    { name: 'Eiche waldtrocken', density: 1000 },
    { name: 'Eiche lufttrocken', density: 800 },
    { name: 'Eiche Darr-Gewicht', density: 680 },
    { name: 'Esche ganz frisch', density: 900 },
    { name: 'Esche waldtrocken', density: 800 },
    { name: 'Esche lufttrocken', density: 725 },
    { name: 'Esche Darr-Gewicht', density: 650 },
    { name: 'Feldahorn ganz frisch', density: 1000 },
    { name: 'Feldahorn waldtrocken', density: 850 },
    { name: 'Feldahorn lufttrocken', density: 725 },
    { name: 'Feldahorn Darr-Gewicht', density: 650 },
    { name: 'Fichte ganz frisch', density: 800 },
    { name: 'Fichte waldtrocken', density: 675 },
    { name: 'Fichte lufttrocken', density: 500 },
    { name: 'Fichte Darr-Gewicht', density: 420 },
    { name: 'Gemeine Kiefer ganz frisch', density: 800 },
    { name: 'Gemeine Kiefer waldtrocken', density: 680 },
    { name: 'Gemeine Kiefer lufttrocken', density: 575 },
    { name: 'Gemeine Kiefer Darr-Gewicht', density: 500 },
    { name: 'Kirsche ganz frisch', density: 800 },
    { name: 'Kirsche waldtrocken', density: 675 },
    { name: 'Kirsche lufttrocken', density: 600 },
    { name: 'Kirsche Darr-Gewicht', density: 560 },
    { name: 'Lärche ganz frisch', density: 875 },
    { name: 'Lärche waldtrocken', density: 750 },
    { name: 'Lärche lufttrocken', density: 600 },
    { name: 'Lärche Darr-Gewicht', density: 560 },
    { name: 'Linde ganz frisch', density: 750 },
    { name: 'Linde waldtrocken', density: 600 },
    { name: 'Linde lufttrocken', density: 450 },
    { name: 'Linde Darr-Gewicht', density: 400 },
    { name: 'Nussbaum ganz frisch', density: 850 },
    { name: 'Nussbaum waldtrocken', density: 700 },
    { name: 'Nussbaum lufttrocken', density: 675 },
    { name: 'Nussbaum Darr-Gewicht', density: 625 },
    { name: 'Pappel ganz frisch', density: 750 },
    { name: 'Pappel waldtrocken', density: 600 },
    { name: 'Pappel lufttrocken', density: 475 },
    { name: 'Pappel Darr-Gewicht', density: 400 },
    { name: 'Platane ganz frisch', density: 850 },
    { name: 'Platane waldtrocken', density: 680 },
    { name: 'Platane lufttrocken', density: 625 },
    { name: 'Platane Darr-Gewicht', density: 550 },
    { name: 'Rosskastanie ganz frisch', density: 750 },
    { name: 'Rosskastanie waldtrocken', density: 600 },
    { name: 'Rosskastanie lufttrocken', density: 550 },
    { name: 'Rosskastanie Darr-Gewicht', density: 500 },
    { name: 'Rotbuche ganz frisch', density: 1100 },
    { name: 'Rotbuche waldtrocken', density: 900 },
    { name: 'Rotbuche lufttrocken', density: 750 },
    { name: 'Rotbuche Darr-Gewicht', density: 700 },
    { name: 'Roterle ganz frisch', density: 850 },
    { name: 'Roterle waldtrocken', density: 700 },
    { name: 'Roterle lufttrocken', density: 550 },
    { name: 'Roterle Darr-Gewicht', density: 475 },
    { name: 'Schwarzkiefer ganz frisch', density: 1000 },
    { name: 'Schwarzkiefer waldtrocken', density: 750 },
    { name: 'Schwarzkiefer lufttrocken', density: 650 },
    { name: 'Schwarzkiefer Darr-Gewicht', density: 600 },
    { name: 'Spitzahorn ganz frisch', density: 950 },
    { name: 'Spitzahorn waldtrocken', density: 820 },
    { name: 'Spitzahorn lufttrocken', density: 670 },
    { name: 'Spitzahorn Darr-Gewicht', density: 625 },
    { name: 'Tanne ganz frisch', density: 900 },
    { name: 'Tanne waldtrocken', density: 700 },
    { name: 'Tanne lufttrocken', density: 490 },
    { name: 'Tanne Darr-Gewicht', density: 410 },
    { name: 'Ulme ganz frisch', density: 900 },
    { name: 'Ulme waldtrocken', density: 750 },
    { name: 'Ulme lufttrocken', density: 675 },
    { name: 'Ulme Darr-Gewicht', density: 600 },
    { name: 'Weide ganz frisch', density: 800 },
    { name: 'Weide waldtrocken', density: 650 },
    { name: 'Weide lufttrocken', density: 475 },
    { name: 'Weide Darr-Gewicht', density: 400 },
    { name: 'Weym.-Kiefer ganz frisch', density: 720 },
    { name: 'Weym.-Kiefer waldtrocken', density: 475 },
    { name: 'Weym.-Kiefer lufttrocken', density: 400 },
    { name: 'Weym.-Kiefer Darr-Gewicht', density: 375 },
    { name: 'Weißbuche ganz frisch', density: 1000 },
    { name: 'Weißbuche waldtrocken', density: 850 },
    { name: 'Weißbuche lufttrocken', density: 820 },
    { name: 'Weißbuche Darr-Gewicht', density: 750 },
    { name: 'Weißerle ganz frisch', density: 900 },
    { name: 'Weißerle waldtrocken', density: 700 },
    { name: 'Weißerle lufttrocken', density: 550 },
    { name: 'Weißerle Darr-Gewicht', density: 500 }
  ];

  const vol1 = (parseFloat(length) || 0) * (parseFloat(width) || 0) * (parseFloat(height) || 0);
  const vol2 = vehicleType === 'train' ? (parseFloat(length2) || 0) * (parseFloat(width2) || 0) * (parseFloat(height2) || 0) : 0;
  const totalVol = vol1 + vol2;
  const solidFactor = 0.70;
  const solidVolume = totalVol * solidFactor;
  const selectedWood = woodTypes.find(w => w.name === woodType);
  const currentDensity = selectedWood ? selectedWood.density : 800;
  const rawWeight = solidVolume * currentDensity;
  const maxWeight = parseFloat(allowedWeight) || 0;
  const calculatedLoadWeight = (!maxWeight || maxWeight <= 3500) ? Math.floor(rawWeight) : Math.ceil(rawWeight);
  const totalWeight = (parseFloat(emptyWeight) || 0) + calculatedLoadWeight;
  const difference = totalWeight - maxWeight;
  const isOverloaded = maxWeight > 0 && difference > 0;

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      
      {/* PRINT VIEW ONLY */}
      <div className="print-only print-container">
        <h1 className="print-title">Holzgewichts-Protokoll</h1>
        <div className="print-meta">Erstellt am: {dateTime}</div>

        <h2 className="print-section">Eingabeparameter</h2>
        <table className="print-table">
            <tbody>
                <tr><th>Fahrzeugtyp</th><td>{vehicleType === 'semi' ? 'Sattelzug' : 'LKW + Anhänger'}</td></tr>
                <tr><th>Holzart</th><td>{woodType}</td></tr>
                <tr><th>Dichte</th><td>{currentDensity} kg/m³</td></tr>
                <tr><th>Leergewicht (Zugm./LKW)</th><td>{tractorWeight || '0'} kg</td></tr>
                <tr><th>Leergewicht (Aufl./Anh.)</th><td>{trailerWeight || '0'} kg</td></tr>
                <tr><th>Zul. Gesamtgewicht</th><td>{allowedWeight || '0'} kg</td></tr>
            </tbody>
        </table>

        <h2 className="print-section">Abmessungen Ladung</h2>
        <table className="print-table">
            <thead>
                <tr><th>Einheit</th><th>Länge</th><th>Breite</th><th>Höhe</th><th>Volumen</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Ladeeinheit 1</td>
                    <td>{length || 0} m</td>
                    <td>{width || 0} m</td>
                    <td>{height || 0} m</td>
                    <td>{vol1.toFixed(2)} m³</td>
                </tr>
                {vehicleType === 'train' && (
                <tr>
                    <td>Ladeeinheit 2</td>
                    <td>{length2 || 0} m</td>
                    <td>{width2 || 0} m</td>
                    <td>{height2 || 0} m</td>
                    <td>{vol2.toFixed(2)} m³</td>
                </tr>
                )}
            </tbody>
        </table>

        <h2 className="print-section">Berechnungsergebnisse</h2>
        <table className="print-table">
            <tbody>
                <tr><th>Raummaß Gesamt</th><td>{totalVol.toFixed(2)} m³</td></tr>
                <tr><th>Umrechnungsfaktor</th><td>{solidFactor.toFixed(2)}</td></tr>
                <tr><th>Festmeter</th><td>{solidVolume.toFixed(2)} m³</td></tr>
                <tr><th>Berechnetes Holzgewicht</th><td><strong>{calculatedLoadWeight.toLocaleString()} kg</strong></td></tr>
                <tr><th>Berechnetes Gesamtgewicht</th><td>{totalWeight.toLocaleString()} kg</td></tr>
                {isOverloaded && (
                <tr><th>Status</th><td className="print-warning"><strong>Verdacht auf Überladung (+{difference.toLocaleString()} kg)</strong></td></tr>
                )}
            </tbody>
        </table>
      </div>

      <div className="bg-emerald-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-emerald-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Trees className="w-5 h-5 shrink-0" /><span className="truncate">Holzgewichtsrechner</span></h1>
            <p className="text-emerald-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>
      <div className="p-2 space-y-2 no-print">
        
        {/* Haupt-Reiter Toggle (Gewicht) */}
        {onSwitch && (
            <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
                <button onClick={onSwitch} className="flex-1 py-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all rounded-lg flex flex-col items-center gap-1">
                    <Scale className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Überladung</span>
                </button>
                <button className="flex-1 py-2 bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200 rounded-lg flex flex-col items-center gap-1 cursor-default">
                    <Trees className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Holzgewicht</span>
                </button>
            </div>
        )}

        {/* Screen Content (Inputs etc.) */}
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
            <button onClick={() => setVehicleType('semi')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${vehicleType === 'semi' ? 'bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <WoodTruckIcon className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase">Sattelzug</span>
            </button>
            <button onClick={() => setVehicleType('train')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${vehicleType === 'train' ? 'bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
                <WoodTrainIcon className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase">LKW + Anhänger</span>
            </button>
        </div>

        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
           <div className="grid grid-cols-2 gap-2 mb-2">
               <InputWithIcon icon={Truck} label={vehicleType === 'semi' ? "Leergewicht Zugm. (kg)" : "Leergewicht LKW (kg)"} value={tractorWeight} onChange={(e) => setTractorWeight(e.target.value)} placeholder="0" />
               <InputWithIcon icon={Box} label={vehicleType === 'semi' ? "Leergewicht Aufl. (kg)" : "Leergewicht Anhänger (kg)"} value={trailerWeight} onChange={(e) => setTrailerWeight(e.target.value)} placeholder="0" />
           </div>
           <InputWithIcon icon={Scale} label="zGM (kg)" value={allowedWeight} onChange={(e) => setAllowedWeight(e.target.value)} placeholder="0" />
           <div className="flex gap-2 mt-2">
               <button onClick={() => setAllowedWeight('40000')} className="flex-1 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent transition-all">Standard 40t</button>
               <button onClick={() => setAllowedWeight('44000')} className="flex-1 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent transition-all">Ausnahme 44t</button>
           </div>
        </div>
        
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
           <div className="text-xs font-bold text-slate-400 uppercase mb-2 pl-1 flex items-center gap-2"><Ruler className="w-4 h-4" />{vehicleType === 'train' ? 'Maße Ladung LKW' : 'Maße Ladung'}</div>
           <div className="grid grid-cols-3 gap-2"><InputWithIcon icon={Ruler} label="L (m)" value={length} onChange={(e) => setLength(e.target.value)} /><InputWithIcon icon={Ruler} label="B (m)" value={width} onChange={(e) => setWidth(e.target.value)} /><InputWithIcon icon={Ruler} label="H (m)" value={height} onChange={(e) => setHeight(e.target.value)} /></div>
        </div>

        {vehicleType === 'train' && (
             <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 animate-in slide-in-from-top-2">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2 pl-1 flex items-center gap-2"><Ruler className="w-4 h-4" />Maße Ladung Anhänger</div>
                <div className="grid grid-cols-3 gap-2"><InputWithIcon icon={Ruler} label="L (m)" value={length2} onChange={(e) => setLength2(e.target.value)} /><InputWithIcon icon={Ruler} label="B (m)" value={width2} onChange={(e) => setWidth2(e.target.value)} /><InputWithIcon icon={Ruler} label="H (m)" value={height2} onChange={(e) => setHeight2(e.target.value)} /></div>
             </div>
        )}

        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
            <label className="flex items-center gap-1.5 text-sm font-black text-emerald-700 uppercase tracking-wide mb-2"><Trees className="w-5 h-5" />Art des Holzes</label>
            <select value={woodType} onChange={(e) => setWoodType(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none font-medium text-slate-700 shadow-sm">{woodTypes.map((wood) => (<option key={wood.name} value={wood.name}>{wood.name} ({wood.density} kg/m³)</option>))}</select>
            <div className="mt-3 bg-emerald-50/50 border border-emerald-100 rounded-xl p-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 mb-1.5 font-bold text-emerald-700"><Droplets className="w-4 h-4"/> Feuchtigkeitsinfos:</div>
                <div className="grid grid-cols-2 gap-1">
                    <div>Ganz frisch: &gt; 30%</div>
                    <div>Waldtrocken: 25-30%</div>
                    <div>Lufttrocken: 15%</div>
                    <div>Darr-Gewicht: 0%</div>
                </div>
            </div>
        </div>
        {calculatedLoadWeight > 0 && (
            <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-500">
                <div className={`rounded-2xl p-4 text-white shadow-xl transition-colors duration-500 ${isOverloaded ? 'bg-gradient-to-br from-red-600 to-red-700' : 'bg-gradient-to-br from-emerald-600 to-teal-700'}`}>
                    <div className="space-y-4 text-center">
                        <div>
                            <p className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Berechnetes Holzgewicht</p>
                            <div className="text-5xl font-black tracking-tighter">{calculatedLoadWeight.toLocaleString('de-DE')} kg</div>
                        </div>
                        
                        <div className="w-full h-px bg-white/20"></div>

                        <div>
                            <p className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Fahrzeuggewicht (Gesamt)</p>
                            <div className="text-4xl font-black tracking-tighter">{totalWeight.toLocaleString('de-DE')} kg</div>
                        </div>
                    </div>

                    {isOverloaded && (
                        <div className="mt-4 bg-white/20 rounded-xl py-2 px-3 text-sm font-bold flex items-center justify-center gap-2 animate-pulse border border-white/30 shadow-sm">
                            <AlertTriangle className="w-5 h-5" />
                            <span>Verdacht auf Überladung</span>
                        </div>
                    )}
                </div>

                <WoodFormulaDisplay values={{ totalVol: totalVol.toFixed(2), factor: solidFactor, solidVol: solidVolume.toFixed(2), density: currentDensity, weight: calculatedLoadWeight }} />
            </div>
        )}
        
        <PrintButton />
      </div>
      <AppVersionFooter />
    </div>
  );
}

// --- OVERLOAD CALCULATOR ---
const getOverloadFineData = (percentage, allowed, isTrailer, isCombination, role) => {
    if (percentage < 2) return null; // Toleranzbereich
    const p = percentage;
    if (isCombination) {
        if (role === 'driver') {
            if (allowed > 7500) {
                 if (p > 30) return { cost: '380 €', points: '1', ban: '', tbnr: '334725' };
                 if (p > 25) return { cost: '285 €', points: '1', ban: '', tbnr: '334724' };
                 if (p > 20) return { cost: '190 €', points: '1', ban: '', tbnr: '334723' };
                 if (p > 15) return { cost: '140 €', points: '1', ban: '', tbnr: '334722' };
                 if (p > 10) return { cost: '110 €', points: '1', ban: '', tbnr: '334721' };
                 if (p > 5)  return { cost: '80 €', points: '1', ban: '', tbnr: '334720' };
                 if (p >= 2) return { cost: '30 €', points: '0', ban: '', tbnr: '334220' };
                 return null;
            } else {
                 if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '334746' };
                 if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '334745' };
                 if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '334744' };
                 if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '334246' };
                 if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '334245' };
                 if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '334244' };
                 return null;
            }
        } 
        else if (role === 'owner') {
             if (allowed > 7500) {
                 if (p > 30) return { cost: '425 €', points: '1', ban: '', tbnr: '331896' };
                 if (p > 25) return { cost: '425 €', points: '1', ban: '', tbnr: '331896' };
                 if (p > 20) return { cost: '380 €', points: '1', ban: '', tbnr: '331895' };
                 if (p > 15) return { cost: '285 €', points: '1', ban: '', tbnr: '331894' };
                 if (p > 10) return { cost: '235 €', points: '1', ban: '', tbnr: '331893' };
                 if (p > 5)  return { cost: '140 €', points: '1', ban: '', tbnr: '331892' };
                 if (p >= 2) return { cost: '35 €', points: '0', ban: '', tbnr: '331248' };
                 return null;
             } else {
                 if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '331918' };
                 if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '331917' };
                 if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '331916' };
                 if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '331274' };
                 if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '331273' };
                 if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '331272' };
                 return null;
             }
        }
        return null;
    }
    if (role === 'driver') {
        if (isTrailer && allowed <= 2000) {
            if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '334698' };
            if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '334697' };
            if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '334696' };
            if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '334198' };
            if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '334197' };
            if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '334196' };
            return null;
        }
        if (isTrailer && allowed > 2000)  {
            if (p > 30) return { cost: '380 €', points: '1', ban: '', tbnr: '334641' }; 
            if (p > 25) return { cost: '285 €', points: '1', ban: '', tbnr: '334640' };
            if (p > 20) return { cost: '190 €', points: '1', ban: '', tbnr: '334639' };
            if (p > 15) return { cost: '140 €', points: '1', ban: '', tbnr: '334638' };
            if (p > 10) return { cost: '110 €', points: '1', ban: '', tbnr: '334637' };
            if (p > 5)  return { cost: '80 €', points: '1', ban: '', tbnr: '334636' };
            if (p >= 2) return { cost: '30 €', points: '0', ban: '', tbnr: '334136' };
            return null;
        }
        if ((!isTrailer && allowed <= 7500)) {
            if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '334662' };
            if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '334661' };
            if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '334660' };
            if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '334162' };
            if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '334161' };
            if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '334160' };
            return null;
        }
        if ((!isTrailer && allowed > 7500)) {
            if (p > 30) return { cost: '380 €', points: '1', ban: '', tbnr: '334605' };
            if (p > 25) return { cost: '285 €', points: '1', ban: '', tbnr: '334604' };
            if (p > 20) return { cost: '190 €', points: '1', ban: '', tbnr: '334603' };
            if (p > 15) return { cost: '140 €', points: '1', ban: '', tbnr: '334602' };
            if (p > 10) return { cost: '110 €', points: '1', ban: '', tbnr: '334601' };
            if (p > 5)  return { cost: '80 €', points: '1', ban: '', tbnr: '334600' };
            if (p >= 2) return { cost: '30 €', points: '0', ban: '', tbnr: '334100' };
            return null;
        }
    }
    
    if (role === 'owner') {
        if (isTrailer) {
            if (allowed > 2000) {
                 if (p > 30) return { cost: '425 €', points: '1', ban: '', tbnr: '331824' }; 
                 if (p > 25) return { cost: '425 €', points: '1', ban: '', tbnr: '331824' };
                 if (p > 20) return { cost: '380 €', points: '1', ban: '', tbnr: '331823' };
                 if (p > 15) return { cost: '285 €', points: '1', ban: '', tbnr: '331822' };
                 if (p > 10) return { cost: '235 €', points: '1', ban: '', tbnr: '331821' };
                 if (p > 5)  return { cost: '140 €', points: '1', ban: '', tbnr: '331820' };
                 if (p >= 2) return { cost: '35 €', points: '0', ban: '', tbnr: '331166' };
                 return null;
            } else {
                 if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '331870' };
                 if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '331869' };
                 if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '331868' };
                 if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '331228' };
                 if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '331227' };
                 if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '331226' };
                 return null;
            }
        } 
        else {
             if (allowed > 7500) {
                 if (p > 30) return { cost: '425 €', points: '1', ban: '', tbnr: '331788' };
                 if (p > 25) return { cost: '425 €', points: '1', ban: '', tbnr: '331788' };
                 if (p > 20) return { cost: '380 €', points: '1', ban: '', tbnr: '331787' };
                 if (p > 15) return { cost: '285 €', points: '1', ban: '', tbnr: '331786' };
                 if (p > 10) return { cost: '235 €', points: '1', ban: '', tbnr: '331785' };
                 if (p > 5)  return { cost: '140 €', points: '1', ban: '', tbnr: '331784' };
                 if (p >= 2) return { cost: '35 €', points: '0', ban: '', tbnr: '331130' };
                 return null;
             } else {
                 if (p > 30) return { cost: '235 €', points: '1', ban: '', tbnr: '331846' };
                 if (p > 25) return { cost: '140 €', points: '1', ban: '', tbnr: '331845' };
                 if (p > 20) return { cost: '95 €', points: '1', ban: '', tbnr: '331844' };
                 if (p > 15) return { cost: '35 €', points: '0', ban: '', tbnr: '331192' };
                 if (p > 10) return { cost: '30 €', points: '0', ban: '', tbnr: '331191' };
                 if (p > 5)  return { cost: '10 €', points: '0', ban: '', tbnr: '331190' };
                 return null;
             }
        }
    }
    
    return null;
};

// Komponente für den Ausdruck des Rechenwegs (robust gegen fehlende Daten)
const PrintFormulaDisplay = ({ result }) => {
    if (!result || typeof result.actual === 'undefined' || isNaN(result.actual)) return null;
    
    const isOk = !result.isOverloaded;
    const diffColor = isOk ? '#16a34a' : '#dc2626'; 
    const diffText = isOk ? (result.difference < 0 ? 'Unterladung' : 'Differenz') : 'Überladung';
    const diffSign = result.difference > 0 ? '+' : '';

    return (
        <div style={{ 
            marginTop: '10px', 
            marginBottom: '10px', 
            paddingLeft: '10px', 
            borderLeft: `3px solid ${diffColor}`, 
            fontSize: '12px',
            fontFamily: 'monospace'
        }}>
            <strong style={{ fontFamily: 'sans-serif', fontSize: '13px' }}>Rechenweg:</strong><br />
            <table style={{ borderCollapse: 'collapse', marginTop: '4px' }}>
                <tbody>
                    <tr>
                        <td style={{ paddingRight: '15px' }}>Gewogen (Ist):</td>
                        <td style={{ textAlign: 'right' }}>{Number(result.actual || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', borderBottom: '1px solid #000' }}>- Toleranz:</td>
                        <td style={{ textAlign: 'right', borderBottom: '1px solid #000' }}>{Number(result.tolerance || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', fontWeight: 'bold' }}>= Vorwerfbar (Netto):</td>
                        <td style={{ textAlign: 'right', fontWeight: 'bold' }}>{Number(result.netWeight || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', borderBottom: '1px solid #000' }}>- Zulässiges Gewicht (zGM):</td>
                        <td style={{ textAlign: 'right', borderBottom: '1px solid #000' }}>{Number(result.allowed || 0).toLocaleString()} kg</td>
                    </tr>
                    <tr>
                        <td style={{ paddingRight: '15px', fontWeight: 'bold', color: diffColor }}>= {diffText}:</td>
                        <td style={{ textAlign: 'right', fontWeight: 'bold', color: diffColor }}>{diffSign}{Number(result.difference || 0).toLocaleString()} kg</td>
                    </tr>
                </tbody>
            </table>
            {result.isOverloaded && result.allowed > 0 && (
                <div style={{ marginTop: '6px', fontSize: '11px' }}>
                    <strong>Prozentuale Formel:</strong><br />
                    ({Number(result.difference || 0).toLocaleString()} kg / {Number(result.allowed || 0).toLocaleString()} kg) × 100 = <strong>{Number(result.percentage || 0).toFixed(2)} %</strong>
                </div>
            )}
        </div>
    );
};

// Simple display component for print (non-interactive)
const PrintFineDisplay = ({ result, isTrailer, isCombination }) => {
    if (!result || !result.isOverloaded || result.percentage < 2) return null;
    const driverFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'driver');
    const ownerFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'owner');
 
    return (
        <div style={{ marginTop: '10px' }}>
            {driverFine && (
               <div style={{ marginBottom: '5px' }}>
                   <strong>Fahrer:</strong> {driverFine.cost}, {driverFine.points} Pkt (TBNR: {driverFine.tbnr})
               </div>
            )}
            {ownerFine && (
                <div>
                   <strong>Halter:</strong> {ownerFine.cost}, {ownerFine.points} Pkt (TBNR: {ownerFine.tbnr})
               </div>
            )}
        </div>
    );
};
 
const FineDisplay = ({ result, isTrailer, isCombination }) => {
    const [showDriver, setShowDriver] = useState(false);
    const [showOwner, setShowOwner] = useState(false);
 
    if (!result || !result.isOverloaded || result.percentage < 2) return null;
 
    const driverFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'driver');
    const ownerFine = getOverloadFineData(result.percentage, result.allowed, isTrailer, isCombination, 'owner');
 
    return (
        <div className="mt-4 space-y-2 no-print">
            <button onClick={() => setShowDriver(!showDriver)} className="w-full flex justify-between items-center px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold uppercase transition-colors">
               <span>Tatbestand Fahrer</span>
               {showDriver ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
           </button>
           {showDriver && driverFine && (
               <div className="bg-slate-800 text-white p-3 rounded-lg text-xs">
                    <div className="grid grid-cols-2 gap-2">
                       <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld (Fahrer)</div><div className="text-xl font-black text-amber-400">{driverFine.cost}</div></div>
                       <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-lg font-bold">{driverFine.points}</div></div>
                       <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-xs font-mono bg-slate-700 px-1 py-0.5 rounded inline-block">{driverFine.tbnr}</div></div>
                    </div>
               </div>
            )}
            <button onClick={() => setShowOwner(!showOwner)} className="w-full flex justify-between items-center px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold uppercase transition-colors">
               <span>Tatbestand Halter</span>
                {showOwner ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
           </button>
            {showOwner && ownerFine && (
               <div className="bg-slate-700 text-white p-3 rounded-lg text-xs">
                    <div className="grid grid-cols-2 gap-2">
                       <div><div className="text-[10px] text-slate-400 uppercase font-bold">Bußgeld (Halter)</div><div className="text-xl font-black text-amber-400">{ownerFine.cost}</div></div>
                       <div><div className="text-[10px] text-slate-400 uppercase font-bold">Punkte</div><div className="text-lg font-bold">{ownerFine.points}</div></div>
                        <div><div className="text-[10px] text-slate-400 uppercase font-bold">TBNR</div><div className="text-xs font-mono bg-slate-600 px-1 py-0.5 rounded inline-block">{ownerFine.tbnr}</div></div>
                    </div>
                </div>
            )}
        </div>
    );
}
 
function OverloadCalculator({ onSwitch, onBack }) {
  const [mode, setMode] = useState('single'); 
  const [isCommercial, setIsCommercial] = useState(false);
  const [useCustomTolerance, setUseCustomTolerance] = useState(false); 
  
  const [allowedWeight1, setAllowedWeight1] = useState('');
  const [actualWeight1, setActualWeight1] = useState('');
  const [customTol1, setCustomTol1] = useState(''); 
 
  const [allowedWeight2, setAllowedWeight2] = useState('');
  const [actualWeight2, setActualWeight2] = useState('');
  const [customTol2, setCustomTol2] = useState(''); 
  
  const [totalAllowed, setTotalAllowed] = useState('');
  const [result, setResult] = useState(null);
  
  const dateTime = typeof useDateTime === 'function' ? useDateTime() : new Date().toLocaleDateString();
 
  const standardTotalWeights = [
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Leichte Fahrzeugkombination (z.B. PKW)', val: '7500', detail: '7,5 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Fahrzeugkombination unter 4 Achsen', val: '28000', detail: '28,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: '4 Achsen (Zugmaschine bis 25 t)', val: '35000', detail: '35,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: '4 Achsen (Regelfall)', val: '36000', detail: '36,0 t' },
      { group: 'Allgemeine Kombinationen (§ 34 StVZO)', label: 'Fahrzeugkombination ab 5 Achsen', val: '40000', detail: '40,0 t' },
      { group: 'Kombinierter Verkehr', label: '2-Achs-Zugm. + 3-Achs-Anhänger', val: '42000', detail: '42,0 t' },
      { group: 'Kombinierter Verkehr', label: '3-Achs-Zugm. + 2/3-Achs-Anhänger', val: '44000', detail: '44,0 t' }
  ];
 
  useEffect(() => {
    setResult(null); setAllowedWeight2(''); setActualWeight2(''); setTotalAllowed('');
    setCustomTol2(''); 
  }, [mode]);
 
  useEffect(() => {
    if (mode === 'single') { if (!actualWeight1) { setResult(null); return; } } 
    else { if (!actualWeight1 || !actualWeight2) { setResult(null); return; } }
 
    const calculateForVehicle = (allowedStr, actualStr, customTolStr) => {
        const allowed = parseFloat(allowedStr);
        const actual = parseFloat(actualStr);
        if (isNaN(actual)) return null;
 
        let tolerance = 0;
        if (useCustomTolerance) {
             tolerance = parseFloat(customTolStr) || 0;
        } else {
             if (actual <= 10000) tolerance = 20;
             else if (actual <= 40000) tolerance = 40;
             else tolerance = 60;
        }
 
        let netWeightRaw = actual - tolerance;
        let netWeight = (allowed > 0 && allowed <= 3500) ? Math.floor(netWeightRaw) : Math.ceil(netWeightRaw);
        if (isNaN(allowed) || allowed === 0) netWeight = Math.ceil(netWeightRaw);
        
        let difference = isNaN(allowed) || allowed === 0 ? 0 : netWeight - allowed;
        let percentage = (difference > 0 && allowed > 0) ? (difference / allowed) * 100 : 0;
        
        return {
            actual, allowed, tolerance, netWeight, difference, percentage, 
            isOverloaded: allowed > 0 && difference > 0, isValidInput: !isNaN(actual) 
        };
    };
 
    const res1 = calculateForVehicle(allowedWeight1, actualWeight1, customTol1);
    let res2 = null;
    let resTotal = null;
 
    if (mode === 'combination') {
        res2 = calculateForVehicle(allowedWeight2, actualWeight2, customTol2);
        
        if (res1 && res2) {
            const sumNet = res1.netWeight + res2.netWeight;
            const limit = parseFloat(totalAllowed);
 
            let diff = (!isNaN(limit) && limit > 0) ? sumNet - limit : 0;
            let perc = (diff > 0 && limit > 0) ? (diff / limit) * 100 : 0;
 
            resTotal = {
               actual: res1.actual + res2.actual, 
               allowed: limit,
               tolerance: res1.tolerance + res2.tolerance,
               netWeight: sumNet,
               difference: diff,
               percentage: perc,
               isOverloaded: limit > 0 && diff > 0,
               isValidInput: !isNaN(limit) && limit > 0
            };
        }
    }
    setResult({ vehicle1: res1, vehicle2: res2, total: resTotal });
  }, [allowedWeight1, actualWeight1, allowedWeight2, actualWeight2, totalAllowed, mode, customTol1, customTol2, useCustomTolerance]);
 
  const resetForm = () => { 
      setAllowedWeight1(''); setActualWeight1(''); setAllowedWeight2('');
      setActualWeight2(''); setTotalAllowed(''); setCustomTol1('');
      setCustomTol2(''); setUseCustomTolerance(false); setResult(null); 
  };
 
  const checkConfiscation = (res) => {
      if (!res || !isCommercial || !res.isOverloaded) return false;
      if (res.allowed > 3500 && res.percentage >= 15) return true;
      if (res.allowed > 0 && res.allowed <= 3500 && res.percentage >= 20) return true;
      return false;
  };
 
  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      
      {/* PRINT VIEW ONLY */}
      <style>
        {`
          @media print {
            @page { 
              size: A4; 
              margin: 1.2cm; 
            }
            .print-section { 
              page-break-after: avoid !important; 
              break-after: avoid !important; 
              margin-bottom: 5px !important;
            }
            .print-result-box { 
              page-break-inside: avoid !important; 
              break-inside: avoid !important; 
            }
            .print-table th, .print-table td {
              padding: 4px 6px !important;
              font-size: 10.5px !important;
            }
          }
        `}
      </style>
      <div className="print-only print-container">
        <h1 className="print-title">Gewichts-Protokoll</h1>
        <div className="print-meta">Erstellt am: {dateTime}</div>
 
        <h2 className="print-section">Fahrzeugdaten & Messwerte</h2>
        <table className="print-table">
           <thead>
               <tr>
                   <th>Fahrzeugteil</th>
                   <th>Zul. Gesamt (zGM)</th>
                   <th>Gewogen (Ist)</th>
                   <th>Toleranz{useCustomTolerance && ' (Manuell)'}</th>
                   <th>Vorwerfbar (Netto)</th>
              </tr>
           </thead>
           <tbody>
               <tr>
                   <td>{mode === 'single' ? 'Einzelfahrzeug' : 'Zugmaschine'}</td>
                   <td>{allowedWeight1 || 0} kg</td>
                   <td>{actualWeight1 || 0} kg</td>
                   <td>-{result?.vehicle1?.tolerance || 0} kg</td>
                   <td><strong>{result?.vehicle1?.netWeight?.toLocaleString() || 0} kg</strong></td>
               </tr>
                {mode === 'combination' && (
              <tr>
                   <td>Anhänger</td>
                   <td>{allowedWeight2 || 0} kg</td>
                   <td>{actualWeight2 || 0} kg</td>
                   <td>-{result?.vehicle2?.tolerance || 0} kg</td>
                   <td><strong>{result?.vehicle2?.netWeight?.toLocaleString() || 0} kg</strong></td>
               </tr>
                )}
           </tbody>
        </table>
 
        <h2 className="print-section">Ergebnis & Auswertung</h2>
        {result && (
        <>
            {/* RESULTS VEHICLE 1 */}
            <div className="print-result-box">
               <div className="print-result-header">{mode === 'single' ? 'Fahrzeug' : 'Zugmaschine'}</div>
               <div>Status: {result.vehicle1?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.vehicle1?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.vehicle1} />
 
               {checkConfiscation(result.vehicle1) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.vehicle1} isTrailer={false} isCombination={false} />
           </div>
 
            {/* RESULTS VEHICLE 2 */}
            {mode === 'combination' && result.vehicle2 && (
            <div className="print-result-box">
               <div className="print-result-header">Anhänger</div>
               <div>Status: {result.vehicle2?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.vehicle2?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.vehicle2} />
 
               {checkConfiscation(result.vehicle2) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.vehicle2} isTrailer={true} isCombination={false} />
           </div>
            )}
 
            {/* RESULTS TOTAL */}
            {mode === 'combination' && result.total && (
            <div className="print-result-box">
               <div className="print-result-header">Gesamtzug</div>
               <table className="print-table" style={{marginBottom: 5}}>
                    <tbody>
                       <tr><th>Zul. Gesamtgewicht Zug</th><td>{totalAllowed || 0} kg</td></tr>
                       <tr><th>Summe Netto-Gewichte</th><td>{result.total?.netWeight?.toLocaleString()} kg</td></tr>
                   </tbody>
               </table>
               <div>Status: {result.total?.isOverloaded ? <span className="print-warning">ÜBERLADEN ({result.total?.percentage?.toFixed(2)}%)</span> : 'In Ordnung'}</div>
                
               <PrintFormulaDisplay result={result.total} />
 
               {checkConfiscation(result.total) && <div className="print-warning" style={{marginTop: '5px'}}>⚠️ Einziehung möglich!</div>}
               <PrintFineDisplay result={result.total} isTrailer={false} isCombination={true} />
           </div>
            )}
        </>
        )}
      </div>

      <div className="bg-blue-600/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-blue-900/10 no-print">
       <div className="flex items-center gap-2 min-w-0">
         {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
         <div className="min-w-0">
           <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><Scale className="w-5 h-5 shrink-0" /><span className="truncate">Überladungsrechner</span></h1>
           <p className="text-blue-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" />{dateTime}</p>
         </div>
       </div>
        {typeof HeaderLogo !== 'undefined' && <HeaderLogo />}
      </div>
      
      <div className="p-2 space-y-2 no-print">
        
        {/* Haupt-Reiter Toggle (Gewicht) */}
        {onSwitch && (
            <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
               <button className="flex-1 py-2 bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200 rounded-lg flex flex-col items-center gap-1 cursor-default">
                   <Scale className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Überladung</span>
               </button>
               <button onClick={onSwitch} className="flex-1 py-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all rounded-lg flex flex-col items-center gap-1">
                   <Trees className="w-5 h-5" /> <span className="text-[10px] font-bold uppercase">Holzgewicht</span>
               </button>
           </div>
        )}
 
        <label className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-100 mb-2 cursor-pointer group">
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isCommercial ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-slate-50'}`}>
               {isCommercial && <CheckSquare className="w-4 h-4 text-white" />}
           </div>
            <input type="checkbox" checked={isCommercial} onChange={(e) => setIsCommercial(e.target.checked)} className="hidden" />
            <div className="flex flex-col">
               <span className={`text-sm font-bold uppercase tracking-wide transition-colors ${isCommercial ? 'text-blue-800' : 'text-slate-600'}`}>Gewerblicher Transport</span>
               <span className="text-[10px] text-slate-400">Prüfung auf Einziehung der Taterträge</span>
           </div>
        </label>
 
        {/* Dezente Checkbox für manuelle Toleranz */}
        <div className="px-2 mb-3 flex items-center justify-end">
             <label className="flex items-center gap-1.5 cursor-pointer group">
               <input type="checkbox" checked={useCustomTolerance} onChange={(e) => setUseCustomTolerance(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 text-slate-600 focus:ring-slate-500 transition-colors" />
               <span className="text-[10px] font-bold uppercase text-slate-400 group-hover:text-slate-600 transition-colors">Eigene Wiegetoleranz (kg) eingeben, sonst Toleranzen der GZA Weil am Rhein</span>
            </label>
        </div>
 
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-100 mb-2">
            <button onClick={() => setMode('single')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${mode === 'single' ? 'bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <Truck className="w-6 h-6" />
               <span className="text-[10px] font-bold uppercase">Einzelfahrzeug</span>
            </button>
            <button onClick={() => setMode('combination')} className={`flex-1 py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${mode === 'combination' ? 'bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
               <Truck className="w-8 h-8" />
               <span className="text-[10px] font-bold uppercase">Fahrzeugkombination</span>
           </button>
        </div>
 
        <div className="grid grid-cols-2 gap-2">
            <div className={`bg-white p-3 rounded-2xl shadow-sm border border-slate-100 ${mode === 'single' ? 'col-span-2' : 'col-span-1'}`}>
               <div className="flex items-center gap-2 mb-2 text-blue-700">
                  <Truck className="w-4 h-4" />
                   <span className="text-xs font-black uppercase tracking-wide">
                       {mode === 'single' ? "Fahrzeug" : "Zugmaschine"}
                   </span>
               </div>
              <div className="space-y-2">
                   {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM (kg)" value={allowedWeight1} onChange={(e) => setAllowedWeight1(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="zGM (kg)" value={allowedWeight1} onChange={(e) => setAllowedWeight1(e.target.value)} />}
                   {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Scale} label="Ist (kg)" value={actualWeight1} onChange={(e) => setActualWeight1(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="Ist (kg)" value={actualWeight1} onChange={(e) => setActualWeight1(e.target.value)} />}
                   
                   {useCustomTolerance && (
                       <div className="pt-2 border-t border-slate-50 mt-2 animate-in fade-in">
                           {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Edit3} label="Toleranzabzug (kg)" value={customTol1} onChange={(e) => setCustomTol1(e.target.value)} placeholder="0" /> : <input className="w-full border rounded p-2 text-sm" placeholder="Toleranz (kg)" value={customTol1} onChange={(e) => setCustomTol1(e.target.value)} />}
                       </div>
                    )}
               </div>
           </div>
 
            {mode === 'combination' && (
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 col-span-1 animate-in slide-in-from-right-2">
                   <div className="flex items-center gap-2 mb-2 text-blue-700">
                       <Box className="w-4 h-4" />
                       <span className="text-xs font-black uppercase tracking-wide">Anhänger</span>
                   </div>
                   <div className="space-y-2">
                       {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM (kg)" value={allowedWeight2} onChange={(e) => setAllowedWeight2(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="zGM (kg)" value={allowedWeight2} onChange={(e) => setAllowedWeight2(e.target.value)} />}
                       {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Scale} label="Ist (kg)" value={actualWeight2} onChange={(e) => setActualWeight2(e.target.value)} /> : <input className="w-full border rounded p-2 text-sm" placeholder="Ist (kg)" value={actualWeight2} onChange={(e) => setActualWeight2(e.target.value)} />}
                       
                       {useCustomTolerance && (
                           <div className="pt-2 border-t border-slate-50 mt-2 animate-in fade-in">
                               {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={Edit3} label="Toleranzabzug (kg)" value={customTol2} onChange={(e) => setCustomTol2(e.target.value)} placeholder="0" /> : <input className="w-full border rounded p-2 text-sm" placeholder="Toleranz (kg)" value={customTol2} onChange={(e) => setCustomTol2(e.target.value)} />}
                           </div>
                       )}
                   </div>
               </div>
            )}
        </div>
 
        {mode === 'combination' && (
             <div className="bg-slate-50 p-3 rounded-2xl shadow-inner border border-slate-200 animate-in slide-in-from-top-2">
               <div className="flex items-center gap-2 mb-2 text-slate-600">
                   <Weight className="w-5 h-5" />
                   <span className="text-sm font-black uppercase tracking-wide">Gesamter Zug</span>
               </div>
                
               <div className="mb-3">
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Gesetzliche Normwerte (zGM Gesamtzug)</label>
                  <select 
                       className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
                       onChange={(e) => {
                           if (e.target.value !== 'custom') setTotalAllowed(e.target.value);
                      }}
                       value={standardTotalWeights.find(opt => opt.val === totalAllowed) ? totalAllowed : (totalAllowed ? "custom" : "")}
                  >
                      <option value="" disabled>Bitte gesetzlichen Wert wählen...</option>
                      <optgroup label="Allgemeine Kombinationen (§ 34 StVZO)">
                          {standardTotalWeights.filter(opt => opt.group.includes('Allgemein')).map((opt) => (
                               <option key={opt.val} value={opt.val}>{opt.detail} - {opt.label}</option>
                          ))}
                      </optgroup>
                      <optgroup label="Kombinierter Verkehr">
                          {standardTotalWeights.filter(opt => opt.group.includes('Kombiniert')).map((opt) => (
                               <option key={opt.val} value={opt.val}>{opt.detail} - {opt.label}</option>
                          ))}
                      </optgroup>
                      <optgroup label="Abweichende Gewichte">
                          <option value="custom">Eigener Wert (manuell unten eingegeben)</option>
                      </optgroup>
                  </select>
               </div>
 
               <div className="space-y-2">
                    {typeof InputWithIcon !== 'undefined' ? <InputWithIcon icon={ShieldCheck} label="zGM Gesamtzug Manuell (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)}/> : <input className="w-full border rounded p-2 text-sm" placeholder="Manuell zGM (kg)" value={totalAllowed} onChange={(e) => setTotalAllowed(e.target.value)} />}
               </div>
           </div>
        )}
      </div>
 
      {result && (
        <div className="bg-slate-100 border-t border-slate-200 p-2 animate-in slide-in-from-bottom-4 duration-500 pb-20 no-print">
          <div className={`grid gap-2 ${mode === 'combination' ? 'grid-cols-2' : 'grid-cols-1'}`}>
             
             {result.vehicle1 && result.vehicle1.isValidInput && (
                <div className={`p-3 rounded-2xl border-2 shadow-sm transition-all flex flex-col justify-between ${result.vehicle1.isOverloaded ? 'bg-white border-red-200' : 'bg-white border-slate-200'}`}>
                   <div>
                       <div className="flex justify-between items-center mb-1.5">
                           <span className="font-bold text-slate-700 flex items-center gap-1.5 text-xs">
                                <Truck className="w-3 h-3 text-slate-400"/> {mode === 'single' ? 'Fahrzeug' : 'Zugm.'}
                           </span>
                           <span className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${result.vehicle1.isOverloaded ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{result.vehicle1.isOverloaded ? 'Überladen' : 'OK'}</span>
                       </div>
                       {result.vehicle1.isOverloaded ? (
                           <div className="text-center py-2">
                                <div className="text-2xl font-black text-red-600 tracking-tighter">
                                   {result.vehicle1.percentage.toFixed(2)} <span className="text-sm">%</span>
                                </div>
                                <div className="inline-block bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-xs font-bold border border-red-100 mt-1">
                                    + {result.vehicle1.difference.toLocaleString()} kg
                                </div>
                           </div>
                       ) : (
                           <div className="flex justify-between items-end mb-1"><span className="text-[10px] text-slate-500">Netto:</span><span className="text-sm font-black text-slate-800">{result.vehicle1.netWeight.toLocaleString()} kg</span></div>
                       )}
                   </div>
 
                    <div>
                        {checkConfiscation(result.vehicle1) && (
                            <div className="mt-2 bg-red-100 border border-red-300 text-red-800 px-2 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 animate-pulse uppercase tracking-wide shadow-sm">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                 <span>⚠️ Einziehung möglich!</span>
                            </div>
                        )}
 
                        {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.vehicle1.actual, tolerance: result.vehicle1.tolerance, net: result.vehicle1.netWeight, allowed: result.vehicle1.allowed, diff: result.vehicle1.difference, percent: result.vehicle1.percentage }} />}
                        <FineDisplay result={result.vehicle1} isTrailer={false} isCombination={false} />
                    </div>
                </div>
             )}
             
            {result.vehicle2 && result.vehicle2.isValidInput && (
                <div className={`p-3 rounded-2xl border-2 shadow-sm transition-all flex flex-col justify-between ${result.vehicle2.isOverloaded ? 'bg-white border-red-200' : 'bg-white border-slate-200'}`}>
                   <div>
                       <div className="flex justify-between items-center mb-1.5"><span className="font-bold text-slate-700 flex items-center gap-1.5 text-xs"><Box className="w-3 h-3 text-slate-400"/> Anhänger</span><span className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${result.vehicle2.isOverloaded ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{result.vehicle2.isOverloaded ? 'Überladen' : 'OK'}</span></div>
                       {result.vehicle2.isOverloaded ? (
                           <div className="text-center py-2">
                                <div className="text-2xl font-black text-red-600 tracking-tighter">
                                   {result.vehicle2.percentage.toFixed(2)} <span className="text-sm">%</span>
                                </div>
                                <div className="inline-block bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-xs font-bold border border-red-100 mt-1">
                                    + {result.vehicle2.difference.toLocaleString()} kg
                                </div>
                           </div>
                       ) : (
                           <div className="flex justify-between items-end mb-1"><span className="text-[10px] text-slate-500">Netto:</span><span className="text-sm font-black text-slate-800">{result.vehicle2.netWeight.toLocaleString()} kg</span></div>
                    )}
                   </div>
                     
                    <div>
                        {checkConfiscation(result.vehicle2) && (
                            <div className="mt-2 bg-red-100 border border-red-300 text-red-800 px-2 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 animate-pulse uppercase tracking-wide shadow-sm">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                 <span>⚠️ Einziehung möglich!</span>
                            </div>
                        )}
 
                        {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.vehicle2.actual, tolerance: result.vehicle2.tolerance, net: result.vehicle2.netWeight, allowed: result.vehicle2.allowed, diff: result.vehicle2.difference, percent: result.vehicle2.percentage }} />}
                        <FineDisplay result={result.vehicle2} isTrailer={true} isCombination={false} />
                    </div>
                 </div>
             )}
          </div>
 
         {result.total && result.total.isValidInput && (
              <div className={`mt-2 p-3 rounded-2xl border-4 shadow-xl transition-all ${result.total.isOverloaded ? 'bg-red-50 border-red-600' : 'bg-slate-50 border-slate-400'}`}>
               <div className="flex justify-between items-center mb-1.5">
                   <span className="font-black text-slate-800 flex items-center gap-1.5 text-base uppercase tracking-wider">
                       <Truck className="w-6 h-6"/> Gesamter Zug
                   </span>
                   <span className={`px-3 py-1 rounded-lg text-sm font-black uppercase ${result.total.isOverloaded ? 'bg-red-600 text-white' : 'bg-slate-600 text-white'}`}>{result.total.isOverloaded ? 'ZUG ÜBERLADEN' : 'ZUG OK'}</span>
               </div>
                   {result.total.isOverloaded ? (
                   <div className="text-center py-4">
                       <div className="text-5xl font-black text-red-600 tracking-tighter drop-shadow-sm">
                           {result.total.percentage.toFixed(2)} <span className="text-2xl">%</span>
                       </div>
                        <div className="text-sm font-bold uppercase text-red-400 mb-2">Gesamt-Überladung</div>
                       <div className="inline-block bg-white text-red-700 px-3 py-1 rounded-lg text-base font-black border border-red-100 shadow-sm">
                            + {result.total.difference.toLocaleString()} kg
                       </div>
                   </div>
                    ) : (
                       <>
                       <div className="flex justify-between items-end mb-2 mt-2">
                           <span className="text-xs font-bold text-slate-500 uppercase">Gewicht (Vorwerfbar):</span>
                           <span className="text-2xl font-black text-slate-900">{result.total.netWeight.toLocaleString()} kg</span>
                          </div>
                       <div className="relative h-4 bg-white rounded-full overflow-hidden border border-slate-300">
                           <div className={`h-full transition-all duration-500 ${result.total.isOverloaded ? 'bg-red-600' : 'bg-slate-600'}`} style={{ width: `${Math.min(100, (result.total.netWeight / result.total.allowed) * 100)}%` }}></div>
                       </div>
                       <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1 uppercase">
                           <span>0 kg</span>
                           <span>Max: {parseFloat(result.total.allowed).toLocaleString()} kg</span>
                       </div>
                       </>
                    )}
 
                    {checkConfiscation(result.total) && (
                        <div className="mt-4 bg-red-100 border border-red-400 text-red-800 px-3 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 animate-pulse uppercase tracking-widest shadow-inner">
                            <AlertTriangle className="w-5 h-5 shrink-0" />
                            <span>⚠️ Einziehung möglich!</span>
                        </div>
                    )}
 
                   {typeof OverloadFormulaDisplay !== 'undefined' && <OverloadFormulaDisplay values={{ actual: result.total.actual, tolerance: result.total.tolerance, net: result.total.netWeight, allowed: result.total.allowed, diff: result.total.difference, percent: result.total.percentage }} isTotal={true} />}
                   <FineDisplay result={result.total} isTrailer={false} isCombination={true} />
               </div>
            )}
          <button onClick={resetForm} className="mt-6 w-full py-2.5 text-slate-400 text-sm hover:text-slate-600 font-bold tracking-wide uppercase transition-colors">Alle Eingaben löschen</button>
          
         {typeof PrintButton !== 'undefined' && <PrintButton />}
        </div>
      )}
     {typeof AppVersionFooter !== 'undefined' && <AppVersionFooter />}
    </div>
  );
}
 
// --- WEIGHT MODULE (COMBINED) ---
function WeightModule({ onBack }) {
  const [subTab, setSubTab] = useState('overload');
  return subTab === 'overload' ? (
      <OverloadCalculator onSwitch={() => setSubTab('wood')} onBack={onBack} />
  ) : (
      typeof WoodCalculator !== 'undefined' ? <WoodCalculator onSwitch={() => setSubTab('overload')} onBack={onBack} /> : <div>WoodCalculator nicht geladen</div>
  );
}
// --- LASHING CALCULATOR ---
function LashingCalculator({ onOpenKnowledge, onBack }) {
  const [lashingType, setLashingType] = useState('nieder'); // Toggle zwischen 'nieder', 'diagonal', 'pkw'
  
  const [allowedWeight, setAllowedWeight] = useState('');
  const [emptyWeight, setEmptyWeight] = useState('');
  const [loadWeight, setLoadWeight] = useState('');
  const FRICTION_OPTIONS = [
    { id: '0.20_dirty', val: 0.20, label: '0,20 µ - Nicht besenrein (verschmutzt)' },
    { id: '0.20_metal', val: 0.20, label: '0,20 µ - Metall auf Metall' },
    { id: '0.20_Kunststoff', val: 0.20, label: '0,20 µ - Kunststoffpalette auf Siebdruckboden' },
    { id: '0.25_gitter', val: 0.25, label: '0,25 µ - Gitterbox auf Siebdruckboden' },
    { id: '0.25_kunststoff', val: 0.25, label: '0,25 µ - Kunststoffpalette auf Siebdruckboden' },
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
    
    let groups = [];
    if (maxWeight > 3500) {
        groups.push({ title: 'LKW bzw. dessen Anhänger (> 3,5t)', items: [{ role: 'Fahrer', code: '122600', cost: '60 €', points: '1 Pkt' }, { role: 'Halter', code: '331618', cost: '270 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }] });
    } else if (lashingType === 'nieder' && (bodyCert === 'L' || bodyCert === 'XL')) {
        groups.push({ title: 'LKW bzw. dessen Anhänger', items: [{ role: 'Fahrer', code: '122600', cost: '60 €', points: '1 Pkt' }, { role: 'Halter', code: '331618', cost: '270 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }] });
    } else {
        groups.push({ title: 'PKW bzw. dessen Anhänger', items: [{ role: 'Fahrer', code: '122100', cost: '35 €', points: '' }, { role: 'Halter', code: '331630', cost: '135 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }] });
        groups.push({ title: 'LKW bzw. dessen Anhänger', items: [{ role: 'Fahrer', code: '122600', cost: '60 €', points: '1 Pkt' }, { role: 'Halter', code: '331618', cost: '270 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }] });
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
  }, [loadWeight, friction, stf, angle, angleBeta, allowedWeight, emptyWeight, fitFront, fitSide, fitRear, wallFront, wallSide, wallRear, bodyCert, isTippingHazard, lashingType]);
  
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
                 <tr><th>Reibbeiwert (µ)</th><td>{friction.toFixed(2)}</td></tr>
                 <tr><th>Vertikalwinkel (a)</th><td>{angle}°</td></tr>
                  <tr><th>Längswinkel (ß)</th><td>{angleBeta}°</td></tr>
             </tbody>
         </table>
          
         {lashingResult && (
         <>
          <div className="print-result-box">
              <div className="print-result-header">Benötigte LC Werte je Gurt</div>
             <div>Gurte vorne (Sicherung nach hinten/seitlich): <strong>{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagRear))} daN</strong></div>
             <div>Gurte hinten (Sicherung nach vorne/seitlich): <strong>{Math.max(Math.ceil(lashingResult.lcDiagSide), Math.ceil(lashingResult.lcDiagFwd))} daN</strong></div>
          </div>

          {/* --- START: NEUER BERECHNUNGSNACHWEIS FÜR AUSDRUCK (DIAGONALZURREN) --- */}
          <div className="mt-6 p-4 border-2 border-slate-300 rounded-xl bg-white text-black">
            <h3 className="text-md font-bold mb-3 border-b-2 border-black pb-1">
              Berechnungsnachweis nach VDI 2700
            </h3>
            <div className="space-y-3">
              <p className="font-semibold">Verfahren: Formschlüssige Ladungssicherung (Diagonalzurren)</p>
              <div className="font-mono text-sm p-4 bg-slate-50 rounded border border-slate-200">
                <p className="font-bold mb-1 text-slate-500">Angewandte Formel:</p>
                <p className="text-base mb-4">LC = (m · g · (c_x - µ_D)) / (2 · (µ_D · cos(a) · cos(ß) + sin(a)))</p>
                
                <div className="pt-4 border-t border-slate-300">
                  <p className="font-bold mb-1 text-slate-500">Eingesetzte Werte (z.B. Längsrichtung, Winkel a = {angle}°, Winkel ß = {angleBeta}°):</p>
                  <p>LC = ({loadWeight || 0} · 9,81 · ({lashingResult.factorForward} - {friction.toFixed(2)})) / (2 · ({friction.toFixed(2)} · cos({angle || 0}°) · cos({angleBeta || 0}°) + sin({angle || 0}°)))</p>
                </div>
              </div>
            </div>
          </div>
          {/* --- ENDE: NEUER BERECHNUNGSNACHWEIS --- */}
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
                          <td>{car.weightClass === '2000' ? '= 2.000 kg' : car.weightClass === '3000' ? '> 2.000 - 3.000 kg' : car.weightClass === '4500' ? '> 3.000 - 4.500 kg' : '-'}</td>
                          <td>{car.exactAngle != null ? `${car.exactAngle}°` : (car.angle === '25' ? '±25°' : car.angle === '10_25' ? '+10° / -25°' : car.angle === '10' ? '±10°' : '-')}</td>
                          <td>{car.orientation === 'forward' ? 'Vorwärts' : car.orientation === 'backward' ? 'Rückwärts' : '-'}</td>
                          <td>{[car.isLast ? 'Letztes Fzg.' : '', car.noChocks ? 'Keine Keile' : ''].filter(Boolean).join(', ') || '-'}</td>
                      </tr>
                  ))}
                  {carsBottom.map((car, idx) => (
                      <tr key={car.id}>
                          <td>Unten - PKW {idx + 1}</td>
                          <td>{car.weightClass === '2000' ? '= 2.000 kg' : car.weightClass === '3000' ? '> 2.000 - 3.000 kg' : car.weightClass === '4500' ? '> 3.000 - 4.500 kg' : '-'}</td>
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
                       <span className={`text-[10px] font-normal leading-tight mt-0.5 ${bodyCert === 'L' ? 'text-indigo-100' : 'text-slate-400'}`}>(Planenauflieger, Hamburger Verdeck, Polensprinter ab Erstzulassung 2017)</span>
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
                       <span className={`text-[10px] font-normal leading-tight mt-0.5 ${bodyCert === 'XL' ? 'text-emerald-100' : 'text-slate-400'}`}>(Zertifizierter Planenauflieger / Festaufbau)</span>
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
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-0.5 ml-1">Vertikalwinkel a</label>
                       <div className="flex gap-1.5">
                           <div className="relative w-full">
                                 <input type="number" min="0" max="90" value={angle} onChange={(e) => setAngle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="z.B. 30" />
                                 <span className="absolute right-3 top-2.5 text-slate-400 font-bold pointer-events-none">°</span>
                           </div>
                           <button onClick={() => { setActiveAngleField('alpha'); setIsMeasureModalOpen(true); }} className="bg-indigo-600 text-white rounded-xl px-3.5 flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-200 no-print" title="Winkel messen"><SpiritLevelIcon className="w-5 h-5" /></button>
                       </div>
                   </div>
  
                   <div className="relative col-span-2 bg-slate-50 p-3 rounded-xl border border-slate-200 mt-1">
                       <label className="block text-xs font-bold text-slate-700 uppercase mb-3 flex items-center gap-1.5"><Calculator className="w-4 h-4 text-indigo-500"/> Längswinkel ß (Tangens-Berechnung)</label>
                       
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
                           <label className="text-xs font-bold text-slate-500 uppercase ml-1 shrink-0 flex-1">Resultierender Winkel ß:</label>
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
                          { role: 'Fahrer', code: '122600', cost: '60 €', points: '1 Pkt' },
                          { role: 'Halter', code: '331618', cost: '270 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                        ]
                      },
                      {
                        title: 'PKW bzw. dessen Anhänger (≤ 3,5t)',
                        items: [
                          { role: 'Fahrer', code: '122100', cost: '35 €', points: '' },
                          { role: 'Halter', code: '331630', cost: '135 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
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
            <PrintButton />
        )}
  
      </div>
     <AppVersionFooter />
    </div>
  );
}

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
  const WAFFG_CATEGORIES = [
    { id: 'messer', label: 'Messer', subtitle: 'Spring-, Fall-, Einhand- & Alltagsmesser', accent: 'bg-red-50 border-red-100', badgeColor: 'bg-red-100 text-red-700' },
    { id: 'hieb', label: 'Hieb- & Schlagwaffen', subtitle: 'Schlagring, Totschläger, Dolch & Co.', accent: 'bg-orange-50 border-orange-100', badgeColor: 'bg-orange-100 text-orange-800' },
    { id: 'verbotene_sw', label: 'Verbotene Schusswaffen', subtitle: 'Vollautomaten, Pumpguns & Tarnwaffen', accent: 'bg-rose-50 border-rose-100', badgeColor: 'bg-rose-100 text-rose-700' },
    { id: 'erlaubnis_sw', label: 'Erlaubnispfl. Schusswaffen', subtitle: 'Pistolen, Langwaffen, Salut & > 7,5 J', accent: 'bg-amber-50 border-amber-100', badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'freie_sw', label: 'Freie Waffen & Sonstige', subtitle: 'SRS (PTB), Druckluft ≤ 7,5 J, Armbrust', accent: 'bg-emerald-50 border-emerald-100', badgeColor: 'bg-emerald-100 text-emerald-700' },
    { id: 'reiz_elektro', label: 'Reizstoff, Elektro & Brand', subtitle: 'Pfeffer, CS-Gas, Taser & Brandsätze', accent: 'bg-yellow-50 border-yellow-100', badgeColor: 'bg-yellow-100 text-yellow-800' },
    { id: 'zubehoer_mun', label: 'Zubehör, Magazine & Munition', subtitle: 'Laser, Nachtsicht, Magazine & Patronen', accent: 'bg-indigo-50 border-indigo-100', badgeColor: 'bg-indigo-100 text-indigo-700' },
    { id: 'regeln', label: 'Verbote (§§ 41–42c, 54)', subtitle: 'Veranstaltungen, Fernverkehr & Zonen', accent: 'bg-purple-50 border-purple-100', badgeColor: 'bg-purple-100 text-purple-700' },
    { id: 'begriffe', label: 'Begriffe (Anlage 1)', subtitle: 'Legaldefinitionen & EU-Kategorien A–C', accent: 'bg-slate-100 border-slate-200', badgeColor: 'bg-slate-200 text-slate-700' }
  ];

  // Regelungen & Verbotsnormen (§§ 41–42c, 54 WaffG) mit eigener Grafik, Straftat & OWi
  const WAFFG_RULES_ITEMS = [
    {
      id: 'rule_42_veranstaltung',
      name: 'Öffentliche Veranstaltungen',
      shortRef: '§ 42 Abs. 1 & Abs. 4a WaffG',
      badge: 'Waffen & Messer verboten',
      status: 'verboten',
      description: 'Verbot des Führens von Waffen (Abs. 1) sowie Messern jeder Art (Abs. 4a) bei Volksfesten, Sportveranstaltungen, Märkten, Messen, Diskotheken, Kinos, Theatern u. Ä. Ausnahmen für Messer nach Abs. 4a S. 2 (z. B. nicht zugriffsbereit > 3 Handgriffe, Berufsausübung, Gastronomie).',
      straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen einer Waffe i. S. d. § 1 Abs. 2 entgegen § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
      owi: '§ 53 Abs. 1 Nr. 21a WaffG (Führen eines Messers entgegen § 42 Abs. 4a S. 1 i. V. m. Abs. 1 – Geldbuße bis 10.000 €; Einziehung möglich § 54 Abs. 2).'
    },
    {
      id: 'rule_42a_fuehren',
      name: 'Führverbot Anscheinswaffen & Messer',
      shortRef: '§ 42a Abs. 1 WaffG',
      badge: 'Führverbot § 42a',
      status: 'fuehrverbot',
      description: 'Verbot des Führens von (1) Anscheinswaffen, (2) Hieb- und Stoßwaffen sowie (3) Einhandmessern und feststehenden Messern über 12 cm Klingenlänge. Ausnahmen nach Abs. 2: Film/Theater, Transport im verschlossenen Behältnis oder berechtigtes Interesse (Nr. 2 & 3).',
      straftat: 'Keine eigenständige Straftat nach § 42a (bei gleichzeitig verbotener Waffe jedoch § 52 Abs. 3 Nr. 1, bei öff. Veranstaltung § 52 Abs. 3 Nr. 9 prüfen).',
      owi: '§ 53 Abs. 1 Nr. 21b WaffG (Führen entgegen § 42a Abs. 1 – Geldbuße bis 10.000 €; Einziehung möglich § 54 Abs. 2).'
    },
    {
      id: 'rule_42b_fernverkehr',
      name: 'Öffentlicher Personenfernverkehr',
      shortRef: '§ 42b Abs. 1 & Abs. 2 WaffG',
      badge: 'Waffen & Messer verboten',
      status: 'fuehrverbot',
      description: 'Verbot des Führens von Waffen (§ 1 Abs. 2) und Messern in Verkehrsmitteln und seitlich umschlossenen Einrichtungen (Bahnhöfe/Haltepunkte) des öffentlichen Personenfernverkehrs sowie nach Bahnanlagen-VO (Abs. 2). Ausnahmen u. a. nicht zugriffsbereiter Transport.',
      straftat: 'Keine eigenständige Straftat nach § 42b (unerlaubtes Führen erlaubnispflichtiger/verbotener Waffen bleibt nach §§ 51, 52 strafbar!).',
      owi: '§ 53 Abs. 1 Nr. 21c WaffG (§ 42b Abs. 1) bzw. Nr. 23 (Rechtsverordnung nach § 42b Abs. 2) – Geldbuße bis 10.000 €; Einziehung möglich § 54 Abs. 2.'
    },
    {
      id: 'rule_42_5_42c_zonen',
      name: 'Verbotszonen & Kontrollbefugnis',
      shortRef: '§ 42 Abs. 5 & § 42c WaffG',
      badge: 'Anlasslose Kontrolle',
      status: 'fuehrverbot',
      description: 'Landesrechtliche Waffen- und Messerverbotszonen (§ 42 Abs. 5; Kleiner Waffenschein ist dort ausdrücklich KEINE Ausnahme!). § 42c WaffG erlaubt zur Durchsetzung von §§ 42, 42b und Verbotszonen das anlasslose Anhalten, Befragen, Inaugenscheinnehmen und Durchsuchen.',
      straftat: 'Keine eigenständige Straftat (zugrunde liegende Verstöße nach §§ 51, 52 WaffG bleiben unberührt).',
      owi: '§ 53 Abs. 1 Nr. 23 WaffG (Zuwiderhandlung gegen Rechtsverordnung nach § 42 Abs. 5 S. 1 – Geldbuße bis 10.000 €; Einziehung möglich § 54 Abs. 2).'
    },
    {
      id: 'rule_41_einzelfall',
      name: 'Waffenverbot für den Einzelfall',
      shortRef: '§ 41 Abs. 1 & Abs. 2 WaffG',
      badge: 'Behördliches Verbot',
      status: 'verboten',
      description: 'Die Waffenbehörde kann einzelnen Personen den Erwerb und Besitz erlaubnisfreier (Abs. 1) oder erlaubnispflichtiger (Abs. 2) Waffen/Munition untersagen (z. B. fehlende Zuverlässigkeit/Eignung oder Gefahrenabwehr). Sofortige Sicherstellung nach § 46 Abs. 4 Nr. 1.',
      straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Zuwiderhandlung gegen vollziehbare Anordnung nach § 41 Abs. 1 S. 1 oder Abs. 2 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
      owi: '§ 53 Abs. 1 Nr. 21 WaffG (Verstoß gegen Auskunftspflicht nach § 39 Abs. 1 S. 1 auch für Betroffene nach § 41 – bis 10.000 €).'
    },
    {
      id: 'rule_54_einziehung',
      name: 'Einziehung & Ausweispflichten',
      shortRef: '§§ 38, 54 WaffG',
      badge: 'Sicherstellung / Einziehung',
      status: 'erlaubnis',
      description: 'Wer eine Waffe führt, muss Personalausweis/Pass und erforderliche Erlaubnisdokumente (WBK, Waffenschein, KWS, Jagdschein) mitführen und Polizeibeamten aushändigen (§ 38). Einziehung von Tatgegenständen regelt § 54 WaffG.',
      straftat: '§ 54 Abs. 1 WaffG: Zwingende Einziehung bei Straftaten nach §§ 51, 52 Abs. 1, 2, 3 Nr. 1–3 und Abs. 5; fakultative Einziehung nach Abs. 2 bei sonstigen Straftaten nach § 52.',
      owi: '§ 53 Abs. 1 Nr. 20 WaffG (Mitführ-/Aushändigungspflicht § 38 – bis 10.000 €); fakultative Einziehung bei allen OWi nach § 53 gemäß § 54 Abs. 2 WaffG.'
    }
  ];

  // Status-Typen: 'frei' | 'fuehrverbot' | 'erlaubnis' | 'verboten'
  const WAFFG_ITEMS = [
    // ==================== 1. MESSER ====================
    {
      id: 'springmesser',
      category: 'messer',
      name: 'Springmesser',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.4.1',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Messer, deren Klingen auf Knopf- oder Hebeldruck hervorschnellen und festgestellt werden können (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.1).',
      besitz: {
        level: 'verboten',
        label: 'Grundsätzlich verboten (§ 2 Abs. 3)',
        detail: 'Ausnahme nur, wenn die Klinge seitlich herausspringt, höchstens 8,5 cm lang und nicht zweiseitig geschliffen ist UND ein berechtigtes Interesse für einhändige Nutzung oder Berufsausübung besteht.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz verbotener Waffe – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1). Bei Ausnahme (seitl. ≤ 8,5 cm): Nr. 1 (Erwerb/Besitz < 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Bei verbotenen Springmessern generell verboten (§ 2 Abs. 3). Bei erlaubter Ausnahme greift das Führverbot nach § 42a Abs. 1 Nr. 3 sowie §§ 42 Abs. 4a, 42b WaffG.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen verbotener Waffe – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1 – Führen einer Waffe).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 3 – einhändig feststellbare Klinge), Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'fallmesser',
      category: 'messer',
      name: 'Fallmesser',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.4.1',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Messer, deren Klingen beim Lösen einer Sperrvorrichtung durch Schwerkraft oder Schleuderbewegung aus dem Griff hervorschnellen und festgestellt werden (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.2).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang (Erwerb, Besitz, Überlassen, Verbringen) ist ohne Ausnahme verboten (nur BKA-Ausnahme nach § 40 Abs. 4 möglich).',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Zuwiderhandlung gegen Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 3 – einhändig feststellbare Klinge), Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'faustmesser',
      category: 'messer',
      name: 'Faustmesser',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.4.2',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Messer mit einem quer zur feststehenden oder feststellbaren Klinge verlaufenden Griff, die bestimmungsgemäß in der geschlossenen Faust geführt werden (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.3).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahme nach § 40 Abs. 3 Satz 1 WaffG nur für Inhaber einer jagdrechtlichen Erlaubnis und Angehörige Leder oder Pelz verarbeitender Berufe zur Berufsausübung.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz ohne Ausnahme § 40 Abs. 3 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Nur im Rahmen der gesetzlichen Ausnahme nach § 40 Abs. 3 Satz 1 zulässig.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen ohne Ausnahme § 40 Abs. 3); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5); bei Klinge > 12 cm zusätzlich Nr. 21b (§ 42a Abs. 1 Nr. 3) – bis 10.000 €.'
      }
    },
    {
      id: 'butterfly',
      category: 'messer',
      name: 'Butterflymesser (Faltmesser)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.4.3',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Faltmesser mit zweigeteilten, schwenkbaren Griffen (Anl. 1 Abschn. 1 UA 2 Nr. 2.1.4).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Erwerb, Besitz, Überlassen, Verbringen und Handel sind verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 3 – einhändig feststellbare Klinge), Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'einhandmesser',
      category: 'messer',
      name: 'Einhandmesser',
      shortRef: '§ 42a Abs. 1 Nr. 3 WaffG',
      status: 'fuehrverbot',
      badge: 'Führverbot § 42a',
      definition: 'Klappmesser mit einhändig feststellbarer Klinge (unabhängig von der Klingenlänge), sofern keine Hieb- und Stoßwaffe nach § 1 Abs. 2 Nr. 2a.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei',
        detail: 'Erwerb und Besitz sind nach dem WaffG frei (keine Waffe i.S.d. § 1 Abs. 2, sofern nicht als Hieb-/Stoßwaffe eingestuft).',
        straftat: 'Keine nach dem WaffG (sofern keine Hieb- und Stoßwaffe).',
        owi: 'Keine nach dem WaffG (Erwerb und Besitz sind frei).'
      },
      fuehren: {
        level: 'verboten',
        label: 'Führverbot (§ 42a Abs. 1 Nr. 3)',
        detail: 'Verboten, außer bei berechtigtem Interesse (§ 42a Abs. 2 Nr. 3, Abs. 3: Beruf, Brauchtum, Sport, allgemein anerkannter Zweck) oder Transport im verschlossenen Behältnis. Zusätzliche Verbote nach §§ 42 Abs. 4a, 42b.',
        straftat: 'Keine nach dem WaffG (sofern keine Hieb- und Stoßwaffe).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 3), Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – jeweils bis 10.000 €. Einziehung möglich (§ 54 Abs. 2).'
      }
    },
    {
      id: 'feststehend12',
      category: 'messer',
      name: 'Feststehendes Messer > 12 cm',
      shortRef: '§ 42a Abs. 1 Nr. 3 WaffG',
      status: 'fuehrverbot',
      badge: 'Führverbot § 42a',
      definition: 'Messer mit feststehender Klinge über 12 cm Klingenlänge (z. B. lange Küchen-, Fahrten- oder Jagdmesser), sofern keine Hieb- und Stoßwaffe.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei',
        detail: 'Erwerb und Besitz sind nach dem WaffG frei.',
        straftat: 'Keine nach dem WaffG (sofern keine Hieb- und Stoßwaffe).',
        owi: 'Keine nach dem WaffG (Erwerb und Besitz sind frei).'
      },
      fuehren: {
        level: 'verboten',
        label: 'Führverbot (§ 42a Abs. 1 Nr. 3)',
        detail: 'Verboten, außer bei berechtigtem Interesse (§ 42a Abs. 2 Nr. 3, Abs. 3) oder Transport im verschlossenen Behältnis. Zusätzliche Verbote nach §§ 42 Abs. 4a, 42b.',
        straftat: 'Keine nach dem WaffG (sofern keine Hieb- und Stoßwaffe).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 3), Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – jeweils bis 10.000 €. Einziehung möglich (§ 54 Abs. 2).'
      }
    },
    {
      id: 'alltagsmesser',
      category: 'messer',
      name: 'Zweihand- / Messer ≤ 12 cm',
      shortRef: '§§ 42 Abs. 4a, 42b WaffG',
      status: 'frei',
      badge: 'Frei (Zonen beachten)',
      definition: 'Zweihändig zu öffnende Taschenmesser (auch feststellbar), nicht feststellbare Einhandmesser oder feststehende Messer bis 12 cm Klingenlänge (keine Waffe).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei',
        detail: 'Erwerb und Besitz sind frei.',
        straftat: 'Keine nach dem WaffG.',
        owi: 'Keine nach dem WaffG.'
      },
      fuehren: {
        level: 'frei',
        label: 'Grundsätzlich erlaubt (Ausnahme: Verbotsbereiche)',
        detail: 'Führen im Alltag erlaubt, aber VERBOTEN bei öffentlichen Veranstaltungen (§ 42 Abs. 4a), im öffentlichen Personenfernverkehr (§ 42b) und in Messerverbotszonen (§ 42 Abs. 5) – außer nicht zugriffsbereit (> 3 Handgriffe) oder gesetzliche Ausnahme.',
        straftat: 'Keine nach dem WaffG.',
        owi: '§ 53 Abs. 1 Nr. 21a (öff. Veranstaltung § 42 Abs. 4a), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Messerverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },

    // ==================== 2. HIEB- & SCHLAGWAFFEN ====================
    {
      id: 'hieb_stoss',
      category: 'hieb',
      name: 'Hieb- & Stoßwaffen (Dolch, Schlagstock, Schwert)',
      shortRef: 'Anl. 1 UA 2 Nr. 1.1 / § 42a',
      status: 'fuehrverbot',
      badge: 'Frei ab 18 / § 42a',
      definition: 'Gegenstände, die ihrem Wesen nach dazu bestimmt sind, unter unmittelbarer Ausnutzung der Muskelkraft durch Hieb, Stoß, Stich, Schlag oder Wurf Verletzungen beizubringen (z. B. Dolche, Bajonette, Kampfmesser, Schwerter, Teleskopschlagstöcke, Tonfas).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb und Besitz sind für volljährige Personen ohne Erlaubnis zulässig.',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1); § 52 Abs. 1 Nr. 3 (Vertrieb im Reisegewerbe/auf Märkten § 35 Abs. 3).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige § 34 Abs. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Führverbot (§ 42a Abs. 1 Nr. 2)',
        detail: 'Führen verboten (Ausnahmen: berechtigtes Interesse nach § 42a Abs. 2 Nr. 3 / Abs. 3 oder Transport im verschlossenen Behältnis). Generelles Verbot bei öffentlichen Veranstaltungen (§ 42 Abs. 1), im Fernverkehr (§ 42b) und in Verbotszonen (§ 42 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öffentlichen Veranstaltungen § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 2), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €. Einziehung möglich (§ 54 Abs. 2).'
      }
    },
    {
      id: 'getarnte_hieb',
      category: 'hieb',
      name: 'Getarnte Hieb- & Stoßwaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.1',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Hieb- oder Stoßwaffen, die ihrer Form nach geeignet sind, einen anderen Gegenstand vorzutäuschen oder mit Gegenständen des täglichen Gebrauchs verkleidet sind (z. B. Stockdegen, Gürtelschnallenmesser, Schirmdegen).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 2 – Hieb-/Stoßwaffe), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5); bei Messerklinge zudem Nr. 21a (§ 42 Abs. 4a) – bis 10.000 €.'
      }
    },
    {
      id: 'schlagring',
      category: 'hieb',
      name: 'Schlagringe',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.2',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Verbotene Schlagwaffen nach Anlage 2 Abschnitt 1 Nr. 1.3.2 WaffG (auch Modelle aus Kunststoff oder mit Deko-/Gürtelschnallen-Optik, wenn als Schlagring einsetzbar).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang (Erwerb, Besitz, Überlassen, Verbringen) ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 2 – Hieb-/Stoßwaffe), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'stahlrute',
      category: 'hieb',
      name: 'Stahlruten & Totschläger',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.2',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Biegsame Schlagwaffen (z. B. aus Spiralfedern/Stahlgliedern mit beschwertem Kopf) zur Verstärkung der Schlagwucht (Anl. 2 Abschn. 1 Nr. 1.3.2).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 2 – Hieb-/Stoßwaffe), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'wurfstern',
      category: 'hieb',
      name: 'Wurfsterne (Shuriken)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.3',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Sternförmige Scheiben, die nach ihrer Beschaffenheit und Handhabung zum Wurf auf ein Ziel bestimmt und geeignet sind, die Gesundheit zu beschädigen.',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 2 – Hieb-/Stoßwaffe), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'nunchaku',
      category: 'hieb',
      name: 'Würgegeräte (Nunchakus)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.8',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Gegenstände, die nach ihrer Beschaffenheit und Handhabung dazu bestimmt sind, durch Drosseln die Gesundheit zu schädigen (Anl. 1 Abschn. 1 UA 2 Nr. 1.2.6; auch Soft-Nunchakus mit fester Verbindung).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'praezisionsschleuder',
      category: 'hieb',
      name: 'Präzisionsschleudern (mit Armstütze)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.7',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Schleudern, die zur Erreichung einer höchstmöglichen Bewegungsenergie eine Armstütze oder vergleichbare Vorrichtung besitzen oder dafür eingerichtet sind – einschließlich einzelner Armstützen (Anl. 1 Abschn. 1 UA 2 Nr. 1.3).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Verboten sind die Schleudern sowie die Armstützen/Vorrichtungen selbst (einfache Schleudern ohne Armstütze fallen nicht unter das WaffG).',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 40 Abs. 5 S. 2 / § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },

    // ==================== 3. VERBOTENE SCHUSSWAFFEN ====================
    {
      id: 'ehem_kriegswaffen',
      category: 'verbotene_sw',
      name: 'Ehemalige Kriegswaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.1',
      status: 'verboten',
      badge: 'Verboten (§ 52 Abs. 1)',
      definition: 'Waffen (§ 1 Abs. 2) aus der Kriegswaffenliste (außer halbautomatische tragbare Schusswaffen) nach Verlust der Kriegswaffeneigenschaft (solange Kriegswaffe: KrWaffKontrG nach § 57 WaffG).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang mit Ausnahme der Unbrauchbarmachung verboten.',
        straftat: '§ 52 Abs. 1 Nr. 1 WaffG (FS 6 Mon. bis 5 J.; bes. schwer Abs. 5: 1–10 J.; Versuch Abs. 2; fahrlässig Abs. 4: bis 2 J.). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 52 Abs. 1 Nr. 1 WaffG (Führen – FS 6 Mon. bis 5 J.); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 52 Abs. 1 Nr. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'vollautomat',
      category: 'verbotene_sw',
      name: 'Vollautomatische Schusswaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.1.1',
      status: 'verboten',
      badge: 'Verbrechen (§ 51)',
      definition: 'Schusswaffen, bei denen durch einmalige Betätigung des Abzugs mehrere Schüsse aus demselben Lauf abgegeben werden können (auch leicht rückbaubare Halbautomaten; Anl. 1 UA 1 Nr. 2.2).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist streng verboten (sofern Kriegswaffe: zusätzlich KrWaffKontrG prüfen).',
        straftat: '§ 51 Abs. 1 WaffG (VERBRECHEN bei Patronenmunition: FS 1–5 J.; bes. schwer Abs. 2: 1–10 J.; minder schwer Abs. 3; fahrlässig Abs. 4: bis 2 J.). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 51 Abs. 1 WaffG (VERBRECHEN – Führen); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 51 Abs. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'pumpgun',
      category: 'verbotene_sw',
      name: 'Verbotene Vorderschaftrepetierflinten',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.1.2',
      status: 'verboten',
      badge: 'Verbrechen (§ 51)',
      definition: 'Vorderschaftrepetierflinten (Pumpguns), bei denen statt des Hinterschafts ein Kurzwaffengriff vorhanden ist ODER die Gesamtlänge < 95 cm ODER die Lauflänge < 45 cm beträgt.',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten (reguläre Vorderschaftrepetierflinten mit Hinterschaft, ≥ 95 cm Gesamt- und ≥ 45 cm Lauflänge sind WBK-pflichtig).',
        straftat: '§ 51 Abs. 1 WaffG (VERBRECHEN bei Patronenmunition: FS 1–5 J.; bes. schwer Abs. 2: 1–10 J.; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 51 Abs. 1 WaffG (VERBRECHEN – Führen); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 51 Abs. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'getarnte_sw',
      category: 'verbotene_sw',
      name: 'Getarnte Schusswaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.2',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Schusswaffen, die ihrer Form nach geeignet sind, einen anderen Gegenstand vorzutäuschen oder mit Gegenständen des täglichen Gebrauchs verkleidet sind (z. B. Schießkugelschreiber, Stockgewehre, Koppelschloss- oder Taschenlampenpistolen).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 52 Abs. 3 Nr. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'wildererwaffe',
      category: 'verbotene_sw',
      name: 'Übermäßig verkürzbare / zerlegbare Schusswaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.3',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Schusswaffen, die über den für Jagd- und Sportzwecke allgemein üblichen Umfang hinaus zusammengeklappt, zusammengeschoben, verkürzt oder schnell zerlegt werden können.',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 52 Abs. 3 Nr. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'kurzwaffe_63',
      category: 'verbotene_sw',
      name: 'Mehrschüssige Kurzwaffen < 6,3 mm (ab BJ 1970)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.5',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Mehrschüssige Kurzwaffen mit Baujahr nach dem 01.01.1970 für Zentralfeuermunition in Kalibern unter 6,3 mm, sofern der Geschossantrieb nicht ausschließlich durch den Zündsatz erfolgt.',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 52 Abs. 3 Nr. 1 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'halbautomat_mag',
      category: 'verbotene_sw',
      name: 'Halbautomaten mit großem eingebautem Magazin',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.6 / 1.2.7',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Halbautomatische Zentralfeuerwaffen mit fest eingebautem Magazin über 20 Patronen bei Kurzwaffen (Nr. 1.2.6) bzw. über 10 Patronen bei Langwaffen (Nr. 1.2.7).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang verboten (Altbesitz vor 13.06.2017 mit WBK nach § 58 Abs. 18 oder BKA-Ausnahme nach § 40 Abs. 4).',
        straftat: 'Ohne WBK: § 52 Abs. 1 Nr. 2b (Kurzwaffe) bzw. § 52 Abs. 3 Nr. 2a (Langwaffe). Sicherstellung/Einziehung § 46 Abs. 3, 4, 7 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 4 (Zuwiderhandlung gegen Anordnung § 46 Abs. 3 S. 1), Nr. 8 (Fund-/Erb-Anzeige § 40 Abs. 5 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ohne Ausnahme nach § 40 Abs. 4 verboten.',
        straftat: 'Ohne Waffenschein: § 52 Abs. 1 Nr. 2b (Kurzwaffe) bzw. § 52 Abs. 3 Nr. 2a (Langwaffe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5), Nr. 20 (Ausweispflicht § 38) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ohne Ausnahme verboten.',
        straftat: 'Über etwaigen unerlaubten Besitz/Führen: § 52 Abs. 1 Nr. 2b / Abs. 3 Nr. 2a WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'verbotene_salut',
      category: 'verbotene_sw',
      name: 'Salutwaffen aus verbotenen Schusswaffen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.8',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Nach Anlage 2 Abschnitt 1 verbotene Schusswaffen (z. B. Vollautomaten), die zu Salutwaffen nach Anlage 1 Abschnitt 1 UA 1 Nr. 1.5 umgebaut wurden.',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang verboten (ohne BKA-Ausnahme nach § 40 Abs. 4; Altbesitzregelung § 58 Abs. 16).',
        straftat: 'Bei fehlender Erlaubnis für Salutwaffen: § 52 Abs. 3 Nr. 2a WaffG. Sicherstellung/Einziehung nach § 46 Abs. 3, 4, 7 WaffG.',
        owi: '§ 53 Abs. 1 Nr. 4 (Zuwiderhandlung gegen Anordnung § 46 Abs. 3 S. 1), Nr. 8 (Fund-/Erb-Anzeige § 40 Abs. 5 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Erlaubnis); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 WaffG (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'verboten',
        label: 'Verboten',
        detail: 'Ausnahmslos verboten.',
        straftat: 'Über den zugrunde liegenden Besitz/das Führen: § 52 Abs. 3 Nr. 2a WaffG.',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },

    // ==================== 4. ERLAUBNISPFLICHTIGE SCHUSSWAFFEN ====================
    {
      id: 'pistole_ha',
      category: 'erlaubnis_sw',
      name: 'Halbautomatische Kurzwaffen (Pistolen)',
      shortRef: 'Anl. 2 Abschn. 2 UA 1',
      status: 'erlaubnis',
      badge: 'WBK / Waffenschein',
      definition: 'Selbstladende Kurzwaffen (Lauf + Verschluss ≤ 30 cm oder Gesamtlänge ≤ 60 cm), bei denen pro Abzugsbetätigung ein Schuss abgegeben wird (Anl. 1 UA 1 Nr. 2.2, 2.5).',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Erwerb und Besitz nur mit Waffenbesitzkarte (WBK) und Bedürfnis (§ 4, §§ 13 ff.).',
        straftat: '§ 52 Abs. 1 Nr. 2b WaffG (bei Patronenmunition: FS 6 Mon.–5 J.; fahrlässig Abs. 4: bis 2 J.); § 52 Abs. 3 Nr. 7 (Überlassen an Nichtberechtigte), Nr. 7a (Aufbewahrung § 36). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 7 (Erb-WBK-Frist § 20 Abs. 1), Nr. 8 (Anzeigepflichten §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Ausnahmen: nicht schuss- und nicht zugriffsbereiter Transport im verschlossenen Behältnis zu bedürfnisumfasstem Zweck (§ 12 Abs. 3 Nr. 2), befugte Jagdausübung (§ 13 Abs. 6).',
        straftat: '§ 52 Abs. 1 Nr. 2b WaffG (Führen ohne Waffenschein – FS 6 Mon.–5 J.; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweis-/WBK-/WS-Mitführpflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei auf zugelassenen Schießstätten (§ 12 Abs. 4) sowie zur befugten Jagd (§ 13 Abs. 6).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (zugrunde liegenden Besitz/Führen nach § 52 Abs. 1 Nr. 2b prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis), Nr. 20 (Schießerlaubnis nicht mitgeführt § 38) – bis 10.000 €.'
      }
    },
    {
      id: 'revolver_langwaffe',
      category: 'erlaubnis_sw',
      name: 'Revolver, Repetier-, Einzellader- & HA-Langwaffen',
      shortRef: 'Anl. 2 Abschn. 2 UA 1',
      status: 'erlaubnis',
      badge: 'WBK / Waffenschein',
      definition: 'Double-Action-/Single-Action-Revolver (keine Halbautomaten nach Anl. 1 UA 1 Nr. 2.2), Repetierwaffen, Einzellader sowie erlaubte halbautomatische Langwaffen.',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Erwerb und Besitz nur mit WBK (Jäger dürfen Langwaffen auf Jahresjagdschein erwerben und müssen binnen 2 Wochen WBK beantragen, § 13 Abs. 3).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); § 52 Abs. 3 Nr. 7 (Überlassen), Nr. 7a (Aufbewahrung § 36). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 7 (WBK-Frist § 13 Abs. 3 / § 20 Abs. 1), Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Ausnahmen: Transport nicht schuss-/zugriffsbereit zu bedürfnisumfasstem Zweck (§ 12 Abs. 3 Nr. 2), befugte Jagdausübung (§ 13 Abs. 6), Sportwettkämpfe (§ 12 Abs. 3 Nr. 3).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein – FS bis 3 J. oder Geldstrafe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweis-/WBK-/WS-/Jagdschein-Mitführpflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei auf Schießstätten (§ 12 Abs. 4) und zur befugten Jagd (§ 13 Abs. 6).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (zugrunde liegenden Besitz/Führen nach § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis), Nr. 20 (Schießerlaubnis nicht mitgeführt § 38) – bis 10.000 €.'
      }
    },
    {
      id: 'feuerwaffe_75j',
      category: 'erlaubnis_sw',
      name: 'Feuerwaffen ≤ 7,5 J mit „F“-Zeichen',
      shortRef: 'Anl. 2 Abschn. 2 UA 3 Nr. 1.1',
      status: 'erlaubnis',
      badge: 'WBK (ohne Bedürfnis)',
      definition: 'Feuerwaffen (Antrieb durch heiße Gase, z. B. Kal. 4 mm M20 / 4 mm Randzünder), deren Geschossen max. 7,5 Joule erteilt werden und die das F-im-Fünfeck tragen.',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (ohne Bedürfnisnachweis)',
        detail: 'Erleichterte Erlaubnis nach Anl. 2 Abschn. 2 UA 3 Nr. 1.1: Bedürfnis (§ 4 Abs. 1 Nr. 4) entfällt, aber Alter, Zuverlässigkeit, Eignung und Sachkunde sind erforderlich.',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); § 52 Abs. 3 Nr. 7a (Aufbewahrung). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Ausnahme: Transport nicht schuss- und nicht zugriffsbereit (§ 12 Abs. 3 Nr. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei auf Schießstätten sowie im befriedeten Besitztum, sofern Geschosse das Grundstück nicht verlassen können (§ 12 Abs. 4 Nr. 1a).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen außerhalb der Ausnahmen des § 12 Abs. 4) – bis 10.000 €.'
      }
    },
    {
      id: 'druckluft_erlaubnis',
      category: 'erlaubnis_sw',
      name: 'Druckluft- / CO₂-Waffen > 7,5 J oder ohne „F“',
      shortRef: 'Anl. 2 Abschn. 2 UA 1 & UA 2 Nr. 1.1',
      status: 'erlaubnis',
      badge: 'WBK / Waffenschein',
      definition: 'Druckluft-, Federdruck- und Kaltgaswaffen mit > 7,5 Joule, ohne F-Zeichen (ohne Altbestand vor 1970 / DDR vor 02.04.1991) ODER mehrschüssig für Geschosse über 30 mm Länge (Nr. 1.1a).',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Erlaubnispflichtig wie scharfe Schusswaffen (vollständige Voraussetzungen des § 4 WaffG).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); § 52 Abs. 3 Nr. 7a (Aufbewahrung). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Ausnahme: Transport nicht schuss- und nicht zugriffsbereit (§ 12 Abs. 3 Nr. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei nur auf zugelassenen Schießstätten (§ 12 Abs. 4).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'pfeilabschuss',
      category: 'erlaubnis_sw',
      name: 'Pfeilabschussgeräte',
      shortRef: 'Anl. 1 UA 1 Nr. 1.2.3 / Anl. 2 UA 1',
      status: 'erlaubnis',
      badge: 'WBK / Waffenschein',
      definition: 'Den Schusswaffen gleichgestellte tragbare Gegenstände (keine Armbrüste), die feste Körper (Pfeile) gezielt verschießen, wobei die Antriebsenergie gespeichert/gehalten werden kann (z. B. Pressluft-Pfeilabschussgeräte).',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Nicht von der Erlaubnispflicht freigestellt (anders als Armbrüste!). Erwerb und Besitz erfordern eine WBK.',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Transport nur nicht schuss- und nicht zugriffsbereit (§ 12 Abs. 3 Nr. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei nur auf Schießstätten (§ 12 Abs. 4).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'salutwaffe',
      category: 'erlaubnis_sw',
      name: 'Salutwaffen (umgebaute Langwaffen)',
      shortRef: 'Anl. 1 UA 1 Nr. 1.5 / § 39b',
      status: 'erlaubnis',
      badge: 'WBK (§ 39b)',
      definition: 'Dauerhaft für Kartuschenmunition abgeänderte Langwaffen (mit Prüfzeichen nach BeschV), sofern Ursprungswaffe nicht nach Anlage 2 Abschn. 1 verboten war.',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 39b WaffG)',
        detail: 'Bedürfnis insbesondere für Theater, Film/TV, Kultur oder Brauchtum (§ 39b Abs. 1). Kein Sachkundenachweis erforderlich (§ 39b Abs. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV für freie Waffen nach § 39b Abs. 3) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Ausnahmen für Theateraufführungen (§ 42 Abs. 4 Nr. 1), Brauchtumsschützen (§ 16 Abs. 2, 4) und Transport (§ 12 Abs. 3 Nr. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei im befriedeten Besitztum mit Zustimmung des Hausrechtsinhabers (§ 12 Abs. 4 Nr. 1b) oder bei Theateraufführungen (§ 12 Abs. 4 Nr. 3a).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'wesentliche_teile',
      category: 'erlaubnis_sw',
      name: 'Wesentliche Teile & Schalldämpfer',
      shortRef: 'Anl. 1 UA 1 Nr. 1.3',
      status: 'erlaubnis',
      badge: 'Wie Hauptwaffe',
      definition: 'Lauf/Gaslauf, Verschluss, Patronen-/Kartuschenlager, Gehäuse/Griffstück (Ober- & Unterteil), Verbrennungskammer, vorgearbeitete Teile sowie Schalldämpfer stehen der jeweiligen Schusswaffe gleich.',
      besitz: {
        level: 'erlaubnis',
        label: 'Erlaubnispflicht wie zugehörige Waffe',
        detail: 'Für erlaubnispflichtige Waffen ist WBK erforderlich. Ausnahmen für WBK-Inhaber: Wechselsysteme gleichen/kleineren Kalibers & Einsteckläufe (Anl. 2 Abschn. 2 UA 2 Nr. 2, 2a; Anzeige § 37a). Jäger: Schalldämpfer für Zentralfeuer-Langwaffen (§ 13 Abs. 9).',
        straftat: 'Wie Hauptwaffe: § 51 Abs. 1 (Teile von Vollautomaten/Pumpguns), § 52 Abs. 1 Nr. 2b (Teile von HA-Kurzwaffen), § 52 Abs. 3 Nr. 1 (sonst. verbotene) oder § 52 Abs. 3 Nr. 2a (erlaubnispflichtige).',
        owi: '§ 53 Abs. 1 Nr. 8 (fehlende Anzeige § 37a bei Erwerb/Austausch), Nr. 19 (WBK-Vorlage § 37g) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Wie zugehörige Waffe',
        detail: 'Ausnahme nach § 12 Abs. 3 Nr. 6 bei vorübergehender Aufbewahrung außerhalb der Wohnung (Entnahme eines wesentlichen Teils, sofern nicht schussfähig zusammenfügbar).',
        straftat: 'Wie Hauptwaffe (§ 51 Abs. 1 / § 52 Abs. 1 Nr. 2b / § 52 Abs. 3 Nr. 1 oder Nr. 2a); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'srs_ohne_ptb',
      category: 'erlaubnis_sw',
      name: 'SRS-Waffen OHNE PTB-/EU-Zeichen',
      shortRef: 'Anl. 2 Abschn. 2 UA 1',
      status: 'erlaubnis',
      badge: 'WBK / Großer WS',
      definition: 'Schreckschuss-, Reizstoff- und Signalwaffen, die weder das deutsche PTB-Zulassungszeichen noch eine notifizierte EU-Konformität nach RL (EU) 2019/69 besitzen.',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Ohne Prüfzeichen entfällt die Erlaubnisfreiheit nach Anl. 2 Abschn. 2 UA 2 Nr. 1.3 vollständig.',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Großer Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Der Kleine Waffenschein gilt hier NICHT!',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Großen Waffenschein – FS bis 3 J. oder Geldstrafe); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Nur mit Schießerlaubnis oder auf Schießstätten (§ 12 Abs. 4).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'schussgeraet_ohne_ptb',
      category: 'erlaubnis_sw',
      name: 'Schussgeräte ohne BeschG-Zulassung',
      shortRef: 'Anl. 1 UA 1 Nr. 1.2.2',
      status: 'erlaubnis',
      badge: 'WBK / Waffenschein',
      definition: 'Tragbare Befestigungsgeräte mit Treibladung, Bolzensetz- oder Schlachtgeräte ohne Bauartzulassung (§ 7 BeschG / PTB) und ohne EG-Maschinenrichtlinien-Nachweis.',
      besitz: {
        level: 'erlaubnis',
        label: 'WBK erforderlich (§ 10 Abs. 1)',
        detail: 'Den Schusswaffen gleichgestellt und erlaubnispflichtig (mit PTB-/EG-Nachweis vom WaffG ausgenommen).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Erwerb/Besitz ohne WBK – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 8 (Anzeigepflicht §§ 37a–37c), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Führen außerhalb befriedeten Besitztums nur mit Erlaubnis.',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Ausnahme nur im Rahmen § 12 Abs. 4.',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (ggf. Besitz-/Führ-Straftat § 52 Abs. 3 Nr. 2a prüfen).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },

    // ==================== 5. FREIE SCHUSSWAFFEN & SONSTIGE ====================
    {
      id: 'srs_ptb',
      category: 'freie_sw',
      name: 'Schreckschuss-, Reizstoff- & Signalwaffen (PTB)',
      shortRef: 'Anl. 2 UA 2 Nr. 1.3 / UA 3 Nr. 2.1',
      status: 'erlaubnis',
      badge: 'Frei ab 18 / KWS',
      definition: 'Schreckschuss-, Reizstoff- und Signalwaffen mit PTB-Zeichen im Kreis oder notifizierter EU-Zulassung nach RL (EU) 2019/69 (Anl. 1 UA 1 Nr. 2.6–2.8).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz sowie Verbringen/Mitnahme nach DE sind ab 18 Jahren erlaubnisfrei.',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige § 34 Abs. 1), Nr. 23 (unsichere Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Kleiner Waffenschein (KWS) erforderlich',
        detail: 'Führen nur mit KWS (§ 10 Abs. 4 Satz 4) + Personalausweis/Pass (§ 38). Transport ohne KWS nur nicht schuss- und nicht zugriffsbereit (§ 12 Abs. 3 Nr. 2). VERBOTEN bei öff. Veranstaltungen (§ 42 Abs. 1), im Fernverkehr (§ 42b) und in Verbotszonen (§ 42 Abs. 5 – KWS ist dort keine Ausnahme!).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Kleinen Waffenschein – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 20 (KWS/Ausweis nicht mitgeführt § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Ohne Erlaubnis zulässig nur im eigenen befriedeten Besitztum mit Zustimmung des Hausrechtsinhabers (§ 12 Abs. 4 Nr. 1b), auf Schießstätten, zur Vogelabwehr in der Landwirtschaft, im Theater oder als Startzeichen (§ 12 Abs. 4 Nr. 3–5) sowie bei Notwehr.',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (bei gleichzeitigem Führen ohne KWS: § 52 Abs. 3 Nr. 2a).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis außerhalb der Ausnahmen des § 12 Abs. 4) – bis 10.000 €.'
      }
    },
    {
      id: 'druckluft_frei',
      category: 'freie_sw',
      name: 'Druckluft- / CO₂-Waffen ≤ 7,5 J („F“-Zeichen)',
      shortRef: 'Anl. 2 Abschn. 2 UA 2 Nr. 1.1 / 1.2',
      status: 'erlaubnis',
      badge: 'Frei ab 18 / Führen WS',
      definition: 'Druckluft-, Federdruck- und Kaltgaswaffen (inkl. Paintball/Softair > 0,5 J bis 7,5 J) mit F-im-Fünfeck (nicht mehrschüssig > 30 mm Geschosslänge) sowie Altbestand vor 01.01.1970 (DDR: vor 02.04.1991).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz und Verbringen sind ab 18 Jahren erlaubnisfrei.',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige), Nr. 23 (unsichere Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Kein Führen ohne Waffenschein (auch nicht mit KWS!). Transport nur nicht schuss- und nicht zugriffsbereit im verschlossenen Behältnis (§ 12 Abs. 3 Nr. 2). Häufig zudem Anscheinswaffe (§ 42a).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21b (Anscheinswaffe § 42a Abs. 1 Nr. 1), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5), Nr. 20 (Ausweispflicht § 38) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis erforderlich (§ 10 Abs. 5)',
        detail: 'Erlaubnisfrei auf Schießstätten oder im befriedeten Besitztum, sofern Geschosse das Grundstück nicht verlassen können (§ 12 Abs. 4 Nr. 1a).',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (bei gleichzeitigem Führen ohne WS: § 52 Abs. 3 Nr. 2a).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen außerhalb der Ausnahmen des § 12 Abs. 4 Nr. 1a) – bis 10.000 €.'
      }
    },
    {
      id: 'armbrust',
      category: 'freie_sw',
      name: 'Armbrüste',
      shortRef: 'Anl. 2 Abschn. 2 UA 2 Nr. 1.8 / 3.2',
      status: 'frei',
      badge: 'Frei ab 18',
      definition: 'Den Schusswaffen gleichgestellte tragbare Gegenstände, bei denen Muskelkraft durch eine Sperrvorrichtung gespeichert wird (Anl. 1 Abschn. 1 UA 1 Nr. 1.2.3).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz, Herstellung, Handel und Verbringen sind ab 18 Jahren erlaubnisfrei (Nr. 1.8, 4.2, 7.7).',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige), Nr. 23 (unsichere Aufbewahrung AWaffV) – bis 10.000 €.'
      },
      fuehren: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (Nr. 3.2)',
        detail: 'Führen ist erlaubnisfrei, aber VERBOTEN bei öffentlichen Veranstaltungen (§ 42 Abs. 1), im Personenfernverkehr (§ 42b) und in Waffenverbotszonen (§ 42 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öffentlicher Veranstaltung § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'frei',
        label: 'Kein Schießen i.S.d. WaffG',
        detail: 'Keine waffenrechtliche Schießerlaubnis erforderlich (kein Lauf, keine Munition nach Anl. 1 Abschn. 2 Nr. 7).',
        straftat: 'Keine nach dem WaffG.',
        owi: 'Keine nach dem WaffG.'
      }
    },
    {
      id: 'lunte_funken',
      category: 'freie_sw',
      name: 'Vorderlader: Lunten- & Funkenzündung (< 1871)',
      shortRef: 'Anl. 2 Abschn. 2 UA 2 Nr. 1.6 / 3.1',
      status: 'frei',
      badge: 'Frei ab 18',
      definition: 'Schusswaffen mit Lunten- oder Funkenzündung (z. B. Steinschlosspistole/-gewehr), deren historisches Modell vor dem 01.01.1871 entwickelt worden ist.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz, Herstellung und Handel sind ab 18 Jahren erlaubnisfrei (Nr. 1.6, 4.1).',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (Nr. 3.1)',
        detail: 'Führen erlaubnisfrei, aber VERBOTEN bei öffentlichen Veranstaltungen (§ 42 Abs. 1), im Fernverkehr (§ 42b) und in Verbotszonen (§ 42 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öff. Veranstaltung § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis + SprengG erforderlich',
        detail: 'Schießen nur auf Schießstätten (§ 12 Abs. 4) oder mit Schießerlaubnis (§ 10 Abs. 5); für Schwarzpulver ist eine sprengstoffrechtliche Erlaubnis (§ 27 SprengG) nötig.',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (Umgang mit Schwarzpulver ohne Erlaubnis: § 40 SprengG).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'perkussion',
      category: 'freie_sw',
      name: 'Vorderlader: Perkussion & Zündnadel (< 1871)',
      shortRef: 'Anl. 2 Abschn. 2 UA 2 Nr. 1.5 / 1.7',
      status: 'erlaubnis',
      badge: 'Frei ab 18 / Führen WS',
      definition: 'Einläufige Einzellader-Perkussionswaffen (Zündhütchenzündung) sowie Zündnadelwaffen, deren historisches Modell vor dem 01.01.1871 entwickelt worden ist.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz, Handel und Verbringen sind ab 18 Jahren erlaubnisfrei (Nr. 1.5, 1.7, 5.1, 5.2). Mehrschüssige Perkussionswaffen (z. B. Revolver) sind WBK-pflichtig!',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'erlaubnis',
        label: 'Waffenschein erforderlich (§ 10 Abs. 4)',
        detail: 'Anders als Lunten-/Funkenzündung ist das Führen NICHT erlaubnisfrei! Transport nur nicht schuss- und nicht zugriffsbereit (§ 12 Abs. 3 Nr. 2).',
        straftat: '§ 52 Abs. 3 Nr. 2a WaffG (Führen ohne Waffenschein – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 20 (Ausweispflicht § 38), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      },
      schiessen: {
        level: 'erlaubnis',
        label: 'Schießerlaubnis + SprengG erforderlich',
        detail: 'Schießen nur auf Schießstätten (§ 12 Abs. 4) oder mit Schießerlaubnis (§ 10 Abs. 5); für Schwarzpulver ist § 27 SprengG erforderlich.',
        straftat: 'Keine eigenständige Schieß-Straftat im WaffG (Schwarzpulver ohne Erlaubnis: § 40 SprengG; ggf. Führen § 52 Abs. 3 Nr. 2a).',
        owi: '§ 53 Abs. 1 Nr. 3 WaffG (Schießen ohne Schießerlaubnis) – bis 10.000 €.'
      }
    },
    {
      id: 'dekowaffe',
      category: 'freie_sw',
      name: 'Unbrauchbar gemachte Schusswaffen (Dekowaffen)',
      shortRef: 'Anl. 1 UA 1 Nr. 1.4 / § 37d',
      status: 'fuehrverbot',
      badge: 'Anzeigepflicht / § 42a',
      definition: 'Dauerhaft nach DVO (EU) 2015/2403 deaktivierte Schusswaffen mit EU-Deaktivierungsbescheinigung und amtlicher Kennzeichnung.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 J. (Anzeigepflicht § 37d)',
        detail: 'Erwerb, Besitz und Überlassen erlaubnisfrei (Anl. 2 UA 2 Nr. 2b), aber zwingend binnen 2 Wochen der Waffenbehörde anzuzeigen (§ 37d Abs. 1, 3). Ohne EU-Deaktivierungsbescheinigung gilt die Waffe als scharf!',
        straftat: 'Ohne gültige EU-Deaktivierung: Straftat wie scharfe Schusswaffe (§ 51 / § 52 WaffG)! Bei § 41-Verbot: § 52 Abs. 3 Nr. 8.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Anzeige nach § 37d Abs. 1/2), Nr. 1 (Erwerb/Besitz < 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Führverbot als Anscheinswaffe (§ 42a Abs. 1 Nr. 1)',
        detail: 'Zwar nach Anl. 2 UA 2 Nr. 3.3 vom Waffenschein befreit, fällt aber regelmäßig als Anscheinswaffe (Anl. 1 UA 1 Nr. 1.6.3) unter das Führverbot des § 42a! Transport nur im verschlossenen Behältnis.',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öffentlicher Veranstaltung § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe).',
        owi: '§ 53 Abs. 1 Nr. 21b (§ 42a Abs. 1 Nr. 1 – Anscheinswaffe), Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Verbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'anscheinswaffe',
      category: 'freie_sw',
      name: 'Anscheinswaffen & Softair ≤ 0,5 J / Nachbildungen',
      shortRef: 'Anl. 1 UA 1 Nr. 1.6 / § 42a Abs. 1 Nr. 1',
      status: 'fuehrverbot',
      badge: 'Führverbot § 42a',
      definition: 'Spielzeug-Schusswaffen ≤ 0,5 Joule sowie täuschend echte Nachbildungen von Feuerwaffen (Anl. 2 Abschn. 3 UA 2 Nr. 1 & 4), sofern nicht erkennbar als Spielzeug (z. B. Neonfarben oder ±50 % Größe).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei (vom WaffG ausgenommen)',
        detail: 'Erwerb und Besitz sind vom WaffG ausgenommen (Anl. 2 Abschn. 3 UA 2). Ausnahme gilt nicht, wenn mit gebräuchlichem Werkzeug auf > 0,5 J änderbar.',
        straftat: 'Keine nach dem WaffG (sofern nicht auf > 0,5 J manipuliert).',
        owi: 'Keine nach dem WaffG (Erwerb und Besitz sind frei).'
      },
      fuehren: {
        level: 'verboten',
        label: 'Führverbot (§ 42a Abs. 1 Nr. 1)',
        detail: 'Das Führen in der Öffentlichkeit ist verboten. Ausnahmen nur für Foto-/Film-/Theateraufnahmen (§ 42a Abs. 2 Nr. 1) und Transport im verschlossenen Behältnis (§ 42a Abs. 2 Nr. 2). Kein „berechtigtes Interesse“ nach Nr. 3!',
        straftat: 'Keine nach dem WaffG.',
        owi: '§ 53 Abs. 1 Nr. 21b WaffG (Führen einer Anscheinswaffe entgegen § 42a Abs. 1 Nr. 1) – bis 10.000 €. Einziehung möglich (§ 54 Abs. 2).'
      }
    },
    {
      id: 'blasrohr_harpune',
      category: 'freie_sw',
      name: 'Blasrohre & Harpunengeräte',
      shortRef: 'Anl. 2 Abschn. 3 UA 1 & UA 2 Nr. 2',
      status: 'frei',
      badge: 'Weitgehend frei',
      definition: 'Blasrohre (Antrieb durch Muskelkraft ohne Energiespeicherung, UA 2 Nr. 2) sowie Unterwassersportgeräte ohne Munition (Harpunengeräte, UA 1).',
      besitz: {
        level: 'frei',
        label: 'Blasrohr frei / Harpune frei ab 18 J.',
        detail: 'Blasrohre sind vom WaffG mit Ausnahme des § 42a ausgenommen. Auf Harpunengeräte sind nur § 2 Abs. 1 (Volljährigkeit ab 18 J.) und § 41 (Einzelfallverbot) anzuwenden.',
        straftat: 'Bei Harpunengeräten: § 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: 'Bei Harpunengeräten: § 53 Abs. 1 Nr. 1 (Erwerb/Besitz < 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'frei',
        label: 'Erlaubnisfrei (Zonen/§ 42a beachten)',
        detail: 'Kein Waffenschein erforderlich; bei Blasrohren greift lediglich § 42a, falls Anscheinswaffen-Optik vorliegt.',
        straftat: 'Keine nach dem WaffG.',
        owi: 'Ggf. § 53 Abs. 1 Nr. 21b (nur sofern Blasrohr als Anscheinswaffe i. S. d. § 42a gilt) – bis 10.000 €.'
      }
    },

    // ==================== 6. REIZSTOFF, ELEKTRO & BRAND ====================
    {
      id: 'reizstoff_ptb',
      category: 'reiz_elektro',
      name: 'Reizstoffsprühgeräte MIT PTB-Zeichen (z. B. CS-Gas)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.5 / § 3 Abs. 2',
      status: 'frei',
      badge: 'Frei ab 14 J.',
      definition: 'Sprühgeräte mit amtlich als gesundheitlich unbedenklich zugelassenen Reizstoffen (Reichweiten- & Sprühdauerbegrenzung) und amtlichem PTB-Prüfzeichen.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 14 Jahren (§ 3 Abs. 2)',
        detail: 'Jugendliche ab 14 Jahren dürfen abweichend von § 2 Abs. 1 Umgang mit amtlich geprüften Reizstoffsprühgeräten haben (§ 3 Abs. 2 WaffG).',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz durch Kinder < 14 J.), Nr. 16 (Überlassen an Kinder < 14 J.) – bis 10.000 €.'
      },
      fuehren: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 14 J. (Verbotsbereiche beachten)',
        detail: 'Führen im Alltag ab 14 Jahren erlaubt, aber VERBOTEN bei öffentlichen Veranstaltungen (§ 42 Abs. 1), im Personenfernverkehr (§ 42b) und in Waffenverbotszonen (§ 42 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öffentlichen Veranstaltungen § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'tierabwehrspray',
      category: 'reiz_elektro',
      name: 'Pfefferspray (als Tierabwehrspray gekennzeichnet)',
      shortRef: '§ 1 Abs. 2 Nr. 2a WaffG',
      status: 'frei',
      badge: 'Keine Waffe (WaffG)',
      definition: 'Reizstoffsprays mit OC (Oleoresin Capsicum), die eindeutig und dauerhaft als „Tierabwehrspray“ gekennzeichnet und bestimmungsgemäß zur Abwehr von Tieren bestimmt sind.',
      besitz: {
        level: 'frei',
        label: 'Vom WaffG nicht erfasst',
        detail: 'Da bestimmungsgemäß zur Tierabwehr gedacht, liegt keine Waffe nach § 1 Abs. 2 WaffG vor. Fehlt die Tierabwehr-Kennzeichnung, handelt es sich um eine verbotene Waffe (Nr. 1.3.5)!',
        straftat: 'Keine nach dem WaffG (sofern eindeutig als Tierabwehrspray gekennzeichnet; Einsatz gegen Menschen ohne Notwehr § 32 StGB ist gefährliche KV § 224 StGB).',
        owi: 'Keine nach dem WaffG.'
      },
      fuehren: {
        level: 'frei',
        label: 'Nach WaffG frei (VersammlG/Hausrecht beachten)',
        detail: 'Führen nach WaffG frei; bei öffentlichen Versammlungen jedoch Verbot als gefährlicher Gegenstand nach VersammlG sowie ggf. Hausrecht/Beförderungsbedingungen beachten.',
        straftat: 'Keine nach dem WaffG (bei öffentlichen Versammlungen ggf. Verstoß gegen das Versammlungsgesetz prüfen).',
        owi: 'Keine nach dem WaffG.'
      }
    },
    {
      id: 'reizstoff_verboten',
      category: 'reiz_elektro',
      name: 'Reizstoffsprühgeräte OHNE PTB (oder > 2 m)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.5',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Gegenstände mit Reiz- oder anderen Wirkstoffen gegen Menschen ohne amtliche Zulassung/PTB-Prüfzeichen (z. B. Pfefferspray ohne Tierabwehr-Aufdruck, CS-Spray aus dem Ausland ohne PTB).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang (Erwerb, Besitz, Überlassen, Verbringen) ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'elektro_ptb',
      category: 'reiz_elektro',
      name: 'Elektroimpulsgeräte MIT PTB-Prüfzeichen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.6',
      status: 'frei',
      badge: 'Frei ab 18 J.',
      definition: 'Kontakt-Elektroschocker, die amtlich als gesundheitlich unbedenklich zugelassen sind und das amtliche PTB-Prüfzeichen im Trapez tragen.',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb und Besitz sind für Volljährige ohne Erlaubnis zulässig (Waffe i. S. d. § 1 Abs. 2 Nr. 2a).',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige) – bis 10.000 €.'
      },
      fuehren: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 J. (Verbotsbereiche beachten)',
        detail: 'Führen im Alltag ab 18 J. erlaubt, aber VERBOTEN bei öffentlichen Veranstaltungen (§ 42 Abs. 1), im Personenfernverkehr (§ 42b) und in Waffenverbotszonen (§ 42 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 9 WaffG (Führen bei öffentlichen Veranstaltungen § 42 Abs. 1 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'elektro_verboten',
      category: 'reiz_elektro',
      name: 'Elektroschocker OHNE PTB & Distanz-Taser',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.6 / 1.4.4',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Elektroimpulsgeräte ohne amtliches PTB-Prüfzeichen (z. B. als Taschenlampe/Handy getarnt oder Importgeräte) sowie sämtliche Distanz-Elektroimpulsgeräte (Air-Taser mit verschossenen Elektroden/Flüssigkeitsstrahl).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten (Ausnahme nach Nr. 1.4.4 nur für bestimmungsgemäße Viehtreiber in der Tierhaltung).',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },
    {
      id: 'brand_flamme',
      category: 'reiz_elektro',
      name: 'Brandsätze (Molotow-Cocktail) & Explosivgegenstände',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.3.4 / § 40 Abs. 1',
      status: 'verboten',
      badge: 'Verboten (§ 52 Abs. 1)',
      definition: 'Gegenstände, bei denen leicht entflammbare Stoffe so verteilt und entzündet werden, dass schlagartig ein Brand entstehen kann (z. B. Molotow-Cocktail), oder Explosivgegenstände (Anl. 1 UA 2 Nr. 1.2.5). Auch Anleitung zur Herstellung verboten (§ 40 Abs. 1)!',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang sowie das Anleiten/Auffordern zur Herstellung (§ 40 Abs. 1) sind streng verboten (Ausnahme nur SprengG-Inhaber nach § 40 Abs. 3 S. 2).',
        straftat: '§ 52 Abs. 1 Nr. 1 WaffG (FS 6 Mon. bis 5 J.; bes. schwer Abs. 5: 1–10 J.; Versuch Abs. 2; fahrlässig Abs. 4); § 52 Abs. 1 Nr. 4 (Anleitung zur Herstellung § 40 Abs. 1). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 1 Nr. 1 WaffG (Führen – FS 6 Mon. bis 5 J.); bei öff. Veranstaltung zusätzlich § 52 Abs. 3 Nr. 9 (§ 42 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 21c (Personenfernverkehr § 42b Abs. 1), Nr. 23 (Waffenverbotszone § 42 Abs. 5) – bis 10.000 €.'
      }
    },

    // ==================== 7. ZUBEHÖR, MAGAZINE & MUNITION ====================
    {
      id: 'zielscheinwerfer_laser',
      category: 'zubehoer_mun',
      name: 'Zielscheinwerfer & Laser-Zielpunktprojektoren',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.4.1',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Für Schusswaffen bestimmte Vorrichtungen, die das Ziel beleuchten (Zielscheinwerfer, auch Infrarot) oder markieren (Laser / Zielpunktprojektoren; Anl. 1 UA 1 Nr. 4.1, 4.2).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Bereits der bloße Besitz eines für Schusswaffen bestimmten Zielscheinwerfers oder Lasers (auch unmontiert) ist verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Das Führen ist ausnahmslos verboten.',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      }
    },
    {
      id: 'nachtsicht_montage',
      category: 'zubehoer_mun',
      name: 'Nachtsicht- / Nachtzielgeräte mit Waffenmontage',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.4.2',
      status: 'verboten',
      badge: 'Verboten (Jagd-Ausn.)',
      definition: 'Nachtsicht- und Nachtzielgeräte mit Montagevorrichtung für Schusswaffen sowie Nachtsichtvorsätze/-aufsätze für Zielfernrohre mit Bildwandler oder elektronischer Verstärkung (Anl. 1 UA 1 Nr. 4.3).',
      besitz: {
        level: 'verboten',
        label: 'Grundsätzlich verboten (§ 2 Abs. 3)',
        detail: 'Ausnahme nach § 40 Abs. 3 S. 4–6 WaffG: Inhaber eines gültigen Jagdscheins (§ 15 Abs. 2 BJagdG) dürfen Nachtsichtvorsätze und -aufsätze für jagdliche Zwecke besitzen/nutzen (ebenso Waffenhändler § 21). Vollständige Nachtzielgeräte mit Absehen bleiben verboten!',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz ohne Ausnahme § 40 Abs. 3 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (außer Jagd-Ausnahme § 40 Abs. 3)',
        detail: 'Nur im Rahmen der Ausnahme des § 40 Abs. 3 S. 4 (Vorsatz-/Aufsatzgeräte durch Jagdscheininhaber zu jagdlichen Zwecken; Landesjagdrecht beachten).',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Führen ohne Ausnahme § 40 Abs. 3 – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4).',
        owi: '§ 53 Abs. 1 Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      }
    },
    {
      id: 'verbotene_magazine',
      category: 'zubehoer_mun',
      name: 'Große Wechselmagazine & Magazingehäuse',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.2.4.3–1.2.4.5',
      status: 'verboten',
      badge: 'Verboten (>10 / >20)',
      definition: 'Wechselmagazine (und Magazingehäuse) für Zentralfeuermunition mit Kapazität > 20 Patronen für Kurzwaffen (Nr. 1.2.4.3) bzw. > 10 Patronen für Langwaffen (Nr. 1.2.4.4).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang verboten (Altbesitz vor 13.06.2017 nur mit fristgerechter Anzeige § 58 Abs. 17 oder BKA-Ausnahme § 40 Abs. 4). Dual-Use-Magazine gelten als Kurzwaffenmagazin, außer Besitzer hat eine passende Langwaffen-WBK.',
        straftat: 'Nr. 1.2.4.3–1.2.4.5 sind in § 52 Abs. 3 Nr. 1 NICHT aufgezählt (daher bloßer Magazinbesitz keine Straftat nach § 52 Abs. 3 Nr. 1; aber Einziehung/Sicherstellung § 46 Abs. 3, 4, 7; in Waffe eingesetzt -> Kat. A!).',
        owi: '§ 53 Abs. 1 Nr. 4 (Zuwiderhandlung gegen behördliche Anordnung § 46 Abs. 3 S. 1), Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1) – bis 10.000 €.'
      },
      fuehren: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Ohne Anzeigebescheinigung (§ 37h / § 58 Abs. 17) oder BKA-Ausnahme (§ 40 Abs. 4) unzulässig.',
        straftat: 'Keine eigenständige Straftat nach § 52 Abs. 3 Nr. 1 für das bloße Magazin (sofern keine verbotene Schusswaffe vorliegt).',
        owi: '§ 53 Abs. 1 Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      }
    },
    {
      id: 'munition_erlaubnis',
      category: 'zubehoer_mun',
      name: 'Erlaubnispflichtige Munition (Patronen & PM II)',
      shortRef: 'Anl. 2 Abschn. 2 UA 1 / § 10 Abs. 3',
      status: 'erlaubnis',
      badge: 'WBK / MES / Jagdsch.',
      definition: 'Patronenmunition für scharfe Schusswaffen (Anl. 1 UA 3 Nr. 1.1), hülsenlose Munition (Nr. 1.3) sowie pyrotechnische Munition der Klasse PM II.',
      besitz: {
        level: 'erlaubnis',
        label: 'Erlaubnis erforderlich (§ 10 Abs. 3)',
        detail: 'Erwerb und Besitz nur mit Munitionserwerbseintrag in der WBK, Munitionserwerbsschein (MES), Wiederladeschein (§ 27 SprengG) oder Jahresjagdschein für Langwaffenmunition (§ 13 Abs. 5).',
        straftat: '§ 52 Abs. 3 Nr. 2b WaffG (Erwerb/Besitz ohne Erlaubnis – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4); § 52 Abs. 3 Nr. 7 (Überlassen an Nichtberechtigte), Nr. 7a (unsichere Aufbewahrung § 36). Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Anzeige Abhandenkommen § 37b Abs. 3 / Fund § 37c Abs. 1), Nr. 23 (Aufbewahrung AWaffV) – bis 10.000 €.'
      }
    },
    {
      id: 'munition_frei',
      category: 'zubehoer_mun',
      name: 'Erlaubnisfreie Munition (Kartuschen & PM I)',
      shortRef: 'Anl. 2 Abschn. 2 UA 2 Nr. 1.4, 1.9, 1.10',
      status: 'frei',
      badge: 'Frei ab 18 J.',
      definition: 'Kartuschenmunition für PTB-SRS-Waffen (Nr. 1.4), Salutwaffen/Schussapparate (Nr. 1.9) sowie pyrotechnische Munition der Klasse PM I mit Zulassungszeichen (Nr. 1.10).',
      besitz: {
        level: 'frei',
        label: 'Erlaubnisfrei ab 18 Jahren (§ 2 Abs. 1)',
        detail: 'Erwerb, Besitz und Verbringen sind ab 18 Jahren erlaubnisfrei.',
        straftat: '§ 52 Abs. 3 Nr. 8 WaffG (Verstoß gegen vollziehbares Einzelfall-Waffenverbot § 41 Abs. 1).',
        owi: '§ 53 Abs. 1 Nr. 1 (Erwerb/Besitz unter 18 J.), Nr. 16 (Überlassen an Minderjährige § 34 Abs. 1) – bis 10.000 €.'
      }
    },
    {
      id: 'munition_verboten_strafbar',
      category: 'zubehoer_mun',
      name: 'Verbotene Munition (Hartkern, Treibspiegel, Kleinschrot)',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.5.3–1.5.7',
      status: 'verboten',
      badge: 'Verboten (§ 52)',
      definition: 'Treibspiegelmunition für gezogene Läufe (1.5.3), Hartkern-/panzerbrechende/Spreng-/Brand-/Leuchtspurmunition (1.5.4), verletzungsfähige Knall-/Reizkartuschen > 1,5 m (1.5.5), Kleinschrotmunition (1.5.6) sowie Kriegswaffen-/Behördenmunition (1.5.7).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Jeglicher Umgang ist verboten (nur BKA-Ausnahme nach § 40 Abs. 4 möglich).',
        straftat: '§ 52 Abs. 3 Nr. 1 WaffG (Erwerb/Besitz/Überlassen/Verbringen – FS bis 3 J. oder Geldstrafe; fahrlässig Abs. 4). Zwingende Einziehung § 54 Abs. 1.',
        owi: '§ 53 Abs. 1 Nr. 8 (unterlassene Fund-/Erb-Anzeige § 40 Abs. 5 S. 1), Nr. 4 (Anordnung § 46 Abs. 3 S. 1) – bis 10.000 €.'
      }
    },
    {
      id: 'munition_betaeubung_reiz',
      category: 'zubehoer_mun',
      name: 'Betäubungs- & ungeprüfte Reizstoffgeschosse/-kartuschen',
      shortRef: 'Anl. 2 Abschn. 1 Nr. 1.5.1 / 1.5.2',
      status: 'verboten',
      badge: 'Verboten',
      definition: 'Geschosse mit Betäubungsstoffen zu Angriffs-/Verteidigungszwecken (1.5.1) sowie Geschosse/Kartuschenmunition mit Reizstoffen ohne amtliches Prüfzeichen (1.5.2).',
      besitz: {
        level: 'verboten',
        label: 'Verboten (§ 2 Abs. 3)',
        detail: 'Umgang ist verboten; Sicherstellung und Einziehung durch Waffenbehörde nach § 46 Abs. 3, 4, 7 WaffG.',
        straftat: 'Nr. 1.5.1/1.5.2 sind nicht in § 52 Abs. 3 Nr. 1 genannt; bei erlaubnispflichtiger Munition ohne Erlaubnis greift jedoch § 52 Abs. 3 Nr. 2b WaffG (FS bis 3 J. oder Geldstrafe).',
        owi: '§ 53 Abs. 1 Nr. 4 (Zuwiderhandlung gegen behördliche Anordnung § 46 Abs. 3 S. 1), Nr. 8 (Fund-/Erb-Anzeige § 40 Abs. 5 S. 1) – bis 10.000 €.'
      }
    }
  ];

  // Begriffsbestimmungen aus Anlage 1 (zu § 1 Abs. 4) WaffG
  const WAFFG_DEFINITIONS = [
    {
      groupId: 'abschn2',
      groupTitle: 'Waffenrechtliche Begriffe (Umgang & Zugriff)',
      groupRef: 'Anlage 1 Abschnitt 2 WaffG',
      items: [
        { nr: 'Nr. 1', term: 'Erwerben', text: 'Erwirbt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber erlangt.' },
        { nr: 'Nr. 2', term: 'Besitzen', text: 'Besitzt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber ausübt.' },
        { nr: 'Nr. 3', term: 'Überlassen', text: 'Überlässt eine Waffe oder Munition, wer die tatsächliche Gewalt darüber einem anderen einräumt.' },
        { nr: 'Nr. 4', term: 'Führen', text: 'Führt eine Waffe, wer die tatsächliche Gewalt darüber außerhalb der eigenen Wohnung, Geschäftsräume, des eigenen befriedeten Besitztums oder einer Schießstätte ausübt.' },
        { nr: 'Nr. 5', term: 'Verbringen', text: 'Transport über die Grenze zum dortigen Verbleib oder mit dem Ziel des Besitzwechsels in den, durch den oder aus dem Geltungsbereich des Gesetzes.' },
        { nr: 'Nr. 6', term: 'Mitnahme', text: 'Vorübergehendes Bringen über die Grenze auf einer Reise ohne Aufgabe des Besitzes zur Verwendung.' },
        { nr: 'Nr. 7', term: 'Schießen', text: 'Verschießen von Geschossen durch einen Lauf, Abschießen von Kartuschenmunition sowie Verschießen von Reiz-/Wirkstoffen oder pyrotechnischer Munition mit einer Schusswaffe.' },
        { nr: 'Nr. 10 / 11', term: 'Kinder & Jugendliche', text: 'Kinder sind Personen unter 14 Jahren; Jugendliche sind Personen ab 14, aber noch unter 18 Jahren.' },
        { nr: 'Nr. 12', term: 'Schussbereit', text: 'Eine Waffe ist schussbereit, wenn sie geladen ist (Munition oder Geschosse in Trommel, eingefügtem Magazin oder Patronen-/Geschosslager – auch ungespannt).' },
        { nr: 'Nr. 13', term: 'Zugriffsbereit / Nicht zugriffsbereit', text: 'Schusswaffe ist zugriffsbereit, wenn sie unmittelbar in Anschlag gebracht werden kann; nicht zugriffsbereit im verschlossenen Behältnis. Ein Messer ist nicht zugriffsbereit, wenn es nur mit mehr als drei Handgriffen erreicht werden kann.' }
      ]
    },
    {
      groupId: 'abschn1_ua1',
      groupTitle: 'Schusswaffen, wesentliche Teile & Arten',
      groupRef: 'Anlage 1 Abschnitt 1 UA 1',
      items: [
        { nr: 'Nr. 1.1', term: 'Schusswaffen', text: 'Gegenstände zum Angriff, zur Verteidigung, Signalgebung, Jagd, Distanzinjektion, Markierung, Sport oder Spiel, bei denen Geschosse durch einen Lauf getrieben werden.' },
        { nr: 'Nr. 1.2.3', term: 'Gleichgestellte Gegenstände (Armbrüste / Pfeilabschuss)', text: 'Tragbare Gegenstände zum gezielten Verschießen fester Körper mit speicherbarer Antriebsenergie (z. B. Armbrüste, Pfeilabschussgeräte; Ausnahme elastische Spitzen ≤ 0,16 J/cm²).' },
        { nr: 'Nr. 1.3', term: 'Wesentliche Teile & Schalldämpfer', text: 'Lauf/Gaslauf, Verschluss, Patronen-/Kartuschenlager, Gehäuse/Griffstück (Ober- & Unterteil), Verbrennungskammer sowie Schalldämpfer stehen der jeweiligen Schusswaffe gleich.' },
        { nr: 'Nr. 1.4', term: 'Unbrauchbar gemachte Schusswaffen (Deko)', text: 'Nach DVO (EU) 2015/2403 dauerhaft deaktivierte Schusswaffen mit EU-Bescheinigung und amtlicher Kennzeichnung.' },
        { nr: 'Nr. 1.5', term: 'Salutwaffen', text: 'Für Theater/Film dauerhaft für Kartuschenmunition abgeänderte Langwaffen (mit Laufbohrungen, Stahlstift und Prüfzeichen).' },
        { nr: 'Nr. 1.6', term: 'Anscheinswaffen', text: 'Schusswaffen ohne heiße Gase, Nachbildungen oder Dekowaffen mit dem Gesamterscheinungsbild einer Feuerwaffe (ausgenommen erkennbares Spielzeug: ±50 % Größe, Neonfarben).' },
        { nr: 'Nr. 2.1', term: 'Feuerwaffen', text: 'Schusswaffen, bei denen ein Geschoss mittels heißer Gase durch einen oder aus einem Lauf getrieben wird.' },
        { nr: 'Nr. 2.2', term: 'Voll- & Halbautomaten', text: 'Selbsttätig nachladende Schusswaffen: Vollautomaten geben mehrere Schüsse pro Abzugsbetätigung ab, Halbautomaten jeweils einen Schuss (Double-Action-Revolver sind keine Halbautomaten).' },
        { nr: 'Nr. 2.5', term: 'Langwaffen & Kurzwaffen', text: 'Langwaffen: Lauf + Verschluss geschlossen > 30 cm UND kürzeste verwendbare Gesamtlänge > 60 cm. Alle anderen Schusswaffen sind Kurzwaffen.' },
        { nr: 'Nr. 2.6–2.8', term: 'Schreckschuss-, Reizstoff- & Signalwaffen (SRS)', text: 'Schusswaffen mit Kartuschen-/Patronenlager zum Abschießen von Kartuschenmunition, Reizstoffen oder pyrotechnischer Munition.' }
      ]
    },
    {
      groupId: 'abschn1_ua2_3',
      groupTitle: 'Tragbare Gegenstände & Munition',
      groupRef: 'Anlage 1 Abschnitt 1 UA 2 & UA 3',
      items: [
        { nr: 'UA 2 Nr. 1.1', term: 'Hieb- und Stoßwaffen', text: 'Gegenstände, die ihrem Wesen nach dazu bestimmt sind, unter unmittelbarer Ausnutzung der Muskelkraft durch Hieb, Stoß, Stich, Schlag oder Wurf Verletzungen beizubringen.' },
        { nr: 'UA 2 Nr. 2.1', term: 'Spring-, Fall-, Faust- & Butterflymesser', text: 'Kraft Gesetzes als Waffen eingestufte Messer (§ 1 Abs. 2 Nr. 2b WaffG) mit entsprechender Mechanik bzw. Griffgestaltung.' },
        { nr: 'UA 3 Nr. 1.1', term: 'Patronenmunition', text: 'Hülsen mit Ladungen, die ein Geschoss enthalten, sowie Geschosse mit Eigenantrieb.' },
        { nr: 'UA 3 Nr. 1.2', term: 'Kartuschenmunition', text: 'Hülsen mit Ladungen, die kein Geschoss enthalten (z. B. Platz- und Reizstoffkartuschen).' },
        { nr: 'UA 3 Nr. 1.4', term: 'Pyrotechnische Munition', text: 'Gegenstände mit pyrotechnischem Satz (Licht-, Schall-, Rauch-, Signalwirkung ohne zweckbestimmte Durchschlagskraft).' }
      ]
    },
    {
      groupId: 'abschn3',
      groupTitle: 'EU-Feuerwaffenkategorien A bis C',
      groupRef: 'Anlage 1 Abschnitt 3 WaffG',
      items: [
        { nr: 'Kategorie A', term: 'Verbotene Feuerwaffen & Munition', text: 'Kriegsschusswaffen, Vollautomaten, getarnte Schusswaffen, umgebaute Vollautomaten, Halbautomaten mit großen Magazinen (>20 KW / >10 LW), auf <60 cm klappbare HA-Langwaffen sowie Expansiv-/Hartkernmunition.' },
        { nr: 'Kategorie B', term: 'Genehmigungspflichtige Feuerwaffen', text: 'Kurze Repetier- und Einzellader-Feuerwaffen, halbautomatische Kurzwaffen (soweit nicht Kat. A), halbautomatische Langwaffen >3 Schuss sowie kurze Flinten (Lauf ≤ 60 cm).' },
        { nr: 'Kategorie C', term: 'Meldepflichtige Feuerwaffen', text: 'Sonstige lange Repetier- und Einzellader-Feuerwaffen, lange Einzellader mit glattem Lauf (ab 14.09.2018), sonstige HA-Langwaffen sowie EU-deaktivierte Feuerwaffen.' }
      ]
    }
  ];

  // Übersichtsbilder für den WaffG-Homescreen (Kategorien)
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
                <ShieldAlert className="w-5 h-5" />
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

  // Zentrale Liste aller Handbuch-Themen (für Übersicht, Menü, Header-Titel & globale Startseiten-Suche)
  const KNOWLEDGE_TOPICS = [
      { id: 'blut', label: 'Blutentnahme', icon: Syringe, color: 'text-red-500', bg: 'bg-red-50', keywords: 'alkohol nachtrunk röhrchen kokain opiate morphin be zweite' },
      { id: 'btm', label: 'BtM-Mengen', icon: AlertCircle, color: 'text-purple-500', bg: 'bg-purple-50', keywords: 'nicht geringe menge marihuana haschisch ecstasy amphetamin kokain heroin drogen' },
      { id: 'einziehung', label: 'Einziehung', icon: ScaleLaw, color: 'text-amber-500', bg: 'bg-amber-50', keywords: '29a owig taterträge überladung überhöhe überbreite 30 prozent gewerblich' },
      { id: 'escooter', label: 'E-Scooter', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50', keywords: 'ekfv elektrokleinstfahrzeug tuning versicherungsplakette 20 22 kmh gehweg radweg blinker' },
      { id: 'alk_dro', label: 'Fahren u. Alkohol/Drogen', icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-50', keywords: '24a 24c stvg 0,5 promille thc 3,5 ng medikamentenprivileg probezeit fahranfänger' },
      { id: 'hu', label: 'Hauptuntersuchung', icon: Search, color: 'text-teal-500', bg: 'bg-teal-50', keywords: 'tüv plakette farbe fristüberschreitung 329' },
      { id: 'juschg', label: 'Jugendschutz', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50', keywords: 'juschg kinder jugendliche gaststätte disco alkohol tabak kino' },
      { id: 'kcang', label: 'KCanG (Cannabis)', icon: Trees, color: 'text-emerald-500', bg: 'bg-emerald-50', keywords: 'cannabis 25g 50g 3 pflanzen anbau konsumverbot 100 meter schule' },
      { id: 'kindersitz', label: 'Sitz, Gurt & Helm', icon: Shield, color: 'text-pink-500', bg: 'bg-pink-50', keywords: 'kindersitzpflicht 150 cm 12 jahre gurtpflicht ausnahmen helmpflicht ece 22 i-size' },
      { id: 'kz', label: 'Kennzeichen', icon: FileText, color: 'text-cyan-500', bg: 'bg-cyan-50', keywords: 'kurzzeitkennzeichen ausfuhrkennzeichen rote kennzeichen oldtimer versicherungskennzeichen fzv probefahrt überführung' },
      { id: 'lasi', label: 'Ladungssicherung', icon: LashingStrapIcon, color: 'text-indigo-500', bg: 'bg-indigo-50', keywords: 'vdi 2700 ablegereife gurte ketten antirutschmatte kippgefahr code l xl formschluss reibwert' },
      { id: 'ebike', label: 'Pedelec & E-Bike', icon: Bike, color: 'text-green-500', bg: 'bg-green-50', keywords: 'pedelec s-pedelec 25 45 kmh mofa fahrrad helmpflicht radweg' },
      { id: 'pkw', label: 'PKW-Transporter', icon: Car, color: 'text-blue-500', bg: 'bg-blue-50', keywords: 'vdi 2700 blatt 8.1 verladebild radkeil vorleger autotransporter mulde brille' },
      { id: 'rauchverbot', label: 'Rauchverbot', icon: CigaretteOff, color: 'text-slate-500', bg: 'bg-slate-100', keywords: 'lnrschg bw nichtraucherschutz spielplatz haltestelle e-zigarette' },
      { id: 'reifen', label: 'Reifen', icon: CircleDashed, color: 'text-slate-600', bg: 'bg-slate-100', keywords: 'profiltiefe 1,6 mm winterreifen alpine dot spikes' },
      { id: 'sozial', label: 'Sozialvorschriften', icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50', keywords: 'lenkzeit ruhezeit pause 561 fpersv diko tachograph aetr fahrerkarte 28 56 tage' },
      { id: 'taxi', label: 'Taxi / Mietwagen', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-50', keywords: 'pbefg taxameter rückkehrpflicht personenbeförderung wegstreckenzähler' },
      { id: 'waffg', label: 'Waffengesetz', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50', keywords: 'waffg messer schusswaffe wbk kleiner waffenschein 42a 42b verbotszone anlage' }
  ];
  
  function KnowledgeBaseView({ initialView = 'overview', initialWaffgCat = null, initialWaffgWeaponId = null, initialWaffgSearch = '', onBack, onGoHome }) {
    const dateTime = useDateTime();
    const [view, setView] = useState(initialView); 
    const [kzView, setKzView] = useState('kurzzeit'); 
    const [alkDroView, setAlkDroView] = useState('ph1'); 
    const [kcangView, setKcangView] = useState('besitz'); 
    const [lasiView, setLasiView] = useState('grundlagen');
    const [lasiAblegereife, setLasiAblegereife] = useState('gurte'); 
    const [escooterSpeed, setEscooterSpeed] = useState('bis22'); 
    const [escooterOrigin, setEscooterOrigin] = useState('de'); 
    const [kindersitzView, setKindersitzView] = useState('sitz'); 
    const [ebikeView, setEbikeView] = useState('pedelec25'); 
    const [taxiView, setTaxiView] = useState('taxi'); 
    const [sozialView, setSozialView] = useState('gueterverkehr'); 
    const [pkwView, setPkwView] = useState('regeln');
    const [escooterTuningTab, setEscooterTuningTab] = useState('allgemein');
    const [selectedTuningBrand, setSelectedTuningBrand] = useState('Alle');
    const [expandedTuningIdx, setExpandedTuningIdx] = useState(null);
    const [waffgCategory, setWaffgCategory] = useState('messer');
    const [waffgSearch, setWaffgSearch] = useState('');
    const [selectedWeaponId, setSelectedWeaponId] = useState(null);
    
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [reifenExpanded, setReifenExpanded] = useState({ profil: true, winter: false, spikes: false });
  

  useEffect(() => {
      if (initialView) setView(initialView);
  }, [initialView]);

  // Automatisches Scrollen nach ganz oben, wenn das Register gewechselt wird
  useEffect(() => {
      window.scrollTo(0, 0);
  }, [view, kzView, alkDroView, kcangView, lasiView, lasiAblegereife, escooterSpeed, escooterOrigin, escooterTuningTab, kindersitzView, ebikeView, taxiView, sozialView, waffgCategory]);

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

            {/* FAHREN UNTER ALKOHOL/DROGEN (Zusammengefasster Reiter) */}
            {view === 'alk_dro' && (
                <div className="space-y-4">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'ph1', label: '§ 24a StVG' },
                            { id: 'ph2', label: '§ 24c StVG' },
                            { id: 'ph3', label: 'Medikamentenprivileg' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setAlkDroView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${alkDroView === sub.id ? 'bg-teal-600 text-white border-teal-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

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
                                                <li><strong>Benzoylecgonin (Kokain-Abbauprodukt):</strong> 75 ng/ml</li>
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
                                    <li className="flex gap-3 items-start"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div><span><strong>Alkohol:</strong> Sobald Alkohol konsumiert wird. <em className="text-xs text-slate-500 block">(Bei ärztlich verordnetem Cannabis schließt § 24a Abs. 1a S. 2 StVG zwar auch den Mischkonsum-Tatbestand § 24a Abs. 2a StVG aus; die 0,5-‰-Grenze nach § 24a Abs. 1 StVG sowie §§ 316, 315c StGB bei Ausfallerscheinungen gelten jedoch unverändert!)</em></span></li>
                                </ul>

                                <div className="bg-slate-800 text-white p-4 rounded-xl text-sm font-bold flex gap-3 items-center shadow-sm">
                                    <AlertTriangle className="w-8 h-8 shrink-0 text-amber-400"/>
                                    <span>Wichtig: Das Medikamentenprivileg befreit <u>nicht</u> von den Strafvorschriften der §§ 316, 315c StGB!</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* BLUTENTNAHME */}
            {view === 'blut' && (
                <div className="space-y-4">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                            <Syringe className="w-5 h-5" />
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
                                    <Trees className="w-5 h-5" />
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
                                    <Trees className="w-5 h-5" />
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
                 <div className="space-y-4 animate-in fade-in">
                    
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'pedelec25', label: 'Pedelec (25 km/h)' },
                            { id: 'spedelec45', label: 'S-Pedelec (45 km/h)' },
                            { id: 'ebike25', label: 'E-Bike (ohne Treten bis 25 km/h)' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setEbikeView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${ebikeView === sub.id ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        
                        {/* 1. PEDELEC 25 KM/H */}
                        {ebikeView === 'pedelec25' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-green-700 pb-2 border-b border-slate-50">
                                    <Bike className="w-5 h-5" />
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
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 102100:</span> Gehweg vorschriftswidrig benutzt (55 €)
                                                </div>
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
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 804600:</span> Ohne Betriebserlaubnis gefahren (70 €, 1 Pkt.)
                                                </div>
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
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 121178:</span> Während der Fahrt keinen Helm getragen (15 €)
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Radwegebenutzung</h4>
                                                <p className="text-xs text-slate-600 text-red-600 font-bold">Verboten!</p>
                                                <p className="text-xs text-slate-600">Radwege dürfen <strong>nicht</strong> befahren werden, auch nicht außerorts und auch nicht, wenn sie für "Mofas frei" gekennzeichnet sind. Sie müssen die Fahrbahn nutzen.</p>
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 102100:</span> Gehweg/Radweg vorschriftswidrig benutzt (55 €)
                                                </div>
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
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 804600:</span> Ohne Betriebserlaubnis gefahren (70 €, 1 Pkt.)
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Fahrerlaubnis</h4>
                                                <p className="text-xs text-slate-600">Mindestens <strong>Mofaprüfbescheinigung</strong> erforderlich (kein Führerschein im rechtl. Sinne). Fahren ohne Mofaprüfbescheinigung ist eine Owi (§ 5 FeV), keine Straftat.<br/><br/><span className="italic">Ausnahme: Vor 01.04.1965 Geborene benötigen nur einen Ausweis.</span></p>
                                                {/* Hier ist der reparierte Block für die TBNR 205000 */}
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 205000:</span> Fahren ohne Mofaprüfbescheinigung (20 €)
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Helmpflicht</h4>
                                                <p className="text-xs text-slate-600"><strong>Es besteht Helmpflicht</strong> (§ 21a StVO). Geeigneter Kraftradschutzhelm erforderlich (ein reiner Fahrradhelm reicht i.d.R. nicht).</p>
                                                <div className="mt-2 bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                    <span className="font-bold">TBNR 121178:</span> Während der Fahrt keinen Helm getragen (15 €)
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Radwegebenutzung</h4>
                                                <p className="text-xs text-slate-600"><strong>Innerorts:</strong> Radwege dürfen nur benutzt werden, wenn diese durch Zusatzschild "Mofas frei" oder "E-Bikes frei" freigegeben sind.<br/><strong>Außerorts:</strong> Radwege dürfen/sollten benutzt werden.</p>
                                                <div className="mt-2 space-y-1">
                                                    <div className="bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                        <span className="font-bold">TBNR 102018:</span> Radweg i.g.O. unzulässig befahren (20 €)
                                                    </div>
                                                    <div className="bg-red-50 border border-red-100 p-2 rounded text-xs text-red-800">
                                                        <span className="font-bold">TBNR 102100:</span> Gehweg vorschriftswidrig benutzt (55 €)
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                 </div>
            )}

            {/* BTM MENGEN */}
            {view === 'btm' && (
                 <div className="space-y-4 animate-in fade-in">
                     <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3 text-teal-700 pb-2 border-b border-slate-50">
                            <AlertCircle className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Nicht geringe Mengen (KCanG &amp; BtMG)</h3>
                        </div>

                        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl mb-4 text-xs text-emerald-900 leading-relaxed">
                            <strong className="block text-emerald-800 uppercase mb-1">Cannabis (§ 34 Abs. 3 S. 2 Nr. 4 KCanG – kein BtM mehr seit 01.04.2024)</strong>
                            Verbindlicher Wirkstoffgrenzwert: <strong>7,5 g reines THC</strong>. Der BGH hat diesen Grenzwert ausdrücklich auch für das KCanG bestätigt
                            <span className="block text-[10px] font-mono text-emerald-700 mt-1">
                                BGH, Beschl. v. 18.04.2024 – 1 StR 106/24 (sowie Beschl. v. 23.04.2024 – 5 StR 153/24)
                            </span>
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
                            <ScaleLaw className="w-5 h-5" />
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
                                    <span className="font-black text-slate-800 text-base">ab 4,20 m</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Überbreite</span>
                                    <span className="font-black text-slate-800 text-base">ab 4,20 m</span>
                                </div>

                                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 sm:col-span-2">
                                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">Ladungssicherung</span>
                                    <span className="font-black text-slate-800 text-base block">Mehr als 30 % der Ladung ungesichert</span>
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
                                    <Zap className="w-5 h-5" />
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
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100', cost: '20 €' }]} />
                                        <BkatRow title="E-Scooter mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '602018', cost: '25 €' }, { role: 'Halter', tbnr: '602024', cost: '25 €' }]} />
                                        <BkatRow title="E-Scooter ohne gültige Versicherungsplakette" fines={[{ role: 'Fahrer', tbnr: '602118', cost: '40 €' }, { role: 'Halter', tbnr: '602124', cost: '40 €' }]} />
                                        <BkatRow title="E-Scooter mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '602130', cost: '20 €' }, { role: 'Halter', tbnr: '602030', cost: '20 €' }]} />
                                        <BkatRow title="E-Scooter mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '602136', cost: '15 €' }, { role: 'Halter', tbnr: '602036', cost: '15 €' }]} />
                                        <BkatRow title="E-Scooter ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '602606', cost: '70 €' }, { role: 'Halter', tbnr: '602612', cost: '70 €' }]} />
                                        <BkatRow title="Auf dem E-Scooter eine zweite Person befördern / Mitfahrer auf einem E-Scooter" fines={[{ role: 'Fahrer', tbnr: '608000', cost: '10 €' }]} />
                                        <BkatRow title="Befahren einer nicht zulässigen Verkehrsfläche i.g.O. (z.B. Gehweg oder Fahrradverkehr frei)" fines={[{ role: 'Fahrer', tbnr: '610100', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612', cost: '60 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (Rotlicht länger als 1 Sekunde)" fines={[{ role: 'Fahrer', tbnr: '137624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines E-Scooters wenn Fahrer unter 14 J. alt ist" fines={[{ role: 'Halter', tbnr: '331612', cost: '90 €', points: '1' }]} />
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
                                    <Zap className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">E-Scooter bis 22 km/h (eKFV) - Ausland</h3>
                                </div>
                                <div className="space-y-4">
                                     <div className="bg-slate-800 text-white p-4 rounded-xl shadow-sm text-sm leading-relaxed">
                                        Fahrzeuge in dieser Kategorie fallen im Grundsatz unter die Vorgaben für Elektrokleinstfahrzeuge in Deutschland, sofern sie hier betrieben werden. 
<br/>
-	                                        <strong>Rechtliche Einstufung:</strong> E-Scooter mit bbH mehr als 6 km/h und max. 20 km/h (inkl. Toleranz 22 km/h vgl. Anlage 2 Ziff. 2.1.4 eKFV). Leistung max. 500 W. Nichtvorhandensein seines Sitzes (nach Art. 2 (2) VO (EG) Nr. 168/2013). Abmessungen nach § 1(1) Nr. 4 eKFV: Breite max. 700 mm, Höhe max. 1.400 mm, Länge max 2.000 mm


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
                                        <p className="text-xs text-emerald-800 mb-2 font-medium">Analog zur eKFV müssen Radverkehrsanlagen genutzt werden. Nur wenn diese fehlen, darf auf die Fahrbahn ausgewichen werden. Fußgängerzonen und Gehwege sind nur bei Freigabe für E-Scooter (VZ 1010-66) erlaubt.</p>
                                        <p className="text-[10px] text-emerald-700 mt-2">Hinweis: ab dem 01.03.2027 fallen Elektrokleinstfahrzeuge unter das Verkehrszeichen VZ 1022-10 ("Radverkehr frei"). Das VZ 1010-66 wird somit obsolet.</p>
                                    </div>

                                    <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Ordnungswidrigkeiten (BKat)</h4>
                                    <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100', cost: '20 €' }]} />
                                        <BkatRow title="E-Scooter mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '602018', cost: '25 €' }, { role: 'Halter', tbnr: '602024', cost: '25 €' }]} />
                                        <BkatRow title="E-Scooter ohne gültige Versicherungsplakette" fines={[{ role: 'Fahrer', tbnr: '602118', cost: '40 €' }, { role: 'Halter', tbnr: '602124', cost: '40 €' }]} />
                                        <BkatRow title="E-Scooter mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '602130', cost: '20 €' }, { role: 'Halter', tbnr: '602030', cost: '20 €' }]} />
                                        <BkatRow title="E-Scooter mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '602136', cost: '15 €' }, { role: 'Halter', tbnr: '602036', cost: '15 €' }]} />
                                        <BkatRow title="E-Scooter ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '602606', cost: '70 €' }, { role: 'Halter', tbnr: '602612', cost: '70 €' }]} />
                                        <BkatRow title="Auf dem E-Scooter eine zweite Person befördern / Mitfahrer" fines={[{ role: 'Fahrer', tbnr: '608000', cost: '10 €' }]} />
                                        <BkatRow title="Befahren einer nicht zulässigen Verkehrsfläche i.g.O." fines={[{ role: 'Fahrer', tbnr: '610100', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612', cost: '60 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme (Fahrer < 14 J.)" fines={[{ role: 'Halter', tbnr: '331612', cost: '90 €', points: '1' }]} />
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
                                    <Zap className="w-5 h-5" />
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
                                    </div>

                                    <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-xl flex items-start gap-3 shadow-sm text-xs text-indigo-900 font-medium">
                                        <CreditCard className="w-5 h-5 shrink-0 text-indigo-500 mt-0.5" />
                                        <div>
                                             <strong className="block text-indigo-800 text-sm mb-1">Fahrerlaubnis Klasse B zwingend erforderlich</strong>
                                             Zum Führen eines solchen Fahrzeugs ist nach der Rechtsauffassung der HfPol BW (EPHK Fusco) zwingend die FE-Klasse B erforderlich. Hintergrund ist, dass die Fahrerlaubnisklassen AM, A1, A2 und A voraussetzen, dass die jeweiligen Kraftfahrzeuge einen Sitzplatz aufweisen (siehe VO (EG) 168/2013). Selbiges gilt für eine Mofa-Prüfbescheinigung.
                                        </div>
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
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100', cost: '20 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Bremse" fines={[{ role: 'Fahrer', tbnr: '341000', cost: '25 €' }, { role: 'Halter', tbnr: '331024', cost: '35 €' }]} />
                                        <BkatRow title="Kleinkraftrad ohne gültige Vers.Plakette" fines={[{ role: 'Fahrer', tbnr: '804118', cost: '40 €' }, { role: 'Halter', tbnr: '804006', cost: '40 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defektem Licht" fines={[{ role: 'Fahrer', tbnr: '349130', cost: '5 €' }, { role: 'Halter', tbnr: '331054', cost: '15 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Klingel" fines={[{ role: 'Fahrer', tbnr: '355000', cost: '15 €' }, { role: 'Halter', tbnr: '331006', cost: '25 €' }]} />
                                        <BkatRow title="Kleinkraftrad ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '804600', cost: '70 €', points: '1' }, { role: 'Halter', tbnr: '804512', cost: '70 €' }]} />
                                        <BkatRow title="Auf dem Kleinkraftrad eine zweite Person befördern / Mitfahrer" fines={[{ role: 'Fahrer', tbnr: '121100', cost: '5 €' }]} />
                                        <BkatRow title="Befahren des Gehwegs" fines={[{ role: 'Fahrer', tbnr: '102100', cost: '55 €' }]} />
                                        <BkatRow title="Befahren des Radwegs" fines={[{ role: 'Fahrer', tbnr: '141154', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des linksseitig angelegten Radwegs entgegen der Fahrtrichtung" fines={[{ role: 'Fahrer', tbnr: '102126', cost: '55 €' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612', cost: '60 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines Kleinkraftrads wenn Fahrer keine FE hat" fines={[{ role: 'Halter', tbnr: '331612', cost: '90 €', points: '1' }]} />
                                        <BkatRow title="Führerscheinmitführpflicht" fines={[{ role: 'Fahrer', tbnr: '204100', cost: '10 €' }]} />
                                        <BkatRow title="Helmpflicht" fines={[{ role: 'Fahrer', tbnr: '121178', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624', cost: '100 €', points: '1' }]} />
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
                                    <Zap className="w-5 h-5" />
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
                                    </div>

                                    <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-xl flex items-start gap-3 shadow-sm text-xs text-indigo-900 font-medium">
                                        <CreditCard className="w-5 h-5 shrink-0 text-indigo-500 mt-0.5" />
                                        <div>
                                             <strong className="block text-indigo-800 text-sm mb-1">Fahrerlaubnis Klasse B zwingend erforderlich</strong>
                                             Zum Führen eines solchen Fahrzeugs ist nach der Rechtsauffassung der HfPol BW (EPHK Fusco) zwingend die FE-Klasse B erforderlich. Hintergrund ist, dass die Fahrerlaubnisklassen AM, A1, A2 und A voraussetzen, dass die jeweiligen Kraftfahrzeuge einen Sitzplatz aufweisen (siehe VO (EG) 168/2013). Selbiges gilt für eine Mofa-Prüfbescheinigung.
                                        </div>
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
                                        <BkatRow title="Fahren ohne Licht (bei Dämmerung/Dunkelheit)" fines={[{ role: 'Fahrer', tbnr: '117100', cost: '20 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Bremse (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '25 €' }, { role: 'Halter', tbnr: '331006', cost: '25 €' }]} />
                                        <BkatRow title="Kleinkraftrad ohne gültige Vers.Plakette" fines={[{ role: 'Fahrer', tbnr: '804118', cost: '40 €' }, { role: 'Halter', tbnr: '804006', cost: '40 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defektem Licht (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '5 €' }, { role: 'Halter', tbnr: '331006', cost: '15 €' }]} />
                                        <BkatRow title="Kleinkraftrad mit defekter Klingel (StVO)" fines={[{ role: 'Fahrer', tbnr: '123112', cost: '15 €' }, { role: 'Halter', tbnr: '331006', cost: '25 €' }]} />
                                        <BkatRow title="Kleinkraftrad ohne Betriebserlaubnis" fines={[{ role: 'Fahrer', tbnr: '804600', cost: '70 €', points: '1' }, { role: 'Halter', tbnr: '804512', cost: '70 €' }]} />
                                        <BkatRow title="Auf dem Kleinkraftrad eine zweite Person befördern / Mitfahrer" fines={[{ role: 'Fahrer', tbnr: '121100', cost: '5 €' }]} />
                                        <BkatRow title="Befahren des Gehwegs" fines={[{ role: 'Fahrer', tbnr: '102100', cost: '55 €' }]} />
                                        <BkatRow title="Befahren des Radwegs" fines={[{ role: 'Fahrer', tbnr: '141154', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des linksseitig angelegten Radwegs entgegen der Fahrtrichtung" fines={[{ role: 'Fahrer', tbnr: '102126', cost: '55 €' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA" fines={[{ role: 'Fahrer', tbnr: '137612', cost: '60 €', points: '1' }]} />
                                        <BkatRow title="Missachten des Rotlichts der LZA (> 1 Sek.)" fines={[{ role: 'Fahrer', tbnr: '137624', cost: '100 €', points: '1' }]} />
                                        <BkatRow title="Anordnen der Inbetriebnahme eines Kleinkraftrads wenn Fahrer keine FE hat" fines={[{ role: 'Halter', tbnr: '331612', cost: '90 €', points: '1' }]} />
                                        <BkatRow title="Führerscheinmitführpflicht" fines={[{ role: 'Fahrer', tbnr: '204100', cost: '10 €' }]} />
                                        <BkatRow title="Helmpflicht" fines={[{ role: 'Fahrer', tbnr: '121178', cost: '15 €' }]} />
                                        <BkatRow title="Benutzen des Mobiltelefons" fines={[{ role: 'Fahrer', tbnr: '123624', cost: '100 €', points: '1' }]} />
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
                            <Search className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Hauptuntersuchung (HU)</h3>
                        </div>

                        {/* Plaketten-Farben (2026 - 2032) */}
                        <div className="flex overflow-x-auto gap-4 pb-4 mb-2 px-2 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                            {[
                                { year: 2026, bg: 'bg-blue-400', short: '26' },
                                { year: 2027, bg: 'bg-yellow-400', short: '27' },
                                { year: 2028, bg: 'bg-[#8B4513]', short: '28' }, // Braun
                                { year: 2029, bg: 'bg-pink-300', short: '29' },  // Rosa
                                { year: 2030, bg: 'bg-green-500', short: '30' },
                                { year: 2031, bg: 'bg-orange-500', short: '31' },
                                { year: 2032, bg: 'bg-blue-400', short: '32' }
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
                            <BkatRow title="mehr als 2 Monate bis zu 4 Monate" fines={[{ tbnr: '329113', cost: '15 €' }]} />
                            <BkatRow title="mehr als 4 Monate bis zu 8 Monate" fines={[{ tbnr: '329119', cost: '25 €' }]} />
                            <BkatRow title="mehr als 8 Monate" fines={[{ tbnr: '329610', cost: '60 €', points: '1 Pkt.' }]} />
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
                <div className="space-y-4 animate-in fade-in">
                    
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'sitz', label: 'Kindersitzpflicht' },
                            { id: 'helm', label: 'Helmpflicht' },
                            { id: 'ausnahmen', label: 'Ausnahmen Gurtpflicht' },
                            { id: 'tatbestande', label: 'Tatbestände (BKat)' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setKindersitzView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${kindersitzView === sub.id ? 'bg-pink-600 text-white border-pink-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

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
                                    <BkatRow title="Sicherheitsgurt nicht angelegt" fines={[{ tbnr: '121172', cost: '30 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind angeschnallt, aber ohne Kindersitz" fines={[{ tbnr: '121118', cost: '30 €' }]} />
                                    <BkatRow title="Mehrere Kinder angeschnallt, ohne Kindersitz" fines={[{ tbnr: '121124', cost: '35 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind ohne jegliche Sicherung befördert" fines={[{ tbnr: '121600', cost: '60 €', points: '1 Pkt.' }]} />
                                    <BkatRow title="Mehrere Kinder ohne jegliche Sicherung" fines={[{ tbnr: '121606', cost: '70 €', points: '1 Pkt.' }]} />
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Helmpflicht (Motorrad etc.)</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Fahren ohne Schutzhelm" fines={[{ tbnr: '121178', cost: '15 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="1 Kind befördert ohne Schutzhelm" fines={[{ tbnr: '121612', cost: '60 €' }]} />
                                    <BkatRow title="Mehrere Kinder befördert ohne Schutzhelm" fines={[{ tbnr: '121618', cost: '70 €' }]} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* KENNZEICHEN */}
            {view === 'kz' && (
                <div className="space-y-4">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'kurzzeit', label: 'Kurzzeit (§ 42 FZV)' },
                            { id: 'ausfuhr', label: 'Ausfuhr (§ 45 FZV)' },
                            { id: 'rote', label: 'Rote (§ 41 FZV)' },
                            { id: 'oldtimer', label: 'Oldtimer (§ 43 FZV)' },
                            { id: 'verskennz', label: 'Versicherungskennzeichen' },
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setKzView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${kzView === sub.id ? 'bg-teal-600 text-white border-teal-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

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
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '842100', cost: '10 €' }, { role: 'Halter', tbnr: '842000', cost: '10 €' }]} />
                                    <BkatRow title="Fahrzeugschein nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '842124', cost: '20 €' }]} />
                                    <BkatRow title="Fahren ohne Fahrtzweck" fines={[{ role: 'Fahrer', tbnr: '842106', cost: '50 €' }]} />
                                    <BkatRow title="Kennzeichen an anderem Fahrzeug" fines={[{ role: 'Fahrer', tbnr: '842112', cost: '50 €' }]} />
                                    <BkatRow title="Datum abgelaufen" fines={[{ role: 'Fahrer', tbnr: '842118', cost: '50 €' }]} />
                                    <BkatRow title="Ohne Kennzeichen gefahren" fines={[{ role: 'Fahrer', tbnr: '842506', cost: '60 €' }, { role: 'Halter', tbnr: '842500', cost: '60 €' }]} />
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
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '845100', cost: '10 €' }]} />
                                    <BkatRow title="Gültigkeit abgelaufen (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600', cost: '70 €' }, { role: 'Halter', tbnr: '803500', cost: '70 €' }]} />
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
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '841124', cost: '10 €' }, { role: 'Halter', tbnr: '841006', cost: '10 €' }]} />
                                    <BkatRow title="Mitführpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Fahrer', tbnr: '841118', cost: '10 €' }]} />
                                    <BkatRow title="Ausfüllpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Halter', tbnr: '841106', cost: '10 €' }]} />
                                    <BkatRow title="Aufzeichnung im Betrieb fehlt" fines={[{ role: 'Halter', tbnr: '841112', cost: '25 €' }]} />
                                    <BkatRow title="Kein Fahrtzweck (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600', cost: '70 €' }, { role: 'Halter', tbnr: '803500', cost: '70 €' }]} />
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
                                    <BkatRow title="Kennzeichen falsch angebracht" fines={[{ role: 'Fahrer', tbnr: '843100', cost: '10 €' }, { role: 'Halter', tbnr: '843000', cost: '10 €' }]} />
                                    <BkatRow title="Mitführpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Fahrer', tbnr: '843112', cost: '10 €' }]} />
                                    <BkatRow title="Ausfüllpflicht (Fahrzeugscheinheft)" fines={[{ role: 'Halter', tbnr: '843112', cost: '10 €' }]} />
                                    <BkatRow title="Kein Fahrtzweck (Keine Zulassung)" fines={[{ role: 'Fahrer', tbnr: '803600', cost: '70 €' }, { role: 'Halter', tbnr: '803500', cost: '70 €' }]} />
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
                                    <BkatRow title="Bescheinigung nicht mitgeführt" fines={[{ tbnr: '852100', cost: '10 €' }]} />
                                    <BkatRow title="Kennzeichen nicht richtig angebracht" fines={[{ tbnr: '853100', cost: '10 €' }]} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* LASI WISSEN */}
            {view === 'lasi' && (
                <div className="space-y-4 animate-in fade-in">
                    {/* Sub-Navigation für Ladungssicherung */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'grundlagen', label: 'Grundlagen & Kippgefahr' },
                            { id: 'berechnung', label: 'Formeln, c- & µ-Werte' },
                            { id: 'aufbau', label: 'Aufbau, Einziehung & BKat' },
                            { id: 'ablegereife', label: 'Ablegereife' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setLasiView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${lasiView === sub.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    {/* UNTERREITER 1: GRUNDLAGEN & KIPPGEFAHR */}
                    {lasiView === 'grundlagen' && (
                        <div className="space-y-4 animate-in fade-in">
                            {/* Allgemein & Verdrehschutz */}
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                                    <LashingStrapIcon className="w-5 h-5" />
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
                                    Sind <strong>mehr als 30 % der Ladung ungesichert</strong> (und wird kein rutschhemmendes Material mitgeführt), kommt bei gewerblichen Transporten die <strong>Einziehung von Taterträgen</strong> in Betracht.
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
                                            { role: 'Fahrer', tbnr: '122100', cost: '35 €' },
                                            { role: 'Halter', tbnr: '331630', cost: '135 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
                                        ]}
                                    />
                                    <BkatRow
                                        title="LKW bzw. dessen Anhänger (> 3,5 t oder Code L/XL)"
                                        fines={[
                                            { role: 'Fahrer', tbnr: '122600', cost: '60 €', points: '1 Pkt' },
                                            { role: 'Halter', tbnr: '331618', cost: '270 €', points: '1 Pkt', note: 'Nur wenn nicht genug Zurrmittel bereitgestellt' }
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
                <div className="space-y-4 animate-in fade-in">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'regeln', label: 'Regeln & Matrix' },
                            { id: 'sonderfaelle', label: 'Sonderfälle & Verbote' },
                            { id: 'bilder', label: 'Verladebilder (1–6)' },
                            { id: 'technik', label: 'Technik & Kontrolle' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setPkwView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${pkwView === sub.id ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-5 text-blue-700 pb-2 border-b border-slate-50">
                            <Car className="w-5 h-5" />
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
                </div>
            )}

            {/* RAUCHVERBOT */}
            {view === 'rauchverbot' && (
                 <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-slate-700 pb-2 border-b border-slate-50">
                            <CigaretteOff className="w-5 h-5" />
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
                 <div className="space-y-4 animate-in fade-in">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-teal-700 pb-2 border-b border-slate-50">
                            <CircleDashed className="w-5 h-5" />
                            <h3 className="font-black uppercase tracking-wide text-xs">Reifen: Kennzeichnung & Vorschriften</h3>
                        </div>

                        <h4 className="font-bold text-slate-800 text-sm mb-3">Reifenkennzeichnung (Beispiel)</h4>
                        <div className="bg-slate-800 text-white p-4 rounded-xl mb-4 text-center shadow-inner">
                            <span className="text-2xl font-black font-mono tracking-widest text-teal-400 drop-shadow-md">205/55 R 16 91 V</span>
                        </div>

                        <div className="space-y-2 text-sm text-slate-700 font-medium mb-6">
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">205</span><span className="text-right">Reifenbreite in mm</span></div>
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">55</span><span className="text-right">Höhen-Breiten-Verhältnis in %</span></div>
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">R</span><span className="text-right">Radiale Bauart <span className="text-[10px] text-slate-400">(D = Diagonal)</span></span></div>
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">16</span><span className="text-right">Felgendurchmesser in Zoll</span></div>
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">91</span><span className="text-right">Tragfähigkeitsindex <span className="text-[10px] text-slate-400">(z.B. 91 = 615 kg)</span></span></div>
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100"><span className="font-black text-slate-800 w-12 text-teal-600">V</span><span className="text-right">Geschwindigkeitsindex <span className="text-[10px] text-slate-400">(z.B. V = 240 km/h)</span></span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col items-center text-center">
                                <span className="font-black text-slate-700 text-sm mb-1 bg-white px-2 py-0.5 rounded shadow-sm">DOT 1423</span>
                                <span className="text-[10px] text-slate-500 leading-tight">Herstellungsdatum:<br/>14. Kalenderwoche 2023</span>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col items-center text-center">
                                <span className="font-black text-slate-700 text-sm mb-1 bg-white px-2 py-0.5 rounded shadow-sm inline-flex items-center gap-1.5">
                                    <svg viewBox="0 0 28 24" className="w-4 h-4 text-slate-700 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M2 20 L10 5 L14 11 L18 3 L26 20 Z" />
                                        <path d="M14 12 V18 M11.5 13.5 L16.5 16.5 M16.5 13.5 L11.5 16.5" strokeWidth="1.5" />
                                    </svg>
                                    <span>3PMSF</span>
                                </span>
                                <span className="text-[10px] text-slate-500 leading-tight">Winterreifen (Alpine-Symbol)<br/>seit 01.10.2024 allein zulässig (reines M+S genügt nicht mehr)</span>
                            </div>
                        </div>

                        <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-4">Tatbestände (Auswahl)</h4>
                        <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200">
                            
                            {/* 1. Profil */}
                            <div className="mb-2 pb-2 border-b border-slate-200 last:border-0">
                                <button 
                                    onClick={() => setReifenExpanded(p => ({ ...p, profil: !p.profil }))}
                                    className="flex items-center justify-between w-full text-left outline-none"
                                >
                                    <div className="text-[10px] font-bold text-slate-600 uppercase flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-slate-400"/> Mangelhafte Profil- und Einschnitttiefe</div>
                                    {reifenExpanded.profil ? <ChevronUp className="w-4 h-4 text-slate-400"/> : <ChevronDown className="w-4 h-4 text-slate-400"/>}
                                </button>
                                {reifenExpanded.profil && (
                                    <div className="mt-2 animate-in fade-in">
                                        <div className="flex gap-2 mb-3 pb-3 border-b border-slate-100/60">
                                            <div className="flex-1 bg-white p-2 rounded-lg border border-slate-200 shadow-sm text-center">
                                                <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Mofa</span>
                                                <span className="font-black text-slate-700 text-xs">mind. 1,0 mm</span>
                                            </div>
                                            <div className="flex-1 bg-white p-2 rounded-lg border border-slate-200 shadow-sm text-center">
                                                <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Kfz / Anhänger</span>
                                                <span className="font-black text-slate-700 text-xs">mind. 1,6 mm</span>
                                            </div>
                                        </div>
                                        <BkatRow title="Fahrer (Mofa)" fines={[{ tbnr: '336100', cost: '25,00 €' }]} />
                                        <BkatRow title="Fahrer (Kfz / Anhänger)" fines={[{ tbnr: '336606', cost: '60,00 €' }]} />
                                        <BkatRow title="Halter (Selbst geführt)" fines={[{ tbnr: '336618', cost: '75,00 €' }]} />
                                        <BkatRow title="Halter (Mofa zugelassen)" fines={[{ tbnr: '331118', cost: '35,00 €' }]} />
                                        <BkatRow title="Halter (Kfz/Anhänger zugelassen)" fines={[{ tbnr: '331690', cost: '75,00 €' }]} />
                                    </div>
                                )}
                            </div>

                            {/* 2. Winterreifen */}
                            <div className="mb-2 pb-2 border-b border-slate-200 last:border-0">
                                <button 
                                    onClick={() => setReifenExpanded(p => ({ ...p, winter: !p.winter }))}
                                    className="flex items-center justify-between w-full text-left outline-none"
                                >
                                    <div className="text-[10px] font-bold text-slate-600 uppercase flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-slate-400"/> Verstoß gegen Winterreifenpflicht (bei Glätte)</div>
                                    {reifenExpanded.winter ? <ChevronUp className="w-4 h-4 text-slate-400"/> : <ChevronDown className="w-4 h-4 text-slate-400"/>}
                                </button>
                                {reifenExpanded.winter && (
                                    <div className="mt-2 animate-in fade-in">
                                        <BkatRow title="Fahrer" fines={[{ tbnr: '102706', cost: '60,00 €' }]} />
                                        <BkatRow title="Halter (Zulassen)" fines={[{ tbnr: '331638', cost: '75,00 €' }]} />
                                    </div>
                                )}
                            </div>
                            
                            {/* 3. Spikes */}
                            <div className="mb-1">
                                <button 
                                    onClick={() => setReifenExpanded(p => ({ ...p, spikes: !p.spikes }))}
                                    className="flex items-center justify-between w-full text-left outline-none"
                                >
                                    <div className="text-[10px] font-bold text-slate-600 uppercase flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-slate-400"/> Unzulässige Nutzung von Reifen mit Spikes</div>
                                    {reifenExpanded.spikes ? <ChevronUp className="w-4 h-4 text-slate-400"/> : <ChevronDown className="w-4 h-4 text-slate-400"/>}
                                </button>
                                {reifenExpanded.spikes && (
                                    <div className="mt-2 animate-in fade-in">
                                        <BkatRow title="Fahrer" fines={[{ tbnr: '336500', cost: '50,00 €' }]} />
                                        <BkatRow title="Halter (Zulassen)" fines={[{ tbnr: '331512', cost: '75,00 €' }]} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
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
                                    <Car className="w-5 h-5" />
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
                                            <p className="text-xs text-slate-600">Es gelten die behördlich festgelegten Beförderungsentgelte. Die Nutzung eines geeichten <strong>Fahrpreisanzeigers (Taxameter)</strong> ist zwingend vorgeschrieben, wenn die Beförderung innerhalb der Genehmigungsgemeine erfolgt. Falls nicht, können auch Fixpreise vereint werden.</p>
                                        </div>
                                    </div>
                                </div>

                                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2 mt-6">Dokumente & Fahrerlaubnis</h4>
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1">
                                    <BkatRow title="Führerschein nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '204100', cost: '10 €' }]} />
                                    <BkatRow title="Führerschein zur Fahrgastbeförderung nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: '248100', cost: '10 €' }]} />
                                    <BkatRow title="Fahrzeugschein (ZB I) nicht mitgeführt (§ 13 Abs. 6 FZV)" fines={[{ role: 'Fahrer', tbnr: '813124', cost: '10 €', note: 'Im Inland erfüllt auch der digitale Fahrzeugschein (i-Kfz-App) die Mitführpflicht (seit 11/2025; seit 03/2026 auch für Unternehmen).' }]} />
                                    <BkatRow title="Genehmigungsurkunde (Gelb) nicht mitgeführt" fines={[{ role: 'Fahrer', tbnr: 'P21800', cost: 'Anzeige' }]} />
                                    <BkatRow title="Genehmigungsurkunde (Gelb) abgelaufen / nicht vorhanden" fines={[{ role: 'Fahrer', tbnr: 'P20600', cost: 'Anzeige' }]} />
                                    <div className="h-px bg-slate-200 w-full my-1.5"></div>
                                    <BkatRow title="Fahren ohne Führerschein zur Fahrgastbeförderung (Weiterfahrt untersagen!)" fines={[{ role: 'Fahrer', tbnr: '248600', cost: '75 €' }, { role: 'Halter', tbnr: '248606', cost: '75 €' }]} />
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
                                    <BkatRow title="Alkoholeinwirkung ab 0,25 mg/l" fines={[{ role: 'Fahrer', tbnr: '424612', cost: '500 €', points: '2 Pkt.' }]} />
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

            {/* SOZIALVORSCHRIFTEN */}
            {view === 'sozial' && (
                 <div className="space-y-4 animate-in fade-in">
                    {/* Sub-Navigation */}
                    <div className="flex overflow-x-auto gap-2 pb-3 mb-1 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
                        {[
                            { id: 'gueterverkehr', label: 'Güterverkehr' },
                            { id: 'fahrer', label: 'Verstöße Fahrer' },
                            { id: 'unternehmer', label: 'Verstöße Unternehmer' }
                        ].map(sub => (
                            <button
                                key={sub.id}
                                onClick={() => setSozialView(sub.id)}
                                className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-bold transition-all border ${sozialView === sub.id ? 'bg-orange-600 text-white border-orange-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100">
                        {sozialView === 'gueterverkehr' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-orange-600 pb-2 border-b border-slate-50">
                                    <Clock className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Lenk- und Ruhezeiten (VO (EG) 561/2006 & FPersV)</h3>
                                </div>

                                <div className="space-y-4">
                                    {/* Geltungsbereich */}
                                    <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl shadow-sm text-sm text-orange-900 leading-relaxed">
                                        <h4 className="font-bold mb-1">Geltungsbereich (Güterverkehr)</h4>
                                        <p><strong>FPersV (National):</strong> Fahrzeuge über 2,8 t bis 3,5 t zGM (innerdeutsch, soweit nicht VO (EG) 561/2006 gilt).</p>

                                        <p><strong>VO (EG) 561/2006 (EU / EWR / CH):</strong> Fahrzeuge über 3,5 t zGM sowie <strong>seit 01.07.2026 auch über 2,5 t bis 3,5 t zGM</strong> im grenzüberschreitenden gewerblichen Güterverkehr und bei Kabotage (Art. 2 Abs. 1 lit. aa).</p>
                                        <p><strong>AETR (Drittstaaten):</strong> Fahrzeuge über 3,5 t zGM.</p>


                                        <div className="mt-3 p-3 bg-[#fef3c7] border-2 border-dashed border-emerald-700 rounded-lg shadow-sm space-y-1.5">
                                            <p className="text-[11px] text-slate-800 leading-snug font-bold italic">
                                                AETR-Drittstaaten (außerhalb EU/EWR/CH): Albanien, Andorra, Armenien, Aserbaidschan, Bosnien und Herzegowina, Georgien, Kasachstan, Moldau, Monaco, Montenegro, Nordmazedonien, Russische Föderation, San Marino, Serbien, Tadschikistan, Türkei, Turkmenistan, Ukraine, Usbekistan, Vereinigtes Königreich (UK) und Weißrussland.
                                            </p>
                                            <p className="text-[11px] text-emerald-900 font-bold">
                                                Hinweis EU / EWR / Schweiz: Bei Fahrten innerhalb der EU sowie zwischen EU, EWR (Norwegen, Island, Liechtenstein) und der Schweiz gilt die VO (EG) 561/2006 – nicht AETR!
                                            </p>
                                            <p className="text-xs font-black text-red-600">
                                                Sobald ein Teil der Beförderungsstrecke ein AETR-Drittland berührt, gilt das AETR auf der gesamten Fahrtstrecke.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Lenkzeiten */}
                                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                        <h4 className="font-black text-slate-800 text-sm mb-3 flex items-center gap-2"><Gauge className="w-4 h-4 text-slate-400"/> Lenkzeiten</h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg">
                                                <span className="font-bold text-slate-700 text-xs">Tageslenkzeit</span>
                                                <span className="text-xs text-slate-900 font-bold">Max. 9 Stunden <span className="font-normal text-slate-500">(2x wöchentlich 10 h)</span></span>
                                            </div>
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg">
                                                <span className="font-bold text-slate-700 text-xs">Wochenlenkzeit</span>
                                                <span className="text-xs text-slate-900 font-bold">Max. 56 Stunden</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg">
                                                <span className="font-bold text-slate-700 text-xs">Doppelwoche (2 aufeinanderf. Wochen)</span>
                                                <span className="text-xs text-slate-900 font-bold">Max. 90 Stunden</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Lenkzeitunterbrechung */}
                                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                        <h4 className="font-black text-slate-800 text-sm mb-3 flex items-center gap-2"><Coffee className="w-4 h-4 text-slate-400"/> Lenkzeitunterbrechung (Pause)</h4>
                                        <p className="text-xs text-slate-600 mb-2">Nach spätestens <strong>4,5 Stunden</strong> Lenkzeit muss eine Unterbrechung eingelegt werden.</p>
                                        <div className="flex gap-2">
                                            <div className="flex-1 bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-0.5">Am Stück</span>
                                                <span className="font-black text-slate-700 text-sm">mind. 45 Minuten</span>
                                            </div>
                                            <div className="flex-1 bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-0.5">Aufgeteilt (Nur in dieser Reihenfolge!)</span>
                                                <span className="font-black text-slate-700 text-sm">mind. 15 Min. + den Rest der 45 Min.</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tägliche Ruhezeit */}
                                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                        <h4 className="font-black text-slate-800 text-sm mb-3 flex items-center gap-2"><Moon className="w-4 h-4 text-slate-400"/> Tägliche Ruhezeit (TRZ)</h4>
                                        <p className="text-[10px] text-slate-500 font-medium mb-3 uppercase tracking-wide">Innerhalb von 24 Stunden nach Ende der letzten Ruhezeit</p>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border-l-4 border-l-emerald-500">
                                                <span className="font-bold text-slate-700 text-xs">Regulär (Am Stück)</span>
                                                <span className="text-xs text-slate-900 font-bold">Min. 11 Stunden</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border-l-4 border-l-emerald-500">
                                                <span className="font-bold text-slate-700 text-xs">Regulär (Aufgeteilt)</span>
                                                <span className="text-xs text-slate-900 font-bold">Min. 3 h + Min. 9 h (12 h)</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-amber-50 p-2.5 rounded-lg border-l-4 border-l-amber-500">
                                                <span className="font-bold text-amber-900 text-xs">Reduziert (Max. 3x zw. 2 wöchtl. RZ)</span>
                                                <span className="text-xs text-amber-900 font-bold">Min. 9 Stunden</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border-l-4 border-l-blue-500">
                                                <span className="font-bold text-slate-700 text-xs">Mehrfahrerbetrieb (Innerhalb 30h)</span>
                                                <span className="text-xs text-slate-900 font-bold">Min. 9 Stunden</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Wöchentliche Ruhezeit */}
                                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                        <h4 className="font-black text-slate-800 text-sm mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-400"/> Wöchentliche Ruhezeit (WRZ)</h4>
                                        <p className="text-[10px] text-slate-500 font-medium mb-3 uppercase tracking-wide">Spätestens nach 6x 24h-Zeiträumen</p>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border-l-4 border-l-emerald-500">
                                                <span className="font-bold text-slate-700 text-xs">Regulär</span>
                                                <span className="text-xs text-slate-900 font-bold">Min. 45 Stunden</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-amber-50 p-2.5 rounded-lg border-l-4 border-l-amber-500">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-amber-900 text-xs">Verkürzte WRZ</span>
                                                    <span className="text-[9px] text-amber-700">Ausgleich der reduzierten Zeit (Differenz zu 45h)</span>
                                                </div>
                                                <span className="text-xs text-amber-900 font-bold">Min. 24 Stunden</span>
                                            </div>
                                        </div>
                                        <div className="mt-3 bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs text-slate-700 font-medium">
                                            <strong className="block text-slate-800 mb-1">Ausgleich der reduzierten WRZ:</strong>
                                            Der Ausgleich muss <strong>zusammenhängend vor dem Ende der dritten Woche</strong> erfolgen, die auf die betreffende Woche folgt. Der Ausgleich muss an eine andere Ruhezeit von mindestens 9 Stunden angehängt werden (Art. 8 (6b) VO (EG) 561/2006).
                                        </div>
                                        <div className="mt-2 bg-indigo-50 border border-indigo-200 p-3 rounded-lg flex items-start gap-3">
                                            <Globe className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                            <div className="text-xs text-indigo-900">
                                                <strong>Grenzüberschreitender Güterverkehr:</strong> Wenn die Firma des Fahrers einen anderen Wohnort (Land) hat als der Fahrer, gilt:<br/>
                                                1. Woche: regelmäßige WRZ<br/>
                                                2. und 3. Woche: reduzierte WRZ (max. 1 reduzierte, dann wieder regelmäßige WRZ erforderlich).
                                            </div>
                                        </div>
                                        <div className="mt-2 bg-red-50 border border-red-100 p-3 rounded-lg flex items-start gap-3">
                                            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                            <p className="text-xs text-red-900">In 2 aufeinanderfolgenden Wochen müssen mind. <strong>zwei reguläre (45h)</strong> ODER <strong>eine reguläre (45h) und eine reduzierte (24h)</strong> wöchentliche Ruhezeit eingelegt werden.</p>
                                        </div>
                                        <div className="mt-2 bg-red-50 border border-red-100 p-3 rounded-lg flex items-start gap-3">
                                            <Home className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                            <p className="text-xs text-red-900">Die <strong>reguläre wöchentliche Ruhezeit (45h)</strong> darf <u>nicht</u> im Fahrzeug verbracht werden.</p>
                                        </div>
                                    </div>

                                    {/* Nachrüstpflicht DiKO */}
                                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm mt-4">
                                        <h4 className="font-black text-slate-800 text-sm mb-3 flex items-center gap-2"><CreditCard className="w-4 h-4 text-slate-400"/> Nachrüstpflicht Digitales Kontrollgerät (in Kraft)</h4>
                                        <p className="text-[10px] text-slate-500 font-medium mb-3 uppercase tracking-wide">Für den internationalen gewerblichen Verkehr</p>
                                        
                                        <div className="space-y-3 text-sm text-slate-700">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                <span>KFZ mit analogem / digitalem DiKO <strong>über 3,5 t</strong></span>
                                                <div className="text-right">
                                                    <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-200 text-xs">seit 31.12.2024</span>
                                                    <span className="block text-[10px] text-slate-500 mt-1">mit intelligentem DiKO (Version 2)</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                <span>KFZ mit intelligentem DiKO <strong>über 3,5 t</strong></span>
                                                <div className="text-right">
                                                    <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-200 text-xs">seit 18.08.2025</span>
                                                    <span className="block text-[10px] text-slate-500 mt-1">mit intelligentem DiKO (Version 2)</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                <span>KFZ <strong>über 2,5 t bis 3,5 t</strong> (grenzüberschreitend / Kabotage)</span>
                                                <div className="text-right">
                                                    <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-200 text-xs">seit 01.07.2026</span>
                                                    <span className="block text-[10px] text-slate-500 mt-1">mit intelligentem DiKO (Version 2)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        )}
                        
                        {sozialView === 'fahrer' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-orange-600 pb-2 border-b border-slate-50">
                                    <User className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Verstöße Fahrer (Auszug Bußgeldkatalog LASI LV 48 Auflage 4)</h3>
                                </div>
                                
                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1 mb-4">
                                    <BkatRow title="Tageskontrollblatt nicht ausgefüllt / falsch ausgefüllt (§ 1 (6) FPersV – Mitführpflicht 28 Tage)" fines={[{ tbnr: 'TBNr.: 515 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Bescheinigung über berücksichtigungsfreie Tage nicht mitgeführt (§ 20 (1) FPersV – 28 Tage)" fines={[{ tbnr: 'TBNr.: 547 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Abgelaufene Fahrerkarte (EU seit 31.12.2024: mind. 56 Tage mitführen; national 2,8–3,5 t: 28 Tage) (§ 6 FPersV / Art. 36 VO 165/2014)" fines={[{ tbnr: 'TBNr.: 543 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Abgelaufene/keine Berufskraftfahrerqualifikation (§ 2 (1) BKrFQG)" fines={[{ tbnr: 'TBNr (BKrFQG).: 3 ', cost: '500 €', note: 'Klassen C1, C1E, C, CE, D1, D1E, D, DE' }]} />
                                    <div className="px-2 py-1 mb-1 bg-red-50 text-red-800 text-[10px] font-bold rounded">Drittstaatler braucht Fahrerbescheinigung bei Beschäftigung bei einer EU-Firma (auch Beifahrer zur Berufsausbildung)</div>
                                    <div className="h-px bg-slate-200 w-full my-2"></div>
                                    
                                    
                                    <BkatRow title="Manueller Nachtrag nicht getätigt (Kontrolle nicht möglich) (§ 2 (2) FPersV) / Art. 34 (3b) VO (EU) 165/2014" fines={[{ tbnr: 'TBNr.: 531 / 315', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Manueller Nachtrag nicht getätigt (Kontrolle erschwert) (§ 2 (2) FPersV) / Art. 34 (3b) VO (EU) 165/2014" fines={[{ tbnr: 'TBNr.: 315 / 531', cost: '75 €', note: 'erster 24 h Zeitraum, danach 37,50 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>

                                    <BkatRow title="EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) nicht mitgeführt" fines={[{ tbnr: 'TBNr.: (GüKG) II-1.1', cost: '125 €', note: 'ab 21.05.2022 > über 2,5 t im grenzüberschreitenden Güterverkehr' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>

                                    <BkatRow title="Länderkennung nicht gesetzt (Beginn / Ende / Grenzübertritt)" fines={[{ tbnr: 'TBNr.: 320 (FPersG)', cost: '75 €', note: 'erster 24 h Zeitraum, danach 37,50 €' }]} />
                                    <div className="px-2 py-1 mb-1 bg-red-50 text-red-800 text-[10px] font-bold rounded">Bei VO (EU) 165/2014 (Art. 34 Abs. 7) EU-weit: Beginn/Ende sowie nach jedem Grenzübertritt (sofern kein Smart Tacho 2 automatisch speichert).<br/>Bei AETR innerhalb/außerhalb Deutschlands (Beginn/Ende).</div>
                                    <div className="h-px bg-slate-200 w-full my-2"></div>

                                    <BkatRow title="56 Tage (laufender Tag + vorangegangene 56 Kalendertage; gilt seit 31.12.2024) Tachoscheiben/Nachweise nicht vorweisen (Art. 36 (1,2) VO (EU) 165/2014)" fines={[{ tbnr: 'TBNr.: 322 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="DiKO verbaut, jedoch nicht benutzt (Deutsches Fahrzeug) (§ 2 (1) FPersV)" fines={[{ tbnr: 'TBNr.: 530 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="DiKO verbaut, jedoch nicht benutzt (EU) (Art. 3 (1) VO (EG) 165/2014)" fines={[{ tbnr: 'TBNr.: 301 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="DiKO verbaut, jedoch nicht benutzt (AETR) (§19 S. 2 FPersV)" fines={[{ tbnr: 'TBNr.: 546 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Fahrerkarte nicht mitgeführt (§ 5 (4) S.2 FPersV)" fines={[{ tbnr: 'TBNr.: 542 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <BkatRow title="Fahrerkarte von einem anderen benutzt (§ 23 (2) Nr. 1a FPersV)" fines={[{ tbnr: 'TBNr.: 302 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                    <div className="px-2 py-1 mb-1 bg-red-50 text-red-800 text-[10px] font-bold rounded">Verdacht Straftat § 269 StGB &gt; Fahren auf fremder Fahrerkarte</div>
                                    <BkatRow title="Fahren ohne eingelegte Fahrerkarte (Art. 34 (1) (EG) 165/2014)" fines={[{ tbnr: 'TBNr.: 313 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 €' }]} />
                                </div>
                                
                                <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold text-center shadow-sm">
                                    Alle Tatbestände beruhen auf Vorsatz. Bei Vorlage von Fahrlässigkeit um 50 % reduzieren (vgl. Nr. 2 LASI LV 48 4. Auflage).
                                    <br/>
                                    Liegen mehrere Verstöße vor, so ist der teuerste Verstoß zu 100 % und alle weiteren zu 50 % zu ahnden (vgl. Nr.4 LASI LV 48 4 Auflage).
                                </div>
                            </div>
                        )}
                        
                        {sozialView === 'unternehmer' && (
                            <div className="animate-in fade-in">
                                <div className="flex items-center gap-2 mb-4 text-orange-600 pb-2 border-b border-slate-50">
                                    <Briefcase className="w-5 h-5" />
                                    <h3 className="font-black uppercase tracking-wide text-xs">Verstöße Unternehmer (Auszug Bußgeldkatalog LASI LV 48 4. Auflage)</h3>
                                </div>

                                <div className="bg-slate-50 p-2 sm:p-3 rounded-xl border border-slate-200 space-y-1 mb-4">
                                    <BkatRow title="Tageskontrollblatt nicht mitgegeben (§ 1 (6) FPersV)" fines={[{ tbnr: 'TBNr.: 517 (FPersG)', cost: '250 €', note: 'erster 24 h Zeitraum, danach 125 € (Schwierig, da nicht formgebunden)' }]} />
                                    <BkatRow title="Unternehmenssperre nicht gesetzt (§ 9 (3) FPersV)" fines={[{ tbnr: 'TBNr.: 544 (FPersG)', cost: '250 €', note: 'Mietfahrzeug TBNr.: 533 (FPersG)' }]} />
                                    <BkatRow title="Download länger als 90 Tage her (§ 2 (5) S.1/2 FPersV + Art. 1 (3) VO (EG) Nr. 581/2010)" fines={[{ tbnr: 'TBNr.: 535 (FPersG)', cost: '750 €', note: 'erster 24 h Zeitraum, danach 375 €.'}]} />
                                    <BkatRow title="Fahrer hat keine Berufskraftfahrerqualifikation (§ 2 (1) BKrFQG)" fines={[{ tbnr: 'TBNr BKrFQG.: 3', cost: '1.000 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>
                                    
                                    <BkatRow title="DiKO nicht eingebaut (EU) Art. 3 (1) VO (EG) 165/2014)" fines={[{ tbnr: 'TBNr.: 301a', cost: '1.500 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>
                                    <BkatRow title="DiKO nicht eingebaut (AETR) § 19 S. 1 FPersV)" fines={[{ tbnr: 'TBNr.: 545', cost: '1.500 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>
                                   
                                    <BkatRow title="Keine EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) über 2,5 t im grenzüberschreitenden Güterverkehr Art. 1 (5) ca) VO (EG) 1072/2009 / §§ 19 (1) Nr. 1b, 3 (1) GüKG" fines={[{ tbnr: 'TBNr (GüKG).: I - 1.1.1/1.1.4 (GüKG)', cost: '1.250 €', note: 'Achtung: bei Schweizer Fahrzeugen /AETR Fahrzeugen erst über 3,5 t' }]} />
                                    <BkatRow title="EU-Lizenz / CEMT- / Bilaterale-Genehmigung (CH) nicht mitgeführt §§ 19 (1) Nr. 3, 7 (1) S. 1 GüKG" fines={[{ tbnr: 'TBNr (GüKG).: I - 2.1/2.2 (GüKG)', cost: '180 €' }]} />
                                    <div className="h-px bg-slate-200 w-full my-2"></div>

                                    <BkatRow title="Defektes DiKO muss innerhalb von 7 Tagen repariert werden (Art. 37 VO (EG) 165/2014)" fines={[{ tbnr: 'TBNr.: 311, 312 (FPersG)', cost: '250 €' }]} />
                                    
                                    <BkatRow title="Regelmäßige wöchentliche Ruhezeit nicht außerhalb des LKWs verbracht (zGm. über 2,8- 3,5 t) Art. 8 (8) VO (EG) Nr. 561/2006 + § 21 (1) Nr.1 FPersG" fines={[{ tbnr: 'TBNr.: 113 (FPersV)', cost: '3.000 €', note: 'Ahndung bei AETR nicht möglich' }]} />
                                    <BkatRow title="Regelmäßige wöchentliche Ruhezeit nicht außerhalb der SZM verbracht (zGm. über 3,5 t) Art. 8 (8) VO (EG) Nr. 561/2006 + § 8 (1) Nr. 1a FPersG" fines={[{ tbnr: 'TBNr.: 113 (FPersV)', cost: '3.000 €', note: 'Ahndung bei AETR nicht möglich' }]} />
                                    
                                    <div className="flex gap-2 text-xs mt-2 px-1">
                                        <div className="flex-1 bg-slate-100 p-2 rounded text-center"><span className="block font-bold">Unternehmerhaftung:</span>Art. 10 VO (EG) 561/2006</div>
                                        <div className="flex-1 bg-slate-100 p-2 rounded text-center"><span className="block font-bold"> Unternehmerhaftung:</span>Art. 33 VO (EG) 165/2014</div>
                                    </div>
                                </div>
                                <div className="bg-slate-800 text-white p-4 rounded-xl text-xs font-bold text-center shadow-sm">
                                    Alle Tatbestände beruhen auf Vorsatz. Bei Vorlage von Fahrlässigkeit um 50 % reduzieren (vgl. Nr. 2 LASI LV 48 4. Auflage).
                                    <br/>
                                    Liegen mehrere Verstöße vor, so ist der teuerste Verstoß zu 100 % und alle weiteren zu 50 % zu ahnden (vgl. Nr.4 LASI LV 48 4 Auflage).
                                </div>
                            </div>
                        )}
                    </div>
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
                            <p className="font-bold text-slate-800 mb-1">1. Datenerfassung & Lokale Verarbeitung</p>
                            <p>Diese Applikation arbeitet primär vollständig lokal auf Ihrem Endgerät ("Client-Side"). Es werden von der Applikationslogik selbst keinerlei personenbezogene Daten (wie Berechnungen, Gewichte, Winkel etc.) an externe Server übertragen oder dort gespeichert.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">2. Hosting (Vercel)</p>
                            <p>Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, erfasst Vercel serverseitig standardmäßig Verbindungsdaten (z. B. Ihre IP-Adresse, Browsertyp, Datum und Uhrzeit des Abrufs) in sogenannten Server-Logfiles, um die fehlerfreie Auslieferung der Website und die IT-Sicherheit zu gewährleisten. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Weitere Details finden Sie in der Datenschutzerklärung von Vercel.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">3. Gerätesensoren (Winkelmessung)</p>
                            <p>Für die Funktion der Winkelmessung wird, nach Ihrer ausdrücklichen Zustimmung, kurzzeitig auf die Lagesensoren (Gyroskop) Ihres Gerätes zugegriffen. Diese Daten werden ausschließlich live für die Anzeige in Ihrem Browser verarbeitet und zu keinem Zeitpunkt gespeichert, protokolliert oder an Server übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">4. Cookies & Tracking</p>
                            <p>Diese Anwendung verwendet keine eigenen Tracking-Cookies oder Analyse-Werkzeuge (z. B. Google Analytics), um das Nutzerverhalten auszuwerten oder Profile zu erstellen.</p>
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
                        <div className="flex items-center gap-2 mb-3 text-slate-700 pb-2 border-b border-slate-50"><Copyright className="w-5 h-5 text-indigo-500" /><h3 className="font-black uppercase tracking-wide text-xs">Geistiges Eigentum</h3></div>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify font-normal">Alle Inhalte, das Design, der Quellcode sowie die in dieser Applikation enthaltenen Grafiken und Berechnungslogiken sind urheberrechtlich geschützt.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify mt-2 font-normal">Eine Vervielfältigung, Bearbeitung, Verbreitung oder jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des Erstellers. Downloads und Kopien sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.</p>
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

function DriverLicenseModule({ onBack, deepLink }) {
  const [subTab, setSubTab] = useState('keys'); // 'keys', 'classes'
  const dateTime = useDateTime();
  const [searchQuery, setSearchQuery] = useState('');

  // Reagiert auf Direktsprünge aus der globalen Startseiten-Suche
  useEffect(() => {
    if (!deepLink) return;
    if (deepLink.subTab) setSubTab(deepLink.subTab);
    if (typeof deepLink.query === 'string') setSearchQuery(deepLink.query);
  }, [deepLink]);

  const handleSearchChange = (e) => {
    // Erlaubt nur Zahlen und Punkte
    const val = e.target.value.replace(/[^0-9.]/g, '');
    setSearchQuery(val);
  };

  // Gefilterte Keys werden NUR berechnet, wenn auch ein Suchbegriff vorhanden ist
  const filteredKeys = searchQuery 
    ? FEV_KEYS.filter(k => matchesFevKey(k.k, searchQuery))
    : [];

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
      <div className="bg-sky-700/95 backdrop-blur-md p-4 text-white flex items-center justify-between gap-2 sticky top-0 z-20 shadow-lg shadow-sky-900/10 no-print">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && <HeaderBackButton onClick={onBack} title="Zurück zu Home" />}
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2 leading-tight tracking-tight truncate"><CreditCard className="w-5 h-5 shrink-0" /><span className="truncate">Führerschein</span></h1>
            <p className="text-sky-100 text-xs opacity-90 mt-0.5 font-mono flex items-center gap-1.5"><Clock className="w-3 h-3 shrink-0" /> {dateTime}</p>
          </div>
        </div>
        <HeaderLogo />
      </div>

      <div className="p-2 space-y-2 pb-24 no-print">
        {/* Navigation */}
        <div className="bg-white p-1 rounded-xl flex shadow-sm border border-slate-200 mb-2 gap-1 overflow-x-auto custom-scrollbar">
            <button onClick={() => { setSubTab('keys'); setSearchQuery(''); }} className={`flex-1 min-w-[90px] py-2.5 rounded-lg transition-all flex flex-col items-center gap-1 ${subTab === 'keys' ? 'bg-sky-50 text-sky-800 shadow-sm ring-1 ring-sky-200' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                <Search className="w-5 h-5" /><span className="text-[10px] font-bold uppercase tracking-wider">Schlüsselzahlen</span>
            </button>
            <button onClick={() => setSubTab('classes')} className={`flex-1 min-w-[90px] py-2.5 rounded-lg transition-all flex flex-col items-center gap-1 ${subTab === 'classes' ? 'bg-sky-50 text-sky-800 shadow-sm ring-1 ring-sky-200' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                <BookOpen className="w-5 h-5" /><span className="text-[10px] font-bold uppercase tracking-wider">Klassen (§ 6 FeV)</span>
            </button>
        </div>

        {subTab === 'keys' && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 mb-3 sticky top-[80px] z-10">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  inputMode="decimal"
                  placeholder="Suche nach Schlüsselzahl (z. B. 01.01 oder 1.01)..." 
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-600 focus:outline-none placeholder:text-slate-400"
                />
                {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3 p-0.5 rounded-full hover:bg-slate-200 transition-colors"><X className="w-4 h-4 text-slate-500" /></button>}
              </div>
            </div>

            <div className="space-y-2">
              {!searchQuery ? (
                 <div className="text-center p-8 mt-4 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-400 text-sm flex flex-col items-center gap-3">
                     <Server className="w-8 h-8 opacity-40 text-sky-600" />
                     <div className="space-y-1">
                         <p className="text-slate-700 font-bold uppercase tracking-wide text-xs">Fahrerlaubnis-Register bereit</p>
                         <p className="text-xs">Bitte geben Sie die zu überprüfende<br/>Schlüsselzahl in das Suchfeld ein.</p>
                     </div>
                 </div>
              ) : filteredKeys.length > 0 ? (
                 filteredKeys.map((item) => (
                   <div key={item.k} className={`bg-white p-4 rounded-xl shadow-sm flex flex-col animate-in fade-in zoom-in-95 duration-200 border-y border-r border-l-4 ${item.o ? 'border-r-red-100 border-y-red-100 border-l-red-600 bg-red-50/20' : 'border-r-slate-200 border-y-slate-200 border-l-slate-700'}`}>
                     <div className="flex items-center gap-3 mb-2 pb-2 border-b border-slate-100 flex-wrap">
                       <span className={`font-mono font-bold text-sm px-2 py-0.5 rounded shadow-sm shrink-0 border ${item.o ? 'bg-red-50 text-red-800 border-red-200' : 'bg-slate-100 text-slate-800 border-slate-300'}`}>{item.k}</span>
                       <span className={`font-bold text-sm tracking-wide ${item.o ? 'text-red-800' : 'text-slate-800'}`}>{item.t}</span>
                       {item.o && (
                         <span className="ml-auto bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm tracking-widest shrink-0">
                           Außer Kraft / Entfallen
                         </span>
                       )}
                     </div>
                     <span className={`text-xs leading-relaxed text-justify ${item.o ? 'text-red-900 font-medium' : 'text-slate-600'}`}>{item.d}</span>
                   </div>
                 ))
              ) : (
                 <div className="text-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-500 text-sm font-medium">Kein Eintrag im Register gefunden.</div>
              )}
            </div>
          </div>
        )}

        {subTab === 'classes' && (
          <div className="animate-in fade-in duration-300 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {FEV_CLASSES.map((cls, idx) => (
              <div key={cls.c} className={`p-4 flex gap-4 ${idx !== FEV_CLASSES.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="w-12 h-12 shrink-0 bg-slate-800 text-white rounded-lg flex items-center justify-center font-black text-lg shadow-sm">
                  {cls.c}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">{cls.t}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed text-justify">{cls.d}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <AppVersionFooter />
    </div>
  );
}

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

function StayCalculator({ onBack }) {
  const dateTime = useDateTime();
  const todayIso = new Date().toISOString().split('T')[0];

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

  const resetAll = () => {
    setCountrySearch('');
    setSelectedCountryName('');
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

            <button
              onClick={resetAll}
              className="w-full py-2.5 text-slate-400 text-xs hover:text-slate-600 font-bold tracking-wide uppercase transition-colors"
            >
              Alle Eingaben zurücksetzen
            </button>
          </div>
        )}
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
    const updateText = "‼️ Update 4.3: Waffengesetz & Aufenthaltsrechner integriert";

    const tiles = [
        { id: 'age', title: 'Altersrechner', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-50', desc: '', keywords: 'alter geburtsdatum geburtstag jahre' },
        { id: 'stay', title: 'Aufenthaltsrechner', icon: StayPassportIcon, color: 'text-emerald-600', bg: 'bg-emerald-50', desc: 'EU-Visum-VO o BeschV', keywords: 'visum schengen 90 180 tage drittstaat beschv aufenthg arbeitserlaubnis pass' },
        { id: 'bkat', title: 'BKat', icon: BkatHomeIcon, color: 'text-orange-500', bg: 'bg-orange-50', desc: 'Bußgeldkatalog', keywords: 'bußgeld tbnr tatbestand punkte fahrverbot stvo fzv stvzo' },
        { id: 'license', title: 'Führerschein', icon: CreditCard, color: 'text-sky-500', bg: 'bg-sky-50', desc: 'Schlüsselzahlen o Klassen', keywords: 'fahrerlaubnis fev schlüsselzahl klasse am a1 a2 b96 be c1 ce d1 de' },
        { id: 'speed', title: 'Geschwindigkeit', icon: Gauge, color: 'text-amber-500', bg: 'bg-amber-50', desc: 'Laser o Hinterherfahren', keywords: 'blitzer toleranz tacho tempo überschreitung autobahn innerorts außerorts' },
        { id: 'weight', title: 'Gewichte & Holz', icon: Scale, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Überladung o Holzgewicht', keywords: 'waage zgm toleranz anhänger zug festmeter raummaß fichte buche eiche' },
        { id: 'lashing', title: 'Ladungssicherung', icon: Truck, color: 'text-indigo-500', bg: 'bg-indigo-50', desc: 'Niederzurren o Diagonalzurren o PKW-Transporter', keywords: 'lasi gurt stf lc reibwert winkel formschluss code l xl pkw transporter' },
        { id: 'knowledge', title: 'Wissensdatenbank', icon: BookOpen, color: 'text-teal-500', bg: 'bg-teal-50', desc: '', keywords: 'handbuch nachschlagewerk wissen regeln gesetze' }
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
                icon: ShieldAlert,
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
                                <div className={`p-[clamp(0.4rem,1.2dvh,0.85rem)] rounded-xl sm:rounded-2xl ${tile.bg} mb-[clamp(0.2rem,0.7dvh,0.5rem)] shadow-inner group-hover:scale-110 transition-transform shrink-0`}>
                                    <tile.icon className={`w-[clamp(1.25rem,3.4dvh,2.1rem)] h-[clamp(1.25rem,3.4dvh,2.1rem)] ${tile.color}`} />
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



function BkatModule({ onBack, deepLink }) {
  const dateTime = useDateTime();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedTbnr, setCopiedTbnr] = useState(null);
  const [expandedLaw, setExpandedLaw] = useState(null);
  const [expandedPara, setExpandedPara] = useState(null);

  // Reagiert auf Direktsprünge aus der globalen Startseiten-Suche
  useEffect(() => {
    if (deepLink && typeof deepLink.query === 'string') {
      setSearchQuery(deepLink.query);
    }
  }, [deepLink]);

  // Robuste Daten-Extraktion und Normalisierung für verschiedene JSON-Strukturen
  const data = React.useMemo(() => {
    if (typeof tatbestaendeData === 'undefined' || !tatbestaendeData) return [];
    
    let rawList = [];
    if (Array.isArray(tatbestaendeData)) {
      rawList = tatbestaendeData;
    } else if (Array.isArray(tatbestaendeData.tatbestaende)) {
      rawList = tatbestaendeData.tatbestaende;
    } else {
      const values = Object.values(tatbestaendeData);
      if (values.length > 0 && Array.isArray(values[0])) {
        // Falls das JSON in mehrere Kategorien-Arrays aufgeteilt ist, alle zusammenführen
        rawList = values.flat();
      } else if (values.length > 0 && typeof values[0] === 'object' && values[0] !== null) {
        // Falls das JSON ein Objekt mit TBNRs als Schlüssel ist: { "123000": { ... } }
        rawList = Object.entries(tatbestaendeData).map(([k, v]) => ({ tbnr: k, ...v }));
      }
    }

    return rawList.map(item => {
      if (!item || typeof item !== 'object') return null;
      // Findet das TBNR-Feld unabhängig von Groß-/Kleinschreibung oder alternativen Bezeichnungen
      const rawTbnr = item.tbnr ?? item.TBNR ?? item.Tbnr ?? item.tatbestandsnummer ?? item.id ?? item.nummer ?? item.code ?? '';
      // Entfernt Leerzeichen oder Sonderzeichen am Anfang (z.B. unsichtbare BOM-Zeichen), damit charAt(0) immer die Gesetzes-Ziffer trifft
      const cleanTbnr = String(rawTbnr).replace(/^[^0-9a-zA-Z]+/, '').trim();
      return {
        ...item,
        tbnr: cleanTbnr
      };
    }).filter(item => item && item.tbnr.length > 0);
  }, []);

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

  // Gruppierung für die Baumansicht anhand der TBNR (1. Ziffer = Gesetz, 2.+3. Ziffer = Paragraf)
  const treeData = React.useMemo(() => {
    const tree = {};
    Object.keys(LAW_DEFINITIONS).forEach(key => {
      tree[key] = { ...LAW_DEFINITIONS[key], paragraphs: {}, totalCount: 0 };
    });

    data.forEach(item => {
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
    return tree;
  }, [data]);

  // Intelligente Suche (unterstützt mehrere Suchbegriffe gleichzeitig, z.B. "101 Sachschaden")
  // Alle passenden Tatbestände ohne 50er-Begrenzung anzeigen
  const filteredResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    
    const terms = q.split(/\s+/);
    
    return data.filter(item => {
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
  }, [searchQuery, data]);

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
          
          {/* Quick Filter / Info Bar */}
          <div className="flex items-center justify-between mt-2 px-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Datenbestand: {data.length.toLocaleString('de-DE')} Einträge</span>
            {searchQuery.trim() !== '' && (
              <span className="text-orange-600">
                {filteredResults.length} {filteredResults.length === 1 ? 'Treffer' : 'Treffer'}
              </span>
            )}
          </div>
        </div>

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
                            Keine Tatbestände für dieses Gesetz geladen.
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
              Keine Tatbestände für <strong className="text-slate-800">"{searchQuery}"</strong> gefunden.
            </div>
          )}
        </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [knowledgeView, setKnowledgeView] = useState('overview');
  const [knowledgeWaffgProps, setKnowledgeWaffgProps] = useState({ initialCategory: null, initialWeaponId: null, initialSearch: '' });
  const [knowledgeResetKey, setKnowledgeResetKey] = useState(0); // <--- NEU: Zähler für den Reset
  const [returnTab, setReturnTab] = useState(null);
  const [licenseDeepLink, setLicenseDeepLink] = useState(null);
  const [bkatDeepLink, setBkatDeepLink] = useState(null);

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

  // Lädt die PDF-Engine direkt beim Start vor, damit Downloads auf iOS ohne Verzögerung sofort ausgelöst werden
  useEffect(() => {
      preloadJsPdf().catch(() => {});
  }, []);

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
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode: () => setIsDarkMode(!isDarkMode) }}>
      <div className={isDarkMode ? 'dark' : ''}>
        <style>{darkThemeCSS}</style>
        <div className={`app-shell font-sans text-slate-800 flex flex-col relative selection:bg-indigo-100 transition-colors duration-300 bg-slate-50 ${activeTab === 'home' ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'}`}>
          <PrintStyles />

          <div className={`app-content flex-1 relative pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] ${activeTab === 'home' ? 'min-h-0 overflow-hidden' : ''}`}>
            <div className={activeTab === 'home' ? 'h-full' : 'hidden'}><HomeView onSelect={handleTabChange} onQuickJump={handleQuickJump} /></div>
            <div className={activeTab === 'weight' ? 'block' : 'hidden'}><WeightModule onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'speed' ? 'block' : 'hidden'}><SpeedCalculator onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'age' ? 'block' : 'hidden'}><AgeCalculator onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'stay' ? 'block' : 'hidden'}><StayCalculator onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'knowledge' ? 'block' : 'hidden'}>
              <KnowledgeBaseView
                key={knowledgeResetKey}
                initialView={knowledgeView}
                initialWaffgCat={knowledgeWaffgProps.initialCategory}
                initialWaffgWeaponId={knowledgeWaffgProps.initialWeaponId}
                initialWaffgSearch={knowledgeWaffgProps.initialSearch}
                onBack={returnTab ? () => handleTabChange(returnTab) : null}
                onGoHome={() => handleTabChange('home')}
              />
            </div>
            <div className={activeTab === 'license' ? 'block' : 'hidden'}><DriverLicenseModule onBack={() => handleTabChange('home')} deepLink={licenseDeepLink} /></div>
            <div className={activeTab === 'info' ? 'block' : 'hidden'}><InfoView onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'donate' ? 'block' : 'hidden'}><DonateView onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'lashing' ? 'block' : 'hidden'}><LashingCalculator onOpenKnowledge={handleNavigateKnowledge} onBack={() => handleTabChange('home')} /></div>
            <div className={activeTab === 'bkat' ? 'block' : 'hidden'}><BkatModule onBack={() => handleTabChange('home')} deepLink={bkatDeepLink} /></div>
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
  );
}
