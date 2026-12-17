/* Fahrtenübersicht für die Gastgeber: wer will wann wohin, und wem sollte man Bescheid geben. */
window.GalaUebersicht = (() => {
  "use strict";
  const PALMA = "/peguera/santaponsa/portals/palma/";
  const RICHTUNG = [["Palma", (s) => s === PALMA], ["Peguera bis Illetes", (s) => s.startsWith("/peguera/") && !s.startsWith(PALMA)],
    ["Flughafen und Süden", (s) => s.startsWith(PALMA + "playa/")], ["Inca und Norden", (s) => s.startsWith(PALMA + "marratxi/")],
    ["Manacor und Osten", (s) => s.startsWith(PALMA + "pla/")], ["Sóller und Tramuntana", (s) => s.startsWith(PALMA + "tramuntana/")],
    ["Andratx", (s) => s === "/andratx/"], ["Estellencs, Banyalbufar", (s) => s === "/nordwesten/"]];
  const mach = (tag, text, klasse) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (klasse) e.className = klasse; return e; };
  const zahl = (n, ein, viele) => `${n} ${n === 1 ? ein : viele}`;
  const summe = (l, f) => l.reduce((a, d) => a + f(d), 0);
  const ZEIT = { hin: (z) => (z ? `Ankunft ${z} Uhr` : "Zeit flexibel"), rueck: (z) => (z ? (z === 24 ? "gegen Mitternacht" : `gegen ${z % 24} Uhr`) : "Zeit flexibel") };

  function gruppen(daten, r) {
    const offen = daten.filter((d) => d.fahrt && !d.fahrt.versorgt && d.fahrt[r + "_strecke"]), liste = [];
    for (const [name, passt] of RICHTUNG) for (const z of [...new Set(offen.map((d) => d.fahrt[r + "_zeit"]))].sort((a, b) => (a || 99) - (b || 99))) {
      const g = offen.filter((d) => d.fahrt[r + "_zeit"] === z && passt(d.fahrt[r + "_strecke"]));
      if (!g.length) continue;
      const suchen = g.filter((d) => d.fahrt.art !== "auto"), autos = g.filter((d) => d.fahrt.art === "auto");
      // Autos, die weiter fahren, kommen an Palma und der Südwestküste vorbei
      const vorbei = offen.filter((d) => d.fahrt.art === "auto" && d.fahrt[r + "_zeit"] === z && !g.includes(d) && (name === "Palma" || name === "Peguera bis Illetes") && d.fahrt[r + "_strecke"].startsWith(PALMA));
      liste.push({ name, zeit: ZEIT[r](z), g, personen: summe(suchen, (d) => d.personen), plaetze: summe(autos, (d) => d.fahrt.plaetze), vorbei: summe(vorbei, (d) => d.fahrt.plaetze) });
    }
    return liste.sort((a, b) => b.personen - a.personen);
  }

  function karte(x, r) {
    const k = mach("li", null, "karte"), ul = mach("ul");
    k.append(mach("h4", x.name), mach("p", x.zeit, "wann"), mach("p", `${zahl(x.personen, "Person sucht", "Personen suchen")}, ${zahl(x.plaetze, "freier Platz", "freie Plätze")}`, "stark"));
    if (x.vorbei) k.append(mach("p", `Dazu ${zahl(x.vorbei, "Platz", "Plätze")} in Autos, die hier vorbeifahren.`, "hilfe"));
    for (const d of x.g) ul.append(mach("li", `${d.name}, ${GalaFahrt.ort(d.fahrt[r + "_ort"])}: ${{ auto: `Auto, ${d.fahrt.plaetze} frei`, taxi: `Taxi, ${zahl(d.personen, "Person", "Personen")}`, mitfahrt: `sucht Mitfahrt, ${zahl(d.personen, "Person", "Personen")}` }[d.fahrt.art]}`));
    k.append(ul); return k;
  }

  const text = (d, link) => {
    const v = d.name.split(" ")[0], n = d.treffer.length;
    return d.sprache === "en"
      ? `Hi ${v}, we found ${n === 1 ? "a matching guest" : `${n} matching guests`} for your ride to the gala. Have a look: ${link}${d.bezahlt ? "" : "\nYou can message them once we’ve received your payment."}`
      : `Hallo ${v}, für deine Fahrt zur Gala gibt es ${n === 1 ? "einen passenden Gast" : `${n} passende Gäste`}. Schau hier: ${link}${d.bezahlt ? "" : "\nAnschreiben kannst du sie, sobald deine Zahlung bei uns ist."}`;
  };
  // Nur auf diesem Gerät gemerkt, damit man nicht zweimal schreibt
  const gemerkt = () => { try { return JSON.parse(localStorage.getItem("gala-bescheid")) || {}; } catch { return {}; } };

  function zeichnen(box, daten, basis) {
    const mit = daten.filter((d) => d.fahrt && d.fahrt.art !== "fuss"), versorgt = mit.filter((d) => d.fahrt.versorgt);
    box.replaceChildren(mach("h2", "Fahrten"));
    if (!mit.length) return void box.append(mach("p", "Noch hat niemand eine Fahrt eingetragen.", "hilfe"));
    if (versorgt.length) box.append(mach("p", `${zahl(versorgt.length, "Zusage ist", "Zusagen sind")} versorgt und hier nicht mehr aufgeführt.`, "hilfe"));
    for (const [r, t] of [["rueck", "Rückfahrt"], ["hin", "Hinfahrt"]]) {
      const g = gruppen(daten, r); if (!g.length) continue;
      const ul = mach("ul", null, "karten"); ul.append(...g.map((x) => karte(x, r))); box.append(mach("h3", t), ul);
    }
    const treffer = mit.filter((d) => d.treffer.length); if (!treffer.length) return;
    const ul = mach("ul", null, "bescheid"), alt = gemerkt();
    for (const d of treffer) {
      const li = mach("li"), a = mach("a", "Per WhatsApp schreiben", "leise"), s = mach("span");
      const zeigen = (n) => (s.textContent = n === d.treffer.length ? "schon geschrieben" : n ? "neue Auswahl seit deiner Nachricht" : "");
      a.href = `https://wa.me/${d.telefon.slice(1)}?text=${encodeURIComponent(text(d, `${basis}#ich=${d.schluessel}`))}`; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", `${d.name} per WhatsApp schreiben`);
      a.addEventListener("click", () => { const m = gemerkt(); m[d.id] = d.treffer.length; try { localStorage.setItem("gala-bescheid", JSON.stringify(m)); } catch {} zeigen(d.treffer.length); });
      zeigen(alt[d.id]); li.append(mach("b", d.name), mach("span", `passt zu ${d.treffer.slice(0, 3).map((x) => x.name).join(", ")}${d.treffer.length > 3 ? ` und ${d.treffer.length - 3} weiteren` : ""}`), a, s); ul.append(li);
    }
    box.append(mach("h3", "Bescheid geben"), mach("p", "Die Nachricht ist fertig formuliert. Du schickst sie in WhatsApp selbst ab.", "hilfe"), ul);
  }
  return { zeichnen };
})();
