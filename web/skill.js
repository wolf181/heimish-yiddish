// Builds the Claude skill (heimish-yiddish.zip) from the live files, and the prompt for other AI tools.
var HeimishSkill = (function () {
  var REFS = ["word-choice.md","grammar.md","loshn-koydesh.md","english-loans.md","slang.md","top-3000.txt","wordlist.tsv","names.tsv"];
  var PROMPT = "Make yourself a skill (or saved instructions) for writing and checking heimish (chassidish) Yiddish, from these free files:\n- Rules, read first: https://checker.hoyfia.com/skill/SKILL.md\n- https://checker.hoyfia.com/skill/references/word-choice.md\n- https://checker.hoyfia.com/skill/references/grammar.md\n- https://checker.hoyfia.com/skill/references/loshn-koydesh.md\n- https://checker.hoyfia.com/skill/references/english-loans.md\n- https://checker.hoyfia.com/skill/references/slang.md\n- https://checker.hoyfia.com/skill/references/top-3000.txt\n- https://checker.hoyfia.com/skill/references/wordlist.tsv\n- https://checker.hoyfia.com/skill/references/names.tsv\n- Words added by readers (count as 3): https://checker.hoyfia.com/data/community-words.tsv\n- Words reported as wrong (count as 0): https://checker.hoyfia.com/data/removed-words.tsv\nFollow SKILL.md whenever I write, translate or check Yiddish. When unsure of a spelling, look the word up in wordlist.tsv.";
  var CHECK = [
    "#!/usr/bin/env node",
    "// Usage: node scripts/check.js file.txt   Prints each suspect word with a suggestion.",
    "const fs = require('fs'), path = require('path');",
    "const root = path.join(__dirname, '..');",
    "const H = require(path.join(__dirname, 'checker.js'));",
    "const rows = p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\\n').filter(l => l && l[0] !== '#').map(l => l.split('\\t')) : [];",
    "const words = {};",
    "for (const [w, c] of rows(path.join(root, 'references', 'wordlist.tsv'))) words[w] = c === '100+' ? 100 : Number(c);",
    "for (const [w] of rows(path.join(root, 'data', 'community-words.tsv'))) words[w] = Math.max(words[w] || 0, 3);",
    "for (const [w] of rows(path.join(root, 'data', 'removed-words.tsv'))) delete words[w];",
    "const names = {}; for (const [w] of rows(path.join(root, 'references', 'names.tsv'))) names[w] = 1;",
    "const text = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8') : fs.readFileSync(0, 'utf8');",
    "const r = H.check(text, words, names);",
    "if (!r.issues.length) { console.log('OK'); process.exit(0); }",
    "for (const i of r.issues) console.log(i.word + '\\t' + (i.kind ? '-> ' + JSON.stringify(i.fix) + ' (' + i.why + ')' : i.suggest ? '-> ' + i.suggest : (i.suggestions || []).length ? '? ' + i.suggestions.join(' / ') : '(not found)'));",
    "process.exit(1);"
  ].join('\n') + '\n';
  var EXTRA = '\n\n## Spell check script\n\nTo check a whole text, save it to a file and run `node scripts/check.js file.txt`. It prints each suspect word: `->` a more common spelling, `?` possible fixes for a word not in the list, `(not found)` no suggestion. A word not found may still be a correct rare word or a name; decide by context.\n\nOnline checker: https://checker.hoyfia.com\n';
  var CRC = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) { // files: [{name, bytes}], stored without compression
    var parts = [], central = [], off = 0, d = new Date();
    var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var name = new TextEncoder().encode(f.name), crc = crc32(f.bytes), L = new DataView(new ArrayBuffer(30)), C = new DataView(new ArrayBuffer(46));
      L.setUint32(0, 0x04034b50, true); L.setUint16(4, 20, true); L.setUint16(6, 0x800, true); L.setUint16(10, time, true); L.setUint16(12, date, true);
      L.setUint32(14, crc, true); L.setUint32(18, f.bytes.length, true); L.setUint32(22, f.bytes.length, true); L.setUint16(26, name.length, true);
      C.setUint32(0, 0x02014b50, true); C.setUint16(4, 20, true); C.setUint16(6, 20, true); C.setUint16(8, 0x800, true); C.setUint16(12, time, true); C.setUint16(14, date, true);
      C.setUint32(16, crc, true); C.setUint32(20, f.bytes.length, true); C.setUint32(24, f.bytes.length, true); C.setUint16(28, name.length, true); C.setUint32(42, off, true);
      parts.push(new Uint8Array(L.buffer), name, f.bytes); central.push(new Uint8Array(C.buffer), name);
      off += 30 + name.length + f.bytes.length;
    });
    var size = central.reduce(function (a, b) { return a + b.length; }, 0), E = new DataView(new ArrayBuffer(22));
    E.setUint32(0, 0x06054b50, true); E.setUint16(8, files.length, true); E.setUint16(10, files.length, true); E.setUint32(12, size, true); E.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(E.buffer)]), { type: 'application/zip' });
  }
  function get(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.text(); }); }
  function build(base) { // base: the site root, e.g. '../'
    var enc = function (s) { return new TextEncoder().encode(s); }, D = 'heimish-yiddish/';
    var jobs = [get(base + 'skill/SKILL.md').then(function (t) { return { name: D + 'SKILL.md', bytes: enc(t.replace(/\.\.\/data\//g, 'data/') + EXTRA) }; })];
    REFS.forEach(function (r) { jobs.push(get(base + 'skill/references/' + r).then(function (t) { return { name: D + 'references/' + r, bytes: enc(t) }; })); });
    ['community-words.tsv', 'removed-words.tsv'].forEach(function (r) { jobs.push(get(base + 'data/' + r).then(function (t) { return { name: D + 'data/' + r, bytes: enc(t) }; })); });
    jobs.push(get(base + 'web/checker.js').then(function (t) { return { name: D + 'scripts/checker.js', bytes: enc(t) }; }));
    jobs.push(Promise.resolve({ name: D + 'scripts/check.js', bytes: enc(CHECK) }));
    return Promise.all(jobs).then(zip);
  }
  return { build: build, prompt: PROMPT };
})();
