// Open a Word file, then write the fixed text back into the same file (formatting kept).
var DocxFile = (function () {
  var CRC = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function dec(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }
  function enc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function entries(u8) {
    var v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), e = -1;
    for (var i = u8.length - 22; i >= 0; i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('zip');
    var n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true), out = [];
    for (var k = 0; k < n; k++) {
      var nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true);
      var start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true);
      out.push({ flags: v.getUint16(p + 8, true), method: v.getUint16(p + 10, true), time: v.getUint16(p + 12, true), date: v.getUint16(p + 14, true), crc: v.getUint32(p + 16, true),
        usize: v.getUint32(p + 24, true), iattr: v.getUint16(p + 36, true), eattr: v.getUint32(p + 38, true),
        nameBytes: u8.slice(p + 46, p + 46 + nl), name: new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)), data: u8.subarray(start, start + v.getUint32(p + 20, true)) });
      p += 46 + nl + xl + cl;
    }
    return out;
  }
  function open(buf) {
    var ent = entries(new Uint8Array(buf)), doc = ent.filter(function (x) { return x.name === 'word/document.xml'; })[0];
    if (!doc) throw new Error('no document');
    var s = doc.method === 0 ? new Response(doc.data) : new Response(new Blob([doc.data]).stream().pipeThrough(new DecompressionStream('deflate-raw')));
    return s.text().then(function (xml) {
      var re = /(<w:t(?:\s[^>]*)?>)([^<]*)<\/w:t>|<w:tab\/>|<w:br\b[^>]*\/>|<\/w:p>/g, m, text = '', segs = [];
      while ((m = re.exec(xml))) {
        if (m[1] !== undefined) { var d = dec(m[2]); segs.push({ ms: m.index, me: m.index + m[0].length, open: m[1], ts: text.length, s: d }); text += d; }
        else text += (m[0] === '<w:tab/>' ? '\t' : '\n');
      }
      return { entries: ent, doc: doc, xml: xml, segs: segs, text: text };
    });
  }
  function tokens(t) { var re = /\s+|[^\s]+/g, m, a = []; while ((m = re.exec(t))) a.push({ t: m[0], s: m.index, e: m.index + m[0].length }); return a; }
  function diff(A, B) { // word-level changes from the original text A to the new text B
    var i = 0, j = 0, ch = [], changed = 0;
    function anchor(x, y) { if (x >= A.length || y >= B.length) return x >= A.length && y >= B.length; if (A[x].t !== B[y].t) return false; return x + 1 >= A.length || y + 1 >= B.length || A[x + 1].t === B[y + 1].t; }
    while (i < A.length || j < B.length) {
      if (i < A.length && j < B.length && A[i].t === B[j].t) { i++; j++; continue; }
      var a = -1, b = -1;
      for (var d = 1; d <= 60 && a < 0; d++) for (var x = 0; x <= d; x++) { var y = d - x; if (i + x <= A.length && j + y <= B.length && anchor(i + x, j + y)) { a = x; b = y; break; } }
      if (a < 0) { a = A.length - i; b = B.length - j; }
      var start = i < A.length ? A[i].s : (A.length ? A[A.length - 1].e : 0), end = a ? A[i + a - 1].e : start;
      ch.push({ start: start, end: end, ins: B.slice(j, j + b).map(function (o) { return o.t; }).join('') });
      changed += Math.max(a, b); i += a; j += b;
    }
    return { changes: ch, changed: changed };
  }
  function save(d, newText) {
    var A = tokens(d.text), r = diff(A, tokens(newText));
    if (r.changed > Math.max(20, A.length * 0.3)) return { tooMuch: true };
    var segs = d.segs.map(function (s) { return { ms: s.ms, me: s.me, open: s.open, ts: s.ts, len: s.s.length, s: s.s, ed: [] }; });
    var applied = 0, skipped = 0;
    r.changes.forEach(function (c) {
      var ins = c.ins.replace(/\n/g, ' '), hit = segs.filter(function (s) { return s.ts < c.end && s.ts + s.len > c.start; });
      if (!hit.length) hit = segs.filter(function (s) { return s.ts <= c.start && c.start <= s.ts + s.len; }).slice(-1);
      if (!hit.length) { skipped++; return; }
      hit.forEach(function (s, k) { s.ed.push({ from: Math.max(c.start, s.ts) - s.ts, to: Math.min(c.end, s.ts + s.len) - s.ts, ins: k ? '' : ins }); });
      applied++;
    });
    var xml = d.xml, out = '', pos = 0;
    segs.forEach(function (s) {
      if (!s.ed.length) return;
      var t = s.s;
      s.ed.sort(function (p, q) { return q.from - p.from; }).forEach(function (e) { t = t.slice(0, e.from) + e.ins + t.slice(Math.max(e.to, e.from)); });
      var open = /^\s|\s$/.test(t) && !/xml:space/.test(s.open) ? '<w:t xml:space="preserve">' : s.open;
      out += xml.slice(pos, s.ms) + open + enc(t) + '</w:t>'; pos = s.me;
    });
    out += xml.slice(pos);
    return { bytes: zip(d.entries, d.doc, new TextEncoder().encode(out)), applied: applied, skipped: skipped };
  }
  function zip(ent, doc, docBytes) { // the changed document.xml is stored, all other parts are copied as they were
    var parts = [], central = [], off = 0;
    function h(n) { return new DataView(new ArrayBuffer(n)); }
    ent.forEach(function (e) {
      var isDoc = e === doc, data = isDoc ? docBytes : e.data, method = isDoc ? 0 : e.method, crc = isDoc ? crc32(docBytes) : e.crc, usize = isDoc ? docBytes.length : e.usize, flags = e.flags & ~8;
      var L = h(30); L.setUint32(0, 0x04034b50, true); L.setUint16(4, 20, true); L.setUint16(6, flags, true); L.setUint16(8, method, true); L.setUint16(10, e.time, true); L.setUint16(12, e.date, true);
      L.setUint32(14, crc, true); L.setUint32(18, data.length, true); L.setUint32(22, usize, true); L.setUint16(26, e.nameBytes.length, true);
      parts.push(new Uint8Array(L.buffer), e.nameBytes, data);
      var C = h(46); C.setUint32(0, 0x02014b50, true); C.setUint16(4, 20, true); C.setUint16(6, 20, true); C.setUint16(8, flags, true); C.setUint16(10, method, true); C.setUint16(12, e.time, true); C.setUint16(14, e.date, true);
      C.setUint32(16, crc, true); C.setUint32(20, data.length, true); C.setUint32(24, usize, true); C.setUint16(28, e.nameBytes.length, true); C.setUint16(36, e.iattr, true); C.setUint32(38, e.eattr, true); C.setUint32(42, off, true);
      central.push(new Uint8Array(C.buffer), e.nameBytes);
      off += 30 + e.nameBytes.length + data.length;
    });
    var csize = central.reduce(function (a, b) { return a + b.length; }, 0);
    var E = h(22); E.setUint32(0, 0x06054b50, true); E.setUint16(8, ent.length, true); E.setUint16(10, ent.length, true); E.setUint32(12, csize, true); E.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(E.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  return { open: open, save: save, diff: diff };
})();
