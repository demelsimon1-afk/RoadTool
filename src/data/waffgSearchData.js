export const WAFFG_CATEGORIES = [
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
  export const WAFFG_RULES_ITEMS = [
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
  export const WAFFG_ITEMS = [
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
  export const WAFFG_DEFINITIONS = [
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
