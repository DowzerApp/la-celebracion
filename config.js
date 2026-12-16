/* Supabase-Projekt onda-crew. Der Schlüssel ist der öffentliche (publishable), er darf im Browser stehen:
   Er erlaubt nur die Gala-Funktionen, die Tabellen selbst sind von außen nicht erreichbar. */
window.GALA = { url: "https://fnscmjnycyjhkmzactlr.supabase.co", key: "sb_publishable_uLrSeS-5O-HD6Y4UQWVzqQ_xdjboBqn" };
/* Auf dem eigenen Rechner läuft der Testserver, damit Proben nicht in der echten Liste landen. Mit ?echt=1 wird die echte benutzt. */
if (["localhost", "127.0.0.1"].includes(location.hostname) && !new URLSearchParams(location.search).has("echt")) window.GALA = { url: location.origin, key: "lokal" };
