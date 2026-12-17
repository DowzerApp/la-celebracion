/* Schritt 2 nach der Zusage: Fahrt eintragen, passende Gäste finden. Der Abgleich passiert in der Datenbank (datenbank/fahrten.sql bis fahrten-3.sql). */
/* Übergang zwischen zwei Fragen: die alte gleitet kurz weg, die neue kommt gestaffelt nach. dir 1 vor, -1 zurück, 0 von unten. */
window.GalaBlende = (() => {
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)"), AUS = "cubic-bezier(.23,1,.32,1)";
  const weg = (dir, n) => (ruhig.matches ? "none" : dir ? `translateX(${dir * n}px)` : `translateY(${n / 2}px)`);
  return {
    async raus(els, dir) {
      const l = els.map((e) => e.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: weg(-dir, 24) }], { duration: 150, easing: "ease-out", fill: "forwards" }));
      await Promise.race([Promise.all(l.map((a) => a.finished)).catch(() => {}), new Promise((r) => setTimeout(r, 220))]);
      setTimeout(() => l.forEach((a) => a.cancel()), 0);
    },
    rein(els, dir) {
      els.forEach((e, i) => {
        const a = e.animate([{ opacity: 0, transform: weg(dir, 36) }, { opacity: 1, transform: "none" }], { duration: 380, delay: i * 55, easing: AUS, fill: "backwards" });
        // Hält der Browser Animationen an, darf trotzdem nichts unsichtbar bleiben
        setTimeout(() => a.cancel(), 600 + i * 55);
      });
    },
  };
})();

window.GalaFahrt = (() => {
  "use strict";
  const ORTE = {
    palma: "Palma", flughafen: "Flughafen Palma", alaro: "Alaró", alcudia: "Alcúdia", algaida: "Algaida", andratx: "Andratx",
    ariany: "Ariany", arta: "Artà", banyalbufar: "Banyalbufar", bendinat: "Bendinat", binissalem: "Binissalem", buger: "Búger",
    bunyola: "Bunyola", cala_d_or: "Cala d’Or", cala_millor: "Cala Millor", cala_ratjada: "Cala Ratjada", calvia: "Calvià", camp_de_mar: "Camp de Mar",
    campanet: "Campanet", campos: "Campos", can_picafort: "Can Picafort", capdepera: "Capdepera", colonia_de_sant_jordi: "Colònia de Sant Jordi", consell: "Consell",
    costitx: "Costitx", deia: "Deià", escorca: "Escorca", esporles: "Esporles", estellencs: "Estellencs", felanitx: "Felanitx",
    fornalutx: "Fornalutx", illetes: "Illetes", inca: "Inca", lloret_de_vistalegre: "Lloret de Vistalegre", lloseta: "Lloseta", llubi: "Llubí",
    llucmajor: "Llucmajor", magaluf: "Magaluf", manacor: "Manacor", mancor_de_la_vall: "Mancor de la Vall", maria_de_la_salut: "Maria de la Salut", marratxi: "Marratxí",
    montuiri: "Montuïri", muro: "Muro", palmanova: "Palmanova", peguera: "Peguera", petra: "Petra", playa_de_muro: "Playa de Muro",
    playa_de_palma: "Playa de Palma, S’Arenal", pollenca: "Pollença", porreres: "Porreres", port_d_alcudia: "Port d’Alcúdia", port_d_andratx: "Port d’Andratx", port_de_pollenca: "Port de Pollença",
    port_de_soller: "Port de Sóller", portals_nous: "Portals Nous", porto_colom: "Porto Colom", porto_cristo: "Porto Cristo", puigpunyent: "Puigpunyent", sa_pobla: "Sa Pobla",
    sant_elm: "Sant Elm", sant_joan: "Sant Joan", sant_llorenc_des_cardassar: "Sant Llorenç des Cardassar", santa_eugenia: "Santa Eugènia", santa_margalida: "Santa Margalida", santa_maria_del_cami: "Santa Maria del Camí",
    santa_ponsa: "Santa Ponsa", santanyi: "Santanyí", selva: "Selva", sencelles: "Sencelles", ses_salines: "Ses Salines", sineu: "Sineu",
    soller: "Sóller", son_servera: "Son Servera", valldemossa: "Valldemossa", vilafranca_de_bonany: "Vilafranca de Bonany",
  };
  const T = {
    de: {
      titel: "Wie kommst du zur Gala?", intro: "Tipp auf das, was passt.", frage: (n) => `Frage ${n} von 4`, hinT: "Wo startest du?", rueckT: "Wohin geht es zurück?", ortHilfe: "Fehlt dein Ort, nimm den nächstgelegenen.", endeT: "Fast fertig", weiter: "Weiter", zurueck: "Zurück", ohneHin: "Ich brauche keine Hinfahrt", ohneRueck: "Ich brauche keine Rückfahrt", spaeter: "Weiß ich noch nicht", spaeterP: "Noch nicht eingetragen. Das kannst du hier jederzeit nachholen.", jetzt: "Jetzt eintragen",
      arten: { auto: ["Ich fahre selbst", "und habe Plätze frei"], taxi: ["Taxi teilen", "mit anderen Gästen"], mitfahrt: ["Ich suche eine Mitfahrt", "bei jemandem mit Auto"], fuss: ["Ich komme zu Fuß", "und bin schon in der Nähe"] },
      plaetze: "Freie Plätze", hin: "Hinfahrt", rueck: "Rückfahrt", von: "Ich starte in", nach: "Ich fahre nach", ankunft: "Ankunft", abfahrt: "Abfahrt", waehlen: "Bitte wählen", flex: "flexibel",
      hinZeit: { 17: "um 17 Uhr zum Aperitivo", 20: "um 20 Uhr zum Essen" }, rueckZeit: { 22: "gegen 22 Uhr", 23: "gegen 23 Uhr", 24: "gegen Mitternacht", 25: "gegen 1 Uhr", 26: "gegen 2 Uhr" },
      nuechtern: "Wer fährt, bleibt bitte nüchtern.", ja: "Passende Gäste dürfen meinen Vornamen und meine Strecke sehen und mir per WhatsApp schreiben.",
      speichern: "Fahrt eintragen", laeuft: "Wird gespeichert …", aendern: "Fahrt ändern", loeschen: "Eintrag löschen",
      eOrt: "Bitte wähle einen Ort.", eRichtung: "Ohne Hinfahrt und Rückfahrt gibt es nichts zu vermitteln. Wähl bitte mindestens eine davon.", eJa: "Ohne deine Zustimmung können wir dich mit niemandem zusammenbringen.", eNetz: "Das hat nicht geklappt. Bitte versuch es noch einmal.",
      deine: "Deine Fahrt", zuFuss: "Du kommst zu Fuß. Mehr brauchen wir nicht von dir.", treffer: "Das passt zu dir", leer: "Noch passt niemand. Schau in den nächsten Tagen wieder vorbei, es kommen laufend Gäste dazu.", neu: "Neu laden",
      versorgt: "Ich bin versorgt", istVersorgt: "Du bist versorgt. Wir schlagen dich niemandem mehr vor.", autoVoll: "Dein Auto ist voll. Wir schlagen dich niemandem mehr vor.", wieder: "Doch wieder suchen", wiederAuto: "Wieder Plätze anbieten", nochFrei: "Noch freie Plätze", null: "0, Auto ist voll",
      sperre: "Anschreiben kannst du die anderen, sobald deine Zahlung bei uns ist.", frei: (n) => (n === 1 ? "1 Platz frei" : `${n} Plätze frei`), pers: (n) => (n === 1 ? "1 Person" : `${n} Personen`),
      sucht: { auto: "fährt selbst", taxi: "möchte ein Taxi teilen", mitfahrt: "sucht eine Mitfahrt" }, weg: "in der Nähe oder auf dem Weg", schreiben: "Per WhatsApp schreiben",
      text: (a, b) => `Hallo ${a}, hier ist ${b}. Wollen wir zur Gala am 30. Dezember zusammen fahren?`,
      fremd: "Mit dieser Nummer gab es schon eine Zusage. Deine Fahrt trägst du auf dem Gerät ein, mit dem du zuerst zugesagt hast, oder du fragst uns nach deinem persönlichen Link.",
    },
    en: {
      titel: "How are you getting to the gala?", intro: "Tap whatever fits.", frage: (n) => `Question ${n} of 4`, hinT: "Where are you starting?", rueckT: "Where are you heading back to?", ortHilfe: "If your town isn’t listed, pick the nearest one.", endeT: "Almost done", weiter: "Next", zurueck: "Back", ohneHin: "I don’t need a ride there", ohneRueck: "I don’t need a ride back", spaeter: "I don’t know yet", spaeterP: "Not added yet. You can do it here any time.", jetzt: "Add it now",
      arten: { auto: ["I’m driving", "and have free seats"], taxi: ["Share a taxi", "with other guests"], mitfahrt: ["I’m looking for a lift", "with someone who’s driving"], fuss: ["I’m walking", "and already nearby"] },
      plaetze: "Free seats", hin: "Getting there", rueck: "Going back", von: "I’m starting in", nach: "I’m going to", ankunft: "Arrival", abfahrt: "Departure", waehlen: "Please choose", flex: "flexible",
      hinZeit: { 17: "at 5 pm for aperitivos", 20: "at 8 pm for dinner" }, rueckZeit: { 22: "around 10 pm", 23: "around 11 pm", 24: "around midnight", 25: "around 1 am", 26: "around 2 am" },
      nuechtern: "If you’re driving, please stay sober.", ja: "Matching guests may see my first name and route and message me on WhatsApp.",
      speichern: "Add my ride", laeuft: "Saving …", aendern: "Change my ride", loeschen: "Delete my ride",
      eOrt: "Please choose a place.", eRichtung: "Without a ride there or back there’s nothing to match. Please choose at least one.", eJa: "We can’t match you with anyone without your consent.", eNetz: "That didn’t work. Please try again.",
      deine: "Your ride", zuFuss: "You’re walking. That’s all we need from you.", treffer: "Good matches for you", leer: "No matches yet. Check back over the next few days, guests are still joining.", neu: "Refresh",
      versorgt: "I’m sorted", istVersorgt: "You’re sorted. We won’t suggest you to anyone else.", autoVoll: "Your car is full. We won’t suggest you to anyone else.", wieder: "Start looking again", wiederAuto: "Offer seats again", nochFrei: "Seats still free", null: "0, car is full",
      sperre: "You can message the others once we’ve received your payment.", frei: (n) => (n === 1 ? "1 free seat" : `${n} free seats`), pers: (n) => (n === 1 ? "1 person" : `${n} people`),
      sucht: { auto: "is driving", taxi: "wants to share a taxi", mitfahrt: "is looking for a lift" }, weg: "nearby or on the way", schreiben: "Message on WhatsApp",
      text: (a, b) => `Hi ${a}, this is ${b}. Shall we travel to the gala on 30 December together?`,
      fremd: "There was already a reply with this number. Add your ride on the device you first replied with, or ask us for your personal link.",
    },
  };
  let entwurf = null, bearbeiten = false, wechselt = false;

  const mach = (tag, text, klasse) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (klasse) e.className = klasse; return e; };
  const ort = (o, l) => (l === "en" && o === "flughafen" ? "Palma Airport" : ORTE[o]);

  // „Weiß ich noch nicht“ merkt sich nur dieses Gerät
  const SPAETER = "gala-fahrt-spaeter";
  const spaeter = (an) => { try { if (an === undefined) return localStorage.getItem(SPAETER) === "1"; an ? localStorage.setItem(SPAETER, "1") : localStorage.removeItem(SPAETER); } catch { return false; } };

  function zeichnen(box, k) {
    const t = T[k.lang], d = k.daten, steht = d.fahrt && !bearbeiten, wartet = !d.fahrt && !entwurf && spaeter();
    box.replaceChildren();
    // Solange Fragen offen sind, bleibt der Rest der Seite ausgeblendet
    k.offen?.(!!k.schluessel && !steht && !wartet);
    if (!k.schluessel) return void box.append(mach("h4", t.titel), mach("p", t.fremd));
    if (steht) { box.append(mach("h4", t.deine)); return void ergebnis(box, k, t); }
    if (!wartet) return void formular(box, k, t);
    const j = mach("button", t.jetzt, "leise"); j.type = "button"; j.onclick = () => wechsel(box, k, 1, () => spaeter(false));
    box.append(mach("h4", t.deine), mach("p", t.spaeterP), j);
  }

  // Alles unter der Überschrift einzeln bewegen, damit die neue Frage gestaffelt kommt
  const teile = (box) => [...box.children].flatMap((e) => (e.matches("form") ? [...e.children].flatMap((c) => (c.matches(".arten") ? [...c.children] : [c])) : [e]));
  async function wechsel(box, k, dir, tun) {
    if (wechselt) return; wechselt = true;
    await window.GalaBlende.raus(teile(box), dir);
    wechselt = false; tun(); zeichnen(box, k); window.GalaBlende.rein(teile(box), dir); zeigen(box);
  }

  // Nach jedem Schritt: Überschrift fokussieren und nur scrollen, wenn sie nicht zu sehen ist
  function zeigen(box) {
    const h = box.querySelector("h4"); h.tabIndex = -1; h.focus({ preventScroll: true });
    const { top, bottom } = box.getBoundingClientRect(); if (top < 0 || (bottom > innerHeight && top > 24)) box.scrollIntoView({ block: "start" });
  }

  /* Eine Frage nach der anderen: 1 wie, 2 hin, 3 zurück, 4 Plätze und Zustimmung. Wer zu Fuß kommt, ist nach der ersten fertig. */
  function formular(box, k, t) {
    const da = k.daten.fahrt, f = da?.art === "fuss" ? null : da;
    entwurf ||= { frage: 1, art: da?.art || "", plaetze: f?.plaetze || 2, hin: f ? !!f.hin_ort : true, rueck: f ? !!f.rueck_ort : true, hin_ort: f?.hin_ort || "", hin_zeit: f?.hin_zeit || "", rueck_ort: f?.rueck_ort || "", rueck_zeit: f?.rueck_zeit || "", ja: !!f };
    const E = entwurf, form = mach("form", null, "fahrtform"), fehler = mach("p", "", "fehler"), reihe = mach("div", null, "reihe"); form.noValidate = true; fehler.setAttribute("role", "alert");
    const gehe = (n) => wechsel(box, k, n > E.frage ? 1 : -1, () => (E.frage = n));
    const knopf = (text, klasse, tun) => { const b = mach("button", text, klasse); b.type = "button"; b.onclick = () => tun(b); return b; };
    const kopf = (titel, hilfe) => { if (E.frage > 1) {
        const f = mach("div", null, "fortschritt"), b = mach("div", null, "balken"), i = mach("i"); b.append(i); f.append(mach("p", t.frage(E.frage), "marke"), b); box.append(f);
        i.style.transform = `scaleX(${(E.vorher || 1) / 4})`; i.getBoundingClientRect(); i.style.transform = `scaleX(${E.frage / 4})`;
      }
      E.vorher = E.frage; box.append(mach("h4", titel)); if (hilfe) box.append(mach("p", hilfe)); };
    const senden = async (inhalt, b) => {
      const vorher = [...b.childNodes]; b.disabled = true; b.textContent = t.laeuft;
      try { const neu = await k.rpc("gala_fahrt", { p_schluessel: k.schluessel, ...inhalt }); await wechsel(box, k, 0, () => { Object.assign(k.daten, neu); entwurf = null; bearbeiten = false; spaeter(false); }); }
      catch { fehler.textContent = t.eNetz; b.disabled = false; b.replaceChildren(...vorher); }
    };
    const auswahl = (id, beschr, werte, leer) => {
      const w = mach("label", beschr), s = mach("select"), h = mach("div"); s.id = "f-" + id; w.htmlFor = s.id;
      s.append(new Option(leer, ""), ...werte.map(([v, x]) => new Option(x, v))); s.value = E[id];
      s.onchange = () => { E[id] = s.value; fehler.textContent = ""; }; h.append(w, s); return h;
    };
    const ende = (los) => { form.append(fehler, reihe); form.onsubmit = (e) => { e.preventDefault(); los?.(); }; box.append(form); };

    if (E.frage === 1) {
      kopf(t.titel, t.intro);
      const arten = mach("div", null, "arten");
      for (const [a, [x, y]] of Object.entries(t.arten)) {
        const b = knopf("", "", () => { if (wechselt) return; E.art = a; [...arten.children].forEach((x) => x.setAttribute("aria-pressed", String(x === b))); a === "fuss" ? senden({ p_art: "fuss" }, b) : gehe(2); });
        b.dataset.art = a; b.setAttribute("aria-pressed", String(E.art === a)); b.append(mach("b", x), y); arten.append(b);
      }
      form.append(arten);
      if (da) reihe.append(knopf(t.zurueck, "leise", () => wechsel(box, k, -1, () => { entwurf = null; bearbeiten = false; })), knopf(t.loeschen, "leise", (b) => senden({}, b)));
      else reihe.append(knopf(t.spaeter, "leise", () => wechsel(box, k, 0, () => { entwurf = null; spaeter(true); })));
      return ende();
    }
    const los = mach("button", E.frage === 4 ? t.speichern : t.weiter, "knopf"), zurueck = knopf(t.zurueck, "leise", () => gehe(E.frage - 1)); los.type = "submit";
    if (E.frage < 4) {
      const r = E.frage === 2 ? "hin" : "rueck", hin = r === "hin";
      kopf(hin ? t.hinT : t.rueckT, t.ortHilfe);
      // Der Rückweg geht meist dorthin, wo man gestartet ist
      if (!hin && !E.rueck_ort) E.rueck_ort = E.hin_ort;
      const felder = mach("div", null, "felder");
      felder.append(auswahl(r + "_ort", hin ? t.von : t.nach, Object.keys(ORTE).map((o) => [o, ort(o, k.lang)]), t.waehlen), auswahl(r + "_zeit", hin ? t.ankunft : t.abfahrt, Object.entries(hin ? t.hinZeit : t.rueckZeit), t.flex));
      form.append(felder);
      reihe.append(los, knopf(hin ? t.ohneHin : t.ohneRueck, "leise", () => { if (!hin && !E.hin) return void (fehler.textContent = t.eRichtung); E[r] = false; gehe(E.frage + 1); }), zurueck);
      return ende(() => { if (!E[r + "_ort"]) return void (fehler.textContent = t.eOrt); E[r] = true; gehe(E.frage + 1); });
    }
    kopf(t.endeT);
    if (E.art === "auto") {
      const w = mach("div", null, "sitze"), l = mach("label", t.plaetze), s = mach("select"); s.id = "f-plaetze"; l.htmlFor = s.id;
      s.append(...[1, 2, 3, 4, 5, 6, 7].map((n) => new Option(n, n))); s.value = E.plaetze; s.onchange = () => (E.plaetze = Number(s.value));
      w.append(l, s, mach("p", t.nuechtern, "hilfe")); form.append(w);
    }
    const jl = mach("label", null, "haken ja"), jc = mach("input"); jc.type = "checkbox"; jc.checked = E.ja; jc.onchange = () => { E.ja = jc.checked; fehler.textContent = ""; }; jl.append(jc, mach("span", t.ja)); form.append(jl);
    reihe.append(los, zurueck);
    ende(() => {
      if (!E.ja) return void (fehler.textContent = t.eJa);
      senden({ p_art: E.art, p_plaetze: E.art === "auto" ? E.plaetze : 0, p_hin_ort: E.hin ? E.hin_ort : null, p_hin_zeit: E.hin && E.hin_zeit ? Number(E.hin_zeit) : null, p_rueck_ort: E.rueck ? E.rueck_ort : null, p_rueck_zeit: E.rueck && E.rueck_zeit ? Number(E.rueck_zeit) : null }, los);
    });
  }

  function zeile(t, l, richtung, o, zeit, zusatz) {
    const p = mach("p", null, "weg"), zeiten = richtung === "hin" ? t.hinZeit : t.rueckZeit;
    p.append(mach("b", t[richtung]), ` ${ort(o, l)}, ${zeit ? zeiten[zeit] : t.flex}${zusatz ? `, ${zusatz}` : ""}`);
    return p;
  }

  function ergebnis(box, k, t) {
    const { fahrt: f, treffer, bezahlt, name } = k.daten, meine = mach("div", null, "meine");
    const a = mach("button", t.aendern, "leise"); a.type = "button"; a.onclick = () => wechsel(box, k, 1, () => { bearbeiten = true; entwurf = null; });
    if (f.art === "fuss") { meine.append(mach("p", t.zuFuss, "kopfzeile"), a); return void box.append(meine); }
    meine.append(mach("p", `${t.arten[f.art][0]}${f.art === "auto" && !f.versorgt ? `, ${t.frei(f.plaetze)}` : ""}`, "kopfzeile"));
    if (f.hin_ort) meine.append(zeile(t, k.lang, "hin", f.hin_ort, f.hin_zeit));
    if (f.rueck_ort) meine.append(zeile(t, k.lang, "rueck", f.rueck_ort, f.rueck_zeit));
    const auto = f.art === "auto", fehler = mach("p", "", "fehler"); fehler.setAttribute("role", "alert");
    const melden = async (feld, versorgt, plaetze) => {
      feld.disabled = true;
      try { Object.assign(k.daten, await k.rpc("gala_versorgt", { p_schluessel: k.schluessel, p_versorgt: versorgt, ...(plaetze ? { p_plaetze: plaetze } : {}) })); zeichnen(box, k); box.focus({ preventScroll: true }); }
      catch { fehler.textContent = t.eNetz; feld.disabled = false; if (feld.tagName === "SELECT") feld.value = f.plaetze; }
    };
    if (f.versorgt) {
      const w = mach("button", auto ? t.wiederAuto : t.wieder, "leise"); w.type = "button"; w.onclick = () => melden(w, false);
      const b = mach("div", null, "reihe"); b.append(w, a);
      meine.append(mach("p", auto ? t.autoVoll : t.istVersorgt, "fertig"), b, fehler);
      return void box.append(meine);
    }
    if (auto) {
      const l = mach("label", t.nochFrei), s = mach("select"), w = mach("div", null, "sitze"); s.id = "f-frei"; l.htmlFor = s.id;
      s.append(new Option(t.null, 0), ...[1, 2, 3, 4, 5, 6, 7].map((n) => new Option(n, n))); s.value = f.plaetze;
      s.onchange = () => (s.value === "0" ? melden(s, true) : melden(s, false, Number(s.value)));
      w.append(l, s); meine.append(w, a, fehler);
    } else {
      const v = mach("button", t.versorgt, "leise"), b = mach("div", null, "reihe"); v.type = "button"; v.onclick = () => melden(v, true);
      b.append(v, a); meine.append(b, fehler);
    }
    box.append(meine, mach("h5", t.treffer));
    if (!treffer.length) box.append(mach("p", t.leer));
    else {
      if (!bezahlt) box.append(mach("p", t.sperre, "hilfe"));
      const ul = mach("ul", null, "treffer");
      for (const g of treffer) {
        const li = mach("li"), kopf = mach("p", null, "kopfzeile");
        kopf.append(mach("b", g.name), ` ${t.sucht[g.art]}, ${g.art === "auto" ? t.frei(g.plaetze) : t.pers(g.personen)}`); li.append(kopf);
        for (const r of ["hin", "rueck"]) if (g[r]) li.append(zeile(t, k.lang, r, g[r].ort, g[r].zeit, g[r].gleich ? "" : t.weg));
        if (g.telefon) { const w = mach("a", t.schreiben, "leise"); w.href = `https://wa.me/${g.telefon.slice(1)}?text=${encodeURIComponent(t.text(g.name, name.split(" ")[0]))}`; w.target = "_blank"; w.rel = "noopener"; li.append(w); }
        ul.append(li);
      }
      box.append(ul);
    }
    const n = mach("button", t.neu, "leise"); n.type = "button";
    n.onclick = async () => { n.disabled = true; try { Object.assign(k.daten, await k.rpc("gala_meine", { p_schluessel: k.schluessel })); } catch {} zeichnen(box, k); };
    box.append(n);
  }
  return { ort, zeichnen, zuruecksetzen: () => { entwurf = null; bearbeiten = false; } };
})();
