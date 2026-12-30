/* Mitfahrten für alle Gäste: Wer die Nummer aus seiner Zusage eingibt, sieht, wer von wo fährt. */
window.GalaTafel = (() => {
  "use strict";
  const T = {
    de: {
      label: "Deine WhatsApp-Nummer", hilfe: "Die Nummer, mit der du zugesagt hast. So sehen nur Gäste die Liste.", los: "Mitfahrten anzeigen", laeuft: "Wird geladen …",
      fremd: "Mit dieser Nummer gibt es keine Zusage. Nimm bitte die Nummer aus deiner Zusage, mit Ländervorwahl.", netz: "Das hat nicht geklappt. Bitte versuch es noch einmal.",
      hallo: (n) => `Hallo ${n}, so kommen die anderen zur Gala.`, ohne: "Du hast noch keine Fahrt eingetragen. Das geht bei deiner Zusage, auf dem Gerät, mit dem du zugesagt hast.",
      autos: "Autos mit freien Plätzen", sucht: "Sucht eine Mitfahrt", taxi: "Möchte ein Taxi teilen", leer: "Noch hat niemand eine Fahrt eingetragen.", keine: "Im Moment niemand.",
      hin: "Hin", rueck: "Zurück", flex: "Zeit flexibel", hinZeit: (z) => `Ankunft ${z} Uhr`, rueckZeit: (z) => (z === 24 ? "gegen Mitternacht" : `gegen ${z % 24} Uhr`),
      frei: (n) => (n === 1 ? "1 Platz frei" : `${n} Plätze frei`), pers: (n) => (n === 1 ? "1 Person" : `${n} Personen`), du: "das bist du", passt: "passt zu dir",
      schreiben: (n) => `${n} per WhatsApp schreiben`, versorgt: (n) => (n === 1 ? "1 weitere Fahrt ist schon versorgt." : `${n} weitere Fahrten sind schon versorgt.`),
      neu: "Neu laden", andere: "Andere Nummer", text: (a, b) => `Hallo ${a}, hier ist ${b}. Wollen wir heute zur Gala zusammen fahren?`,
    },
    en: {
      label: "Your WhatsApp number", hilfe: "The number you replied with. That way only guests see the list.", los: "Show rides", laeuft: "Loading …",
      fremd: "There is no reply with this number. Please use the number from your reply, with country code.", netz: "That didn’t work. Please try again.",
      hallo: (n) => `Hi ${n}, this is how the others are getting to the gala.`, ohne: "You haven’t added a ride yet. You can do that with your reply, on the device you replied with.",
      autos: "Cars with free seats", sucht: "Looking for a lift", taxi: "Wants to share a taxi", leer: "Nobody has added a ride yet.", keine: "Nobody right now.",
      hin: "There", rueck: "Back", flex: "time flexible", hinZeit: (z) => `arriving at ${z > 12 ? z - 12 : z} pm`, rueckZeit: (z) => (z === 24 ? "around midnight" : z > 24 ? `around ${z - 24} am` : `around ${z - 12} pm`),
      frei: (n) => (n === 1 ? "1 free seat" : `${n} free seats`), pers: (n) => (n === 1 ? "1 person" : `${n} people`), du: "that’s you", passt: "fits your route",
      schreiben: (n) => `Message ${n} on WhatsApp`, versorgt: (n) => (n === 1 ? "1 more ride is already sorted." : `${n} more rides are already sorted.`),
      neu: "Refresh", andere: "Different number", text: (a, b) => `Hi ${a}, this is ${b}. Shall we travel to the gala together today?`,
    },
  };
  let box, lang = "de", tel = "", daten = null, fehler = "";
  try { tel = localStorage.getItem("gala-tel") || ""; } catch {}
  const mach = (tag, text, klasse) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (klasse) e.className = klasse; return e; };
  const merken = (n) => { tel = n; try { n ? localStorage.setItem("gala-tel", n) : localStorage.removeItem("gala-tel"); } catch {} };

  async function holen(n) {
    const G = window.GALA, r = await fetch(`${G.url}/rest/v1/rpc/gala_mitfahrten`, { method: "POST", headers: { "Content-Type": "application/json", apikey: G.key }, body: JSON.stringify({ p_telefon: n }) });
    const t = await r.text();
    if (!r.ok) throw new Error(t);
    return JSON.parse(t);
  }
  async function laden(n, knopf) {
    const t = T[lang]; fehler = "";
    if (knopf) { knopf.disabled = true; knopf.textContent = t.laeuft; }
    try { daten = await holen(n); merken(n); }
    catch (x) { daten = null; if (/unbekannt/.test(x.message)) { fehler = "fremd"; merken(""); } else fehler = "netz"; }
    zeichnen();
  }

  function eintrag(t, e, ich) {
    const li = mach("li"), kopf = mach("p", null, "kopfzeile");
    kopf.append(mach("b", e.name), ` ${e.art === "auto" ? t.frei(e.plaetze) : t.pers(e.personen)}`);
    if (e.ich) kopf.append(mach("span", t.du, "marke-klein"));
    else if (e.passt) kopf.append(mach("span", t.passt, "marke-klein gold"));
    li.append(kopf);
    for (const r of ["hin", "rueck"]) {
      if (!e[r + "_ort"]) continue;
      const p = mach("p", null, "weg"), z = e[r + "_zeit"];
      p.append(mach("b", t[r]), ` ${window.GalaFahrt.ort(e[r + "_ort"], lang)}, ${z ? t[r + "Zeit"](z) : t.flex}`); li.append(p);
    }
    if (e.telefon) {
      const a = mach("a", t.schreiben(e.name), "leise");
      a.href = `https://wa.me/${e.telefon.replace(/\D/g, "")}?text=${encodeURIComponent(t.text(e.name, ich))}`; a.target = "_blank"; a.rel = "noopener"; li.append(a);
    }
    return li;
  }

  function zeichnen() {
    if (!box) return;
    const t = T[lang]; box.replaceChildren();
    if (!daten) {
      const f = mach("form"), w = mach("div"), l = mach("label", t.label), i = mach("input"), h = mach("p", t.hilfe, "hilfe"), m = mach("p", fehler ? t[fehler] : "", "fehler"), k = mach("button", t.los, "knopf"), reihe = mach("div", null, "reihe");
      i.id = "tafel-tel"; i.type = "tel"; i.autocomplete = "tel"; i.inputMode = "tel"; i.maxLength = 30; i.placeholder = "+49 170 1234567"; i.required = true; l.htmlFor = i.id; m.setAttribute("role", "alert"); k.type = "submit"; f.noValidate = true;
      i.addEventListener("input", () => (m.textContent = ""));
      f.addEventListener("submit", (e) => { e.preventDefault(); const n = i.value.trim(); if (n.replace(/\D/g, "").length < 8) return void (m.textContent = t.fremd); laden(n, k); });
      w.append(l, i, m, h); reihe.append(k); f.append(w, reihe); return void box.append(f);
    }
    const liste = daten.fahrten, offen = liste.filter((e) => !e.versorgt), zu = liste.length - offen.length;
    box.append(mach("p", t.hallo(daten.vorname), "kopfzeile"));
    if (!daten.hat_fahrt) box.append(mach("p", t.ohne, "hilfe"));
    if (!liste.length) box.append(mach("p", t.leer));
    for (const [titel, passt] of [[t.autos, (e) => e.art === "auto" && e.plaetze > 0], [t.sucht, (e) => e.art === "mitfahrt"], [t.taxi, (e) => e.art === "taxi"]]) {
      const g = offen.filter(passt); if (!g.length && titel === t.taxi) continue;
      box.append(mach("h5", titel));
      if (!g.length) { box.append(mach("p", t.keine, "hilfe")); continue; }
      const ul = mach("ul", null, "treffer"); ul.append(...g.map((e) => eintrag(t, e, daten.vorname))); box.append(ul);
    }
    if (zu) box.append(mach("p", t.versorgt(zu), "hilfe"));
    const reihe = mach("div", null, "reihe"), neu = mach("button", t.neu, "leise"), andere = mach("button", t.andere, "leise"); neu.type = andere.type = "button";
    neu.onclick = () => laden(tel, neu); andere.onclick = () => { merken(""); daten = null; fehler = ""; zeichnen(); box.querySelector("input")?.focus({ preventScroll: true }); };
    reihe.append(neu, andere); box.append(reihe);
  }

  return {
    start(e, l) { box = e; lang = l; zeichnen(); if (tel) laden(tel); },
    sprache(l) { lang = l; zeichnen(); },
    /* Wer auf diesem Gerät zugesagt hat, muss die Nummer nicht noch einmal eingeben */
    nummer(n) { if (n && !daten && n !== tel) { tel = n; if (box) laden(n); } },
  };
})();
