import React, { useState } from 'react';
import { ShieldAlert, Clock, FileText, Copyright, Server, Home } from 'lucide-react';
import { useDateTime } from '../shared/contexts';
import { HeaderLogo, HeaderBackButton, AppVersionFooter } from '../shared/ui';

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
                            <p className="font-bold text-slate-800 mb-1">1. Datenerfassung &amp; Lokale Verarbeitung</p>
                            <p>Diese Applikation arbeitet primär vollständig lokal auf Ihrem Endgerät ("Client-Side"). Es werden von der Applikationslogik selbst keinerlei personenbezogene Daten (wie Berechnungen, Gewichte, Winkel etc.) an externe Server übertragen oder dort gespeichert.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">2. Hosting (Vercel)</p>
                            <p>Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, erfasst Vercel serverseitig standardmäßig Verbindungsdaten (z. B. Ihre IP-Adresse, Browsertyp, Datum und Uhrzeit des Abrufs) in sogenannten Server-Logfiles, um die fehlerfreie Auslieferung der Website und die IT-Sicherheit zu gewährleisten. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Weitere Details finden Sie in der Datenschutzerklärung von Vercel.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">3. Externe Bibliotheken / PDF-Export (CDN)</p>
                            <p>Für die lokale Erstellung von PDF-Protokollen lädt diese Anwendung die JavaScript-Bibliothek <strong>jsPDF</strong> erst <strong>bei Bedarf nach Ihrem Klick auf den PDF-Export</strong> über externe Content Delivery Networks (CDN) nach: vorrangig über <em>cdnjs.cloudflare.com</em> (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA) sowie im Ausfallfall über <em>cdn.jsdelivr.net</em> (ProspectOne, Królewska 65A/1, 30-081 Krakau, Polen). Beim regulären Besuch der Anwendung ohne PDF-Export erfolgt kein Verbindungsaufbau zu diesen CDN-Anbietern. Erst beim Auslösen des PDF-Exports werden technisch bedingt Verbindungsdaten (insbesondere Ihre IP-Adresse sowie Browser-Informationen) an den jeweiligen CDN-Anbieter übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer schnellen und datensparsamen Bereitstellung der PDF-Exportfunktion). Die eigentlichen Protokollinhalte werden ausschließlich lokal in Ihrem Browser verarbeitet und nicht an die CDN-Anbieter übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">4. Gerätesensoren (Winkelmessung)</p>
                            <p>Für die Funktion der Winkelmessung wird, nach Ihrer ausdrücklichen Zustimmung, kurzzeitig auf die Lagesensoren (Gyroskop) Ihres Gerätes zugegriffen. Diese Daten werden ausschließlich live für die Anzeige in Ihrem Browser verarbeitet und zu keinem Zeitpunkt gespeichert, protokolliert oder an Server übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">5. Cookies, lokale Speicherung (localStorage) &amp; Tracking</p>
                            <p>Diese Anwendung verwendet keine eigenen Tracking-Cookies oder Analyse-Werkzeuge (z. B. Google Analytics), um das Nutzerverhalten auszuwerten oder Profile zu erstellen. Für die rein technisch erforderliche Speicherung Ihrer gewählten Darstellungs-Einstellung (Nachtmodus unter dem Schlüssel „demel_dark_mode“) wird der lokale Browserspeicher (localStorage) Ihres Endgeräts genutzt (§ 25 Abs. 2 Nr. 2 TDDDG). Diese Information verbleibt ausschließlich lokal auf Ihrem Gerät und wird nicht an Server übertragen.</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-1">6. Externe Links &amp; Freiwillige Spenden (PayPal)</p>
                            <p>Auf der Spenden-Seite ist ein externer Link zu dem Zahlungsdienstleister PayPal (PayPal (Europe) S.à r.l. et Cie, S.C.A., 22-24 Boulevard Royal, L-2449 Luxemburg) eingebunden. Es handelt sich um einen reinen Link; beim bloßen Besuch unserer Webseite werden keinerlei Daten an PayPal übertragen. Erst wenn Sie den Spenden-Button aktiv anklicken, werden Sie auf die Website von PayPal weitergeleitet. Dabei werden Ihre IP-Adresse sowie die dort von Ihnen eingegebenen Zahlungs- und Kontaktdaten in eigener Verantwortung von PayPal auf Grundlage von Art. 6 Abs. 1 lit. a bzw. lit. b DSGVO verarbeitet. Weitere Informationen entnehmen Sie bitte der Datenschutzerklärung von PayPal.</p>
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
                        <div className="flex items-center gap-2 mb-3 text-slate-700 pb-2 border-b border-slate-50"><Copyright className="w-5 h-5 text-indigo-500" /><h3 className="font-black uppercase tracking-wide text-xs">Geistiges Eigentum &amp; Urheberrecht</h3></div>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify font-normal">Die eigens erstellten redaktionellen Texte, die inhaltliche Zusammenstellung, Struktur sowie die gestalterische Aufbereitung dieser Applikation unterliegen – soweit sie die gesetzlichen Schutzvoraussetzungen erfüllen – dem deutschen Urheberrecht.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify mt-2 font-normal">Amtliche Werke (wie Gesetzestexte, Verordnungen und der bundeseinheitliche Tatbestandskatalog gemäß § 5 UrhG) sowie allgemein bekannte physikalische Formeln sind hiervon ausdrücklich ausgenommen. Zudem wurden Teile des technischen Quellcodes mithilfe von KI-Werkzeugen erstellt. Rechte Dritter an genannten Normen oder Regelwerken bleiben unberührt.</p>
                         <p className="text-slate-600 text-sm leading-relaxed text-justify mt-2 font-normal">Eine kommerzielle Verwertung oder vollständige Übernahme der Zusammenstellung bedarf der vorherigen Zustimmung des Erstellers. Die Nutzung für den privaten, nicht kommerziellen Gebrauch ist gestattet.</p>
                    </div>
                </div>
            )}
          </div>
      </div>
      <AppVersionFooter />
    </div>
  );
}
export default InfoView;
