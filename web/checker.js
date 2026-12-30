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

  // Rare spellings of a word that has one much more common spelling (seen 100+ times in 6+ sources).
  // Checked by hand: each pair is the same word, not two different words. Shown in yellow.
  var PREFER = {"וואיזוי":"וויאזוי","אנגהויבן":"אנגעהויבן","אויבירשטן":"אויבערשטן","געוואונט":"געוואוינט","אריינגלייגט":"אריינגעלייגט","אינדערויסן":"אינדרויסן","געלגנהייט":"געלעגנהייט","מעסידזש":"מעסעדזש","דאנרשטאג":"דאנערשטאג","איבערגעגבן":"איבערגעגעבן","אויפגשטעלט":"אויפגעשטעלט","צוביסעלעך":"צוביסלעך","וואספרא":"וואספארא","ארגענעזאציע":"ארגאניזאציע","ארגאנעזאציע":"ארגאניזאציע","ארגעניזאציע":"ארגאניזאציע","ארגאנאזאציע":"ארגאניזאציע","ארגענאזאציע":"ארגאניזאציע","ארגעניזאציעס":"ארגאניזאציעס","ארגענעזאציעס":"ארגאניזאציעס","איבערגעגעבנע":"איבערגעגעבענע","אומגעהוירע":"אומגעהויערע","ווערענדיג":"ווערנדיג","אויבירשטער":"אויבערשטער","אידשקייט":"אידישקייט","אינשורנס":"אינשורענס","אינטרסאנטע":"אינטערסאנטע","פריערעדיגע":"פריערדיגע","סאטמערער":"סאטמארער","אפאראציע":"אפעראציע","דיינענג":"דיינינג","צוגעגערייט":"צוגעגרייט","געשמייכעלט":"געשמייכלט","אפעציעל":"אפיציעל","אפציעלע":"אפיציעלע","אפעציעלע":"אפיציעלע","פארגאנגאנעם":"פארגאנגענעם","נאכטיגן":"נעכטיגן","אינגלייט":"אינגעלייט","אונטערוועגענס":"אונטערוועגנס","האראוואניע":"הארעוואניע","הארוואניע":"הארעוואניע","גרענעצן":"גרעניצן","ערענסטער":"ערנסטער","מאדערענע":"מאדערנע","הויעכפונקט":"הויכפונקט","ווארטענדיג":"ווארטנדיג","פארגעלערענט":"פארגעלערנט","אויסגעלערענט":"אויסגעלערנט","פארנימען":"פארנעמען","ווערטשאפט":"ווירטשאפט","סטענדערט":"סטאנדארט","עקספירענס":"עקספיריענס","געשאקעלט":"געשאקלט","פארגאנגנהייט":"פארגאנגענהייט","פראפעיסנאלע":"פראפעסיאנאלע","אומאצאליגע":"אומצאליגע","ארדנונג":"ארדענונג","פאזעטיווע":"פאזיטיווע","עקזעסטירן":"עקזיסטירן","סקונדעס":"סעקונדעס","רעדענדיג":"רעדנדיג","אקטוויטעטן":"אקטיוויטעטן","אקטיוויטעיטן":"אקטיוויטעטן","ערענסטקייט":"ערנסטקייט","אטאמספערע":"אטמאספערע","גע'פסק'ענט":"גע'פסק'נט","קרעסטיר":"קערעסטיר","קערסטיר":"קערעסטיר","אינטרעסאנטן":"אינטערעסאנטן","אינטערסאנטן":"אינטערעסאנטן","דערעהערט":"דערהערט","פערשוין":"פארשוין","אויסענווייניג":"אויסנווייניג","אינטרעסן":"אינטערעסן","אינטערסאנטער":"אינטערעסאנטער","אנגעלעגענהייטן":"אנגעלעגנהייטן","צוזאמענעמען":"צוזאמנעמען","ערעפלאן":"עראפלאן","אויפגעשאקעלט":"אויפגעשאקלט","איידעלקייט":"איידלקייט","פערטיגע":"פארטיגע","איבערלאזענדיג":"איבערלאזנדיג","צופרידענשטעלן":"צופרידנשטעלן","צומארגענס":"צומארגנס","זוכענדיג":"זוכנדיג","טראכטענדיג":"טראכטנדיג","אינטערסירן":"אינטערעסירן","גרייטענדיג":"גרייטנדיג","דמהמנותא":"דמהימנותא","נאכנאנדע":"נאכאנאנדע","אינאהלט":"אינהאלט","בעניפיטן":"בענעפיטן","טערעפיסט":"טעראפיסט","פרובירענדיג":"פרובירנדיג","קאמפלעצירטע":"קאמפליצירטע","פרידזשעדער":"פרידזשידער","רעקאמאנדירט":"רעקאמענדירט","סענסעטיוו":"סענסיטיוו","ריאליטעט":"רעאליטעט","שפירענדיג":"שפירנדיג","אנוועזענהייט":"אנוועזנהייט","נעמנדיג":"נעמענדיג","עלעקטעראנישע":"עלעקטראנישע","פרעספעקטיוו":"פערספעקטיוו","ברענגנדיג":"ברענגענדיג","קעטערינג":"קעיטערינג","אויסגעצייכענטע":"אויסגעצייכנטע","בענעפעטירן":"בענעפיטירן","בענעפטירן":"בענעפיטירן","בעניפיטירן":"בענעפיטירן","מוזיאום":"מוזעאום","מאכענדיג":"מאכנדיג","געבענדיג":"געבנדיג","אינווייניגסטע":"אינעווייניגסטע","אייגענארטיגקייט":"אייגנארטיגקייט","צוגענאגעלט":"צוגענאגלט","טראדיציאנעלע":"טראדיציאנאלע","בעטענדיג":"בעטנדיג","קערענדלעך":"קערנדלעך","אנאלאזירן":"אנאליזירן","הגואה\"צ":"הגאוה\"צ","קאאפאראציע":"קאאפעראציע","קאפעראציע":"קאאפעראציע","וועכענטליכן":"וועכנטליכן","ספאנסארן":"ספאנסערן","זעלטענהייט":"זעלטנהייט","געווירבעלט":"געווירבלט"};

  function candidates(w) {
    var out = [];
    var plain = w.replace(POINTS, '');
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


  // ---- Suggestions for unknown words (Yiddish-aware) ----
  var LET = 'אבגדהוזחטיכלמנסעפצקרשתךםןףץ';
  var TOFIN2 = { '\u05DB': '\u05DA', '\u05DE': '\u05DD', '\u05E0': '\u05DF', '\u05E4': '\u05E3', '\u05E6': '\u05E5' };
  var FROMFIN = { '\u05DA': '\u05DB', '\u05DD': '\u05DE', '\u05DF': '\u05E0', '\u05E3': '\u05E4', '\u05E5': '\u05E6' };
  function norm(w) { // finals only at the end, never inside
    var a = w.split('').map(function (c, i) { return i < w.length - 1 && FROMFIN[c] ? FROMFIN[c] : c; }).join('');
    var l = a.slice(-1); return TOFIN2[l] ? a.slice(0, -1) + TOFIN2[l] : a;
  }
  // letters people mix up: cheaper to swap
  var SIM = {}; [['ע','א'],['ס','ש'],['ט','ת'],['כ','ח'],['ק','כ'],['ז','ס'],['ד','ט'],['ב','פ'],['ג','ק'],['י','ע'],['ה','ע'],['ה','א'],['ו','ע']].forEach(function (p) { SIM[p[0] + p[1]] = SIM[p[1] + p[0]] = 1; });
  var index = null, idxWords = null;
  function dels(w) { var o = []; for (var i = 0; i < w.length; i++) o.push(w.slice(0, i) + w.slice(i + 1)); return o; }
  function buildIndex(words) {
    index = new Map(); idxWords = words;
    for (var w in words) {
      if ((words[w] || 0) < 3 || w.length < 2) continue;
      var k = w.replace(/[\u05DA\u05DD\u05DF\u05E3\u05E5]$/, function (c) { return FROMFIN[c]; });
      add(k, w); dels(k).forEach(function (d) { add(d, w); });
    }
    function add(k, w) { var a = index.get(k); if (!a) index.set(k, [w]); else if (a.indexOf(w) < 0) a.push(w); }
  }
  function cost(a, b) { // weighted Damerau-Levenshtein
    var m = a.length, n = b.length, d = [];
    for (var i = 0; i <= m; i++) { d[i] = [i]; }
    for (var j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var x = a[i - 1], y = b[j - 1];
      var sub = x === y ? 0 : (SIM[x + y] ? 0.5 : 1);
      var delA = (x === a[i - 2] || x === a[i]) ? 0.4 : 1; // extra doubled letter (ייי, ווו)
      var insB = (y === b[j - 2] || y === b[j]) ? 0.4 : 1; // missing doubled letter
      var v = Math.min(d[i - 1][j] + delA, d[i][j - 1] + insB, d[i - 1][j - 1] + sub);
      if (i > 1 && j > 1 && x === b[j - 2] && a[i - 2] === y) v = Math.min(v, d[i - 2][j - 2] + 0.7);
      d[i][j] = v;
    }
    return d[m][n];
  }
  var memo = {};
  function suggest(word, words, max) {
    max = max || 3;
    if (!index || idxWords !== words) { buildIndex(words); memo = {}; }
    if (memo[word + '|' + max]) return memo[word + '|' + max].slice();
    var res = suggest0(word, words, max);
    memo[word + '|' + max] = res;
    return res.slice();
  }
  function suggest0(word, words, max) {
    var raw0 = word.replace(POINTS, '').replace(/['"]/g, '');
    var w = norm(raw0);
    if (w.length < 3) return [];
    var k = w.replace(/[\u05DA\u05DD\u05DF\u05E3\u05E5]$/, function (c) { return FROMFIN[c]; });
    var seen = {}, cand = [];
    [k].concat(dels(k)).forEach(function (q) { (index.get(q) || []).forEach(function (c) { if (!seen[c] && c !== w) { seen[c] = 1; cand.push(c); } }); });
    // a final letter inside the word (איןדי) almost always means a missing space
    var fi = raw0.slice(0, -1).search(/[\u05DA\u05DD\u05DF\u05E3\u05E5]/);
    var forced = null;
    if (fi > 0 && (words[raw0.slice(0, fi + 1)] || 0) >= 3 && (words[norm(raw0.slice(fi + 1))] || 0) >= 3) forced = raw0.slice(0, fi + 1) + ' ' + norm(raw0.slice(fi + 1));
    // run-together words: איךוויל -> איך וויל
    for (var i = 2; i <= w.length - 2; i++) {
      var a = norm(w.slice(0, i)), b = w.slice(i);
      if (a.length >= 3 && b.length >= 3 && (words[a] || 0) >= 100 && (words[b] || 0) >= 100) cand.push(a + ' ' + b);
    }
    var scored = cand.map(function (c) {
      var cc = c.indexOf(' ') > 0 ? 1.05 : cost(w, c);
      var f = c.indexOf(' ') > 0 ? 100 : (words[c] || 0);
      return { w: c, s: cc - Math.log(f + 1) / 25 };
    }).filter(function (o) { return o.s <= (w.length <= 4 ? 1.2 : 2.1); });
    scored.sort(function (p, q) { return p.s - q.s; });
    var out = scored.map(function (o) { return o.w; });
    if (forced) out = [forced].concat(out.filter(function (x) { return x !== forced; }));
    out = out.map(function (x) { return PREFER[x] || x; }).filter(function (x, i, a) { return a.indexOf(x) === i && x !== w; });
    return out.slice(0, max);
  }


  // ---- After the word check: loshn-koydesh passages and simple writing checks ----
  var YI = {}; ('איז דער דאס און פון מיט נישט ניט ער זיי מען האט האבן זענען וואס אויף ווי עס זיך דעם פאר אויך נאך שוין וועט געווען ווען אבער אזוי ' +
    'יעדער אלע דא דארט דאך וויל קען דארף מיר איך דו אונז זייער זייערע וועלכע ביי צום צו אינעם אויפן פונעם ווערט געווארן גייט קומט זאגט זאל וואלט').split(' ').forEach(function (w) { YI[w] = 1; });
  // Word endings that are Yiddish, not loshn koydesh (ארגאניזאציע, שרייבן, פארזיכערונג).
  var YI_END = /(\u05E2\u05DF|\u05D5\u05E0\u05D2|\u05E7\u05D9\u05D9\u05D8|\u05D4\u05D9\u05D9\u05D8|\u05E6\u05D9\u05E2|\u05E6\u05D9\u05E2\u05E1|\u05DC\u05D9\u05DA|\u05DC\u05D9\u05DB\u05E2|\u05D3\u05D9\u05D2|\u05D3\u05D9\u05D2\u05E2|\u05E2\u05E8\u05DF|\u05E2\u05E8\u05D8|\u05E2\u05E0\u05E2|\u05E2\u05E8\u05E2|\u05E2\u05DC\u05E2|\u05DC\u05E2\u05DA)$/;
  function yiddishWord(raw) { return YI[raw] || raw === 'א' || /^[סמכ]'/.test(raw); }
  var PREP = {}; 'מיט פאר צו פון ביי אויף אן וועגן נאך אונטער איבער הינטער קעגן'.split(' ').forEach(function (w) { PREP[w] = 1; });
  var REPEAT_OK = {}; 'זייער גאר נאך ווייטער לאנג ביסל יא ניין נו גוט שנעל פאמעלעך לך מאד קדוש צדק אחת דור יום שנה'.split(' ').forEach(function (w) { REPEAT_OK[w] = 1; });
  // Hebrew-letter numbers (page and chapter numbers: קסג, תתריח): letters from high to low value
  var GV = { 'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ך':20,'ל':30,'מ':40,'ם':40,'נ':50,'ן':50,'ס':60,'ע':70,'פ':80,'ף':80,'צ':90,'ץ':90,'ק':100,'ר':200,'ש':300,'ת':400 };
  function isNumber(w) {
    if (w.length > 6) return false;
    for (var i = 0; i < w.length; i++) { if (!GV[w[i]]) return false; if (i && GV[w[i]] > GV[w[i - 1]]) return false; if (i && GV[w[i]] === GV[w[i - 1]] && GV[w[i]] !== 400) return false; }
    return true;
  }
  function post(parts) {
    parts.forEach(function (p) { if (p.issue && !p.issue.suggest && isNumber(p.text)) p.issue = null; });
    // 1. Sentences with no Yiddish word at all (4+ words) are loshn koydesh: do not mark them.
    //    But not when many of the words are unknown (a third or more) or two or more words have Yiddish endings:
    //    that is Yiddish with mistakes, not loshn koydesh.
    var sent = [], skipped = 0;
    function flush() {
      var unknown = sent.filter(function (p) { return p.issue && !p.issue.suggest; }).length;
      var yend = sent.filter(function (p) { return YI_END.test(p.text); }).length;
      if (sent.length >= 4 && !sent.some(function (p) { return yiddishWord(p.text); }) && unknown * 3 < sent.length && yend < 2)
        sent.forEach(function (p) { if (p.issue) { p.issue = null; skipped++; } p.lk = true; });
      sent = [];
    }
    parts.forEach(function (p) { if (p.word) sent.push(p); else if (/[.:?!\n\u05C3]/.test(p.text)) flush(); });
    flush();
    // 2. Writing checks
    var out = [], prev = null, gap = '';
    parts.forEach(function (p) {
      if (!p.word) {
        var m = p.text.match(/^([ \t]+)([,.?!:;])/);
        if (m && prev) {
          out.push({ text: m[1] + m[2], issue: { kind: 'grammar', word: m[1] + m[2], fix: m[2], why: 'SPACE' } });
          if (p.text.length > m[0].length) out.push({ text: p.text.slice(m[0].length) });
        } else out.push(p);
        gap = p.text; return;
      }
      var w = p.text;
      if (!p.lk && prev && !prev.lk && /^[ \t]+$/.test(gap) && w === prev.text && w.length >= 2 && !REPEAT_OK[w] && w.indexOf("'") < 0) {
        var g = out.pop(); // the space before the repeated word goes with it
        out.push({ text: g.text + w, word: true, issue: { kind: 'grammar', word: w + ' ' + w, fix: '', why: 'REPEAT' } });
      } else if (!p.lk && w === 'ווער' && prev && PREP[prev.text] && /^[ \t]+$/.test(gap)) {
        p.issue = { kind: 'grammar', word: prev.text + ' ווער', fix: 'וועם', why: 'WEM' }; out.push(p);
      } else out.push(p);
      prev = p; gap = '';
    });
    return { parts: out, skipped: skipped };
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
        var pref = PREFER[w.replace(POINTS, '')];
        if (pref && (words[pref] || 0) >= 100) { parts.push({ text: raw, issue: { word: w, count: c, suggest: pref, suggestCount: words[pref] }, word: true }); last = m.index + raw.length; continue; }
        var best = null, bestC = 0;
        candidates(w).forEach(function (k) { var kc = words[k] || 0; if (kc > bestC) { best = k; bestC = kc; } });
        if (best && bestC > 10 && (bestC >= 5 * Math.max(c, 1) || (bestC >= 100 && c <= 50))) issue = { word: w, count: c, suggest: best, suggestCount: bestC };
        else if (c < 3 && !prefixed(w.replace(POINTS, ''), words)) {
          var plain = w.replace(POINTS, '');
          if (plain !== w && (words[plain] || 0) >= 3) issue = null; // vowel points on a known word: fine
          else issue = { word: w, count: c, suggestions: suggest(w, words) };
        }
      }
      parts.push({ text: raw, issue: issue, word: true });
      last = m.index + raw.length;
    }
    if (last < text.length) parts.push({ text: text.slice(last) });
    var r = post(parts);
    return { parts: r.parts, issues: r.parts.filter(function (p) { return p.issue; }).map(function (p) { return p.issue; }), skipped: r.skipped };
  }

  var api = { check: check, clean: clean, candidates: candidates, suggest: suggest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HeimishCheck = api;
})(this);
