// Heimish Yiddish spell checker: one-line loader for other websites.
//   <script src="https://checker.hoyfia.com/web/heimish.js"></script>
//   Heimish.ready.then(function () { var r = Heimish.check(text); });
// Loads the word list, the names list and the checker, then the words the community added or removed.
(function () {
  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/[^\/]*$/, '') : 'https://checker.hoyfia.com/web/';
  function load(src) {
    return new Promise(function (ok, bad) {
      var s = document.createElement('script');
      s.src = base + src;
      s.onload = ok;
      s.onerror = function () { bad(new Error('Heimish: could not load ' + base + src)); };
      document.head.appendChild(s);
    });
  }
  function list(url, fn) {
    return fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      t.split('\n').forEach(function (l) { if (l && l[0] !== '#') fn(l.split('\t')[0].trim()); });
    }).catch(function () {});
  }
  var ready = load('words.js')
    .then(function () { return load('names.js'); })
    .then(function () { return load('checker.js'); })
    .then(function () {
      var W = window.HEIMISH_WORDS;
      return list(base + '../data/community-words.tsv', function (w) { if (w && (!W[w] || W[w] < 3)) W[w] = 3; })
        .then(function () { return list(base + '../data/removed-words.tsv', function (w) { delete W[w]; }); });
    });
  window.Heimish = {
    ready: ready,
    check: function (text) { return window.HeimishCheck.check(text, window.HEIMISH_WORDS, window.HEIMISH_NAMES); },
    suggest: function (word) { return window.HeimishCheck.suggest(word, window.HEIMISH_WORDS); }
  };
})();
