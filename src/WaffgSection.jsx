import React, { useState } from 'react';
import {
  Gavel, AlertTriangle, ChevronRight, Search, X, ChevronLeft,
  BookOpen, ChevronUp, ChevronDown, ShieldAlert
} from 'lucide-react';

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
      name: 'Reizstoffsprühgeräte OHNE PTB ',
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

  export default function WaffgKnowledgeSection({ initialCategory = null, initialWeaponId = null, initialSearch = '', WaffgIcon } = {}) {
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
