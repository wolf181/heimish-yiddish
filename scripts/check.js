#!/usr/bin/env node
// Usage: node scripts/check.js file.txt   (or pipe text in)
// Prints each suspect word with a suggestion when there is one.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const { check } = require(path.join(root, 'web', 'checker.js'));

function readList(p) {
  if (!fs.existsSync(p)) return [];
  return fs.readFileSync(p, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('\t'));
}
const words = {};
for (const [w, c] of readList(path.join(root, 'skill', 'references', 'wordlist.tsv'))) words[w] = c === '100+' ? 100 : Number(c);
for (const [w] of readList(path.join(root, 'data', 'community-words.tsv'))) words[w] = Math.max(words[w] || 0, 3);
for (const [w] of readList(path.join(root, 'data', 'removed-words.tsv'))) delete words[w];

const text = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8') : fs.readFileSync(0, 'utf8');
const { issues } = check(text, words);
if (!issues.length) { console.log('OK'); process.exit(0); }
for (const i of issues) console.log(i.suggest ? i.word + '\t-> ' + i.suggest : i.word + '\t(not found)');
process.exit(1);
