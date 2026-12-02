export const config = {
  matcher: ['/((?!favicon\\.ico).*)'],
};

const COOKIE_NAME = 'roadtool_auth';

function next() {
  return new Response(null, {
    headers: { 'x-middleware-next': '1' },
  });
}

async function createAuthToken(secret) {
  const data = new TextEncoder().encode(`roadtool-session::${secret}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get('cookie') || '';
  const parts = cookieHeader.split(';').map((c) => c.trim());
  for (const part of parts) {
    if (part.startsWith(`${name}=`)) {
      return decodeURIComponent(part.slice(name.length + 1));
    }
  }
  return null;
}

function renderLoginPage(hasError = false) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Anmeldung</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      position: relative;
      min-height: 100dvh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: 24px 16px calc(24px + env(safe-area-inset-bottom, 0px));
      background-color: #060b14;
      overflow-x: hidden;
    }
    .bg-svg {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: -2;
      pointer-events: none;
      display: block;
    }
    .bg-overlay {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      background: linear-gradient(
        to bottom,
        rgba(6, 11, 20, 0.05) 0%,
        rgba(6, 11, 20, 0.35) 52%,
        rgba(6, 11, 20, 0.90) 100%
      );
    }
    .card {
      width: 100%;
      max-width: 390px;
      padding: 32px 24px 24px;
      border-radius: 28px;
      background: rgba(15, 23, 38, 0.62);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
      text-align: center;
    }
    .icon-box {
      width: 68px;
      height: 68px;
      margin: 0 auto 16px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.94);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    h1 {
      font-size: 27px;
      font-weight: 800;
      letter-spacing: 0.06em;
      margin-bottom: 6px;
    }
    .subtitle {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.75);
      margin-bottom: 24px;
    }
    .input-wrap {
      position: relative;
      margin-bottom: 14px;
    }
    input[type="password"],
    input[type="text"] {
      width: 100%;
      padding: 15px 46px 15px 16px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(10, 16, 26, 0.7);
      color: #ffffff;
      font-size: 16px;
      outline: none;
      transition: border-color 0.2s;
    }
    input:focus {
      border-color: #38bdf8;
    }
    input::placeholder {
      color: rgba(255, 255, 255, 0.45);
    }
    .toggle-btn {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: rgba(255, 255, 255, 0.65);
      cursor: pointer;
      padding: 6px;
      display: flex;
      align-items: center;
    }
    .error {
      background: rgba(239, 68, 68, 0.22);
      border: 1px solid rgba(248, 113, 113, 0.5);
      color: #fecaca;
      font-size: 13px;
      font-weight: 600;
      padding: 10px 12px;
      border-radius: 12px;
      margin-bottom: 14px;
    }
    .submit-btn {
      width: 100%;
      padding: 15px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.45);
      transition: transform 0.15s, opacity 0.15s;
    }
    .submit-btn:active {
      transform: scale(0.98);
      opacity: 0.92;
    }
    .contact-hint {
      margin-top: 18px;
      font-size: 12px;
      line-height: 1.5;
      color: rgba(255, 255, 255, 0.72);
    }
    .contact-hint a {
      color: #7dd3fc;
      text-decoration: none;
      font-weight: 600;
    }
    .contact-hint a:hover {
      text-decoration: underline;
    }
    .footer {
      margin-top: 18px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .footer a {
      color: rgba(255, 255, 255, 0.65);
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer a:hover {
      color: #ffffff;
      text-decoration: underline;
    }
    .footer .sep {
      opacity: 0.4;
    }
  </style>
</head>
<body>
  <svg class="bg-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#060b14" />
        <stop offset="38%" stop-color="#0f1c2e" />
        <stop offset="56%" stop-color="#182c47" />
        <stop offset="100%" stop-color="#070c14" />
      </linearGradient>
      <radialGradient id="backGlow" cx="50%" cy="42%" r="48%">
        <stop offset="0%" stop-color="#2563eb" stop-opacity="0.34" />
        <stop offset="55%" stop-color="#1d4ed8" stop-opacity="0.10" />
        <stop offset="100%" stop-color="#060b14" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cabBody" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#111927" />
        <stop offset="22%" stop-color="#1e2b3f" />
        <stop offset="50%" stop-color="#2a3a52" />
        <stop offset="78%" stop-color="#1e2b3f" />
        <stop offset="100%" stop-color="#0f1724" />
      </linearGradient>
      <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#334763" />
        <stop offset="45%" stop-color="#1e2c40" />
        <stop offset="100%" stop-color="#111a28" />
      </linearGradient>
      <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#09111d" />
        <stop offset="55%" stop-color="#132338" />
        <stop offset="100%" stop-color="#1f3654" />
      </linearGradient>
      <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.22" />
        <stop offset="45%" stop-color="#93c5fd" stop-opacity="0.04" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="chromeBar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="25%" stop-color="#cbd5e1" />
        <stop offset="50%" stop-color="#f8fafc" />
        <stop offset="75%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <radialGradient id="headlightGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98" />
        <stop offset="22%" stop-color="#bae6fd" stop-opacity="0.72" />
        <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="1" />
        <stop offset="35%" stop-color="#f59e0b" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="roadBeam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.34" />
        <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#060b14" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="asphaltGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0d1726" />
        <stop offset="28%" stop-color="#09101c" />
        <stop offset="100%" stop-color="#05080f" />
      </linearGradient>
    </defs>

    <rect width="900" height="1600" fill="url(#skyGrad)" />
    <rect width="900" height="1050" fill="url(#backGlow)" />
    <path d="M0 780 L110 735 L230 760 L360 725 L540 730 L680 755 L810 728 L900 760 L900 845 L0 845 Z" fill="#09111f" opacity="0.85" />
    <rect x="0" y="835" width="900" height="765" fill="url(#asphaltGrad)" />
    <path d="M180 835 L-60 1600" stroke="#334155" stroke-width="3" opacity="0.35" />
    <path d="M720 835 L960 1600" stroke="#334155" stroke-width="3" opacity="0.35" />
    <path d="M450 860 L450 1600" stroke="#475569" stroke-width="4" stroke-dasharray="36 42" opacity="0.22" />
    <polygon points="225,755 315,755 150,1520 -40,1520" fill="url(#roadBeam)" />
    <polygon points="585,755 675,755 940,1520 750,1520" fill="url(#roadBeam)" />
    <ellipse cx="450" cy="868" rx="305" ry="26" fill="#02050a" opacity="0.95" />

    <g id="truck-front">
      <rect x="172" y="750" width="92" height="118" rx="18" fill="#080d14" stroke="#1e293b" stroke-width="3" />
      <rect x="636" y="750" width="92" height="118" rx="18" fill="#080d14" stroke="#1e293b" stroke-width="3" />
      <g stroke="#1e293b" stroke-width="3" opacity="0.7">
        <line x1="194" y1="762" x2="194" y2="856" />
        <line x1="218" y1="762" x2="218" y2="856" />
        <line x1="242" y1="762" x2="242" y2="856" />
        <line x1="658" y1="762" x2="658" y2="856" />
        <line x1="682" y1="762" x2="682" y2="856" />
        <line x1="706" y1="762" x2="706" y2="856" />
      </g>
      <rect x="260" y="808" width="380" height="24" rx="5" fill="#0b121e" stroke="#1e293b" stroke-width="2" />
      <path d="M188 345 L118 332 L114 485 L178 492" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M712 345 L782 332 L786 485 L722 492" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="94" y="346" width="44" height="132" rx="14" fill="#162133" stroke="#334155" stroke-width="3" />
      <rect x="762" y="346" width="44" height="132" rx="14" fill="#162133" stroke="#334155" stroke-width="3" />
      <path d="M236 226 C250 176 318 158 450 158 C582 158 650 176 664 226 L686 292 L214 292 Z" fill="url(#roofGrad)" stroke="#334155" stroke-width="2.5" />
      <path d="M276 228 C335 204 565 204 624 228" fill="none" stroke="#64748b" stroke-width="2" opacity="0.45" />
      <path d="M206 286 L694 286 C714 286 724 302 728 328 L748 688 C750 718 742 748 726 768 L174 768 C158 748 150 718 152 688 L172 328 C176 302 186 286 206 286 Z" fill="url(#cabBody)" stroke="#334155" stroke-width="3" />
      <path d="M188 308 C315 288 585 288 712 308 L704 344 C580 328 320 328 196 344 Z" fill="#0b121e" stroke="#475569" stroke-width="2" />
      <path d="M204 346 C322 332 578 332 696 346 L704 494 C582 504 318 504 196 494 Z" fill="url(#glassGrad)" stroke="#0f172a" stroke-width="5" />
      <path d="M214 352 L390 344 L298 492 L206 488 Z" fill="url(#glassShine)" />
      <path d="M440 344 L515 344 L425 494 L350 494 Z" fill="url(#glassShine)" opacity="0.55" />
      <path d="M315 496 L432 456" stroke="#0b111b" stroke-width="5" stroke-linecap="round" />
      <path d="M512 496 L632 456" stroke="#0b111b" stroke-width="5" stroke-linecap="round" />
      <path d="M182 508 C320 520 580 520 718 508" fill="none" stroke="#64748b" stroke-width="2.5" opacity="0.55" />
      <path d="M236 528 L664 528 L636 742 L264 742 Z" fill="#090f19" stroke="#334155" stroke-width="3" stroke-linejoin="round" />
      <g stroke-linecap="round">
        <path d="M252 554 L648 554" stroke="url(#chromeBar)" stroke-width="5" opacity="0.9" />
        <path d="M258 584 L642 584" stroke="#334155" stroke-width="9" />
        <path d="M258 582 L642 582" stroke="#64748b" stroke-width="2" opacity="0.7" />
        <path d="M264 616 L636 616" stroke="#334155" stroke-width="9" />
        <path d="M264 614 L636 614" stroke="#64748b" stroke-width="2" opacity="0.65" />
        <path d="M270 648 L630 648" stroke="#334155" stroke-width="9" />
        <path d="M270 646 L630 646" stroke="#64748b" stroke-width="2" opacity="0.6" />
        <path d="M278 680 L622 680" stroke="#1e293b" stroke-width="10" />
        <path d="M286 710 L614 710" stroke="#1e293b" stroke-width="10" />
      </g>
      <polygon points="402,542 498,542 486,566 414,566" fill="#0f172a" stroke="url(#chromeBar)" stroke-width="2.5" />
      <line x1="426" y1="554" x2="474" y2="554" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.85" />
      <path d="M168 545 L218 554 L212 645 L162 636 Z" fill="#0b121e" stroke="#334155" stroke-width="2" />
      <path d="M732 545 L682 554 L688 645 L738 636 Z" fill="#0b121e" stroke="#334155" stroke-width="2" />
      <path d="M150 676 L246 688 L266 756 L634 756 L654 688 L750 676 L750 778 C750 794 738 806 720 806 L180 806 C162 806 150 794 150 778 Z" fill="#131d2d" stroke="#334155" stroke-width="3" stroke-linejoin="round" />
      <rect x="378" y="758" width="144" height="32" rx="4" fill="#0b121e" stroke="#475569" stroke-width="2" />
      <rect x="382" y="762" width="16" height="24" rx="2" fill="#1d4ed8" />
      <path d="M164 696 L242 706 L252 758 L168 754 Z" fill="#0a101a" stroke="#475569" stroke-width="2" />
      <path d="M736 696 L658 706 L648 758 L732 754 Z" fill="#0a101a" stroke="#475569" stroke-width="2" />
      <path d="M170 704 L238 712 L244 746" fill="none" stroke="#e0f2fe" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M730 704 L662 712 L656 746" fill="none" stroke="#e0f2fe" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="204" cy="732" r="88" fill="url(#headlightGlow)" />
      <circle cx="696" cy="732" r="88" fill="url(#headlightGlow)" />
      <ellipse cx="204" cy="732" rx="22" ry="11" fill="#ffffff" />
      <ellipse cx="696" cy="732" rx="22" ry="11" fill="#ffffff" />
      <circle cx="222" cy="780" r="24" fill="url(#headlightGlow)" opacity="0.65" />
      <circle cx="678" cy="780" r="24" fill="url(#headlightGlow)" opacity="0.65" />
      <rect x="208" y="775" width="28" height="10" rx="4" fill="#e0f2fe" />
      <rect x="664" y="775" width="28" height="10" rx="4" fill="#e0f2fe" />
      <circle cx="268" cy="242" r="26" fill="url(#amberGlow)" />
      <circle cx="632" cy="242" r="26" fill="url(#amberGlow)" />
      <rect x="260" y="238" width="16" height="7" rx="3" fill="#fef08a" />
      <rect x="624" y="238" width="16" height="7" rx="3" fill="#fef08a" />
      <circle cx="406" cy="222" r="20" fill="url(#amberGlow)" opacity="0.9" />
      <circle cx="450" cy="220" r="20" fill="url(#amberGlow)" opacity="0.9" />
      <circle cx="494" cy="222" r="20" fill="url(#amberGlow)" opacity="0.9" />
      <rect x="399" y="219" width="14" height="6" rx="3" fill="#fde047" />
      <rect x="443" y="217" width="14" height="6" rx="3" fill="#fde047" />
      <rect x="487" y="219" width="14" height="6" rx="3" fill="#fde047" />
      <circle cx="336" cy="296" r="34" fill="url(#headlightGlow)" opacity="0.65" />
      <circle cx="564" cy="296" r="34" fill="url(#headlightGlow)" opacity="0.65" />
      <rect x="318" y="290" width="36" height="11" rx="5" fill="#e0f2fe" />
      <rect x="546" y="290" width="36" height="11" rx="5" fill="#e0f2fe" />
    </g>
  </svg>
  <div class="bg-overlay"></div>

  <div class="card">
    <div class="icon-box">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19 8 5" />
        <path d="M16 5l1.5 5" />
        <path d="M12 5v2" />
        <path d="M12 11v2" />
        <path d="M12 17v2" />
        <path d="M14 15h6" />
        <path d="m17 12 3 3-3 3" />
      </svg>
    </div>
    <h1>ROADTOOL</h1>

    ${hasError ? '<div class="error">Passwort ist leider falsch.</div>' : ''}

    <form method="POST" action="/__login">
      <div class="input-wrap">
        <input
          id="pw"
          type="password"
          name="password"
          placeholder="Passwort eingeben"
          autocomplete="current-password"
          required
          autofocus
        />
        <button type="button" class="toggle-btn" onclick="togglePw()" aria-label="Passwort anzeigen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
      <button type="submit" class="submit-btn">Anmelden</button>
    </form>

    <p class="contact-hint">
      Das Passwort kann über<br />
      <a href="mailto:roadtool@web.de">roadtool@web.de</a> angefragt werden.
    </p>
  </div>

  <footer class="footer">
    <a href="/__impressum">Impressum</a>
    <span class="sep">&middot;</span>
    <a href="/__datenschutz">Datenschutzerklärung</a>
  </footer>

  <script>
    function togglePw() {
      var el = document.getElementById('pw');
      el.type = el.type === 'password' ? 'text' : 'password';
    }
  </script>
</body>
</html>`;
}

function renderLegalPage(type) {
  const isImpressum = type === 'impressum';
  const title = isImpressum ? 'Impressum' : 'Datenschutzerklärung';

  const content = isImpressum
    ? `
      <h1>IMPRESSUM</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Simon Demel<br />
        Ellen-Gottlieb Straße 15<br />
        79106 Freiburg im Breisgau
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:roadtool@web.de">roadtool@web.de</a>
      </p>
    `
    : `
      <h1>DATENSCHUTZERKLÄRUNG</h1>

      <h2>1. Datenerfassung &amp; Lokale Verarbeitung</h2>
      <p>
        Diese Applikation arbeitet primär vollständig lokal auf Ihrem Endgerät ("Client-Side").
        Es werden von der Applikationslogik selbst keinerlei personenbezogene Daten (wie Berechnungen,
        Gewichte, Winkel etc.) an externe Server übertragen oder dort gespeichert.
      </p>

      <h2>2. Hosting (Vercel)</h2>
      <p>
        Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133,
        Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, erfasst Vercel serverseitig
        standardmäßig Verbindungsdaten (z. B. Ihre IP-Adresse, Browsertyp, Datum und Uhrzeit des Abrufs)
        in sogenannten Server-Logfiles, um die fehlerfreie Auslieferung der Website und die IT-Sicherheit
        zu gewährleisten. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        Weitere Details finden Sie in der Datenschutzerklärung von Vercel.
      </p>

      <h2>3. Gerätesensoren (Winkelmessung)</h2>
      <p>
        Für die Funktion der Winkelmessung wird, nach Ihrer ausdrücklichen Zustimmung, kurzzeitig auf die
        Lagesensoren (Gyroskop) Ihres Gerätes zugegriffen. Diese Daten werden ausschließlich live für die
        Anzeige in Ihrem Browser verarbeitet und zu keinem Zeitpunkt gespeichert, protokolliert oder an
        Server übertragen.
      </p>

      <h2>4. Cookies &amp; Tracking</h2>
      <p>
        Diese Anwendung verwendet keine eigenen Tracking-Cookies oder Analyse-Werkzeuge (z. B. Google
        Analytics), um das Nutzerverhalten auszuwerten oder Profile zu erstellen.
      </p>
    `;

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${title} – ROADTOOL</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #ffffff;
      background: linear-gradient(180deg, #060b14 0%, #0f1c2e 50%, #070c14 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 28px 16px calc(28px + env(safe-area-inset-bottom, 0px));
    }
    .legal-card {
      width: 100%;
      max-width: 580px;
      padding: 32px 26px;
      border-radius: 28px;
      background: rgba(15, 23, 38, 0.78);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
      text-align: left;
    }
    h1 {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-align: center;
      margin-bottom: 24px;
    }
    h2 {
      font-size: 15px;
      font-weight: 700;
      color: #f8fafc;
      margin-top: 20px;
      margin-bottom: 8px;
    }
    h2:first-of-type {
      margin-top: 0;
    }
    p {
      font-size: 14px;
      line-height: 1.65;
      color: rgba(255, 255, 255, 0.78);
    }
    a {
      color: #7dd3fc;
      text-decoration: none;
      font-weight: 600;
    }
    a:hover {
      text-decoration: underline;
    }
    .actions {
      margin-top: 28px;
      display: flex;
      justify-content: center;
    }
    .back-btn {
      display: inline-block;
      padding: 12px 24px;
      border-radius: 999px;
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.4);
      transition: transform 0.15s, opacity 0.15s;
    }
    .back-btn:hover {
      text-decoration: none;
      opacity: 0.94;
    }
    .back-btn:active {
      transform: scale(0.98);
    }
    .footer {
      margin-top: 18px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .footer a {
      color: rgba(255, 255, 255, 0.65);
      font-weight: 400;
    }
    .footer a:hover {
      color: #ffffff;
    }
    .footer .sep {
      opacity: 0.4;
    }
  </style>
</head>
<body>
  <main class="legal-card">
    ${content}
    <div class="actions">
      <a href="/" class="back-btn">Zurück zur Anmeldung</a>
    </div>
  </main>
  <footer class="footer">
    <a href="/__impressum">Impressum</a>
    <span class="sep">&middot;</span>
    <a href="/__datenschutz">Datenschutzerklärung</a>
  </footer>
</body>
</html>`;
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const expectedPass = process.env.AUTH_PASS;

  if (url.pathname === '/favicon.ico') {
    return next();
  }

  if (url.pathname === '/__impressum') {
    return new Response(renderLegalPage('impressum'), {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  if (url.pathname === '/__datenschutz') {
    return new Response(renderLegalPage('datenschutz'), {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  if (!expectedPass) {
    return new Response('AUTH_PASS ist in Vercel noch nicht hinterlegt.', { status: 503 });
  }

  const expectedToken = await createAuthToken(expectedPass);

  if (url.pathname === '/__login' && request.method === 'POST') {
    const formData = await request.formData();
    const submittedPass = String(formData.get('password') || '');

    if (submittedPass === expectedPass) {
      const secureFlag = url.protocol === 'https:' ? '; Secure' : '';
      return new Response(null, {
        status: 303,
        headers: {
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=${expectedToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${secureFlag}`,
        },
      });
    }

    return new Response(null, {
      status: 303,
      headers: { Location: '/?error=1' },
    });
  }

  const cookieToken = getCookie(request, COOKIE_NAME);
  if (cookieToken && cookieToken === expectedToken) {
    return next();
  }

  const hasError = url.searchParams.get('error') === '1';
  return new Response(renderLoginPage(hasError), {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
