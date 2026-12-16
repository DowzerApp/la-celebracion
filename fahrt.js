/* Schritt 2 nach der Zusage: Fahrt eintragen, passende Gäste finden. Der Abgleich passiert in der Datenbank (datenbank/fahrten.sql und fahrten-2.sql). */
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
      schritt: "Schritt 2", titel: "Wie kommst du hin und zurück?", intro: "Trag deine Fahrt ein, dann siehst du Gäste mit ähnlicher Strecke. Fehlt dein Ort, nimm den nächstgelegenen.",
      arten: { auto: ["Ich fahre selbst", "und habe Plätze frei"], taxi: ["Taxi teilen", "mit anderen Gästen"], mitfahrt: ["Ich suche eine Mitfahrt", "bei jemandem mit Auto"] },
      plaetze: "Freie Plätze", hin: "Hinfahrt", rueck: "Rückfahrt", von: "Ich starte in", nach: "Ich fahre nach", ankunft: "Ankunft", abfahrt: "Abfahrt", waehlen: "Bitte wählen", flex: "flexibel",
      hinZeit: { 17: "um 17 Uhr zum Aperitivo", 20: "um 20 Uhr zum Essen" }, rueckZeit: { 22: "gegen 22 Uhr", 23: "gegen 23 Uhr", 24: "gegen Mitternacht", 25: "gegen 1 Uhr", 26: "gegen 2 Uhr" },
      nuechtern: "Wer fährt, bleibt bitte nüchtern.", ja: "Passende Gäste dürfen meinen Vornamen und meine Strecke sehen und mir per WhatsApp schreiben.",
      speichern: "Fahrt eintragen", laeuft: "Wird gespeichert …", aendern: "Fahrt ändern", loeschen: "Eintrag löschen",
      eArt: "Bitte wähle, wie du fahren möchtest.", eOrt: "Bitte wähle für jede Fahrt einen Ort.", eRichtung: "Bitte wähle Hinfahrt, Rückfahrt oder beides.", eJa: "Ohne deine Zustimmung können wir dich mit niemandem zusammenbringen.", eNetz: "Das hat nicht geklappt. Bitte versuch es noch einmal.",
      deine: "Deine Fahrt", treffer: "Das passt zu dir", leer: "Noch passt niemand. Schau in den nächsten Tagen wieder vorbei, es kommen laufend Gäste dazu.", neu: "Neu laden",
      versorgt: "Ich bin versorgt", istVersorgt: "Du bist versorgt. Wir schlagen dich niemandem mehr vor.", autoVoll: "Dein Auto ist voll. Wir schlagen dich niemandem mehr vor.", wieder: "Doch wieder suchen", wiederAuto: "Wieder Plätze anbieten", nochFrei: "Noch freie Plätze", null: "0, Auto ist voll",
      sperre: "Anschreiben kannst du die anderen, sobald deine Zahlung bei uns ist.", frei: (n) => (n === 1 ? "1 Platz frei" : `${n} Plätze frei`), pers: (n) => (n === 1 ? "1 Person" : `${n} Personen`),
      sucht: { auto: "fährt selbst", taxi: "möchte ein Taxi teilen", mitfahrt: "sucht eine Mitfahrt" }, weg: "in der Nähe oder auf dem Weg", schreiben: "Per WhatsApp schreiben",
      text: (a, b) => `Hallo ${a}, hier ist ${b}. Wollen wir zur Gala am 30. Dezember zusammen fahren?`,
      fremd: "Mit dieser Nummer gab es schon eine Zusage. Deine Fahrt trägst du auf dem Gerät ein, mit dem du zuerst zugesagt hast, oder du fragst uns nach deinem persönlichen Link.",
    },
    en: {
      schritt: "Step 2", titel: "How are you getting here and back?", intro: "Add your ride and you’ll see guests on a similar route. If your town isn’t listed, pick the nearest one.",
      arten: { auto: ["I’m driving", "and have free seats"], taxi: ["Share a taxi", "with other guests"], mitfahrt: ["I’m looking for a lift", "with someone who’s driving"] },
      plaetze: "Free seats", hin: "Getting there", rueck: "Going back", von: "I’m starting in", nach: "I’m going to", ankunft: "Arrival", abfahrt: "Departure", waehlen: "Please choose", flex: "flexible",
      hinZeit: { 17: "at 5 pm for aperitivos", 20: "at 8 pm for dinner" }, rueckZeit: { 22: "around 10 pm", 23: "around 11 pm", 24: "around midnight", 25: "around 1 am", 26: "around 2 am" },
      nuechtern: "If you’re driving, please stay sober.", ja: "Matching guests may see my first name and route and message me on WhatsApp.",
      speichern: "Add my ride", laeuft: "Saving …", aendern: "Change my ride", loeschen: "Delete my ride",
      eArt: "Please choose how you’d like to travel.", eOrt: "Please choose a place for each ride.", eRichtung: "Please choose getting there, going back or both.", eJa: "We can’t match you with anyone without your consent.", eNetz: "That didn’t work. Please try again.",
      deine: "Your ride", treffer: "Good matches for you", leer: "No matches yet. Check back over the next few days, guests are still joining.", neu: "Refresh",
      versorgt: "I’m sorted", istVersorgt: "You’re sorted. We won’t suggest you to anyone else.", autoVoll: "Your car is full. We won’t suggest you to anyone else.", wieder: "Start looking again", wiederAuto: "Offer seats again", nochFrei: "Seats still free", null: "0, car is full",
      sperre: "You can message the others once we’ve received your payment.", frei: (n) => (n === 1 ? "1 free seat" : `${n} free seats`), pers: (n) => (n === 1 ? "1 person" : `${n} people`),
      sucht: { auto: "is driving", taxi: "wants to share a taxi", mitfahrt: "is looking for a lift" }, weg: "nearby or on the way", schreiben: "Message on WhatsApp",
      text: (a, b) => `Hi ${a}, this is ${b}. Shall we travel to the gala on 30 December together?`,
      fremd: "There was already a reply with this number. Add your ride on the device you first replied with, or ask us for your personal link.",
    },
  };
  let entwurf = null, bearbeiten = false;

  const mach = (tag, text, klasse) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (klasse) e.className = klasse; return e; };
  const ort = (o, l) => (l === "en" && o === "flughafen" ? "Palma Airport" : ORTE[o]);

  function zeichnen(box, k) {
    const t = T[k.lang], d = k.daten;
    box.replaceChildren(mach("p", t.schritt, "marke"), mach("h4", t.titel));
    if (!k.schluessel) return void box.append(mach("p", t.fremd));
    d.fahrt && !bearbeiten ? ergebnis(box, k, t) : formular(box, k, t);
  }

  function formular(box, k, t) {
    const f = k.daten.fahrt;
    entwurf ||= { art: f?.art || "", plaetze: f?.plaetze || Math.max(1, Math.min(7, 2)), hin: f ? !!f.hin_ort : true, rueck: f ? !!f.rueck_ort : true, hin_ort: f?.hin_ort || "", hin_zeit: f?.hin_zeit || "", rueck_ort: f?.rueck_ort || "", rueck_zeit: f?.rueck_zeit || "", ja: !!f };
    const E = entwurf, form = mach("form", null, "fahrtform"); form.noValidate = true;
    const auswahl = (id, beschr, werte, leer) => {
      const w = mach("label", beschr), s = mach("select"); s.id = "f-" + id; w.htmlFor = s.id;
      s.append(new Option(leer, ""), ...werte.map(([v, x]) => new Option(x, v))); s.value = E[id];
      s.onchange = () => {
        E[id] = s.value;
        // Der Rückweg geht meist dorthin, wo man gestartet ist
        if (id === "hin_ort" && !E.rueck_ort) { E.rueck_ort = s.value; const r = form.querySelector("#f-rueck_ort"); if (r) r.value = s.value; }
      };
      const h = mach("div"); h.append(w, s); return h;
    };
    const arten = mach("fieldset", null, "arten"); arten.append(mach("legend", t.titel, "vh"));
    for (const [a, [x, y]] of Object.entries(t.arten)) {
      const l = mach("label"), r = mach("input"); r.type = "radio"; r.name = "art"; r.value = a; r.checked = E.art === a;
      r.onchange = () => { E.art = a; sitze.hidden = a !== "auto"; };
      const s = mach("span"); s.append(mach("b", x), y); l.append(r, s); arten.append(l);
    }
    const sitze = mach("div", null, "sitze"); sitze.hidden = E.art !== "auto";
    const sl = mach("label", t.plaetze), ss = mach("select"); ss.id = "f-plaetze"; sl.htmlFor = ss.id;
    ss.append(...[1, 2, 3, 4, 5, 6, 7].map((n) => new Option(n, n))); ss.value = E.plaetze; ss.onchange = () => (E.plaetze = Number(ss.value));
    sitze.append(sl, ss, mach("p", t.nuechtern, "hilfe"));

    const wege = mach("div", null, "wege"), orte = Object.keys(ORTE).map((o) => [o, ort(o, k.lang)]);
    for (const [r, o, z, zeiten] of [["hin", t.von, t.ankunft, t.hinZeit], ["rueck", t.nach, t.abfahrt, t.rueckZeit]]) {
      const g = mach("div", null, "strecke"), l = mach("label", null, "haken"), c = mach("input"); c.type = "checkbox"; c.checked = E[r]; l.append(c, mach("b", t[r]));
      const felder = mach("div", null, "felder"); felder.hidden = !E[r];
      felder.append(auswahl(r + "_ort", o, orte, t.waehlen), auswahl(r + "_zeit", z, Object.entries(zeiten), t.flex));
      c.onchange = () => { E[r] = c.checked; felder.hidden = !c.checked; };
      g.append(l, felder); wege.append(g);
    }
    const jl = mach("label", null, "haken ja"), jc = mach("input"); jc.type = "checkbox"; jc.checked = E.ja; jc.onchange = () => (E.ja = jc.checked); jl.append(jc, mach("span", t.ja));
    const fehler = mach("p", "", "fehler"); fehler.setAttribute("role", "alert");
    const reihe = mach("div", null, "reihe"), los = mach("button", t.speichern, "knopf"); los.type = "submit"; reihe.append(los);
    const senden = async (inhalt, knopf) => {
      const vorher = knopf.textContent; knopf.disabled = true; knopf.textContent = t.laeuft;
      try { k.daten = Object.assign(k.daten, await k.rpc("gala_fahrt", { p_schluessel: k.schluessel, ...inhalt })); entwurf = null; bearbeiten = false; zeichnen(box, k); box.focus({ preventScroll: true }); }
      catch { fehler.textContent = t.eNetz; knopf.disabled = false; knopf.textContent = vorher; }
    };
    if (f) { const x = mach("button", t.loeschen, "leise"); x.type = "button"; x.onclick = () => senden({}, x); reihe.append(x); }
    form.onsubmit = (e) => {
      e.preventDefault();
      fehler.textContent = !E.art ? t.eArt : !E.hin && !E.rueck ? t.eRichtung : (E.hin && !E.hin_ort) || (E.rueck && !E.rueck_ort) ? t.eOrt : !E.ja ? t.eJa : "";
      if (fehler.textContent) return;
      senden({ p_art: E.art, p_plaetze: E.art === "auto" ? E.plaetze : 0, p_hin_ort: E.hin ? E.hin_ort : null, p_hin_zeit: E.hin && E.hin_zeit ? Number(E.hin_zeit) : null, p_rueck_ort: E.rueck ? E.rueck_ort : null, p_rueck_zeit: E.rueck && E.rueck_zeit ? Number(E.rueck_zeit) : null }, los);
    };
    form.append(arten, sitze, wege, jl, fehler, reihe);
    box.append(mach("p", t.intro), form);
  }

  function zeile(t, l, richtung, o, zeit, zusatz) {
    const p = mach("p", null, "weg"), zeiten = richtung === "hin" ? t.hinZeit : t.rueckZeit;
    p.append(mach("b", t[richtung]), ` ${ort(o, l)}, ${zeit ? zeiten[zeit] : t.flex}${zusatz ? `, ${zusatz}` : ""}`);
    return p;
  }

  function ergebnis(box, k, t) {
    const { fahrt: f, treffer, bezahlt, name } = k.daten, meine = mach("div", null, "meine");
    meine.append(mach("p", `${t.deine}: ${t.arten[f.art][0]}${f.art === "auto" && !f.versorgt ? `, ${t.frei(f.plaetze)}` : ""}`, "kopfzeile"));
    if (f.hin_ort) meine.append(zeile(t, k.lang, "hin", f.hin_ort, f.hin_zeit));
    if (f.rueck_ort) meine.append(zeile(t, k.lang, "rueck", f.rueck_ort, f.rueck_zeit));
    const a = mach("button", t.aendern, "leise"); a.type = "button"; a.onclick = () => { bearbeiten = true; entwurf = null; zeichnen(box, k); }; 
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
