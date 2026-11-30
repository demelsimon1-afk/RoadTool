export const config = {
  matcher: '/(.*)',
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
      min-height: 100dvh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: 24px 16px calc(24px + env(safe-area-inset-bottom, 0px));
      background-color: #0b1118;
      background-image:
        linear-gradient(to bottom, rgba(8, 13, 20, 0.12) 0%, rgba(8, 13, 20, 0.72) 55%, rgba(8, 13, 20, 0.96) 100%),
        url('/login-bg.jpg');
      background-size: cover;
      background-position: center top;
      background-repeat: no-repeat;
    }
    .card {
      width: 100%;
      max-width: 390px;
      padding: 36px 24px 28px;
      border-radius: 28px;
      background: rgba(15, 23, 35, 0.58);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      text-align: center;
    }
    .icon-box {
      width: 72px;
      height: 72px;
      margin: 0 auto 18px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.92);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }
    h1 {
      font-size: 28px;
      font-weight: 800;
      letter-spacing: 0.06em;
      margin-bottom: 6px;
    }
    .subtitle {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.75);
      margin-bottom: 28px;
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
      background: rgba(10, 16, 24, 0.65);
      color: #ffffff;
      font-size: 16px;
      outline: none;
      transition: border-color 0.2s;
    }
    input:focus {
      border-color: #3b82f6;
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
      background: linear-gradient(135deg, #1d5fa7 0%, #0e4a8a 100%);
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(14, 74, 138, 0.45);
      transition: transform 0.15s, opacity 0.15s;
    }
    .submit-btn:active {
      transform: scale(0.98);
      opacity: 0.92;
    }
    .footer {
      margin-top: 22px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.45);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon-box">
      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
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
    <p class="subtitle">Einsatz- &amp; Verkehrs-App</p>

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
  </div>
  <div class="footer">Nur für autorisierte Nutzer</div>

  <script>
    function togglePw() {
      var el = document.getElementById('pw');
      el.type = el.type === 'password' ? 'text' : 'password';
    }
  </script>
</body>
</html>`;
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const expectedPass = process.env.AUTH_PASS;

  if (url.pathname === '/login-bg.jpg' || url.pathname === '/favicon.ico') {
    return next();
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
