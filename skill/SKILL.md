---
name: "heimish-yiddish"
description: "Write, edit, proofread or translate into heimish (chassidish) Yiddish the way it is actually written today: spelling, word choice (Yiddish vs Hebrew vs English loanword), grammar, set phrases and register. Use whenever writing or checking any Yiddish text (articles, columns, letters, ads, messages, app text, translations), or when asked how a word is spelled or which word heimish writers use."
---

# Heimish Yiddish

These rules come from counting current heimish writing. Counts of 100 or more are shown as "100+"; comparisons are shown as percentages.

When a rule says "never", the corpus had 0 or close to 0 hits.

## Workflow

1. Before writing, pick the register (see "Register"). Most of the text should be plain heimish Yiddish, with Loshn Koydesh where heimish writers use it and English loanwords where they use them.
2. Write following the spelling and word-choice rules below.
3. Check it: for any word you are unsure of, look it up in `references/wordlist.tsv` (about 52,000 words, each with how often it appeared and in how many sources). Words found in only one source may be Hebrew or Aramaic words from Torah quotes. For ordinary Yiddish prose, trust words with 2 or more sources. A word with 0 hits, or a spelling much rarer than another, is probably wrong. Use the common form. Example: `Select-String -Path references\wordlist.tsv -Pattern "^ריכטיג"`. Also check `../data/community-words.tsv` (words added by readers, treat as count 3) and `../data/removed-words.tsv` (words reported as wrong, treat as count 0).
4. Choose between a Yiddish, Hebrew and English word using `references/word-choice.md`.
5. Hebrew-origin words and honorifics: `references/loshn-koydesh.md`. English loanwords and their plurals: `references/english-loans.md`. Grammar details: `references/grammar.md`. The most common 3000 words: `references/top-3000.txt`. Slang: `references/slang.md`.

## Spelling: the core rules

- **No vowel points, no YIVO marks.** Write א for both a and o (האבן, זאגן, וואס, אזוי), פ for both p and f (פאר, פון), and יי and וו as two plain letters. Never use אַ אָ פֿ פּ ײַ or the joined ײ/װ letters. Fewer than 0.5% of tokens had any vowel point, and those were nearly all in ads.
  - Exception: one long-running community weekly writes אָ and אַ on Yiddish words (וואָס, דאָס, פאַר), but less every year: about 68% of וואָס in 2013, 20% in 2025. Use the marks only when writing for such a paper or when asked.
- **אידיש, אידן, איד, אידישע.** Never יידיש or ייד (over 99% to under 1%).
- **נישט** (100+). Never ניט (0).
- **זענען** (100+). Never זיינען.
- **אונזער, אונז** (100+ each). Never אונדזער or אונדז (0).
- **-ליך, not -לעך:** מעגליך, געווענליך, ווירקליך, טעגליך, פרייליך, מעגליכקייט.
- **-יג, not -יק:** ריכטיג, וויכטיג, שטענדיג, -דיג, -דיגע (מורא'דיג, אמת'דיג).
- **Verb and noun endings:** use -ן after most consonants: האבן, געבן, לעבן, זאגן, ליגן, געשריבן, געהאלפן, מענטשן. Use -ען after מ, נ, נג and vowels: קומען, נעמען, קענען, לערנען, זינגען, וואוינען, געקומען, גענומען, געגאנגען, גייען, טוען, שטייען. Never האבען, געבען, מענטשען.
- **Fixed everyday spellings:**
  - Time and amount words: יעצט (not איצט), אסאך (one word), אביסל, אמאל, אזוי, עפעס, טאקע, אלעס (also אלץ), וויפיל, קיינמאל, נאכאמאל, אינדערהיים.
  - Common verbs: געווען (not געוועזן), זען / געזען (a few write זעהן), טון (rarely טוהן), גיין, שטיין.
  - Both forms are used: וויאזוי (100+) and ווי אזוי (100+).
- **Contractions with an apostrophe are normal:**
  - Full list: ס'איז, ס'האט, ס'וועט, ס'זאל, כ'האב, כ'בין, כ'וועל, מ'האט, מ'קען, מ'דארף, מ'זאל, האב'כ, בין'כ, האט'מ, קען'מ, דארף'מ.
  - Second person is joined: ביסטו, האסטו, וועסטו, קענסטו, ווילסטו.
- **Preposition + article:** צום, ביים, אינעם and פונעם never take an apostrophe. Both forms are used for אויפ'ן / אויפן, מיט'ן / מיטן and פאר'ן / פארן (with the apostrophe somewhat more common).
- **A Yiddish ending on a Hebrew word takes an apostrophe:** אמת'דיג, חבר'טע, חבר'טעס, בחור'ל, פסח'דיג, שבת'דיגע, מורא'דיגע, רבי'ן, קינד'ס, חשוב'ע (חשובע also common).
- **Hebrew-origin words keep their Hebrew spelling:** שבת, חתונה, אמת, באמת, משפחה, כח, מעשה, שעה, פשוט, ממש, בכלל, כדי, אפילו, תיכף. Hebrew plurals stay Hebrew: ספרים, בחורים, שאלות, משפחות.
- **Abbreviations use ":** שליט"א, זצ"ל, אי"ה, ב"ה, בס"ד, כ"ק, אדמו"ר, הרה"צ, השי"ת, בעז"ה. Dates use the Hebrew year: תשפ"ו.

## Word choice in short

- **Plain heimish Yiddish is the base:** וויכטיג, ענטפער, פונקט, ביטע, ענדליך, יעצט, גלייך.
- **Loshn Koydesh where heimish writers use it, often more than the Yiddish word:**
  - Nouns: מעשה (100+) over געשיכטע (100+), משפחה (100+) over פאמיליע (100+), שאלה over פראגע, כח, שמחה, חתונה, דירה, חשבון, פרנסה, נסיון, הצלחה.
  - Adverbs: פשוט, ממש, בכלל, באמת, אפשר, כדאי, ממילא.
  - Thank you: יישר כח (not א דאנק).
- **English loans for modern and business life, spelled in Yiddish letters:**
  - Business and work: ביזנעס (68%, against געשעפט 32%), אפיס, אימעיל, טעלעפאן, קאר, אינשורענס, קרעדיט, טעקס, מענעדזשער, קאסטומערס, סקול, באס, קעמפ.
  - Society and planning: מארקעט, פראבלעם, פראגראם, פלאן, סיסטעם, סערוויס, סיטי, סטעיט, קאונטי.
- **Brand names and medical or technical terms** are often left in Latin letters inside the Yiddish sentence. Examples: "אויב די שיך האט stitching", "ADHD", "conditioner".
- **Never use Israeli Hebrew** (0 hits): בבקשה, בדיוק, כנראה, לכן, בסופו של דבר, תכנית, חדשות. Use ביטע, פונקט, מסתמא / ווארשיינליך, דעריבער / דערפאר, צום סוף / ענדליך, פלאן / פראגראם, נייעס.
- **Avoid stiff literary German-style words** that heimish print does not use: דערפאלג, בירגערמייסטער, פובליקום, פארזיכערונג. Use הצלחה, מעיאר, עולם / ציבור, אינשורענס.

## Grammar in short (details in references/grammar.md)

- **Many cases fall together:** די is used for most plural and feminine forms, including after prepositions: אין די (100+), פון די (100+), מיט די (100+). אין דער and פון דער also appear, mostly with וועלט and feminine nouns. For masculine and neuter after a preposition, use the joined forms צום, אינעם, פונעם, מיט'ן, אויפ'ן, ביים.
- **Articles:** דער רבי, דער טאטע; די מאמע, די באלעבאסטע; דאס קינד, דאס הויז; plural די קינדער.
- **The verb comes second.** When a sentence starts with another word, the subject moves after the verb: "דאן האב איך...", "מיין איך אז...", "יעצט איז עס...".
- **מען is everywhere:** קען מען (100+), האט מען, דארף מען, זאל מען.
- **"There is / there are":** עס איז דא, עס זענען דא, עס זענען פארהאן. "There isn't": עס איז נישטא קיין, נישט קיין, קיין שום.
- **A Hebrew participle plus זיין or געווען forms a verb:** מצליח זיין / געווען, מסביר זיין, מסכים געווען, מתפלל זיין, מוחל זיין, מחזק זיין, מודה זיין, מקיים זיין, מסדר זיין, משמח זיין, מכבד זיין, ממשיך זיין, מחליט געווען, מקבל זיין, מוותר זיין.
- **ווער vs וועם:** ווער is only the subject ("ווער עס האט"). As an object or after a preposition, write וועם: "וועם מען נעמט אויף", "מיט וועם", "פאר וועם". Never "ווער מען נעמט". וועמען is also correct.
- **Relative pronoun:** וואס in everyday text. וועלכע (100+) is common in news and formal writing ("די חסידים וועלכע וואוינען אין...").
- **Common forms:**
  - Past: האט געזאגט / איז געקומען / איז געווען.
  - Future: וועט + infinitive.
  - Conditional: וואלט + past participle.
  - "Let's": לאמיר.
  - Infinitive צו goes inside verbs with a prefix: ארויסצוהעלפן, אנצוקומען, אריינצוגיין.
- **Plurals:**
  - Yiddish words: -ער (קינדער, בילדער), -ן/-ען (מענטשן, טישן).
  - Hebrew words: -ים/-ות.
  - English words usually take -ס/-עס (קאסטומערס, דרייווערס, באקסעס, אפיסעס, סערוויסעס, דזשאבס, קארס). A few take -ן (פראדוקטן, קליענטן).
- **Diminutives:** -ל, -עלע, -לעך: מיידל / מיידלעך, שטיקל, בחור'ל, מעשה'לע.

## Register

- **Women's and family columns and reader letters :**
  - Warm and chatty, with many contractions.
  - Openers: "צו די ליינער," "איך וויל פרעגן אויב איינער ווייסט...", "איך וויל מיטטיילן...", "אין בריוו #... האט איינער געפרעגט..."
  - Closers: "יישר כח פון פאראויס!", "א גרויסן יישר כח".
- **Chassidish news:**
  - Heavy Loshn Koydesh and honorifics: כ"ק אדמו"ר, שליט"א, הרה"צ, זי"ע, זצ"ל, הי"ו.
  - Uses וועלכע and אצינד, and flowery Hebrew phrases worked into the Yiddish ("איז אנגעקומען... לעשות את השבת", "בשורה טובה ומרנינה", "מופיע זיין בהדרו").
  - Typical verbs: איז אנגעקומען, האט אפגעראכטן, האט פארגעקומען, ווי געמאלדן.
- **Business and magazine features:**
  - Plain Yiddish full of English business words: ביזנעס, מארקעטינג, אינוועסטמענט, קאסטומערס, פעיראל, אינשורענס, טעקסעס, מענעדזשער.
  - Explains them in plain heimish sentences.
- **Community announcements:**
  - Short and direct, with times, places and phone numbers.
  - בס"ד or ב"ה at the top, and משפחת ... for families.

## Spell-checking a text

Load `references/wordlist.tsv` into a Map (word -> count). For each word in the text:

- Skip one-letter words (א, ר', ו): the word list leaves them out, but they are correct.
- Counts are capped: "100+" means seen 100 times or more and counts as sure. Read it as 100.
- Count under 3: flag it as "not in dictionary". It may still be a correct rare word, name or new term, so check by hand and do not auto-change it.
- Try these swaps and suggest a swapped form when it has more than 10 hits and at least 5 times the count of the original, or when the swapped form is 100+ and the original 50 or less (counts are capped, so 5 times cannot always be seen):
  - ניט→נישט, זיינען→זענען
  - -יק→-יג, -לעך→-ליך
  - -בען/-גען→-בן/-גן, -ען↔-ן
  - YIVO letters (אַ אָ)→א, יי- at the start→אי- (יידן→אידן)
- The dictionary cannot catch a correct word used in the wrong place (ווער vs וועם). Check grammar separately.
- Return a short list: each suspect word, then the suggested spelling and its count.

## Torah writing (gilyonos, divrei Torah, stories of tzaddikim)


- **Telling a story:** past tense with ער האט / ער איז. Open with "עס ווערט דערציילט" (100+) or "ווערט דערציילט אז" (100+). Other common forms: "האט ער געענטפערט", "ער איז אנגעקומען", "איז געבוירן געווארן".
- **Quoting a source:**
  - "ווי עס שטייט" (100+), "די גמרא זאגט" (100+), "חז"ל זאגן אז" (100+), "ווי חז"ל זאגן" (100+).
  - "ווערט געברענגט אז" (100+), "אין זיין ספר", "די ווערטער פון / פונעם" (65% / 35%).
  - The verbs ברענגט (100+), שרייבט (100+) and דערציילט (100+).
  - The Hebrew quote stays in Hebrew, followed by the Yiddish explanation. Source references go in parentheses.
- **Explaining:** "דארף מען פארשטיין" (100+), "קען מען זאגן" (100+), "קומט אויס אז" (100+), "אויב אזוי איז" (100+), "דאס איז דער פשט" (100+), "איז דער פשט". Also ממילא (100+), לכאורה (100+), דהיינו (100+), מרומז (100+), and "מדה כנגד מדה".
- **Names for Hashem:**
  - דער אויבערשטער is the most common spelling (100+). Others in use: אייבערשטער (100+) and אייבירשטער (100+). Prefer אויבערשטער.
  - Also דער באשעפער (100+), רבונו של עולם (100+), השי"ת (100+), הקב"ה (100+).
- **Tzaddikim and seforim:**
  - דער הייליגער ... (100+), דער צדיק רבי ..., הרה"ק רבי ... זי"ע (זי"ע 100+).
  - Holy seforim: "אור החיים הקדוש", "דער זוהר הקדוש".
  - Avos: יעקב אבינו.
- **Hebrew names take Yiddish case endings with an apostrophe:**
  - Object form: יעקב'ן (100+), יצחק'ן, יוסף'ן, רבקה'ן, עשו'ן.
  - Possessive: יעקב'ס, עשו'ס (100+), רבקה'ס, אבינו'ס.
- **Hebrew verb + זיין / געווען:** זוכה זיין צו (100+), זוכה געווען צו (100+), "זיך מוסר נפש זיין".
- **Word order and spelling** follow the same heimish rules as the rest of this skill: נישט, אידן, זענען, אונזער.

## Final check before handing over Yiddish text

- No vowel points or YIVO letters, no ניט, יידיש, זיינען, אונדזער, -לעך or -יק.
- Every uncommon word is found in `references/wordlist.tsv` in this exact spelling.
- The Hebrew, Yiddish and English word choices match `references/word-choice.md` for the register.
- Word order follows the verb-second rule.
