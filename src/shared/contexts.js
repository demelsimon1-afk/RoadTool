import React from 'react';

// --- THEME & DATETIME CONTEXT ---
export const ThemeContext = React.createContext({ isDarkMode: false, toggleDarkMode: () => {} });
export const DateTimeContext = React.createContext('');
export const darkThemeCSS = `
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

export const useDateTime = () => React.useContext(DateTimeContext);
