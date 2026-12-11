// Toegevoegd door Game shorts (niet van de makers van de spellen): laat de feed toetsen naar dit spel sturen,
// voor de pijltjes op de telefoon en voor toetsen die op de pagina eromheen vallen. Bericht: {sgToets: "ArrowLeft", aan: true}.
(function () {
  var CODE = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, " ": 32, Enter: 13, Escape: 27, Shift: 16, Tab: 9, Backspace: 8 };
  function code(k) {
    if (k === " ") return "Space";
    if (/^Arrow|^(Enter|Escape|Shift|Tab|Backspace)$/.test(k)) return k;
    if (/^[a-z]$/i.test(k)) return "Key" + k.toUpperCase();
    if (/^[0-9]$/.test(k)) return "Digit" + k;
    return k;
  }
  // pijltjes, spatie en Page Up/Down mogen nooit de feed eromheen laten scrollen (het spel krijgt de toets wel gewoon)
  var SCHUIF = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, " ": 1, PageUp: 1, PageDown: 1, Home: 1, End: 1 };
  window.addEventListener("keydown", function (e) {
    var t = e.target, tik = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (SCHUIF[e.key] && !tik) e.preventDefault();
  }, true);
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || typeof d.sgToets !== "string") return;
    var k = d.sgToets, kc = CODE[k] || (k.length === 1 ? k.toUpperCase().charCodeAt(0) : 0);
    var ev = new KeyboardEvent(d.aan ? "keydown" : "keyup", { key: k, code: code(k), keyCode: kc, which: kc, bubbles: true, cancelable: true });
    (document.activeElement || document.body || document).dispatchEvent(ev);
  });
})();
