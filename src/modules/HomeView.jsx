import React, { useState, useEffect } from 'react';
import { ShieldCheck, Clock, ChevronRight, Gavel, X, BookOpen, AlertCircle, Home, Search, CreditCard } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { BkatHomeIcon, StayPassportIcon, AgeHomeIcon, DriverLicenseHomeIcon, SpeedHomeIcon, WeightWoodHomeIcon, LashingHomeIcon, KnowledgeHomeIcon, WaffgIcon } from '../shared/icons';
import { HeaderLogo } from '../shared/ui';
import { KNOWLEDGE_TOPICS } from '../data/knowledgeTopics';

// --- Home VIEW ---
const HomeView = ({ onSelect, onQuickJump }) => {
    const dateTime = useDateTime();
    const [globalQuery, setGlobalQuery] = useState('');
    const [searchData, setSearchData] = useState(null);

    // Lädt die großen Suchtabellen (FeV & WaffG) erst beim ersten Tippen in die Startseiten-Suche
    useEffect(() => {
        if (!globalQuery.trim() || searchData) return;
        Promise.all([
            import('../data/fevData'),
            import('../data/waffgSearchData')
        ]).then(([fev, waffg]) => {
            setSearchData({
                FEV_KEYS: fev.FEV_KEYS,
                FEV_CLASSES: fev.FEV_CLASSES,
                matchesFevKey: fev.matchesFevKey,
                WAFFG_ITEMS: waffg.WAFFG_ITEMS,
                WAFFG_DEFINITIONS: waffg.WAFFG_DEFINITIONS
            });
        }).catch((err) => {
            console.error('Suchdaten konnten nicht nachgeladen werden:', err);
        });
    }, [globalQuery, searchData]);
    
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

        if (searchData) {
        const { WAFFG_ITEMS, WAFFG_DEFINITIONS, FEV_KEYS, FEV_CLASSES, matchesFevKey } = searchData;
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

        }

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
    }, [globalQuery, searchData]);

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
export default HomeView;
