# היימיש אידיש / Heimish Yiddish

א ווערטער ליסטע, כללים און א אויסלייג טשעקער פאר היימישן אידיש, ווי מען שרייבט עס היינט.

A word list, writing rules and a spell checker for heimish (chassidish) Yiddish, the way it is written today.

א מתנה פון [הופיע](https://hoyfia.com), בחנם פאר יעדן.

## וואס איז דא / What is here

- `skill/` - כללים פאר אויסלייג, ווערטער-וואל און גראמאטיק, פאר מענטשן און פאר AI (Claude Skill).
  Rules for spelling, word choice and grammar, for people and for AI assistants (Claude Skill format).
- `skill/references/wordlist.tsv` - ארום 52,000 ווערטער מיט ווי אפט זיי קומען פאר.
  About 52,000 words with how often each appears (100+ = 100 times or more).
- `web/` - א אויסלייג טשעקער אינעם בראוזער. אלעס בלייבט אויף אייער קאמפיוטער.
  A spell checker that runs in the browser. Nothing is sent anywhere.
- `scripts/check.js` - דער זעלבער טשעקער פאר Node: `node scripts/check.js file.txt`
- `data/` - ווערטער וואס דער ציבור האט צוגעלייגט אדער אויסגענומען.
  Words added or removed by the community.

## העלפט צו / Contribute

- **א ווארט פעלט?** עפנט א נייע Issue מיט "נייער ווארט". ווען 3 באזונדערע מענטשן פארשלאגן דעם זעלבן ווארט, ווערט ער אויטאמאטיש צוגעלייגט.
  Missing word? Open an Issue with the "New word" form. When 3 different people suggest the same word, it is added automatically.
- **א ווארט איז נישט ריכטיג?** עפנט "אומריכטיגער ווארט". 3 באזונדערע מעלדונגען נעמען אים ארויס.
  Wrong word? Use the "Wrong word" form. 3 different reports remove it.
- ביז 5 פארשלאגן א טאג פאר יעדן. אקאונטס אינגער פון 30 טעג ווערן נישט גערעכנט.
  Up to 5 suggestions per person per day. Accounts younger than 30 days are not counted.

- **פראגראמירער: א גאנצע ליסטע אויף איינמאל.** לייגט צו א פייל אין `submissions/` (איין ווארט אויף א שורה) און עפנט א Pull Request. די ליסטע ווערט אויטאמאטיש איבערגעקוקט, און אויב זי גייט דורך ווערן די ווערטער צוגעלייגט. זעט `submissions/README.md`.
  Developers: add a whole list at once. Add a file in `submissions/` (one word per line) and open a Pull Request. The list is checked automatically; if it passes, the words are added. See `submissions/README.md`.
- אויב מען מעלדט צופיל טעותים פון איין ליסטע, ווערט די גאנצע ליסטע אויסגענומען.
  If too many words from one list are reported as wrong, the whole list is removed.

## פאר פראגראמירער / For developers

- נעמט דעם טשעקער אריין אין אייער וועבסייט מיט איין שורה. בחנם, אן א שליסל. זעט דעם [פראגראמירער ווינקל](https://checker.hoyfia.com/web/api.html).
  Add the checker to your website with one script tag. Free, no key. See the [developer corner](https://checker.hoyfia.com/web/api.html).

## פאר AI / For AI

- אויפן טשעקער בלאט: "נעמט דעם Skill פאר Claude" (א zip פייל צום ארויפלייגן אין Claude), אדער "קאפי א בקשה פאר יעדן AI".
  On the checker page: download a Claude skill (zip to upload in Claude), or copy a prompt for any AI. See also [llms.txt](https://checker.hoyfia.com/llms.txt).

## פארבעסערונגען / Improvements

- **א געדאנק ווי צו פארבעסערן?** עפנט "[פארשלאג פאר א פארבעסערונג](https://github.com/wolf181/heimish-yiddish/issues/new?template=upgrade-idea.yml)".
  An idea to make it better? Open "Suggest an improvement".

## דער טשעקער / Limits of the checker

- א רויטער ווארט איז נישט געטראפן אין דער ליסטע. עס קען זיין א ריכטיגער זעלטענער ווארט אדער א נאמען.
  A red word is not in the list. It may still be a correct rare word or a name.
- ער כאפט נישט אלע גראמאטיק טעותים (למשל דער / די / דאס). ער כאפט: א ווארט צוויי מאל, ווער נאך מיט / פאר / צו, און א רווח פאר א פונקט.
  It catches only a few grammar mistakes: a repeated word, ווער after a preposition, and a space before punctuation.
- זאצן אין לשון קודש ווערן נישט אנגעצייכנט.
  Sentences in loshn koydesh (no Yiddish words) are not marked.

## לייסענס / License

- די ווערטער ליסטע און די כללים: CC BY-SA 4.0. מען מעג עס נוצן בחנם, אויך אין א באצאלטן פראדוקט, אבער א ליסטע וואס מען האט געטוישט מוז מען מיטטיילן אויף די זעלבע תנאים. זעט [LICENSE-DATA](LICENSE-DATA).
  Word list and rules: CC BY-SA 4.0. Free to use, also in paid products; changed versions of the list must be shared under the same license. See [LICENSE-DATA](LICENSE-DATA).
- דער קאוד: MIT. זעט [LICENSE](LICENSE).
  Code: MIT. See [LICENSE](LICENSE).
