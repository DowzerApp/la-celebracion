(() => {
  "use strict";
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const PREIS = 85, MAX = 12, FRIST = Date.parse("2026-12-30T15:00:00+01:00");
  const reduziert = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Der Auftakt startet erst, wenn die Seite wirklich zu sehen ist */
  if (document.hidden) {
    const html = document.documentElement; html.classList.add("warten");
    document.addEventListener("visibilitychange", () => { if (!document.hidden) html.classList.remove("warten"); });
  }

  /* Sprache: Deutsch steht im HTML, Englisch hier */
  const ION = '<span class="ion">IóN</span>';
  const EN = {
    titel: "Pre-New Year’s Eve Gala", wann: "Wednesday, 30 December 2026, from 5 pm<br>Terra IóN winery, Andratx", knopf: "I’ll be there", mit: "<b>Bring family &amp; friends.</b> Reply by 30 December, 3 pm.",
    vor1: "One day", vor2: "early", nachT: "We’re celebrating a day early",
    nachP: "New Year’s Eve is on the 31st. We’re raising our glasses on the 30th, with you, good food and music at the Terra IóN winery.",
    k1: "The evening", datum: "30 December 2026", z1: "5 to 8 pm", z1T: "Welcome, Meet, Drink &amp; Talk", z1P: "Arrive and raise a glass from 5 pm, with aperitivos at the wine truck. From 6 to 8 pm, meet new people, glass of wine in hand.",
    z2: "8 to 9 pm", z2T: "Dinner", z2P: "The buffet opens, with vegetarian dishes too.",
    z3: "9 pm to 1 am", z3T: "Celebrate, Dance, Drink, Enjoy", z3P: "Music on, glasses full. We’re celebrating and dancing until 1 am.",
    k2: "The place", barT: "A vault, a bar, plenty of wine", k3: "The ticket", pp: "per person",
    idee: "<b>The menu is our idea for the catering.</b> What we serve depends on how many of you join. The price stays the same.",
    zahlung: "All included in the price. After you reply, we’ll message you on WhatsApp with how to pay. Your place is confirmed once your payment arrives.",
    karte: "Open in Google Maps", k6: "Rides", k6b: "guests only", tafT: "Who’s driving?", tafP: "See who is coming by car with free seats and who is looking for a lift. Just message each other on WhatsApp.",
    b1: "To start", b1p: "Charcuterie and cheese, olives, pickles, crisps, filled puff pastry parcels, tortilla", b2: "Warm", b2p: "Lasagne with meat and vegetarian, braised beef shoulder, albondigas, oven-baked salmon, potato gratin, roast potatoes, baby potatoes, roast vegetables", b3: "Salads and cold dishes", b3p: "Hummus with greens, Greek salad, beetroot salad, beans and tuna, pasta salad", b4: "On the side", b4p: "Lemon and dill dip, curry and date dip, pepper and walnut dip, alioli, bread", b5: "Sweets", b5p: "Cheesecake with berries, nut bars, ice cream bar with five flavours and toppings, popcorn", g1: "Open bar", g1p: "Beer, wine, gin and tonic, soft drinks, Bloody Mary, Skinny Bitch",
    k4: "Dress code", dressP: "Bring out your very best: evening gown or cocktail dress, suit, black tie or chinos with a shirt. Nothing is too much on this night.",
    dressH: "Ideas for men: suits in blue, grey and sand, black tie, a burgundy dinner jacket, chinos with a shirt.", dressD: "Ideas for women: evening gowns in gold, burgundy and midnight blue, a cocktail dress, a wrap dress, an ivory trouser suit.",
    k5: "Your reply", bis: "by 30 December, 3 pm", zusT: "Are you in?", zusP: "Tell us by Wednesday, 30 December, 3 pm, who’s coming and who eats what. You’ll get everything else on WhatsApp.",
    s1: "What’s your name?", s2: "How many of you are coming?", s3: "How can we reach you?", weiter: "Next", zurueck: "Back", fName: "Your name", fPers: "Guests", fDavon: "Food", veg: "vegetarian", vegN: "For how many?", vegH: "Only tick this if someone in your group eats vegetarian.", fTel: "Your WhatsApp number",
    telH: "Include the country code. We only use your details to plan this gala.", senden: "Confirm my place",
    zuT: "Replies are closed", zuP: "The deadline was 30 December, 3 pm. Please contact your hosts directly.", gast: "A private invitation from Annika, Lisa, Domenic and Moritz", fuss: "Venue: Terra IóN winery, Carretera Capdellà, 07150 Andratx, Mallorca",
    alt1: "Green velvet sofa and floor lamp in front of the bar, with a draped curtain above", alt2: "Stone vault of the wine bar with patterned armchairs, the counter and a view of the barrels",
    alt3: "The Terra IóN wine bar: a large round wooden shelf with five lit wine bottles behind draped fabric", alt4: "View through open curtains to the lit wine bar",
  };
  const DE = {};
  $$("[data-t]").forEach((e) => (DE[e.dataset.t] = e.innerHTML));
  $$("[data-alt]").forEach((e) => (DE[e.dataset.alt] = e.alt));
  const W = {
    de: { summe: (n) => `${n} × ${PREIS} €, Zahlung nach der Zusage`,
      weniger: "weniger", mehr: "mehr", eName: "Bitte gib deinen Namen ein.", eTel: "Bitte gib die Nummer mit Ländervorwahl ein, zum Beispiel +49 170 1234567.",
      eNetz: "Deine Zusage ist nicht angekommen. Prüfe deine Verbindung und versuch es noch einmal.", eAus: "Die Zusage ist noch nicht freigeschaltet. Bitte melde dich direkt bei deinen Gastgebern.", laeuft: "Wird gesendet …", titel: "CELEBRACIóN · Vor-Silvester Gala",
      danke: (n, p) => [`Wir freuen uns auf dich, ${n}`, p === 1 ? "Deine Zusage für 1 Person ist da." : `Deine Zusage für ${p} Personen ist da.`, "Wir melden uns per WhatsApp mit den Zahlungsinfos und allem Weiteren. Dein Platz ist fest, sobald die Zahlung da ist.", "Auf diesem Gerät findest du hier jederzeit deinen Stand und neue Mitfahrgelegenheiten.", "Zusage ändern"],
      bezahlt: "Deine Zahlung ist da, dein Platz ist fest.", teilT: "Wen bringst du noch mit?", teilP: "Bring gern Family & Friends mit. Schick ihnen einfach die Einladung, jeder sagt selbst zu. Bitte nur an Leute, die du kennst, und nicht in große Gruppen.", teilK: "Einladung weiterleiten", kopie: "Link kopieren", kopiert: "Link kopiert", kopieF: "Kopieren ging nicht. Hier ist der Link:",
      teilText: "Kommst du mit zur Vor-Silvester Gala? 30. Dezember, ab 17 Uhr, Weingut Terra IóN in Andratx. Hier kannst du zusagen:" },
    en: { summe: (n) => `${n} × €${PREIS}, payable after you reply`,
      weniger: "fewer", mehr: "more", eName: "Please enter your name.", eTel: "Please enter the number with its country code, for example +44 7700 900123.",
      eNetz: "Your reply didn’t reach us. Check your connection and try again.", eAus: "Replies aren’t open yet. Please contact your hosts directly.", laeuft: "Sending …", titel: "CELEBRACIóN · Pre-New Year’s Eve Gala",
      danke: (n, p) => [`We look forward to seeing you, ${n}`, p === 1 ? "We have your reply for 1 guest." : `We have your reply for ${p} guests.`, "We’ll message you on WhatsApp with payment details and everything else. Your place is confirmed once your payment arrives.", "Come back on this device any time to see your details and new ride matches.", "Change my reply"],
      bezahlt: "We’ve received your payment and your place is confirmed.", teilT: "Who else should come?", teilP: "Feel free to bring family & friends. Just send them the invitation, everyone replies for themselves. Please only share it with people you know, not in big groups.", teilK: "Pass on the invitation", kopie: "Copy link", kopiert: "Link copied", kopieF: "Copying didn’t work. Here’s the link:",
      teilText: "Coming to the Pre-New Year’s Eve Gala? 30 December, from 5 pm, Terra IóN winery in Andratx. You can reply here:" },
  };
  let lang = "de";
  const stand = { personen: 1, vegetarisch: 0 };
  let fertig = null;
  const von = (new URLSearchParams(location.search).get("von") || "").replace(/[^0-9a-f]/g, "").slice(0, 10);

  function sprache(l) {
    lang = l;
    const T = l === "en" ? EN : DE;
    document.documentElement.lang = l; document.title = W[l].titel;
    $$("[data-t]").forEach((e) => (e.innerHTML = (T[e.dataset.t] ?? "").replace(/<span class="ion">IóN<\/span>|IóN/g, ION)));
    $$("[data-alt]").forEach((e) => (e.alt = T[e.dataset.alt]));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    $$(".fehler").forEach((e) => (e.textContent = "")); $$("[aria-invalid]").forEach((e) => e.removeAttribute("aria-invalid"));
    zeigen(); schrittZeigen(); if (fertig) danke(); window.GalaTafel?.sprache(l);
    try { localStorage.setItem("gala-sprache", l); } catch {}
  }

  /* Personen und Ernährung: Häkchen an heißt mindestens eine Person vegetarisch, ab zwei Personen fragt der Zähler, wie viele */
  function zeigen() {
    $$(".regler").forEach((r) => {
      const f = r.dataset.feld, [minus, plus] = $$("button", r), name = $("#l-" + f).textContent;
      $("output", r).textContent = stand[f];
      minus.disabled = stand[f] <= 1;
      plus.disabled = stand[f] >= (f === "personen" ? MAX : stand.personen);
      minus.setAttribute("aria-label", `${name}: ${W[lang].weniger}`); plus.setAttribute("aria-label", `${name}: ${W[lang].mehr}`);
    });
    $("#vegi").checked = stand.vegetarisch > 0; $("#wieviele").hidden = !stand.vegetarisch || stand.personen < 2;
    $("#summe").textContent = lang === "en" ? `€${stand.personen * PREIS}` : `${stand.personen * PREIS} €`;
    $("#summe-t").textContent = W[lang].summe(stand.personen);
  }
  $$(".regler button").forEach((b) => b.addEventListener("click", () => { stand[b.closest(".regler").dataset.feld] += Number(b.dataset.d); stand.vegetarisch = Math.min(stand.vegetarisch, stand.personen); zeigen(); }));
  $("#vegi").addEventListener("change", (e) => { stand.vegetarisch = e.target.checked ? 1 : 0; zeigen(); });

  function nummer(roh) {
    let t = roh.replace(/\(0\)/g, "").replace(/[^\d+]/g, "").replace(/^00/, "+").replace(/^\+(49|43|41|44)0+/, "+$1");
    return /^\+[1-9]\d{7,14}$/.test(t) ? t : null;
  }
  function melden(id, text) {
    $(`#${id}-f`).textContent = text;
    text ? $("#" + id).setAttribute("aria-invalid", "true") : $("#" + id).removeAttribute("aria-invalid");
  }
  ["name", "telefon"].forEach((id) => $("#" + id).addEventListener("input", () => melden(id, "")));

  /* Weiterleiten: am Handy das Teilen-Menü des Geräts, sonst WhatsApp. Im Link steckt nur ein Zufallscode. */
  function teilen(box) {
    const T = W[lang], link = location.origin + location.pathname.replace(/index\.html$/, "") + (fertig.code ? `?von=${fertig.code}` : "");
    const wa = "https://wa.me/?text=" + encodeURIComponent(`${T.teilText} ${link}`);
    const feld = document.createElement("div"); feld.className = "teilen";
    const neu = (t, x, kl) => { const e = document.createElement(t); e.textContent = x; if (kl) e.className = kl; return e; };
    const a = neu("a", T.teilK, "knopf"), k = neu("button", T.kopie, "leise"), m = neu("p", "", "hilfe"), reihe = neu("div", "", "reihe");
    a.href = wa; a.target = "_blank"; a.rel = "noopener"; a.id = "teilen"; k.type = "button"; k.id = "kopieren"; m.setAttribute("role", "status");
    a.addEventListener("click", (e) => {
      if (!navigator.share || !matchMedia("(pointer: coarse)").matches) return;
      e.preventDefault();
      navigator.share({ title: T.titel, text: T.teilText, url: link }).catch((f) => { if (f.name !== "AbortError") location.href = wa; });
    });
    k.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(link); m.textContent = T.kopiert; } catch { m.textContent = `${T.kopieF} ${link}`; }
    });
    reihe.append(a, k); feld.append(neu("h4", T.teilT), neu("p", T.teilP), reihe, m); box.append(feld); return feld;
  }

  /* Aufruf der Datenbankfunktionen */
  async function rpc(name, inhalt) {
    const G = window.GALA, r = await fetch(`${G.url}/rest/v1/rpc/${name}`, { method: "POST", headers: { "Content-Type": "application/json", apikey: G.key }, body: JSON.stringify(inhalt) });
    const t = await r.text();
    if (!r.ok) throw new Error(t);
    return t ? JSON.parse(t) : null;
  }
  /* Der persönliche Schlüssel bleibt auf diesem Gerät. Damit sieht der Gast später neue Mitfahrer und kann seine Zusage ändern. */
  const merken = (k) => { try { k ? localStorage.setItem("gala-schluessel", k) : localStorage.removeItem("gala-schluessel"); } catch {} };
  let schluessel = "";
  function fuellen(d) {
    $("#name").value = d.name; $("#telefon").value = d.telefon;
    stand.personen = d.personen; stand.vegetarisch = d.vegetarisch; zeigen();
  }
  function bestaetigt() { danke(); $("#formular").hidden = true; $("#zu").hidden = true; $("#danke").hidden = false; }

  function danke() {
    const [h, a, b, c, k] = W[lang].danke(fertig.name.split(" ")[0], fertig.personen), box = $("#danke");
    box.replaceChildren();
    const logo = $(".auftakt .logo-auf").cloneNode(true); box.append(logo);
    const el = (t, x) => { const e = document.createElement(t); e.textContent = x; box.append(e); return e; };
    el("h3", h); el("p", a); el("p", fertig.bezahlt ? W[lang].bezahlt : b);
    const fb = document.createElement("section"); fb.className = "fahrt"; fb.tabIndex = -1; box.append(fb);
    const rest = [teilen(box)];
    const fahrt = () => window.GalaFahrt.zeichnen(fb, { lang, rpc, schluessel, daten: fertig, offen: (o) => rest.forEach((e) => (e.hidden = o)) });
    if (Date.now() >= FRIST) return void fahrt();
    const hinweis = el("p", c), kn = el("button", k); hinweis.className = "aendern"; rest.push(hinweis, kn); kn.type = "button"; kn.className = "leise";
    kn.onclick = () => { fertig = null; window.GalaFahrt.zuruecksetzen(); box.hidden = true; schritt = 0; schrittZeigen(); $("#formular").hidden = false; window.GalaBlende.rein([...$("#formular").children], 0); $("#name").focus({ preventScroll: true }); $("#zusage").scrollIntoView({ block: "start" }); };
    fahrt();
  }

  /* Zusage in drei Schritten: Name, Personen und Essen, Nummer. Abgeschickt wird erst im letzten. */
  const schritte = $$("#formular .schritt"), fein = matchMedia("(hover:hover) and (pointer:fine)"); let schritt = 0, wechselt = false;
  function schrittZeigen() {
    const letzter = schritt === schritte.length - 1;
    schritte.forEach((x, i) => (x.hidden = i !== schritt));
    $("#weiter").hidden = letzter; $("#senden").hidden = !letzter; $("#zurueck").hidden = !schritt;
    $("#schritt-t").textContent = lang === "en" ? `Step ${schritt + 1} of 3` : `Schritt ${schritt + 1} von 3`;
    $("#formular .balken i").style.transform = `scaleX(${(schritt + 1) / schritte.length})`;
  }
  async function gehe(n) {
    if (wechselt || n === schritt) return; wechselt = true;
    const dir = n > schritt ? 1 : -1; $("#form-f").textContent = "";
    await window.GalaBlende.raus([...schritte[schritt].children], dir);
    schritt = n; schrittZeigen(); wechselt = false;
    window.GalaBlende.rein([...schritte[n].children], dir);
    // Am Rechner gleich ins Feld, am Handy bleibt die Tastatur zu, bis man tippt
    (fein.matches && $("input", schritte[n]) || $("h3", schritte[n])).focus({ preventScroll: true });
    const { top, bottom } = $("#formular").getBoundingClientRect(); if (top < 0 || bottom > innerHeight) $("#formular").scrollIntoView({ block: "start" });
  }
  // Safari am iPhone springt beim erneuten Fokussieren weg, deshalb selbst und nur bei Bedarf scrollen
  function hin(id) { const e = $(id), r = e.getBoundingClientRect(); e.focus({ preventScroll: true }); if (r.top < 60 || r.bottom > innerHeight * 0.6) e.scrollIntoView({ block: "center" }); }
  $("#zurueck").addEventListener("click", () => gehe(schritt - 1));

  $("#formular").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (wechselt) return;
    if (schritt === 0) { const ok = $("#name").value.trim().length > 1; melden("name", ok ? "" : W[lang].eName); return ok ? gehe(1) : hin("#name"); }
    if (schritt === 1) return gehe(2);
    const name = $("#name").value.trim().replace(/\s+/g, " "), telefon = nummer($("#telefon").value), knopf = $("#senden");
    melden("name", name.length < 2 ? W[lang].eName : ""); melden("telefon", telefon ? "" : W[lang].eTel); $("#form-f").textContent = "";
    if (name.length < 2) return gehe(0);
    if (!telefon) return hin("#telefon");
    const G = window.GALA;
    if (!G.url) return void ($("#form-f").textContent = W[lang].eAus);
    knopf.disabled = true; const vorher = knopf.innerHTML; knopf.textContent = W[lang].laeuft;
    try {
      const r = await rpc("gala_zusagen", { p_name: name, p_telefon: telefon, p_personen: stand.personen, p_vegetarisch: stand.vegetarisch, p_pescetarisch: 0, p_vegan: 0, p_sprache: lang, p_website: $("#website").value, p_von: von, p_schluessel: schluessel });
      schluessel = r?.schluessel || ""; merken(schluessel);
      const ganz = schluessel ? await rpc("gala_meine", { p_schluessel: schluessel }).catch(() => null) : null;
      fertig = ganz || { name, personen: stand.personen, code: r?.code, treffer: [] }; bestaetigt(); window.GalaTafel?.nummer(telefon);
      $("#danke").focus({ preventScroll: true });
      $("#zusage").scrollIntoView({ behavior: reduziert ? "auto" : "smooth" });
    } catch { $("#form-f").textContent = W[lang].eNetz; }
    finally { knopf.disabled = false; knopf.innerHTML = vorher; }
  });
  if (Date.now() >= FRIST) { $("#formular").hidden = true; $("#zu").hidden = false; $("#mitbringen").hidden = true; }

  /* Wer schon zugesagt hat, sieht beim nächsten Besuch seinen Stand. #ich=… ist der persönliche Link aus der Gästeliste. */
  (async () => {
    const ich = /^#ich=([0-9a-f]{32})$/.exec(location.hash)?.[1];
    if (ich) history.replaceState(null, "", location.pathname + location.search);
    let k = ich; try { k ||= localStorage.getItem("gala-schluessel"); } catch {}
    if (!k || !window.GALA.url) return;
    try {
      const d = await rpc("gala_meine", { p_schluessel: k });
      if (!d) return void (ich || merken(""));
      schluessel = k; merken(k); fertig = d; fuellen(d); bestaetigt(); window.GalaTafel?.nummer(d.telefon);
      if (ich) $("#zusage").scrollIntoView({ behavior: "instant" });
    } catch {}
  })();

  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => sprache(b.dataset.lang)));
  let start = new URLSearchParams(location.search).get("lang");
  try { start ||= localStorage.getItem("gala-sprache"); } catch {}
  sprache((start || navigator.language || "de").startsWith("de") ? "de" : "en");
  window.GalaTafel?.start($("#tafel"), lang);

  // Für die Gastgeber: fünfmal kurz hintereinander aufs Logo tippen öffnet die Gästeliste (dort gilt das Kennwort)
  let tipps = 0, ruhe;
  $(".auftakt .logo-auf").addEventListener("click", () => {
    clearTimeout(ruhe); ruhe = setTimeout(() => (tipps = 0), 1200);
    if (++tipps === 5) { tipps = 0; location.href = "gaeste.html"; }
  });

  // iOS beachtet das Zoomverbot im Seitenkopf nicht
  ["gesturestart", "gesturechange"].forEach((n) => document.addEventListener(n, (e) => e.preventDefault(), { passive: false }));

  // Neu laden beginnt immer oben. Ein Sprungziel in der Adresse bleibt gültig.
  if (!location.hash) history.scrollRestoration = "manual";

  // Höhe der Bilder beim Ort: so viel, wie unter der Überschrift frei ist
  const reiheBilder = $(".bogen"), messen = () => reiheBilder.clientHeight && reiheBilder.style.setProperty("--bh", reiheBilder.clientHeight + "px");
  messen(); new ResizeObserver(messen).observe(reiheBilder);

  if (reduziert) return;

  /* Scroll: eine Schleife für alle Szenen, Werte direkt am Element */
  const kl = (v) => Math.min(1, Math.max(0, v)), zw = (p, a, b) => kl((p - a) / (b - a)), gl = (t) => t * t * (3 - 2 * t);
  const bild = $(".auftakt .bild"), scheibe = $(".scheibe"), sBild = $("img", scheibe), [v1, v2] = $$(".vor span"), vor = $(".vor"), nach = $(".nach");
  const uhr = $(".uhr"), halte = $$(".halt"), spur = $(".spur i"), gala = $(".gala"), stangen = $$(".stange"), zug = $$("[data-zug]"), bogen = $(".bogen"), bilder = $$(".bogen figure"), szenen = Object.fromEntries($$("[data-szene]").map((s) => [s.dataset.szene, s]));
  const UHR = [17, 20, 23].map((h) => h * 60);
  function malen() {
    const H = innerHeight, B = innerWidth;
    const lauf = (s) => { const r = s.getBoundingClientRect(); return r.bottom < -H || r.top > H * 1.2 ? null : kl(-r.top / (r.height - H)); };
    if (scrollY < H * 1.2) bild.style.transform = `translateY(${(scrollY * 0.05).toFixed(1)}px)`;
    let p = lauf(szenen.fenster);
    if (p !== null) {
      const t = gl(zw(p, 0.04, 0.62)), mob = B <= 760, fb = mob ? B * 0.56 : Math.min(B * 0.27, H * 0.44), fh = Math.min(fb * 1.85, H * (mob ? (H < 640 ? 0.36 : 0.5) : 0.8));
      scheibe.style.clipPath = `inset(${((H - fh) / 2 * (1 - t)).toFixed(1)}px ${((B - fb) / 2 * (1 - t)).toFixed(1)}px round ${(fb / 2 * (1 - t)).toFixed(1)}px)`;
      sBild.style.transform = `translateX(${(mob ? 0 : 7 * (1 - t)).toFixed(2)}%) scale(${(1.18 - 0.18 * t).toFixed(4)})`;
      v1.style.transform = `translateX(${(-t * 30).toFixed(1)}vw)`; v2.style.transform = `translateX(${(t * 30).toFixed(1)}vw)`; vor.style.opacity = 1 - zw(t, 0.25, 0.7);
      const n = gl(zw(p, 0.58, 0.78)); nach.style.opacity = n; nach.style.transform = `translateY(${((1 - n) * 40).toFixed(1)}px)`;
    }
    p = lauf(szenen.zeit);
    if (H < 500) halte.forEach((h) => (h.style.cssText = ""));
    else if (p !== null) {
      // Drei Stationen im Abstand von drei Stunden. Dazwischen läuft die Uhr, an jeder Station steht sie still.
      const x = p * (UHR.length - 1), i = Math.min(UHR.length - 2, Math.floor(x)), v = i + gl(zw(x - i, 0.2, 0.8));
      const min = Math.round((UHR[i] + (UHR[i + 1] - UHR[i]) * (v - i)) / 5) * 5, txt = `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
      if (uhr.textContent !== txt) uhr.textContent = txt;
      halte.forEach((h, j) => { const d = v - j; h.style.opacity = kl(1 - Math.abs(d) * 2.2); h.style.transform = `translateY(${(Math.max(-1, Math.min(1, -d)) * 50).toFixed(1)}px)`; });
      spur.style.transform = `scaleX(${(v / (UHR.length - 1)).toFixed(4)})`;
    }
    p = lauf(szenen.ort);
    if (H < 500) { bogen.style.transform = ""; bilder.forEach((f) => (f.style.clipPath = "")); }
    else if (p !== null) {
      bogen.style.transform = `translateX(${(-gl(zw(p, 0.08, 0.95)) * Math.max(0, bogen.offsetWidth - bogen.parentElement.clientWidth)).toFixed(1)}px)`;
      bilder.forEach((f, i) => (f.style.clipPath = i ? `inset(0 0 ${(100 * (1 - gl(zw(p, 0.3 * i - 0.3, 0.3 * i + 0.1)))).toFixed(1)}% 0)` : ""));
    }
    p = lauf(szenen.dress);
    if (p !== null) { gala.style.backgroundPosition = `50% ${(20 + p * 60).toFixed(1)}%`; gala.style.transform = `scale(${(0.86 + 0.14 * gl(kl(p * 1.3))).toFixed(4)})`;
      // Herren gleiten nach links, Damen nach rechts. Passt die Reihe nicht ins Bild, fährt sie einmal ganz durch.
      if (!reduziert) stangen.forEach((s, i) => {
        const k = s.lastElementChild, zuviel = Math.max(0, k.scrollWidth - s.clientWidth), t = i ? 1 - p : p, rand = zuviel ? 0 : 40;
        k.style.transform = `translateX(${(rand - t * (zuviel + 2 * rand)).toFixed(1)}px)`;
        [...k.children].forEach((b, j) => (b.style.transform = `rotate(${(Math.sin(p * 9 + j * 1.3) * 1.6).toFixed(2)}deg)`));
      }); }
    zug.forEach((z) => { const r = z.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < H) z.style.transform = `translateY(${(((r.top + r.height / 2 - H / 2) / H) * -4.5 * Number(z.dataset.zug)).toFixed(2)}%)`; });
  }
  let offen = false;
  const anfragen = () => { if (!offen) { offen = true; requestAnimationFrame(() => { offen = false; malen(); }); } };
  addEventListener("scroll", anfragen, { passive: true }); addEventListener("resize", anfragen); malen();

  /* "Ich bin dabei": eine ruhige Fahrt durch die ganze Seite bis zum Formular.
     Wer selbst scrollt, tippt oder eine Taste drückt, übernimmt. */
  const FAHRT = 6500, RAMPE = 0.16;
  // Sanft anfahren, gleichmäßig durch die Seite, sanft ankommen
  const weg = (t) => {
    const v = 1 / (1 - RAMPE);
    if (t < RAMPE) return (v * t * t) / (2 * RAMPE);
    if (t > 1 - RAMPE) return 1 - (v * (1 - t) ** 2) / (2 * RAMPE);
    return v * (t - RAMPE / 2);
  };
  const ziel = $("#zusage"), stopper = ["wheel", "touchstart", "pointerdown", "keydown"];
  let faehrt = false;

  /* Touch: jede Station hält den Wisch einmal an, damit keine übersprungen wird.
     An ist das nur, solange man genau auf einer Station steht. Im Formular und während der Fahrt ist es aus. */
  const wurzel = document.documentElement, touch = matchMedia("(hover:none) and (pointer:coarse) and (min-height:500px)");
  const rasten = [];
  const raste = (s, klasse) => { const i = document.createElement("i"); i.className = klasse; s.append(i); rasten.push(i); };
  $$(".szene").forEach((s) => { raste(s, "rast"); if (!s.matches(".drin")) raste(s, "rast ende"); });
  // Der Abend hat eine Station mehr als die anderen Abschnitte
  raste(szenen.zeit, "rast"); rasten.at(-1).style.top = "calc((100% - 100svh) / 2)";
  const zielOben = () => ziel.getBoundingClientRect().top + scrollY;
  const stationen = () => [...rasten.map((m) => { const r = m.getBoundingClientRect(); return scrollY + (m.className === "rast" ? r.top : r.bottom - innerHeight); }), 0, zielOben()];
  let ruheRast, finger = false;
  const einrasten = () => {
    if (!touch.matches) return void wurzel.classList.remove("fangen");
    if (faehrt || finger || scrollY >= zielOben() - 2 || document.activeElement?.matches("input,select")) return;
    const nah = stationen().reduce((a, b) => (Math.abs(b - scrollY) < Math.abs(a - scrollY) ? b : a));
    if (Math.abs(nah - scrollY) <= 2) wurzel.classList.add("fangen");
    else if (!wurzel.classList.contains("fangen")) scrollTo({ top: nah, behavior: "smooth" });
  };
  const bald = () => { clearTimeout(ruheRast); ruheRast = setTimeout(einrasten, 160); };
  addEventListener("scroll", () => { if (faehrt || scrollY >= zielOben() - 2) wurzel.classList.remove("fangen"); bald(); }, { passive: true });
  addEventListener("touchstart", () => (finger = true), { passive: true });
  ["touchend", "touchcancel"].forEach((n) => addEventListener(n, (e) => { finger = e.touches.length > 0; bald(); }, { passive: true }));
  touch.addEventListener("change", bald); bald();

  const halt = () => { faehrt = false; bald(); stopper.forEach((n) => removeEventListener(n, halt)); };
  $('a[href="#zusage"]').addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (faehrt) return;
    faehrt = true; wurzel.classList.remove("fangen");
    const von = scrollY, t0 = performance.now();
    stopper.forEach((n) => addEventListener(n, halt, { passive: true }));
    const schritt = (jetzt) => {
      if (!faehrt) return;
      const t = kl((jetzt - t0) / FAHRT), bis = ziel.getBoundingClientRect().top + scrollY;
      scrollTo({ top: von + (bis - von) * weg(t), behavior: "instant" });
      if (t < 1) return void requestAnimationFrame(schritt);
      halt();
      ziel.focus({ preventScroll: true });
    };
    requestAnimationFrame(schritt);
  });
  // Bilder vorab laden, damit die Fahrt keine Lücken zeigt
  addEventListener("load", () => $$('img[loading="lazy"]').forEach((i) => (i.loading = "eager")));

  /* Auftauchen */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.dataset.auf = "da"; io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-auf]").forEach((e) => { if (e.getBoundingClientRect().top > innerHeight * 0.9) { e.dataset.auf = "bereit"; io.observe(e); } });

  /* Preis zählt einmal hoch */
  const z = $("[data-zaehl]");
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now();
    const tick = (t) => { const k = kl((t - t0) / 1400); z.textContent = Math.round(PREIS * (1 - (1 - k) ** 4)); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  }, { threshold: 0.5 }).observe(z);

  /* Goldstaub im Auftakt, ruht außerhalb des Bildes */
  const c = $("#staub"), x = c.getContext("2d"); let an = false, fl = [], letzte = 0;
  const mass = () => { const d = Math.min(devicePixelRatio, 2); c.width = c.clientWidth * d; c.height = c.clientHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
    fl = Array.from({ length: Math.min(90, c.clientWidth / 11) }, () => ({ x: Math.random() * c.clientWidth, y: Math.random() * c.clientHeight, r: 0.5 + Math.random() * 1.7, v: 5 + Math.random() * 16, f: Math.random() * 6.3 })); };
  const tanz = (t) => { if (!an) return; const dt = Math.min(0.05, (t - letzte) / 1000), w = c.clientWidth, h = c.clientHeight; letzte = t; x.clearRect(0, 0, w, h); x.fillStyle = "#E8CB8B";
    for (const s of fl) { s.y -= s.v * dt; s.x += Math.sin(t / 1800 + s.f) * 7 * dt; if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; } x.globalAlpha = 0.15 + 0.6 * (0.5 + 0.5 * Math.sin(t / 700 + s.f)) ** 3; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.3); x.fill(); } requestAnimationFrame(tanz); };
  let br = innerWidth; mass(); addEventListener("resize", () => { if (innerWidth !== br) { br = innerWidth; mass(); } });
  new IntersectionObserver(([e]) => { const war = an; an = e.isIntersecting; if (an && !war) { letzte = performance.now(); requestAnimationFrame(tanz); } }).observe(c);
})();
