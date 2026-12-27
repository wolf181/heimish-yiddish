// Heimish Yiddish spell check. Works in the browser and in Node.
(function (root) {
  var HEB = /[\u05D0-\u05EA\u05F0-\u05F2\uFB1D-\uFB4F\u0591-\u05BD\u05BF-\u05C7'"\u05F3\u05F4]+/g; // maqaf (\u05BE) splits words
  var POINTS = /[\u0591-\u05C7]/g;
  var LIG = { '\u05F0': '\u05D5\u05D5', '\u05F1': '\u05D5\u05D9', '\u05F2': '\u05D9\u05D9', '\uFB2E': '\u05D0', '\uFB2F': '\u05D0', '\uFB4E': '\u05E4', '\uFB44': '\u05E4', '\uFB1F': '\u05D9\u05D9' };

  function clean(w) {
    w = w.replace(/[\u05F0\u05F1\u05F2\uFB2E\uFB2F\uFB4E\uFB44\uFB1F]/g, function (c) { return LIG[c]; });
    w = w.replace(/\u05F3/g, "'").replace(/\u05F4/g, '"');
    return w.replace(/^['"]+|['"]+$/g, '');
  }

  function candidates(w) {
    var out = [];
    var plain = w.replace(POINTS, '');
    if (plain !== w) out.push(plain);
    var map = [['ניט', 'נישט'], ['זיינען', 'זענען'], ['אונדזער', 'אונזער'], ['אונדז', 'אונז'], ['יידיש', 'אידיש'], ['איצט', 'יעצט']];
    map.forEach(function (m) { if (plain === m[0]) out.push(m[1]); });
    if (/^יי/.test(plain)) out.push('אי' + plain.slice(2));
    if (/יק$/.test(plain)) out.push(plain.slice(0, -2) + 'יג');
    if (/יקע$/.test(plain)) out.push(plain.slice(0, -3) + 'יגע');
    if (/לעך$/.test(plain)) out.push(plain.slice(0, -3) + 'ליך');
    if (/[בג]ען$/.test(plain)) out.push(plain.slice(0, -2) + 'ן');
    if (/[^ע]ן$/.test(plain)) out.push(plain.slice(0, -1) + 'ען');
    if (/ען$/.test(plain)) out.push(plain.slice(0, -2) + 'ן');
    return out;
  }

  // Loshn-koydesh words often carry one-letter prefixes (ו ש ה ב ל מ כ ד). Accept the word when
  // the part after one or two prefix letters is a common word (20+ times).
  function prefixed(w, words) {
    var P = 'ושהבלמכד';
    for (var n = 1; n <= 2; n++) {
      if (w.length - n < 3) break;
      var ok = true;
      for (var i = 0; i < n; i++) if (P.indexOf(w[i]) < 0) ok = false;
      if (ok && (words[w.slice(n)] || 0) >= 20) return true;
    }
    return false;
  }

  // Names (family names, towns, first names). Also accepts מ+town (מבעלזא), town+ער (בעלזער), name+ס / 'ס.
  var FIN = { '\u05DA': '\u05DB', '\u05DD': '\u05DE', '\u05DF': '\u05E0', '\u05E3': '\u05E4', '\u05E5': '\u05E6' };
  var TOFIN = { '\u05DB': '\u05DA', '\u05DE': '\u05DD', '\u05E0': '\u05DF', '\u05E4': '\u05E3', '\u05E6': '\u05E5' };
  function base(w) { var l = w.slice(-1); return TOFIN[l] ? w.slice(0, -1) + TOFIN[l] : w; }
  function isName(w, names) {
    if (!names) return false;
    if (names[w]) return true;
    if (w[0] === '\u05DE' && names[w.slice(1)]) return true;
    var m = w.match(/^(.+?)('?(\u05E2\u05E8|\u05E2\u05E8\u05E1|\u05E1|\u05E2\u05E8\u05E9\u05E2))$/);
    if (m) { var s = base(m[1]); if (names[s]) return true; if (s[0] === '\u05DE' && names[s.slice(1)]) return true; }
    return false;
  }

  function check(text, words, names) {
    var parts = [], issues = [], last = 0, m;
    HEB.lastIndex = 0;
    while ((m = HEB.exec(text))) {
      if (m.index > last) parts.push({ text: text.slice(last, m.index) });
      var raw = m[0], w = clean(raw), issue = null;
      var plainLen = w.replace(POINTS, '').replace(/['"]/g, '').length;
      // Skip 1-2 letter pieces (page numbers, single letters) and abbreviations or years with a " mark (זצ"ל, תקצ"ח).
      if (plainLen > 2 && !(/"/.test(w) && !(words[w] >= 3)) && !isName(w.replace(POINTS, ''), names)) {
        var c = words[w] || 0;
        var best = null, bestC = 0;
        candidates(w).forEach(function (k) { var kc = words[k] || 0; if (kc > bestC) { best = k; bestC = kc; } });
        if (best && bestC > 10 && (bestC >= 5 * Math.max(c, 1) || (bestC >= 100 && c <= 50))) issue = { word: w, count: c, suggest: best, suggestCount: bestC };
        else if (c < 3 && !prefixed(w.replace(POINTS, ''), words)) issue = { word: w, count: c };
      }
      if (issue) issues.push(issue);
      parts.push({ text: raw, issue: issue });
      last = m.index + raw.length;
    }
    if (last < text.length) parts.push({ text: text.slice(last) });
    return { parts: parts, issues: issues };
  }

  var api = { check: check, clean: clean, candidates: candidates };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HeimishCheck = api;
})(this);
