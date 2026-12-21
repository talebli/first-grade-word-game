/**
 * بانک جامع نشانه‌ها و کلمات کتاب فارسی اول دبستان
 * منطبق بر سرفصل رسمی آموزش و پرورش (۲۲ درس کامل: نشانه‌های ۱ و نشانه‌های ۲)
 * شامل تمام ۳۲ حرف الفبای فارسی + ۶ مصوت + نشانه‌های استثنا (وِ استثنا، خوا) و تشدید
 */

const LESSONS_CONFIG = [
  // بخش دوم: آموزش نشانه‌ها (۱) — درس ۱ تا ۱۵ (مطابق فهرست C103 چاپ ۱۴۰۵)
  { id: 1, title: "درس ۱: آ ا - بـ ب", desc: "آب، باران", letters: ["آ", "ب"], group: 1 },
  { id: 2, title: "درس ۲: اَ ـَ - د", desc: "اَبر، باد", letters: ["اَ", "د"], group: 1 },
  { id: 3, title: "درس ۳: مـ م - سـ س", desc: "مَدرِسه، کِلاس", letters: ["م", "س"], group: 1 },
  { id: 4, title: "درس ۴: او و - تـ ت", desc: "توت، تاب", letters: ["او", "ت"], group: 1 },
  { id: 5, title: "درس ۵: ر - نـ ن", desc: "مادَر، نان", letters: ["ر", "ن"], group: 1 },
  { id: 6, title: "درس ۶: ایـ یـ ی ای - ز", desc: "ایران، سَرباز", letters: ["ای", "ز"], group: 1 },
  { id: 7, title: "درس ۷: اِ ـِ ـه (ـه) ه - شـ ش", desc: "اِستَخر، گوشِ شِنَوا", letters: ["اِ", "ش"], group: 1 },
  { id: 8, title: "درس ۸: یـ ی - اُ ـُ", desc: "دَریا، اُردَک", letters: ["ی", "اُ"], group: 1 },
  { id: 9, title: "درس ۹: کـ ک - و", desc: "لَک‌لَک، وَرزِش", letters: ["ک", "و"], group: 1 },
  { id: 10, title: "درس ۱۰: پـ پ - گـ گ", desc: "پَرواز، جَنگَل", letters: ["پ", "گ"], group: 1 },
  { id: 11, title: "درس ۱۱: فـ ف - خـ خ", desc: "روزِ بَرفی، دِرَخت", letters: ["ف", "خ"], group: 1 },
  { id: 12, title: "درس ۱۲: قـ ق - لـ ل", desc: "هَمکاری، گُل", letters: ["ق", "ل"], group: 1 },
  { id: 13, title: "درس ۱۳: جـ ج - و ⟵ ـُ (اُ استثنا)", desc: "نارِنج و بِرِنج، خُروسِ خوش‌آواز", letters: ["ج", "وُ"], group: 1 },
  { id: 14, title: "درس ۱۴: هـ ـهـ ـه ه - چـ چ", desc: "مَهتاب، چِشمه و چَراگاه", letters: ["ه", "چ"], group: 1 },
  { id: 15, title: "درس ۱۵: ژ - خوا", desc: "ژاله و مَنیژه، کِتاب‌خوانی", letters: ["ژ", "خوا"], group: 1 },

  // بخش سوم: آموزش نشانه‌ها (۲) — درس ۱۶ تا ۲۲ (مطابق فهرست C103 چاپ ۱۴۰۵)
  { id: 16, title: "درس ۱۶: تشدید (ـّ)", desc: "در بازار", letters: ["ّ"], group: 2 },
  { id: 17, title: "درس ۱۷: صـ ص - ذ", desc: "صدایِ موج، سفرِ دلپذیر", letters: ["ص", "ذ"], group: 2 },
  { id: 18, title: "درس ۱۸: عـ ـعـ ـع ع - ثـ ث", desc: "علی و معصومه، مثلِ خورشید", letters: ["ع", "ث"], group: 2 },
  { id: 19, title: "درس ۱۹: حـ ح", desc: "حَلَزون", letters: ["ح"], group: 2 },
  { id: 20, title: "درس ۲۰: ضـ ض - ط", desc: "رضا، خاطرات انقلاب", letters: ["ض", "ط"], group: 2 },
  { id: 21, title: "درس ۲۱: غـ ـغـ ـغ غ", desc: "لاک‌پشت و مرغابی‌ها", letters: ["غ"], group: 2 },
  { id: 22, title: "درس ۲۲: ظ", desc: "پیامبر مهربان", letters: ["ظ"], group: 2 }
];

const ALL_LETTERS = [
  // --- بخش نشانه‌های ۱ (درس ۱ تا ۱۵) ---
  { id: "آ", display: "آ ا", name: "آ اول / ا غیر اول (درس ۱)", lesson: 1, group: 1, isVowel: true, tileChars: ["آ", "ا"] },
  { id: "ب", display: "بـ ب", name: "بـ غیرآخر / ب آخر (درس ۱)", lesson: 1, group: 1, tileChars: ["ب"] },

  { id: "اَ", display: "اَ ـَ", name: "اَ اول / ـَ غیر اول (درس ۲)", lesson: 2, group: 1, isVowel: true, tileChars: ["ا"] },
  { id: "د", display: "د", name: "د (درس ۲)", lesson: 2, group: 1, tileChars: ["د"] },

  { id: "م", display: "مـ م", name: "مـ غیرآخر / م آخر (درس ۳)", lesson: 3, group: 1, tileChars: ["م"] },
  { id: "س", display: "سـ س", name: "سـ غیرآخر / س آخر (درس ۳)", lesson: 3, group: 1, tileChars: ["س"] },

  { id: "او", display: "او و", name: "او اول / و غیر اول (درس ۴)", lesson: 4, group: 1, isVowel: true, tileChars: ["او", "و"] },
  { id: "ت", display: "تـ ت", name: "تـ غیرآخر / ت آخر (درس ۴)", lesson: 4, group: 1, tileChars: ["ت"] },

  { id: "ر", display: "ر", name: "ر (درس ۵)", lesson: 5, group: 1, tileChars: ["ر"] },
  { id: "ن", display: "نـ ن", name: "نـ غیرآخر / ن آخر (درس ۵)", lesson: 5, group: 1, tileChars: ["ن"] },

  { id: "ای", display: "ایـ یـ ی ای", name: "صدای کشیده ای (درس ۶)", lesson: 6, group: 1, isVowel: true, tileChars: ["ای", "ی"] },
  { id: "ز", display: "ز", name: "ز (درس ۶)", lesson: 6, group: 1, tileChars: ["ز"] },

  { id: "اِ", display: "اِ ـِ ـه ه", name: "صدای کوتاه اِ / ـه ه آخر (درس ۷)", lesson: 7, group: 1, isVowel: true, tileChars: ["ا", "ه"] },
  { id: "ش", display: "شـ ش", name: "شـ غیرآخر / ش آخر (درس ۷)", lesson: 7, group: 1, tileChars: ["ش"] },

  { id: "ی", display: "یـ ی", name: "ی صامت / میانجی مانند دریا و یخ (درس ۸)", lesson: 8, group: 1, tileChars: ["ی"] },
  { id: "اُ", display: "اُ ـُ", name: "صدای کوتاه اُ (درس ۸)", lesson: 8, group: 1, isVowel: true, tileChars: ["ا"] },

  { id: "ک", display: "کـ ک", name: "کـ غیرآخر / ک آخر (درس ۹)", lesson: 9, group: 1, tileChars: ["ک"] },
  { id: "و", display: "و (صامت)", name: "و صامت مانند ورزش و گاو (درس ۹)", lesson: 9, group: 1, tileChars: ["و"] },

  { id: "پ", display: "پـ پ", name: "پـ غیرآخر / پ آخر (درس ۱۰)", lesson: 10, group: 1, tileChars: ["پ"] },
  { id: "گ", display: "گـ گ", name: "گـ غیرآخر / گ آخر (درس ۱۰)", lesson: 10, group: 1, tileChars: ["گ"] },

  { id: "ف", display: "فـ ف", name: "فـ غیرآخر / ف آخر (درس ۱۱)", lesson: 11, group: 1, tileChars: ["ف"] },
  { id: "خ", display: "خـ خ", name: "خـ غیرآخر / خ آخر (درس ۱۱)", lesson: 11, group: 1, tileChars: ["خ"] },

  { id: "ق", display: "قـ ق", name: "قـ غیرآخر / ق آخر (درس ۱۲)", lesson: 12, group: 1, tileChars: ["ق"] },
  { id: "ل", display: "لـ ل", name: "لـ غیرآخر / ل آخر (درس ۱۲)", lesson: 12, group: 1, tileChars: ["ل"] },

  { id: "ج", display: "جـ ج", name: "جـ غیرآخر / ج آخر (درس ۱۳)", lesson: 13, group: 1, tileChars: ["ج"] },
  { id: "وُ", display: "و ⟵ ـُ", name: "اُ استثنا مانند خورشید، دو و نوک (درس ۱۳)", lesson: 13, group: 1, isVowel: true, tileChars: ["و"] },

  { id: "ه", display: "هـ ـهـ ـه ه", name: "ه چهارشکلی صامت (درس ۱۴)", lesson: 14, group: 1, tileChars: ["ه"] },
  { id: "چ", display: "چـ چ", name: "چـ غیرآخر / چ آخر (درس ۱۴)", lesson: 14, group: 1, tileChars: ["چ"] },

  { id: "ژ", display: "ژ", name: "ژ (درس ۱۵)", lesson: 15, group: 1, tileChars: ["ژ"] },
  { id: "خوا", display: "خوا (استثنا)", name: "خوا استثنا مانند خواهر و خواب (درس ۱۵)", lesson: 15, group: 1, isVowel: true, tileChars: ["خ", "و", "ا"] },

  // --- بخش نشانه‌های ۲ (درس ۱۶ تا ۲۲) ---
  { id: "ّ", display: "ـّ (تشدید)", name: "نشانه تشدید مانند نجّار و بنّا (درس ۱۶)", lesson: 16, group: 2, isVowel: true, tileChars: [] },
  { id: "ص", display: "صـ ص", name: "صـ غیرآخر / ص آخر (درس ۱۷)", lesson: 17, group: 2, tileChars: ["ص"] },
  { id: "ذ", display: "ذ", name: "ذ (درس ۱۷)", lesson: 17, group: 2, tileChars: ["ذ"] },
  { id: "ع", display: "عـ ـعـ ـع ع", name: "ع چهارشکلی (درس ۱۸)", lesson: 18, group: 2, tileChars: ["ع"] },
  { id: "ث", display: "ثـ ث", name: "ثـ غیرآخر / ث آخر (درس ۱۸)", lesson: 18, group: 2, tileChars: ["ث"] },
  { id: "ح", display: "حـ ح", name: "حـ غیرآخر / ح آخر (درس ۱۹)", lesson: 19, group: 2, tileChars: ["ح"] },
  { id: "ض", display: "ضـ ض", name: "ضـ غیرآخر / ض آخر (درس ۲۰)", lesson: 20, group: 2, tileChars: ["ض"] },
  { id: "ط", display: "ط", name: "ط (درس ۲۰)", lesson: 20, group: 2, tileChars: ["ط"] },
  { id: "غ", display: "غـ ـغـ ـغ غ", name: "غ چهارشکلی (درس ۲۱)", lesson: 21, group: 2, tileChars: ["غ"] },
  { id: "ظ", display: "ظ", name: "ظ (درس ۲۲)", lesson: 22, group: 2, tileChars: ["ظ"] }
];

const WORDS_DATABASE = [
  // ==========================================
  // درس ۱: آ ا - بـ ب
  // ==========================================
  { word: "آب", vocalized: "آب", tiles: ["آ", "ب"], reqLetters: ["آ", "ب"], lesson: 1, syllables: ["آب"], sounds: ["آ", "ب"], emoji: "💧", hint: "مایه‌ای پاک و گوارا" },
  { word: "بابا", vocalized: "بابا", tiles: ["ب", "ا", "ب", "ا"], reqLetters: ["آ", "ب"], lesson: 1, syllables: ["با", "با"], sounds: ["بـ", "ا", "بـ", "ا"], emoji: "👨", hint: "پدر مهربان خانه" },
  { word: "با", vocalized: "با", tiles: ["ب", "ا"], reqLetters: ["آ", "ب"], lesson: 1, syllables: ["با"], sounds: ["بـ", "ا"], emoji: "🤝", hint: "همراه و در کنار" },

  // ==========================================
  // درس ۲: اَ ـَ - د
  // ==========================================
  { word: "باد", vocalized: "باد", tiles: ["ب", "ا", "د"], reqLetters: ["آ", "ب", "د"], lesson: 2, syllables: ["باد"], sounds: ["بـ", "ا", "د"], emoji: "💨", hint: "نسیم خنک و متحرک" },
  { word: "داد", vocalized: "داد", tiles: ["د", "ا", "د"], reqLetters: ["آ", "د"], lesson: 2, syllables: ["داد"], sounds: ["د", "ا", "د"], emoji: "🎁", hint: "بابا آب داد" },
  { word: "آباد", vocalized: "آباد", tiles: ["آ", "ب", "ا", "د"], reqLetters: ["آ", "ب", "د"], lesson: 2, syllables: ["آ", "باد"], sounds: ["آ", "بـ", "ا", "د"], emoji: "🏡", hint: "سرسبز و خرم" },
  { word: "بد", vocalized: "بَد", tiles: ["ب", "د"], reqLetters: ["ب", "د", "اَ"], lesson: 2, syllables: ["بَد"], sounds: ["بـ", "ـَ", "د"], emoji: "👎", hint: "مخالف خوب" },
  { word: "ادب", vocalized: "اَدَب", tiles: ["ا", "د", "ب"], reqLetters: ["د", "ب", "اَ"], lesson: 2, syllables: ["اَ", "دَب"], sounds: ["اَ", "د", "ـَ", "ب"], emoji: "🙇‍♂️", hint: "احترام گذاشتن و رفتار نیک" },
  { word: "ابد", vocalized: "اَبَد", tiles: ["ا", "ب", "د"], reqLetters: ["ب", "د", "اَ"], lesson: 2, syllables: ["اَ", "بَد"], sounds: ["اَ", "بـ", "ـَ", "د"], emoji: "♾️", hint: "همیشگی و جاودان" },

  // ==========================================
  // درس ۳: مـ م - سـ س
  // ==========================================
  { word: "دام", vocalized: "دام", tiles: ["د", "ا", "م"], reqLetters: ["د", "آ", "م"], lesson: 3, syllables: ["دام"], sounds: ["د", "ا", "م"], emoji: "🕸️", hint: "تله صیاد" },
  { word: "بام", vocalized: "بام", tiles: ["ب", "ا", "م"], reqLetters: ["ب", "آ", "م"], lesson: 3, syllables: ["بام"], sounds: ["بـ", "ا", "م"], emoji: "🏠", hint: "پشت‌بام خانه" },
  { word: "سام", vocalized: "سام", tiles: ["س", "ا", "م"], reqLetters: ["س", "آ", "م"], lesson: 3, syllables: ["سام"], sounds: ["سـ", "ا", "م"], emoji: "👦", hint: "نام پسر دانا" },
  { word: "بادام", vocalized: "بادام", tiles: ["ب", "ا", "د", "ا", "م"], reqLetters: ["ب", "آ", "د", "م"], lesson: 3, syllables: ["با", "دام"], sounds: ["بـ", "ا", "د", "ا", "م"], emoji: "🥜", hint: "آجیل مقوی و خوشمزه" },
  { word: "آدم", vocalized: "آدَم", tiles: ["آ", "د", "م"], reqLetters: ["آ", "د", "م", "اَ"], lesson: 3, syllables: ["آ", "دَم"], sounds: ["آ", "د", "ـَ", "م"], emoji: "🧍", hint: "انسان مهربان" },
  { word: "سبد", vocalized: "سَبَد", tiles: ["س", "ب", "د"], reqLetters: ["س", "ب", "د", "اَ"], lesson: 3, syllables: ["سَ", "بَد"], sounds: ["سـ", "ـَ", "بـ", "ـَ", "د"], emoji: "🧺", hint: "سبد نان یا میوه" },
  { word: "اسب", vocalized: "اَسب", tiles: ["ا", "س", "ب"], reqLetters: ["س", "ب", "اَ"], lesson: 3, syllables: ["اَسب"], sounds: ["اَ", "سـ", "ب"], emoji: "🐎", hint: "حیوان نجیب و دونده" },
  { word: "آمد", vocalized: "آمَد", tiles: ["آ", "م", "د"], reqLetters: ["آ", "م", "د", "اَ"], lesson: 3, syllables: ["آ", "مَد"], sounds: ["آ", "مـ", "ـَ", "د"], emoji: "🚶", hint: "بابا با اسب آمد" },
  { word: "دم", vocalized: "دَم", tiles: ["د", "م"], reqLetters: ["د", "م", "اَ"], lesson: 3, syllables: ["دَم"], sounds: ["د", "ـَ", "م"], emoji: "🌬️", hint: "نفس کشیدن و دمیدن" },
  { word: "ما", vocalized: "ما", tiles: ["م", "ا"], reqLetters: ["م", "آ"], lesson: 3, syllables: ["ما"], sounds: ["مـ", "ا"], emoji: "👨‍👩‍👧", hint: "من و دوستانم" },
  { word: "داس", vocalized: "داس", tiles: ["د", "ا", "س"], reqLetters: ["د", "آ", "س"], lesson: 3, syllables: ["داس"], sounds: ["د", "ا", "س"], emoji: "🌾", hint: "ابزار درو کردن گندم" },

  // ==========================================
  // درس ۴: او و - تـ ت
  // ==========================================
  { word: "توت", vocalized: "توت", tiles: ["ت", "و", "ت"], reqLetters: ["ت", "او"], lesson: 4, syllables: ["توت"], sounds: ["تـ", "او", "ت"], emoji: "🫐", hint: "میوه سفید و شیرین" },
  { word: "تاب", vocalized: "تاب", tiles: ["ت", "ا", "ب"], reqLetters: ["ت", "آ", "ب"], lesson: 4, syllables: ["تاب"], sounds: ["تـ", "ا", "ب"], emoji: "🎪", hint: "تاب‌بازی در پارک" },
  { word: "سوت", vocalized: "سوت", tiles: ["س", "و", "ت"], reqLetters: ["س", "او", "ت"], lesson: 4, syllables: ["سوت"], sounds: ["سـ", "او", "ت"], emoji: "📢", hint: "سوت داور مسابقه" },
  { word: "ماست", vocalized: "ماست", tiles: ["م", "ا", "س", "ت"], reqLetters: ["م", "آ", "س", "ت"], lesson: 4, syllables: ["ماست"], sounds: ["مـ", "ا", "سـ", "ت"], emoji: "🥣", hint: "لبنیات سفید و مقوی" },
  { word: "دست", vocalized: "دَست", tiles: ["د", "س", "ت"], reqLetters: ["د", "س", "ت", "اَ"], lesson: 4, syllables: ["دَست"], sounds: ["د", "ـَ", "سـ", "ت"], emoji: "✋", hint: "با آن قلم در دست می‌گیریم" },
  { word: "دوست", vocalized: "دوست", tiles: ["د", "و", "س", "ت"], reqLetters: ["د", "او", "س", "ت"], lesson: 4, syllables: ["دوست"], sounds: ["د", "او", "سـ", "ت"], emoji: "🤝", hint: "همبازی مهربان" },
  { word: "بو", vocalized: "بو", tiles: ["ب", "و"], reqLetters: ["ب", "او"], lesson: 4, syllables: ["بو"], sounds: ["بـ", "او"], emoji: "👃", hint: "بوی خوش گل" },
  { word: "مو", vocalized: "مو", tiles: ["م", "و"], reqLetters: ["م", "او"], lesson: 4, syllables: ["مو"], sounds: ["مـ", "او"], emoji: "💇", hint: "روی سر می‌روید" },
  { word: "او", vocalized: "او", tiles: ["او"], reqLetters: ["او"], lesson: 4, syllables: ["او"], sounds: ["او"], emoji: "👉", hint: "او آمد" },
  { word: "بوم", vocalized: "بوم", tiles: ["ب", "و", "م"], reqLetters: ["ب", "او", "م"], lesson: 4, syllables: ["بوم"], sounds: ["بـ", "او", "م"], emoji: "🦉", hint: "بوم نقاشی، یا پرنده جغد" },
  { word: "تب", vocalized: "تَب", tiles: ["ت", "ب"], reqLetters: ["ت", "ب", "اَ"], lesson: 4, syllables: ["تَب"], sounds: ["تـ", "ـَ", "ب"], emoji: "🤒", hint: "گرمی بدن هنگام بیماری" },
  { word: "تاس", vocalized: "تاس", tiles: ["ت", "ا", "س"], reqLetters: ["ت", "آ", "س"], lesson: 4, syllables: ["تاس"], sounds: ["تـ", "ا", "س"], emoji: "🎲", hint: "وسیله مکعبی بازی منچ" },
  { word: "دود", vocalized: "دود", tiles: ["د", "و", "د"], reqLetters: ["د", "او"], lesson: 4, syllables: ["دود"], sounds: ["د", "او", "د"], emoji: "🌫️", hint: "از دودکش بالا می‌رود" },

  // ==========================================
  // درس ۵: ر - نـ ن
  // ==========================================
  { word: "بار", vocalized: "بار", tiles: ["ب", "ا", "ر"], reqLetters: ["ب", "آ", "ر"], lesson: 5, syllables: ["بار"], sounds: ["بـ", "ا", "ر"], emoji: "📦", hint: "بسته و بار ماشین" },
  { word: "دار", vocalized: "دار", tiles: ["د", "ا", "ر"], reqLetters: ["د", "آ", "ر"], lesson: 5, syllables: ["دار"], sounds: ["د", "ا", "ر"], emoji: "🧵", hint: "دار قالی‌بافی" },
  { word: "مادر", vocalized: "مادَر", tiles: ["م", "ا", "د", "ر"], reqLetters: ["م", "آ", "د", "ر", "اَ"], lesson: 5, syllables: ["ما", "دَر"], sounds: ["مـ", "ا", "د", "ـَ", "ر"], emoji: "👩", hint: "فرشته مهربان خانواده" },
  { word: "برادر", vocalized: "بَرادَر", tiles: ["ب", "ر", "ا", "د", "ر"], reqLetters: ["ب", "ر", "آ", "د", "اَ"], lesson: 5, syllables: ["بـَ", "را", "دَر"], sounds: ["بـ", "ـَ", "ر", "ا", "د", "ـَ", "ر"], emoji: "👦", hint: "داداش گل" },
  { word: "سر", vocalized: "سَر", tiles: ["س", "ر"], reqLetters: ["س", "ر", "اَ"], lesson: 5, syllables: ["سَر"], sounds: ["سـ", "ـَ", "ر"], emoji: "🗣️", hint: "بالاترین عضو بدن" },
  { word: "تار", vocalized: "تار", tiles: ["ت", "ا", "ر"], reqLetters: ["ت", "آ", "ر"], lesson: 5, syllables: ["تار"], sounds: ["تـ", "ا", "ر"], emoji: "🪕", hint: "ساز سنتی موسیقی" },
  { word: "ابر", vocalized: "اَبر", tiles: ["ا", "ب", "ر"], reqLetters: ["ب", "ر", "اَ"], lesson: 5, syllables: ["اَبر"], sounds: ["اَ", "بـ", "ر"], emoji: "☁️", hint: "توده باران‌زا در آسمان" },
  { word: "آرد", vocalized: "آرد", tiles: ["آ", "ر", "د"], reqLetters: ["آ", "ر", "د"], lesson: 5, syllables: ["آرد"], sounds: ["آ", "ر", "د"], emoji: "🌾", hint: "پودر گندم برای نان" },
  { word: "رود", vocalized: "رود", tiles: ["ر", "و", "د"], reqLetters: ["ر", "او", "د"], lesson: 5, syllables: ["رود"], sounds: ["ر", "او", "د"], emoji: "🏞️", hint: "جریان آب زلال" },
  { word: "سرد", vocalized: "سَرد", tiles: ["س", "ر", "د"], reqLetters: ["س", "ر", "د", "اَ"], lesson: 5, syllables: ["سَرد"], sounds: ["سـ", "ـَ", "ر", "د"], emoji: "❄️", hint: "هوای زمستان" },
  { word: "ببر", vocalized: "بَبْر", tiles: ["ب", "ب", "ر"], reqLetters: ["ب", "ر", "اَ"], lesson: 5, syllables: ["بَبْر"], sounds: ["بـ", "ـَ", "بـ", "ر"], emoji: "🐯", hint: "حیوان درنده راه‌راه" },
  { word: "در", vocalized: "دَر", tiles: ["د", "ر"], reqLetters: ["د", "ر", "اَ"], lesson: 5, syllables: ["دَر"], sounds: ["د", "ـَ", "ر"], emoji: "🚪", hint: "در اتاق یا کلاس" },
  { word: "دور", vocalized: "دور", tiles: ["د", "و", "ر"], reqLetters: ["د", "او", "ر"], lesson: 5, syllables: ["دور"], sounds: ["د", "او", "ر"], emoji: "🔭", hint: "مخالف نزدیک" },
  { word: "مرد", vocalized: "مَرد", tiles: ["م", "ر", "د"], reqLetters: ["م", "ر", "د", "اَ"], lesson: 5, syllables: ["مَرد"], sounds: ["مـ", "ـَ", "ر", "د"], emoji: "🧔", hint: "مرد شجاع و دانا" },
  { word: "سمور", vocalized: "سَمور", tiles: ["س", "م", "و", "ر"], reqLetters: ["س", "م", "او", "ر", "اَ"], lesson: 5, syllables: ["سـَ", "مور"], sounds: ["سـ", "ـَ", "مـ", "او", "ر"], emoji: "🦦", hint: "جانور باهوش کنار رودخانه" },
  { word: "نان", vocalized: "نان", tiles: ["ن", "ا", "ن"], reqLetters: ["ن", "آ"], lesson: 5, syllables: ["نان"], sounds: ["نـ", "ا", "ن"], emoji: "🍞", hint: "برکت سفره که نانوا می‌پزد" },
  { word: "انار", vocalized: "اَنار", tiles: ["ا", "ن", "ا", "ر"], reqLetters: ["آ", "ن", "ر", "اَ"], lesson: 5, syllables: ["اَ", "نار"], sounds: ["اَ", "نـ", "ا", "ر"], emoji: "🍎", hint: "صد دانه یاقوت دسته به دسته" },
  { word: "دندان", vocalized: "دَندان", tiles: ["د", "ن", "د", "ا", "ن"], reqLetters: ["د", "ن", "آ", "اَ"], lesson: 5, syllables: ["دَن", "دان"], sounds: ["د", "ـَ", "نـ", "د", "ا", "ن"], emoji: "🦷", hint: "با مسواک تمیز می‌شود" },
  { word: "باران", vocalized: "باران", tiles: ["ب", "ا", "ر", "ا", "ن"], reqLetters: ["ب", "آ", "ر", "ن"], lesson: 5, syllables: ["با", "ران"], sounds: ["بـ", "ا", "ر", "ا", "ن"], emoji: "🌧️", hint: "قطره‌های باران از ابر" },
  { word: "آسان", vocalized: "آسان", tiles: ["آ", "س", "ا", "ن"], reqLetters: ["آ", "س", "ن"], lesson: 5, syllables: ["آ", "سان"], sounds: ["آ", "سـ", "ا", "ن"], emoji: "👌", hint: "راحت و ساده" },
  { word: "دامن", vocalized: "دامَن", tiles: ["د", "ا", "م", "ن"], reqLetters: ["د", "آ", "م", "ن", "اَ"], lesson: 5, syllables: ["دا", "مَن"], sounds: ["د", "ا", "مـ", "ـَ", "ن"], emoji: "👗", hint: "دامن گلدار یا دامن کوه" },
  { word: "تابان", vocalized: "تابان", tiles: ["ت", "ا", "ب", "ا", "ن"], reqLetters: ["ت", "آ", "ب", "ن"], lesson: 5, syllables: ["تا", "بان"], sounds: ["تـ", "ا", "بـ", "ا", "ن"], emoji: "✨", hint: "درخشان مثل ماه" },
  { word: "آرام", vocalized: "آرام", tiles: ["آ", "ر", "ا", "م"], reqLetters: ["آ", "ر", "م"], lesson: 5, syllables: ["آ", "رام"], sounds: ["آ", "ر", "ا", "م"], emoji: "😌", hint: "آرام آرام باران آمد" },
  { word: "آسمان", vocalized: "آسِمان", tiles: ["آ", "س", "م", "ا", "ن"], reqLetters: ["آ", "س", "م", "ن", "اِ"], lesson: 7, syllables: ["آ", "سِ", "مان"], sounds: ["آ", "سـ", "ـِ", "مـ", "ا", "ن"], emoji: "🌌", hint: "آسمان آبی و پرستاره" },
  { word: "بست", vocalized: "بَست", tiles: ["ب", "س", "ت"], reqLetters: ["ب", "س", "ت", "اَ"], lesson: 4, syllables: ["بَست"], sounds: ["بـ", "ـَ", "سـ", "ت"], emoji: "🪢", hint: "بابا تاب بست" },
  { word: "نم", vocalized: "نَم", tiles: ["ن", "م"], reqLetters: ["ن", "م", "اَ"], lesson: 5, syllables: ["نَم"], sounds: ["نـ", "ـَ", "م"], emoji: "🌧️", hint: "باران نم‌نم می‌بارد" },

  // ==========================================
  // درس ۶: ایـ یـ ی ای - ز
  // ==========================================
  { word: "ایران", vocalized: "ایران", tiles: ["ای", "ر", "ا", "ن"], reqLetters: ["ای", "ر", "آ", "ن"], lesson: 6, syllables: ["ای", "ران"], sounds: ["ایـ", "ر", "ا", "ن"], emoji: "🇮🇷", hint: "کشور زیبای ما" },
  { word: "سیب", vocalized: "سیب", tiles: ["س", "ی", "ب"], reqLetters: ["س", "ای", "ب"], lesson: 6, syllables: ["سیب"], sounds: ["سـ", "یـ", "ب"], emoji: "🍏", hint: "میوه بهشتی و سرخ" },
  { word: "سینی", vocalized: "سینی", tiles: ["س", "ی", "ن", "ی"], reqLetters: ["س", "ای", "ن"], lesson: 6, syllables: ["سی", "نی"], sounds: ["سـ", "یـ", "نـ", "ی"], emoji: "🍽️", hint: "ظرف چای و شربت" },
  { word: "آبی", vocalized: "آبی", tiles: ["آ", "ب", "ی"], reqLetters: ["آ", "ب", "ای"], lesson: 6, syllables: ["آ", "بی"], sounds: ["آ", "بـ", "ی"], emoji: "🔷", hint: "رنگ آسمان صاف" },
  { word: "تیر", vocalized: "تیر", tiles: ["ت", "ی", "ر"], reqLetters: ["ت", "ای", "ر"], lesson: 6, syllables: ["تیر"], sounds: ["تـ", "یـ", "ر"], emoji: "🏹", hint: "تیر و کمان" },
  { word: "بینی", vocalized: "بینی", tiles: ["ب", "ی", "ن", "ی"], reqLetters: ["ب", "ای", "ن"], lesson: 6, syllables: ["بی", "نی"], sounds: ["بـ", "یـ", "نـ", "ی"], emoji: "👃", hint: "با آن بوها را حس می‌کنیم" },
  { word: "بیدار", vocalized: "بیدار", tiles: ["ب", "ی", "د", "ا", "ر"], reqLetters: ["ب", "ای", "د", "آ", "ر"], lesson: 6, syllables: ["بی", "دار"], sounds: ["بـ", "یـ", "د", "ا", "ر"], emoji: "⏰", hint: "مخالف خوابیده" },
  { word: "زرد", vocalized: "زَرد", tiles: ["ز", "ر", "د"], reqLetters: ["ز", "ر", "د", "اَ"], lesson: 6, syllables: ["زَرد"], sounds: ["ز", "ـَ", "ر", "د"], emoji: "🟡", hint: "رنگ خورشید" },
  { word: "ساز", vocalized: "ساز", tiles: ["س", "ا", "ز"], reqLetters: ["س", "آ", "ز"], lesson: 6, syllables: ["ساز"], sounds: ["سـ", "ا", "ز"], emoji: "🎵", hint: "وسیله نواختن موسیقی" },
  { word: "میز", vocalized: "میز", tiles: ["م", "ی", "ز"], reqLetters: ["م", "ای", "ز"], lesson: 6, syllables: ["میز"], sounds: ["مـ", "یـ", "ز"], emoji: "🪑", hint: "میز تحریر مدرسه" },
  { word: "زنبور", vocalized: "زَنبور", tiles: ["ز", "ن", "ب", "و", "ر"], reqLetters: ["ز", "ن", "ب", "او", "ر", "اَ"], lesson: 6, syllables: ["زَن", "بور"], sounds: ["ز", "ـَ", "نـ", "بـ", "او", "ر"], emoji: "🐝", hint: "تولیدکننده عسل شیرین" },
  { word: "بازی", vocalized: "بازی", tiles: ["ب", "ا", "ز", "ی"], reqLetters: ["ب", "آ", "ز", "ای"], lesson: 6, syllables: ["با", "زی"], sounds: ["بـ", "ا", "ز", "ی"], emoji: "🎮", hint: "سرگرمی و شادی بچه‌ها" },
  { word: "زانو", vocalized: "زانو", tiles: ["ز", "ا", "ن", "و"], reqLetters: ["ز", "آ", "ن", "او"], lesson: 6, syllables: ["زا", "نو"], sounds: ["ز", "ا", "نـ", "او"], emoji: "🦵", hint: "مفصل پا" },
  { word: "بازار", vocalized: "بازار", tiles: ["ب", "ا", "ز", "ا", "ر"], reqLetters: ["ب", "آ", "ز", "ر"], lesson: 6, syllables: ["با", "زار"], sounds: ["بـ", "ا", "ز", "ا", "ر"], emoji: "🏬", hint: "محل خرید و فروش" },
  { word: "روز", vocalized: "روز", tiles: ["ر", "و", "ز"], reqLetters: ["ر", "او", "ز"], lesson: 6, syllables: ["روز"], sounds: ["ر", "او", "ز"], emoji: "☀️", hint: "روشنایی پس از شب" },
  { word: "سبزی", vocalized: "سَبزی", tiles: ["س", "ب", "ز", "ی"], reqLetters: ["س", "ب", "ز", "ای", "اَ"], lesson: 6, syllables: ["سَب", "زی"], sounds: ["سـ", "ـَ", "بـ", "ز", "ی"], emoji: "🥬", hint: "گیاه سبز و تازه سر سفره" },
  { word: "ایرانی", vocalized: "ایرانی", tiles: ["ای", "ر", "ا", "ن", "ی"], reqLetters: ["ای", "ر", "آ", "ن"], lesson: 6, syllables: ["ای", "را", "نی"], sounds: ["ایـ", "ر", "ا", "نـ", "ی"], emoji: "🇮🇷", hint: "ایرانی بیدار و سرافراز" },
  { word: "امین", vocalized: "اَمین", tiles: ["ا", "م", "ی", "ن"], reqLetters: ["م", "ای", "ن", "اَ"], lesson: 6, syllables: ["اَ", "مین"], sounds: ["اَ", "مـ", "یـ", "ن"], emoji: "👦", hint: "نام پسر کوچک کتاب فارسی" },
  { word: "سرباز", vocalized: "سَرباز", tiles: ["س", "ر", "ب", "ا", "ز"], reqLetters: ["س", "ر", "ب", "آ", "ز", "اَ"], lesson: 6, syllables: ["سَر", "باز"], sounds: ["سـ", "ـَ", "ر", "بـ", "ا", "ز"], emoji: "🪖", hint: "نگهبان شجاع میهن" },
  { word: "سبز", vocalized: "سَبز", tiles: ["س", "ب", "ز"], reqLetters: ["س", "ب", "ز", "اَ"], lesson: 6, syllables: ["سَبز"], sounds: ["سـ", "ـَ", "بـ", "ز"], emoji: "🟢", hint: "رنگ برگ درختان و چمن" },
  { word: "سوزن", vocalized: "سوزَن", tiles: ["س", "و", "ز", "ن"], reqLetters: ["س", "او", "ز", "ن", "اَ"], lesson: 6, syllables: ["سو", "زَن"], sounds: ["سـ", "او", "ز", "ـَ", "ن"], emoji: "🪡", hint: "سوزن و نخ برای خیاطی" },

  // ==========================================
  // درس ۷: اِ ـِ ـه ه - شـ ش
  // ==========================================
  { word: "ماسه", vocalized: "ماسِه", tiles: ["م", "ا", "س", "ه"], reqLetters: ["م", "آ", "س", "اِ"], lesson: 7, syllables: ["ما", "سِه"], sounds: ["مـ", "ا", "سـ", "ـِ"], emoji: "🏖️", hint: "شن‌های نرم ساحل دریا" },
  { word: "نردبان", vocalized: "نَردِبان", tiles: ["ن", "ر", "د", "ب", "ا", "ن"], reqLetters: ["ن", "ر", "د", "ب", "آ", "اَ", "اِ"], lesson: 7, syllables: ["نَر", "دِ", "بان"], sounds: ["نـ", "ـَ", "ر", "د", "ـِ", "بـ", "ا", "ن"], emoji: "🪜", hint: "برای بالا رفتن از دیوار" },
  { word: "نامه", vocalized: "نامِه", tiles: ["ن", "ا", "م", "ه"], reqLetters: ["ن", "آ", "م", "اِ"], lesson: 7, syllables: ["نا", "مِه"], sounds: ["نـ", "ا", "مـ", "ـِ"], emoji: "✉️", hint: "نامه پستی" },
  { word: "دانه", vocalized: "دانِه", tiles: ["د", "ا", "ن", "ه"], reqLetters: ["د", "آ", "ن", "اِ"], lesson: 7, syllables: ["دا", "نِه"], sounds: ["د", "ا", "نـ", "ـِ"], emoji: "🌱", hint: "غذای پرندگان" },
  { word: "ستاره", vocalized: "سِتارِه", tiles: ["س", "ت", "ا", "ر", "ه"], reqLetters: ["س", "ت", "آ", "ر", "اِ"], lesson: 7, syllables: ["سِ", "تا", "رِه"], sounds: ["سـ", "ـِ", "تـ", "ا", "ر", "ـِ"], emoji: "⭐", hint: "چشمک در آسمان شب" },
  { word: "نرده", vocalized: "نَردِه", tiles: ["ن", "ر", "د", "ه"], reqLetters: ["ن", "ر", "د", "اَ", "اِ"], lesson: 7, syllables: ["نَر", "دِه"], sounds: ["نـ", "ـَ", "ر", "د", "ـِ"], emoji: "🚧", hint: "حفاظ کنار پله" },
  { word: "تازه", vocalized: "تازِه", tiles: ["ت", "ا", "ز", "ه"], reqLetters: ["ت", "آ", "ز", "اِ"], lesson: 7, syllables: ["تا", "زِه"], sounds: ["تـ", "ا", "ز", "ـِ"], emoji: "🥗", hint: "میوه و نان تازه" },
  { word: "ساده", vocalized: "سادِه", tiles: ["س", "ا", "د", "ه"], reqLetters: ["س", "آ", "د", "اِ"], lesson: 7, syllables: ["سا", "دِه"], sounds: ["سـ", "ا", "د", "ـِ"], emoji: "⚪", hint: "راحت و بی‌آلایش" },
  { word: "سبزه", vocalized: "سَبزِه", tiles: ["س", "ب", "ز", "ه"], reqLetters: ["س", "ب", "ز", "اَ", "اِ"], lesson: 7, syllables: ["سَب", "زِه"], sounds: ["سـ", "ـَ", "بـ", "ز", "ـِ"], emoji: "🌱", hint: "سبزه عید نوروز" },
  { word: "شیر", vocalized: "شیر", tiles: ["ش", "ی", "ر"], reqLetters: ["ش", "ای", "ر"], lesson: 7, syllables: ["شیر"], sounds: ["شـ", "یـ", "ر"], emoji: "🦁", hint: "سلطان جنگل یا شیر صبحانه" },
  { word: "آتش", vocalized: "آتَش", tiles: ["آ", "ت", "ش"], reqLetters: ["آ", "ت", "ش", "اَ"], lesson: 7, syllables: ["آ", "تَش"], sounds: ["آ", "تـ", "ـَ", "ش"], emoji: "🔥", hint: "گرما و روشنایی" },
  { word: "آش", vocalized: "آش", tiles: ["آ", "ش"], reqLetters: ["آ", "ش"], lesson: 7, syllables: ["آش"], sounds: ["آ", "ش"], emoji: "🍲", hint: "آش رشته داغ" },
  { word: "موش", vocalized: "موش", tiles: ["م", "و", "ش"], reqLetters: ["م", "او", "ش"], lesson: 7, syllables: ["موش"], sounds: ["مـ", "او", "ش"], emoji: "🐁", hint: "حیوان باهوش دوستدار پنیر" },
  { word: "شب", vocalized: "شَب", tiles: ["ش", "ب"], reqLetters: ["ش", "ب", "اَ"], lesson: 7, syllables: ["شَب"], sounds: ["شـ", "ـَ", "ب"], emoji: "🌙", hint: "آسمان پرستاره و تاریک" },
  { word: "شنا", vocalized: "شِنا", tiles: ["ش", "ن", "ا"], reqLetters: ["ش", "ن", "آ", "اِ"], lesson: 7, syllables: ["شِ", "نا"], sounds: ["شـ", "ـِ", "نـ", "ا"], emoji: "🏊", hint: "ورزش شاد در آب" },
  { word: "شانه", vocalized: "شانِه", tiles: ["ش", "ا", "ن", "ه"], reqLetters: ["ش", "آ", "ن", "اِ"], lesson: 7, syllables: ["شا", "نِه"], sounds: ["شـ", "ا", "نـ", "ـِ"], emoji: "🪮", hint: "مرتب کردن مو" },
  { word: "ریشه", vocalized: "ریشِه", tiles: ["ر", "ی", "ش", "ه"], reqLetters: ["ر", "ای", "ش", "اِ"], lesson: 7, syllables: ["ری", "شِه"], sounds: ["ر", "یـ", "شـ", "ـِ"], emoji: "🪴", hint: "ریشه گیاه در دل خاک" },
  { word: "شاد", vocalized: "شاد", tiles: ["ش", "ا", "د"], reqLetters: ["ش", "آ", "د"], lesson: 7, syllables: ["شاد"], sounds: ["شـ", "ا", "د"], emoji: "😄", hint: "خوشحال و خندان" },
  { word: "آزاده", vocalized: "آزادِه", tiles: ["آ", "ز", "ا", "د", "ه"], reqLetters: ["آ", "ز", "د", "اِ"], lesson: 7, syllables: ["آ", "زا", "دِه"], sounds: ["آ", "ز", "ا", "د", "ـِ"], emoji: "👧", hint: "نام دختر باادب کتاب فارسی" },
  { word: "مدرسه", vocalized: "مَدرِسِه", tiles: ["م", "د", "ر", "س", "ه"], reqLetters: ["م", "د", "ر", "س", "اَ", "اِ"], lesson: 7, syllables: ["مَد", "رِ", "سِه"], sounds: ["مـ", "ـَ", "د", "ر", "ـِ", "سـ", "ـِ"], emoji: "🏫", hint: "خانه دوم دانش‌آموزان" },
  { word: "مداد", vocalized: "مِداد", tiles: ["م", "د", "ا", "د"], reqLetters: ["م", "د", "آ", "اِ"], lesson: 7, syllables: ["مِ", "داد"], sounds: ["مـ", "ـِ", "د", "ا", "د"], emoji: "✏️", hint: "با آن مشق می‌نویسیم" },
  { word: "بینا", vocalized: "بینا", tiles: ["ب", "ی", "ن", "ا"], reqLetters: ["ب", "ای", "ن", "آ"], lesson: 6, syllables: ["بی", "نا"], sounds: ["بـ", "یـ", "نـ", "ا"], emoji: "👀", hint: "چشمان بینا" },
  { word: "شادی", vocalized: "شادی", tiles: ["ش", "ا", "د", "ی"], reqLetters: ["ش", "آ", "د", "ای"], lesson: 7, syllables: ["شا", "دی"], sounds: ["شـ", "ا", "د", "ی"], emoji: "🥳", hint: "شادی شادی با ورزش" },
  { word: "دانش", vocalized: "دانِش", tiles: ["د", "ا", "ن", "ش"], reqLetters: ["د", "آ", "ن", "ش", "اِ"], lesson: 7, syllables: ["دا", "نِش"], sounds: ["د", "ا", "نـ", "ـِ", "ش"], emoji: "🧠", hint: "توانایی با دانش" },
  { word: "داستان", vocalized: "داستان", tiles: ["د", "ا", "س", "ت", "ا", "ن"], reqLetters: ["د", "آ", "س", "ت", "ن"], lesson: 5, syllables: ["داس", "تان"], sounds: ["د", "ا", "سـ", "تـ", "ا", "ن"], emoji: "📚", hint: "مادربزرگ داستان می‌گوید" },
  { word: "زشت", vocalized: "زِشت", tiles: ["ز", "ش", "ت"], reqLetters: ["ز", "ش", "ت", "اِ"], lesson: 7, syllables: ["زِشت"], sounds: ["ز", "ـِ", "شـ", "ت"], emoji: "🐥", hint: "داستان جوجه اردک زشت" },

  // ==========================================
  // درس ۸: یـ ی (صامت) - اُ ـُ
  // ==========================================
  { word: "دریا", vocalized: "دَریا", tiles: ["د", "ر", "ی", "ا"], reqLetters: ["د", "ر", "ی", "آ", "اَ"], lesson: 8, syllables: ["دَر", "یا"], sounds: ["د", "ـَ", "ر", "یـ", "ا"], emoji: "🌊", hint: "آب آبی و موج‌های خروشان" },
  { word: "سایه", vocalized: "سایِه", tiles: ["س", "ا", "ی", "ه"], reqLetters: ["س", "آ", "ی", "اِ"], lesson: 8, syllables: ["سا", "یِه"], sounds: ["سـ", "ا", "یـ", "ـِ"], emoji: "👥", hint: "سایه درخت در آفتاب" },
  { word: "یاس", vocalized: "یاس", tiles: ["ی", "ا", "س"], reqLetters: ["ی", "آ", "س"], lesson: 8, syllables: ["یاس"], sounds: ["یـ", "ا", "س"], emoji: "🌼", hint: "گل سفید و خوشبو" },
  { word: "یار", vocalized: "یار", tiles: ["ی", "ا", "ر"], reqLetters: ["ی", "آ", "ر"], lesson: 8, syllables: ["یار"], sounds: ["یـ", "ا", "ر"], emoji: "🤝", hint: "دوست و همراه خوب" },
  { word: "آینه", vocalized: "آینِه", tiles: ["آ", "ی", "ن", "ه"], reqLetters: ["آ", "ی", "ن", "اِ"], lesson: 8, syllables: ["آ", "یـ", "نِه"], sounds: ["آ", "یـ", "نـ", "ـِ"], emoji: "🪞", hint: "تصویر خود را در آن می‌بینیم" },
  { word: "مریم", vocalized: "مَریَم", tiles: ["م", "ر", "ی", "م"], reqLetters: ["م", "ر", "ی", "اَ"], lesson: 8, syllables: ["مَر", "یَم"], sounds: ["مـ", "ـَ", "ر", "یـ", "ـَ", "م"], emoji: "🌸", hint: "گل خوشبو و نام دختر" },
  { word: "شتر", vocalized: "شُتُر", tiles: ["ش", "ت", "ر"], reqLetters: ["ش", "ت", "ر", "اُ"], lesson: 8, syllables: ["شُ", "تُر"], sounds: ["شـ", "ـُ", "تـ", "ـُ", "ر"], emoji: "🐪", hint: "کشتی بیابان" },
  { word: "سم", vocalized: "سُم", tiles: ["س", "م"], reqLetters: ["س", "م", "اُ"], lesson: 8, syllables: ["سُم"], sounds: ["سـ", "ـُ", "م"], emoji: "🐾", hint: "پای اسب و گاو" },
  { word: "مدیر", vocalized: "مُدیر", tiles: ["م", "د", "ی", "ر"], reqLetters: ["م", "د", "ای", "ر", "اُ"], lesson: 8, syllables: ["مُ", "دیر"], sounds: ["مـ", "ـُ", "د", "یـ", "ر"], emoji: "👨‍🏫", hint: "سرپرست دلسوز مدرسه" },
  { word: "امید", vocalized: "اُمید", tiles: ["ا", "م", "ی", "د"], reqLetters: ["اُ", "م", "ای", "د"], lesson: 8, syllables: ["اُ", "مید"], sounds: ["اُ", "مـ", "یـ", "د"], emoji: "🌟", hint: "روشنایی دل برای فردا" },
  { word: "تند", vocalized: "تُند", tiles: ["ت", "ن", "د"], reqLetters: ["ت", "ن", "د", "اُ"], lesson: 8, syllables: ["تُند"], sounds: ["تـ", "ـُ", "نـ", "د"], emoji: "🌶️", hint: "سریع، یا طعم فلفل" },
  { word: "سرسره", vocalized: "سُرسُرِه", tiles: ["س", "ر", "س", "ر", "ه"], reqLetters: ["س", "ر", "اُ", "اِ"], lesson: 8, syllables: ["سُر", "سُ", "رِه"], sounds: ["سـ", "ـُ", "ر", "سـ", "ـُ", "ر", "ـِ"], emoji: "🛝", hint: "وسیله بازی هیجان‌انگیز در پارک" },
  { word: "یک", vocalized: "یِک", tiles: ["ی", "ک"], reqLetters: ["ی", "ک", "اِ"], lesson: 9, syllables: ["یِک"], sounds: ["یـ", "ـِ", "ک"], emoji: "1️⃣", hint: "نخستین عدد شمارش (درس دریا)" },

  // ==========================================
  // درس ۹: کـ ک - و (صامت)
  // ==========================================
  { word: "اردک", vocalized: "اُردَک", tiles: ["ا", "ر", "د", "ک"], reqLetters: ["اُ", "ر", "د", "ک", "اَ"], lesson: 9, syllables: ["اُر", "دَک"], sounds: ["اُ", "ر", "د", "ـَ", "ک"], emoji: "🦆", hint: "پرنده شناور در برکه" },
  { word: "شکر", vocalized: "شُکر", tiles: ["ش", "ک", "ر"], reqLetters: ["ش", "ک", "ر", "اُ"], lesson: 9, syllables: ["شُکر"], sounds: ["شـ", "ـُ", "کـ", "ر"], emoji: "🤲", hint: "سپاسگزاری از خداوند" },
  { word: "کتاب", vocalized: "کِتاب", tiles: ["ک", "ت", "ا", "ب"], reqLetters: ["ک", "ت", "آ", "ب", "اِ"], lesson: 9, syllables: ["کِ", "تاب"], sounds: ["کـ", "ـِ", "تـ", "ا", "ب"], emoji: "📖", hint: "یار مهربان و دانا" },
  { word: "کبوتر", vocalized: "کَبوتر", tiles: ["ک", "ب", "و", "ت", "ر"], reqLetters: ["ک", "ب", "او", "ت", "ر", "اَ"], lesson: 9, syllables: ["کـَ", "بو", "تَر"], sounds: ["کـ", "ـَ", "بـ", "او", "تـ", "ـَ", "ر"], emoji: "🕊️", hint: "پرنده سپید صلح" },
  { word: "کودک", vocalized: "کودَک", tiles: ["ک", "و", "د", "ک"], reqLetters: ["ک", "او", "د", "اَ"], lesson: 9, syllables: ["کو", "دَک"], sounds: ["کـ", "او", "د", "ـَ", "ک"], emoji: "🧒", hint: "بچه‌های شاد" },
  { word: "بادکنک", vocalized: "بادکُنَک", tiles: ["ب", "ا", "د", "ک", "ن", "ک"], reqLetters: ["ب", "آ", "د", "ک", "ن", "اُ", "اَ"], lesson: 9, syllables: ["باد", "کُ", "نَک"], sounds: ["بـ", "ا", "د", "کـ", "ـُ", "نـ", "ـَ", "ک"], emoji: "🎈", hint: "وسیله بازی جشن تولد" },
  { word: "ورزش", vocalized: "وَرزِش", tiles: ["و", "ر", "ز", "ش"], reqLetters: ["و", "ر", "ز", "ش", "اَ", "اِ"], lesson: 9, syllables: ["وَر", "زِش"], sounds: ["و", "ـَ", "ر", "ز", "ـِ", "ش"], emoji: "⚽", hint: "تندرستی و نشاط" },
  { word: "نمک", vocalized: "نَمَک", tiles: ["ن", "م", "ک"], reqLetters: ["ن", "م", "ک", "اَ"], lesson: 9, syllables: ["نـَ", "مَک"], sounds: ["نـ", "ـَ", "مـ", "ـَ", "ک"], emoji: "🧂", hint: "دانه‌های سفید چاشنی غذا" },
  { word: "کوزه", vocalized: "کوزِه", tiles: ["ک", "و", "ز", "ه"], reqLetters: ["ک", "او", "ز", "اِ"], lesson: 9, syllables: ["کو", "زِه"], sounds: ["کـ", "او", "ز", "ـِ"], emoji: "🏺", hint: "ظرف سفالی برای آب خنک" },
  { word: "کندو", vocalized: "کَندو", tiles: ["ک", "ن", "د", "و"], reqLetters: ["ک", "ن", "د", "او", "اَ"], lesson: 9, syllables: ["کَن", "دو"], sounds: ["کـ", "ـَ", "نـ", "د", "او"], emoji: "🍯", hint: "خانه زنبورهای عسل" },
  { word: "میوه", vocalized: "میوِه", tiles: ["م", "ی", "و", "ه"], reqLetters: ["م", "ای", "و", "اِ"], lesson: 9, syllables: ["می", "وِه"], sounds: ["مـ", "یـ", "و", "ـِ"], emoji: "🍎", hint: "سیب و پرتقال و موز" },
  { word: "سوار", vocalized: "سَوار", tiles: ["س", "و", "ا", "ر"], reqLetters: ["س", "و", "آ", "ر", "اَ"], lesson: 9, syllables: ["سـَ", "وار"], sounds: ["سـ", "ـَ", "و", "ا", "ر"], emoji: "🏇", hint: "دوچرخه‌سوار یا اسب‌سوار" },
  { word: "کبک", vocalized: "کَبک", tiles: ["ک", "ب", "ک"], reqLetters: ["ک", "ب", "اَ"], lesson: 9, syllables: ["کَبک"], sounds: ["کـ", "ـَ", "بـ", "ک"], emoji: "🐦", hint: "پرنده زیبای کوهستان" },
  { word: "نانوا", vocalized: "نانوا", tiles: ["ن", "ا", "ن", "و", "ا"], reqLetters: ["ن", "آ", "و"], lesson: 9, syllables: ["نان", "وا"], sounds: ["نـ", "ا", "نـ", "و", "ا"], emoji: "👨‍🍳", hint: "کسی که نان داغ و تازه می‌پزد" },
  { word: "داور", vocalized: "داوَر", tiles: ["د", "ا", "و", "ر"], reqLetters: ["د", "آ", "و", "ر", "اَ"], lesson: 9, syllables: ["دا", "وَر"], sounds: ["د", "ا", "و", "ـَ", "ر"], emoji: "🏁", hint: "داور مسابقه ورزشی" },
  { word: "دونده", vocalized: "دَوَندِه", tiles: ["د", "و", "ن", "د", "ه"], reqLetters: ["د", "و", "ن", "اَ", "اِ"], lesson: 9, syllables: ["دَ", "وَن", "دِه"], sounds: ["د", "ـَ", "و", "ـَ", "نـ", "د", "ـِ"], emoji: "🏃", hint: "ورزشکار تندرو در مسابقه دو" },
  { word: "ورزشکار", vocalized: "وَرزِشکار", tiles: ["و", "ر", "ز", "ش", "ک", "ا", "ر"], reqLetters: ["و", "ر", "ز", "ش", "ک", "آ", "اَ", "اِ"], lesson: 9, syllables: ["وَر", "زِش", "کار"], sounds: ["و", "ـَ", "ر", "ز", "ـِ", "شـ", "کـ", "ا", "ر"], emoji: "🤸", hint: "کسی که همیشه ورزش می‌کند" },
  { word: "نیمکت", vocalized: "نیمکَت", tiles: ["ن", "ی", "م", "ک", "ت"], reqLetters: ["ن", "ای", "م", "ک", "ت", "اَ"], lesson: 9, syllables: ["نیم", "کَت"], sounds: ["نـ", "یـ", "مـ", "کـ", "ـَ", "ت"], emoji: "🪑", hint: "در کلاس روی آن می‌نشینیم" },
  { word: "شنوا", vocalized: "شِنَوا", tiles: ["ش", "ن", "و", "ا"], reqLetters: ["ش", "ن", "و", "آ", "اِ", "اَ"], lesson: 9, syllables: ["شِ", "نـَ", "وا"], sounds: ["شـ", "ـِ", "نـ", "ـَ", "و", "ا"], emoji: "👂", hint: "گوش شنوا" },
  { word: "بادبادک", vocalized: "بادبادَک", tiles: ["ب", "ا", "د", "ب", "ا", "د", "ک"], reqLetters: ["ب", "آ", "د", "ک", "اَ"], lesson: 9, syllables: ["باد", "با", "دَک"], sounds: ["بـ", "ا", "د", "بـ", "ا", "د", "ـَ", "ک"], emoji: "🪁", hint: "با باد در آسمان پرواز می‌کند" },

  // ==========================================
  // درس ۱۰: پـ پ - گـ گ
  // ==========================================
  { word: "پا", vocalized: "پا", tiles: ["پ", "ا"], reqLetters: ["پ", "آ"], lesson: 10, syllables: ["پا"], sounds: ["پـ", "ا"], emoji: "🦶", hint: "با آن راه می‌رویم" },
  { word: "توپ", vocalized: "توپ", tiles: ["ت", "و", "پ"], reqLetters: ["ت", "او", "پ"], lesson: 10, syllables: ["توپ"], sounds: ["تـ", "او", "پ"], emoji: "⚽", hint: "بازی فوتبال" },
  { word: "پروانه", vocalized: "پَروانِه", tiles: ["پ", "ر", "و", "ا", "ن", "ه"], reqLetters: ["پ", "ر", "و", "آ", "ن", "اَ", "اِ"], lesson: 10, syllables: ["پَر", "وا", "نِه"], sounds: ["پـ", "ـَ", "ر", "و", "ا", "نـ", "ـِ"], emoji: "🦋", hint: "حشره زیبا روی گل‌ها" },
  { word: "گرگ", vocalized: "گُرگ", tiles: ["گ", "ر", "گ"], reqLetters: ["گ", "ر", "اُ"], lesson: 10, syllables: ["گُرگ"], sounds: ["گـ", "ـُ", "ر", "گ"], emoji: "🐺", hint: "حیوان دشت و کوه" },
  { word: "سگ", vocalized: "سَگ", tiles: ["س", "گ"], reqLetters: ["س", "گ", "اَ"], lesson: 10, syllables: ["سَگ"], sounds: ["سـ", "ـَ", "گ"], emoji: "🐕", hint: "دوست باوفای چوپان" },
  { word: "برگ", vocalized: "بَرگ", tiles: ["ب", "ر", "گ"], reqLetters: ["ب", "ر", "گ", "اَ"], lesson: 10, syllables: ["بَرگ"], sounds: ["بـ", "ـَ", "ر", "گ"], emoji: "🍃", hint: "برگ سبز درخت" },
  { word: "پدر", vocalized: "پِدَر", tiles: ["پ", "د", "ر"], reqLetters: ["پ", "د", "ر", "اِ", "اَ"], lesson: 10, syllables: ["پِ", "دَر"], sounds: ["پـ", "ـِ", "د", "ـَ", "ر"], emoji: "👨", hint: "بابای مهربان" },
  { word: "پسر", vocalized: "پِسَر", tiles: ["پ", "س", "ر"], reqLetters: ["پ", "س", "ر", "اِ", "اَ"], lesson: 10, syllables: ["پِ", "سَر"], sounds: ["پـ", "ـِ", "سـ", "ـَ", "ر"], emoji: "👦", hint: "آقا پسر گل" },
  { word: "پنیر", vocalized: "پَنیر", tiles: ["پ", "ن", "ی", "ر"], reqLetters: ["پ", "ن", "ای", "ر", "اَ"], lesson: 10, syllables: ["پَ", "نیر"], sounds: ["پـ", "ـَ", "نـ", "یـ", "ر"], emoji: "🧀", hint: "پنیر و گردو در صبحانه" },
  { word: "بزرگ", vocalized: "بُزُرگ", tiles: ["ب", "ز", "ر", "گ"], reqLetters: ["ب", "ز", "ر", "گ", "اُ"], lesson: 10, syllables: ["بُ", "زُرگ"], sounds: ["بـ", "ـُ", "ز", "ـُ", "ر", "گ"], emoji: "🐘", hint: "مخالف کوچک" },
  { word: "رنگ", vocalized: "رَنگ", tiles: ["ر", "ن", "گ"], reqLetters: ["ر", "ن", "گ", "اَ"], lesson: 10, syllables: ["رَنگ"], sounds: ["ر", "ـَ", "نـ", "گ"], emoji: "🎨", hint: "جعبه مدادرنگی" },
  { word: "گوشت", vocalized: "گوشت", tiles: ["گ", "و", "ش", "ت"], reqLetters: ["گ", "او", "ش", "ت"], lesson: 10, syllables: ["گوشت"], sounds: ["گـ", "او", "ش", "ت"], emoji: "🥩", hint: "غذای مقوی و پروتئینی" },
  { word: "پاک", vocalized: "پاک", tiles: ["پ", "ا", "ک"], reqLetters: ["پ", "آ", "ک"], lesson: 10, syllables: ["پاک"], sounds: ["پـ", "ا", "ک"], emoji: "✨", hint: "تمیز و بدون آلودگی" },
  { word: "پسته", vocalized: "پِستِه", tiles: ["پ", "س", "ت", "ه"], reqLetters: ["پ", "س", "ت", "اِ"], lesson: 10, syllables: ["پِس", "تِه"], sounds: ["پـ", "ـِ", "سـ", "تـ", "ـِ"], emoji: "🥜", hint: "آجیل خندان ایرانی" },
  { word: "گندم", vocalized: "گَندُم", tiles: ["گ", "ن", "د", "م"], reqLetters: ["گ", "ن", "د", "م", "اَ", "اُ"], lesson: 10, syllables: ["گَن", "دُم"], sounds: ["گـ", "ـَ", "نـ", "د", "ـُ", "م"], emoji: "🌾", hint: "خوشه‌های طلایی در مزرعه" },
  { word: "گاو", vocalized: "گاو", tiles: ["گ", "ا", "و"], reqLetters: ["گ", "آ", "و"], lesson: 10, syllables: ["گاو"], sounds: ["گـ", "ا", "و"], emoji: "🐄", hint: "حیوان اهلی که به ما شیر می‌دهد" },
  { word: "پاییز", vocalized: "پاییز", tiles: ["پ", "ا", "ی", "ی", "ز"], reqLetters: ["پ", "آ", "ی", "ای", "ز"], lesson: 10, syllables: ["پا", "ییز"], sounds: ["پـ", "ا", "یـ", "یـ", "ز"], emoji: "🍂", hint: "فصل برگ‌های رنگارنگ و باز شدن مدارس" },
  { word: "پرواز", vocalized: "پَرواز", tiles: ["پ", "ر", "و", "ا", "ز"], reqLetters: ["پ", "ر", "و", "آ", "ز", "اَ"], lesson: 10, syllables: ["پَر", "واز"], sounds: ["پـ", "ـَ", "ر", "و", "ا", "ز"], emoji: "🕊️", hint: "اوج گرفتن پرنده در آسمان" },
  { word: "پر", vocalized: "پَر", tiles: ["پ", "ر"], reqLetters: ["پ", "ر", "اَ"], lesson: 10, syllables: ["پَر"], sounds: ["پـ", "ـَ", "ر"], emoji: "🪶", hint: "پر سبک و نرم پرندگان" },
  { word: "پرستو", vocalized: "پَرَستو", tiles: ["پ", "ر", "س", "ت", "و"], reqLetters: ["پ", "ر", "س", "ت", "او", "اَ"], lesson: 10, syllables: ["پـَ", "رَس", "تو"], sounds: ["پـ", "ـَ", "ر", "ـَ", "سـ", "تـ", "او"], emoji: "🐦", hint: "پرنده مهاجر و خوش‌خبر بهار" },
  { word: "پرنده", vocalized: "پَرَندِه", tiles: ["پ", "ر", "ن", "د", "ه"], reqLetters: ["پ", "ر", "ن", "د", "اَ", "اِ"], lesson: 10, syllables: ["پـَ", "رَن", "دِه"], sounds: ["پـ", "ـَ", "ر", "ـَ", "نـ", "د", "ـِ"], emoji: "🦜", hint: "جانوری که بال دارد و پرواز می‌کند" },
  { word: "گوزن", vocalized: "گَوَزن", tiles: ["گ", "و", "ز", "ن"], reqLetters: ["گ", "و", "ز", "ن", "اَ"], lesson: 10, syllables: ["گـَ", "وَزن"], sounds: ["گـ", "ـَ", "و", "ـَ", "ز", "ن"], emoji: "🦌", hint: "حیوان شاخ‌دار و زیبای جنگل" },
  { word: "گوش", vocalized: "گوش", tiles: ["گ", "و", "ش"], reqLetters: ["گ", "او", "ش"], lesson: 10, syllables: ["گوش"], sounds: ["گـ", "او", "ش"], emoji: "👂", hint: "با آن صداها را می‌شنویم" },
  { word: "انگشت", vocalized: "اَنگُشت", tiles: ["ا", "ن", "گ", "ش", "ت"], reqLetters: ["ن", "گ", "ش", "ت", "اَ", "اُ"], lesson: 10, syllables: ["اَن", "گُشت"], sounds: ["اَ", "نـ", "گـ", "ـُ", "شـ", "ت"], emoji: "☝️", hint: "هر دست پنج تا از آن دارد" },
  { word: "انگور", vocalized: "اَنگور", tiles: ["ا", "ن", "گ", "و", "ر"], reqLetters: ["ن", "گ", "او", "ر", "اَ"], lesson: 10, syllables: ["اَن", "گور"], sounds: ["اَ", "نـ", "گـ", "او", "ر"], emoji: "🍇", hint: "میوه خوشه‌ای و شیرین" },

  // ==========================================
  // درس ۱۱: فـ ف - خـ خ
  // ==========================================
  { word: "برف", vocalized: "بَرف", tiles: ["ب", "ر", "ف"], reqLetters: ["ب", "ر", "ف", "اَ"], lesson: 11, syllables: ["بَرف"], sounds: ["بـ", "ـَ", "ر", "ف"], emoji: "❄️", hint: "دانه‌های سپید زمستانی" },
  { word: "درخت", vocalized: "دِرَخت", tiles: ["د", "ر", "خ", "ت"], reqLetters: ["د", "ر", "خ", "ت", "اِ", "اَ"], lesson: 11, syllables: ["دِ", "رَخت"], sounds: ["د", "ـِ", "ر", "ـَ", "خ", "ت"], emoji: "🌳", hint: "دوست سبز ما" },
  { word: "خانه", vocalized: "خانِه", tiles: ["خ", "ا", "ن", "ه"], reqLetters: ["خ", "آ", "ن", "اِ"], lesson: 11, syllables: ["خا", "نِه"], sounds: ["خـ", "ا", "نـ", "ـِ"], emoji: "🏠", hint: "کانون گرم خانواده" },
  { word: "خروس", vocalized: "خُروس", tiles: ["خ", "ر", "و", "س"], reqLetters: ["خ", "ر", "او", "س", "اُ"], lesson: 11, syllables: ["خُ", "روس"], sounds: ["خـ", "ـُ", "ر", "او", "س"], emoji: "🐓", hint: "پرنده سحرخیز با تاج قرمز" },
  { word: "آفتاب", vocalized: "آفْتاب", tiles: ["آ", "ف", "ت", "ا", "ب"], reqLetters: ["آ", "ف", "ت", "ب"], lesson: 11, syllables: ["آف", "تاب"], sounds: ["آ", "فـ", "تـ", "ا", "ب"], emoji: "☀️", hint: "نور گرم خورشید" },
  { word: "کیف", vocalized: "کیف", tiles: ["ک", "ی", "ف"], reqLetters: ["ک", "ای", "ف"], lesson: 11, syllables: ["کیف"], sounds: ["کـ", "یـ", "ف"], emoji: "🎒", hint: "کیف مدرسه" },
  { word: "کفش", vocalized: "کَفش", tiles: ["ک", "ف", "ش"], reqLetters: ["ک", "ف", "ش", "اَ"], lesson: 11, syllables: ["کَفش"], sounds: ["کـ", "ـَ", "فـ", "ش"], emoji: "👟", hint: "به پا می‌کنیم" },
  { word: "فرش", vocalized: "فَرش", tiles: ["ف", "ر", "ش"], reqLetters: ["ف", "ر", "ش", "اَ"], lesson: 11, syllables: ["فَرش"], sounds: ["فـ", "ـَ", "ر", "ش"], emoji: "🧶", hint: "قالی کف اتاق" },
  { word: "شاخه", vocalized: "شاخِه", tiles: ["ش", "ا", "خ", "ه"], reqLetters: ["ش", "آ", "خ", "اِ"], lesson: 11, syllables: ["شا", "خِه"], sounds: ["شـ", "ا", "خـ", "ـِ"], emoji: "🌿", hint: "شاخه پرشکوفه درخت" },
  { word: "سرخ", vocalized: "سُرخ", tiles: ["س", "ر", "خ"], reqLetters: ["س", "ر", "خ", "اُ"], lesson: 11, syllables: ["سُرخ"], sounds: ["سـ", "ـُ", "ر", "خ"], emoji: "🔴", hint: "رنگ قرمز گل لاله" },
  { word: "فردا", vocalized: "فَردا", tiles: ["ف", "ر", "د", "ا"], reqLetters: ["ف", "ر", "د", "آ", "اَ"], lesson: 11, syllables: ["فَر", "دا"], sounds: ["فـ", "ـَ", "ر", "د", "ا"], emoji: "🌅", hint: "روز آینده" },
  { word: "خیار", vocalized: "خِیار", tiles: ["خ", "ی", "ا", "ر"], reqLetters: ["خ", "ی", "آ", "ر", "اِ"], lesson: 11, syllables: ["خِ", "یار"], sounds: ["خـ", "ـِ", "یـ", "ا", "ر"], emoji: "🥒", hint: "میوه خنک و سبز" },
  { word: "خرس", vocalized: "خِرس", tiles: ["خ", "ر", "س"], reqLetters: ["خ", "ر", "س", "اِ"], lesson: 11, syllables: ["خِرس"], sounds: ["خـ", "ـِ", "ر", "س"], emoji: "🐻", hint: "حیوان قهوه‌ای جنگل" },
  { word: "یخ", vocalized: "یَخ", tiles: ["ی", "خ"], reqLetters: ["ی", "خ", "اَ"], lesson: 11, syllables: ["یَخ"], sounds: ["یـ", "ـَ", "خ"], emoji: "🧊", hint: "آب منجمد و بسیار سرد" },
  { word: "فرفره", vocalized: "فِرفِرِه", tiles: ["ف", "ر", "ف", "ر", "ه"], reqLetters: ["ف", "ر", "اِ"], lesson: 11, syllables: ["فِر", "فِ", "رِه"], sounds: ["فـ", "ـِ", "ر", "فـ", "ـِ", "ر", "ـِ"], emoji: "🎡", hint: "با باد می‌چرخد" },
  { word: "خرگوش", vocalized: "خَرگوش", tiles: ["خ", "ر", "گ", "و", "ش"], reqLetters: ["خ", "ر", "گ", "او", "ش", "اَ"], lesson: 11, syllables: ["خَر", "گوش"], sounds: ["خـ", "ـَ", "ر", "گـ", "او", "ش"], emoji: "🐰", hint: "حیوان گوش‌دراز و دوستدار هویج" },
  { word: "استخر", vocalized: "اِستَخر", tiles: ["ا", "س", "ت", "خ", "ر"], reqLetters: ["س", "ت", "خ", "ر", "اِ", "اَ"], lesson: 11, syllables: ["اِس", "تَخر"], sounds: ["اِ", "سـ", "تـ", "ـَ", "خـ", "ر"], emoji: "🏊", hint: "استخر نرده دارد و آب دارد" },
  { word: "سفید", vocalized: "سِفید", tiles: ["س", "ف", "ی", "د"], reqLetters: ["س", "ف", "ای", "د", "اِ"], lesson: 11, syllables: ["سِ", "فید"], sounds: ["سـ", "ـِ", "فـ", "یـ", "د"], emoji: "⬜", hint: "رنگ برف و شیر" },
  { word: "فرشته", vocalized: "فِرِشتِه", tiles: ["ف", "ر", "ش", "ت", "ه"], reqLetters: ["ف", "ر", "ش", "ت", "اِ"], lesson: 11, syllables: ["فِ", "رِش", "تِه"], sounds: ["فـ", "ـِ", "ر", "ـِ", "شـ", "تـ", "ـِ"], emoji: "👼", hint: "فرزانه و فرشته آدم‌برفی درست می‌کنند" },
  { word: "ملخ", vocalized: "مَلَخ", tiles: ["م", "ل", "خ"], reqLetters: ["م", "ل", "خ", "اَ"], lesson: 12, syllables: ["مـَ", "لَخ"], sounds: ["مـ", "ـَ", "لـ", "ـَ", "خ"], emoji: "🦗", hint: "حشره سبز روی شاخه درخت" },
  { word: "رودخانه", vocalized: "رودخانِه", tiles: ["ر", "و", "د", "خ", "ا", "ن", "ه"], reqLetters: ["ر", "او", "د", "خ", "آ", "ن", "اِ"], lesson: 11, syllables: ["رود", "خا", "نِه"], sounds: ["ر", "او", "د", "خـ", "ا", "نـ", "ـِ"], emoji: "🏞️", hint: "درخت کنار رودخانه است" },
  { word: "گوسفند", vocalized: "گوسفَند", tiles: ["گ", "و", "س", "ف", "ن", "د"], reqLetters: ["گ", "او", "س", "ف", "ن", "د", "اَ"], lesson: 11, syllables: ["گوس", "فَند"], sounds: ["گـ", "او", "سـ", "فـ", "ـَ", "نـ", "د"], emoji: "🐑", hint: "حیوان پشمالو در چراگاه" },

  // ==========================================
  // درس ۱۲: قـ ق - لـ ل
  // ==========================================
  { word: "بلبل", vocalized: "بُلبُل", tiles: ["ب", "ل", "ب", "ل"], reqLetters: ["ب", "ل", "اُ"], lesson: 12, syllables: ["بُل", "بُل"], sounds: ["بـ", "ـُ", "لـ", "بـ", "ـُ", "ل"], emoji: "🐦", hint: "پرنده خوش‌آواز" },
  { word: "پل", vocalized: "پُل", tiles: ["پ", "ل"], reqLetters: ["پ", "ل", "اُ"], lesson: 12, syllables: ["پُل"], sounds: ["پـ", "ـُ", "ل"], emoji: "🌉", hint: "گذر از روی رودخانه" },
  { word: "پلنگ", vocalized: "پَلَنگ", tiles: ["پ", "ل", "ن", "گ"], reqLetters: ["پ", "ل", "ن", "گ", "اَ"], lesson: 12, syllables: ["پـَ", "لَنگ"], sounds: ["پـ", "ـَ", "لـ", "ـَ", "نـ", "گ"], emoji: "🐆", hint: "حیوان تیزپا و خالدار کوهستان" },
  { word: "قاشق", vocalized: "قاشُق", tiles: ["ق", "ا", "ش", "ق"], reqLetters: ["ق", "آ", "ش", "اُ"], lesson: 12, syllables: ["قا", "شُق"], sounds: ["قـ", "ا", "شـ", "ـُ", "ق"], emoji: "🥄", hint: "برای غذا خوردن" },
  { word: "قایق", vocalized: "قایِق", tiles: ["ق", "ا", "ی", "ق"], reqLetters: ["ق", "آ", "ی", "اِ"], lesson: 12, syllables: ["قا", "یِق"], sounds: ["قـ", "ا", "یـ", "ـِ", "ق"], emoji: "⛵", hint: "حرکت روی آب" },
  { word: "قلم", vocalized: "قَلَم", tiles: ["ق", "ل", "م"], reqLetters: ["ق", "ل", "م", "اَ"], lesson: 12, syllables: ["قـَ", "لَم"], sounds: ["قـ", "ـَ", "لـ", "ـَ", "م"], emoji: "✏️", hint: "ابزار نوشتن" },
  { word: "لک‌لک", vocalized: "لَک‌لَک", tiles: ["ل", "ک", "ل", "ک"], reqLetters: ["ل", "ک", "اَ"], lesson: 12, syllables: ["لَک", "لَک"], sounds: ["لـ", "ـَ", "کـ", "لـ", "ـَ", "ک"], emoji: "🦩", hint: "پرنده با پاهای دراز" },
  { word: "اتاق", vocalized: "اُتاق", tiles: ["ا", "ت", "ا", "ق"], reqLetters: ["اُ", "ت", "آ", "ق"], lesson: 12, syllables: ["اُ", "تاق"], sounds: ["اُ", "تـ", "ا", "ق"], emoji: "🛏️", hint: "اتاق خواب مرتب" },
  { word: "دلقک", vocalized: "دَلقَک", tiles: ["د", "ل", "ق", "ک"], reqLetters: ["د", "ل", "ق", "ک", "اَ"], lesson: 12, syllables: ["دَل", "قَک"], sounds: ["د", "ـَ", "لـ", "قـ", "ـَ", "ک"], emoji: "🤡", hint: "شادی‌آفرین سیرک" },
  { word: "بال", vocalized: "بال", tiles: ["ب", "ا", "ل"], reqLetters: ["ب", "آ", "ل"], lesson: 12, syllables: ["بال"], sounds: ["بـ", "ا", "ل"], emoji: "🪽", hint: "پرندگان با آن پرواز می‌کنند" },
  { word: "لباس", vocalized: "لِباس", tiles: ["ل", "ب", "ا", "س"], reqLetters: ["ل", "ب", "آ", "س", "اِ"], lesson: 12, syllables: ["لِ", "باس"], sounds: ["لـ", "ـِ", "بـ", "ا", "س"], emoji: "👕", hint: "پوشاک تمیز ما" },
  { word: "لب", vocalized: "لَب", tiles: ["ل", "ب"], reqLetters: ["ل", "ب", "اَ"], lesson: 12, syllables: ["لَب"], sounds: ["لـ", "ـَ", "ب"], emoji: "👄", hint: "با آن لبخند می‌زنیم" },
  { word: "شال", vocalized: "شال", tiles: ["ش", "ا", "ل"], reqLetters: ["ش", "آ", "ل"], lesson: 12, syllables: ["شال"], sounds: ["شـ", "ا", "ل"], emoji: "🧣", hint: "شال‌گردن زمستانی" },
  { word: "گل", vocalized: "گُل", tiles: ["گ", "ل"], reqLetters: ["گ", "ل", "اُ"], lesson: 12, syllables: ["گُل"], sounds: ["گـ", "ـُ", "ل"], emoji: "🌸", hint: "گل سرخ بهاری" },
  { word: "گلدان", vocalized: "گُلدان", tiles: ["گ", "ل", "د", "ا", "ن"], reqLetters: ["گ", "ل", "د", "آ", "ن", "اُ"], lesson: 12, syllables: ["گُل", "دان"], sounds: ["گـ", "ـُ", "لـ", "د", "ا", "ن"], emoji: "🪴", hint: "ظرف گل‌های زیبا" },
  { word: "قند", vocalized: "قَند", tiles: ["ق", "ن", "د"], reqLetters: ["ق", "ن", "د", "اَ"], lesson: 12, syllables: ["قَند"], sounds: ["قـ", "ـَ", "نـ", "د"], emoji: "🧊", hint: "حبه شیرین کنار چای" },
  { word: "لاله", vocalized: "لالِه", tiles: ["ل", "ا", "ل", "ه"], reqLetters: ["ل", "آ", "اِ"], lesson: 12, syllables: ["لا", "لِه"], sounds: ["لـ", "ا", "لـ", "ـِ"], emoji: "🌷", hint: "گل لاله سرخ" },
  { word: "پول", vocalized: "پول", tiles: ["پ", "و", "ل"], reqLetters: ["پ", "او", "ل"], lesson: 12, syllables: ["پول"], sounds: ["پـ", "او", "ل"], emoji: "🪙", hint: "سکه‌ها و اسکناس‌ها" },
  { word: "فیل", vocalized: "فیل", tiles: ["ف", "ی", "ل"], reqLetters: ["ف", "ای", "ل"], lesson: 12, syllables: ["فیل"], sounds: ["فـ", "یـ", "ل"], emoji: "🐘", hint: "بزرگ‌ترین جانور خشکی با خرطوم دراز" },
  { word: "کلاس", vocalized: "کِلاس", tiles: ["ک", "ل", "ا", "س"], reqLetters: ["ک", "ل", "آ", "س", "اِ"], lesson: 12, syllables: ["کِ", "لاس"], sounds: ["کـ", "ـِ", "لـ", "ا", "س"], emoji: "🏫", hint: "اتاق درس خواندن در مدرسه" },
  { word: "بشقاب", vocalized: "بُشقاب", tiles: ["ب", "ش", "ق", "ا", "ب"], reqLetters: ["ب", "ش", "ق", "آ", "اُ"], lesson: 12, syllables: ["بُش", "قاب"], sounds: ["بـ", "ـُ", "شـ", "قـ", "ا", "ب"], emoji: "🍽️", hint: "ظرف غذاخوری (درس همکاری)" },
  { word: "قوری", vocalized: "قوری", tiles: ["ق", "و", "ر", "ی"], reqLetters: ["ق", "او", "ر", "ای"], lesson: 12, syllables: ["قو", "ری"], sounds: ["قـ", "او", "ر", "ی"], emoji: "🫖", hint: "ظرف دم کردن چای" },
  { word: "قندان", vocalized: "قَندان", tiles: ["ق", "ن", "د", "ا", "ن"], reqLetters: ["ق", "ن", "د", "آ", "اَ"], lesson: 12, syllables: ["قَن", "دان"], sounds: ["قـ", "ـَ", "نـ", "د", "ا", "ن"], emoji: "🥣", hint: "ظرف نگهداری حبه‌های قند" },
  { word: "استکان", vocalized: "اِستِکان", tiles: ["ا", "س", "ت", "ک", "ا", "ن"], reqLetters: ["س", "ت", "ک", "آ", "ن", "اِ"], lesson: 9, syllables: ["اِس", "تِ", "کان"], sounds: ["اِ", "سـ", "تـ", "ـِ", "کـ", "ا", "ن"], emoji: "☕", hint: "لیوان کوچک چای‌خوری" },
  { word: "لانه", vocalized: "لانِه", tiles: ["ل", "ا", "ن", "ه"], reqLetters: ["ل", "آ", "ن", "اِ"], lesson: 12, syllables: ["لا", "نِه"], sounds: ["لـ", "ا", "نـ", "ـِ"], emoji: "🪺", hint: "خانه پرندگان روی شاخه درخت" },
  { word: "سلام", vocalized: "سَلام", tiles: ["س", "ل", "ا", "م"], reqLetters: ["س", "ل", "آ", "م", "اَ"], lesson: 12, syllables: ["سـَ", "لام"], sounds: ["سـ", "ـَ", "لـ", "ا", "م"], emoji: "👋", hint: "درود و احوالپرسی با ادب" },
  { word: "لبخند", vocalized: "لَبخَند", tiles: ["ل", "ب", "خ", "ن", "د"], reqLetters: ["ل", "ب", "خ", "ن", "د", "اَ"], lesson: 12, syllables: ["لَب", "خَند"], sounds: ["لـ", "ـَ", "بـ", "خـ", "ـَ", "نـ", "د"], emoji: "😊", hint: "گل لبخند زد" },
  { word: "آلو", vocalized: "آلو", tiles: ["آ", "ل", "و"], reqLetters: ["آ", "ل", "او"], lesson: 12, syllables: ["آ", "لو"], sounds: ["آ", "لـ", "او"], emoji: "🍑", hint: "میوه ترش و شیرین تابستانی" },
  { word: "زردآلو", vocalized: "زَردآلو", tiles: ["ز", "ر", "د", "آ", "ل", "و"], reqLetters: ["ز", "ر", "د", "آ", "ل", "او", "اَ"], lesson: 12, syllables: ["زَرد", "آ", "لو"], sounds: ["ز", "ـَ", "ر", "د", "آ", "لـ", "او"], emoji: "🍑", hint: "میوه زرد و خوش‌مزه" },
  { word: "لیوان", vocalized: "لیوان", tiles: ["ل", "ی", "و", "ا", "ن"], reqLetters: ["ل", "ای", "و", "آ", "ن"], lesson: 12, syllables: ["لی", "وان"], sounds: ["لـ", "یـ", "و", "ا", "ن"], emoji: "🥛", hint: "ظرف نوشیدن آب و شیر" },

  // ==========================================
  // درس ۱۳: جـ ج - وِ استثنا (و با صدای اُ)
  // ==========================================
  { word: "جوجه", vocalized: "جوجِه", tiles: ["ج", "و", "ج", "ه"], reqLetters: ["ج", "او", "اِ"], lesson: 13, syllables: ["جو", "جِه"], sounds: ["جـ", "او", "جـ", "ـِ"], emoji: "🐥", hint: "بچه پرنده زرد طلایی" },
  { word: "کاج", vocalized: "کاج", tiles: ["ک", "ا", "ج"], reqLetters: ["ک", "آ", "ج"], lesson: 13, syllables: ["کاج"], sounds: ["کـ", "ا", "ج"], emoji: "🌲", hint: "درخت همیشه سرسبز" },
  { word: "جوراب", vocalized: "جوراب", tiles: ["ج", "و", "ر", "ا", "ب"], reqLetters: ["ج", "او", "ر", "آ", "ب"], lesson: 13, syllables: ["جو", "راب"], sounds: ["جـ", "او", "ر", "ا", "ب"], emoji: "🧦", hint: "پیش از کفش می‌پوشیم" },
  { word: "پنجره", vocalized: "پَنجِرِه", tiles: ["پ", "ن", "ج", "ر", "ه"], reqLetters: ["پ", "ن", "ج", "ر", "اَ", "اِ"], lesson: 13, syllables: ["پَن", "جِ", "رِه"], sounds: ["پـ", "ـَ", "نـ", "جـ", "ـِ", "ر", "ـِ"], emoji: "🪟", hint: "نورگیر اتاق" },
  { word: "جشن", vocalized: "جَشن", tiles: ["ج", "ش", "ن"], reqLetters: ["ج", "ش", "ن", "اَ"], lesson: 13, syllables: ["جَشن"], sounds: ["جـ", "ـَ", "شـ", "ن"], emoji: "🎉", hint: "جشن الفبا و تولد" },
  { word: "جارو", vocalized: "جارو", tiles: ["ج", "ا", "ر", "و"], reqLetters: ["ج", "آ", "ر", "او"], lesson: 13, syllables: ["جا", "رو"], sounds: ["جـ", "ا", "ر", "او"], emoji: "🧹", hint: "پاکیزه کردن خانه" },
  { word: "تاج", vocalized: "تاج", tiles: ["ت", "ا", "ج"], reqLetters: ["ت", "آ", "ج"], lesson: 13, syllables: ["تاج"], sounds: ["تـ", "ا", "ج"], emoji: "👑", hint: "کلاه نگین‌دار شاهان" },
  { word: "فنجان", vocalized: "فِنجان", tiles: ["ف", "ن", "ج", "ا", "ن"], reqLetters: ["ف", "ن", "ج", "آ", "اِ"], lesson: 13, syllables: ["فِن", "جان"], sounds: ["فـ", "ـِ", "نـ", "جـ", "ا", "ن"], emoji: "☕", hint: "نوشیدن چای" },
  { word: "برنج", vocalized: "بِرِنج", tiles: ["ب", "ر", "ن", "ج"], reqLetters: ["ب", "ر", "ن", "ج", "اِ"], lesson: 13, syllables: ["بِ", "رِنج"], sounds: ["بـ", "ـِ", "ر", "ـِ", "نـ", "ج"], emoji: "🍚", hint: "شالیزار سرسبز" },
  { word: "جنگل", vocalized: "جَنگَل", tiles: ["ج", "ن", "گ", "ل"], reqLetters: ["ج", "ن", "گ", "ل", "اَ"], lesson: 13, syllables: ["جَن", "گَل"], sounds: ["جـ", "ـَ", "نـ", "گـ", "ـَ", "ل"], emoji: "🌲", hint: "پر از درختان سرسبز و حیوانات" },
  { word: "خورشید", vocalized: "خورشید", tiles: ["خ", "و", "ر", "ش", "ی", "د"], reqLetters: ["خ", "وُ", "ر", "ش", "ای", "د"], lesson: 13, syllables: ["خُر", "شید"], sounds: ["خـ", "ـُ", "ر", "شـ", "یـ", "د"], emoji: "☀️", hint: "ستاره نورانی و گرم‌بخش آسمان (وِ استثنا)" },
  { word: "دو", vocalized: "دو", tiles: ["د", "و"], reqLetters: ["د", "وُ"], lesson: 13, syllables: ["دُ"], sounds: ["د", "ـُ"], emoji: "2️⃣", hint: "عدد دو (وِ استثنا)" },
  { word: "تو", vocalized: "تو", tiles: ["ت", "و"], reqLetters: ["ت", "وُ"], lesson: 13, syllables: ["تُ"], sounds: ["تـ", "ـُ"], emoji: "👆", hint: "تو دوست خوب منی (وِ استثنا)" },
  { word: "نوک", vocalized: "نوک", tiles: ["ن", "و", "ک"], reqLetters: ["ن", "وُ", "ک"], lesson: 13, syllables: ["نُک"], sounds: ["نـ", "ـُ", "ک"], emoji: "🐦", hint: "منقار پرنده یا نوک مداد (وِ استثنا)" },
  { word: "نخود", vocalized: "نُخود", tiles: ["ن", "خ", "و", "د"], reqLetters: ["ن", "خ", "وُ", "د", "اُ"], lesson: 13, syllables: ["نُ", "خُد"], sounds: ["نـ", "ـُ", "خـ", "ـُ", "د"], emoji: "🫘", hint: "حبوبات خوشمزه آش و آبگوشت (وِ استثنا)" },
  { word: "خوش", vocalized: "خوش", tiles: ["خ", "و", "ش"], reqLetters: ["خ", "وُ", "ش"], lesson: 13, syllables: ["خُش"], sounds: ["خـ", "ـُ", "ش"], emoji: "😊", hint: "خوشحال و خوشمزه (وِ استثنا)" },
  { word: "جلو", vocalized: "جِلو", tiles: ["ج", "ل", "و"], reqLetters: ["ج", "ل", "وُ", "اِ"], lesson: 13, syllables: ["جِ", "لُ"], sounds: ["جـ", "ـِ", "لـ", "ـُ"], emoji: "⬆️", hint: "مخالف عقب (وِ استثنا)" },
  { word: "خودکار", vocalized: "خودکار", tiles: ["خ", "و", "د", "ک", "ا", "ر"], reqLetters: ["خ", "وُ", "د", "ک", "آ", "ر"], lesson: 13, syllables: ["خُد", "کار"], sounds: ["خـ", "ـُ", "د", "کـ", "ا", "ر"], emoji: "🖊️", hint: "وسیله نوشتن با جوهر (وِ استثنا)" },
  { word: "نارنج", vocalized: "نارِنج", tiles: ["ن", "ا", "ر", "ن", "ج"], reqLetters: ["ن", "آ", "ر", "ج", "اِ"], lesson: 13, syllables: ["نا", "رِنج"], sounds: ["نـ", "ا", "ر", "ـِ", "نـ", "ج"], emoji: "🍊", hint: "میوه خوش‌عطر و ترش (درس ۱۳)" },
  { word: "گنجشک", vocalized: "گُنجِشک", tiles: ["گ", "ن", "ج", "ش", "ک"], reqLetters: ["گ", "ن", "ج", "ش", "ک", "اُ", "اِ"], lesson: 13, syllables: ["گُن", "جِشک"], sounds: ["گـ", "ـُ", "نـ", "جـ", "ـِ", "شـ", "ک"], emoji: "🐦", hint: "پرنده کوچک و جیک‌جیک‌کنان" },
  { word: "شالیزار", vocalized: "شالیزار", tiles: ["ش", "ا", "ل", "ی", "ز", "ا", "ر"], reqLetters: ["ش", "آ", "ل", "ای", "ز", "ر"], lesson: 12, syllables: ["شا", "لی", "زار"], sounds: ["شـ", "ا", "لـ", "یـ", "ز", "ا", "ر"], emoji: "🌾", hint: "مزرعه سرسبز برنج" },
  { word: "پنج", vocalized: "پَنج", tiles: ["پ", "ن", "ج"], reqLetters: ["پ", "ن", "ج", "اَ"], lesson: 13, syllables: ["پَنج"], sounds: ["پـ", "ـَ", "نـ", "ج"], emoji: "5️⃣", hint: "تعداد انگشتان یک دست" },
  { word: "خورد", vocalized: "خورد", tiles: ["خ", "و", "ر", "د"], reqLetters: ["خ", "وُ", "ر", "د"], lesson: 13, syllables: ["خُرد"], sounds: ["خـ", "ـُ", "ر", "د"], emoji: "🍽️", hint: "خروس دانه را خورد (اُ استثنا)" },
  { word: "روشن", vocalized: "روشَن", tiles: ["ر", "و", "ش", "ن"], reqLetters: ["ر", "و", "ش", "ن", "اَ"], lesson: 9, syllables: ["رو", "شَن"], sounds: ["ر", "و", "شـ", "ـَ", "ن"], emoji: "💡", hint: "خورشید زمین را روشن کرد" },

  // ==========================================
  // درس ۱۴: هـ ـهـ ـه ه - چـ چ
  // ==========================================
  { word: "کوه", vocalized: "کوه", tiles: ["ک", "و", "ه"], reqLetters: ["ک", "او", "ه"], lesson: 14, syllables: ["کوه"], sounds: ["کـ", "او", "ه"], emoji: "⛰️", hint: "کوه استوار دماوند" },
  { word: "کاهو", vocalized: "کاهو", tiles: ["ک", "ا", "ه", "و"], reqLetters: ["ک", "آ", "ه", "او"], lesson: 14, syllables: ["کا", "هو"], sounds: ["کـ", "ا", "هـ", "او"], emoji: "🥬", hint: "سبزی سالاد" },
  { word: "چشم", vocalized: "چَشم", tiles: ["چ", "ش", "م"], reqLetters: ["چ", "ش", "م", "اَ"], lesson: 14, syllables: ["چَشم"], sounds: ["چـ", "ـَ", "شـ", "م"], emoji: "👁️", hint: "با آن زیبایی‌ها را می‌بینیم" },
  { word: "چتر", vocalized: "چَتر", tiles: ["چ", "ت", "ر"], reqLetters: ["چ", "ت", "ر", "اَ"], lesson: 14, syllables: ["چَتر"], sounds: ["چـ", "ـَ", "تـ", "ر"], emoji: "☂️", hint: "زیر باران سرمان می‌گیریم" },
  { word: "چوب", vocalized: "چوب", tiles: ["چ", "و", "ب"], reqLetters: ["چ", "او", "ب"], lesson: 14, syllables: ["چوب"], sounds: ["چـ", "او", "ب"], emoji: "🪵", hint: "تنه محکم درخت" },
  { word: "قارچ", vocalized: "قارچ", tiles: ["ق", "ا", "ر", "چ"], reqLetters: ["ق", "آ", "ر", "چ"], lesson: 14, syllables: ["قارچ"], sounds: ["قـ", "ا", "ر", "چ"], emoji: "🍄", hint: "گیاه چترمانند کوه" },
  { word: "ماهی", vocalized: "ماهی", tiles: ["م", "ا", "ه", "ی"], reqLetters: ["م", "آ", "ه", "ای"], lesson: 14, syllables: ["ما", "هی"], sounds: ["مـ", "ا", "هـ", "ی"], emoji: "🐟", hint: "جانور شناگر در آب" },
  { word: "آهو", vocalized: "آهو", tiles: ["آ", "ه", "و"], reqLetters: ["آ", "ه", "او"], lesson: 14, syllables: ["آ", "هو"], sounds: ["آ", "هـ", "او"], emoji: "🦌", hint: "حیوان زیبا و تیزپا" },
  { word: "بهار", vocalized: "بَهار", tiles: ["ب", "ه", "ا", "ر"], reqLetters: ["ب", "ه", "آ", "ر", "اَ"], lesson: 14, syllables: ["بـَ", "هار"], sounds: ["بـ", "ـَ", "هـ", "ا", "ر"], emoji: "🌸", hint: "فصل شکوفه‌های شاد" },
  { word: "شهر", vocalized: "شَهر", tiles: ["ش", "ه", "ر"], reqLetters: ["ش", "ه", "ر", "اَ"], lesson: 14, syllables: ["شَهر"], sounds: ["شـ", "ـَ", "هـ", "ر"], emoji: "🏙️", hint: "ساختمان‌ها و خیابان‌ها" },
  { word: "چای", vocalized: "چای", tiles: ["چ", "ا", "ی"], reqLetters: ["چ", "آ", "ی"], lesson: 14, syllables: ["چای"], sounds: ["چـ", "ا", "ی"], emoji: "🍵", hint: "نوشیدنی گرم" },
  { word: "پرچم", vocalized: "پَرچَم", tiles: ["پ", "ر", "چ", "م"], reqLetters: ["پ", "ر", "چ", "م", "اَ"], lesson: 14, syllables: ["پَر", "چَم"], sounds: ["پـ", "ـَ", "ر", "چـ", "ـَ", "م"], emoji: "🚩", hint: "نماد میهن عزیزمان" },
  { word: "هویج", vocalized: "هَویج", tiles: ["ه", "و", "ی", "ج"], reqLetters: ["ه", "و", "ای", "ج", "اَ"], lesson: 14, syllables: ["هـَ", "ویج"], sounds: ["هـ", "ـَ", "و", "یـ", "ج"], emoji: "🥕", hint: "سبزی نارنجی خوشمزه" },
  { word: "روباه", vocalized: "روباه", tiles: ["ر", "و", "ب", "ا", "ه"], reqLetters: ["ر", "او", "ب", "آ", "ه"], lesson: 14, syllables: ["رو", "باه"], sounds: ["ر", "او", "بـ", "ا", "ه"], emoji: "🦊", hint: "حیوان دم‌پشمالوی باهوش" },
  { word: "کوچه", vocalized: "کوچِه", tiles: ["ک", "و", "چ", "ه"], reqLetters: ["ک", "او", "چ", "اِ"], lesson: 14, syllables: ["کو", "چِه"], sounds: ["کـ", "او", "چـ", "ـِ"], emoji: "🏘️", hint: "کوچه زیبای خانه ما" },
  { word: "هواپیما", vocalized: "هَواپِیما", tiles: ["ه", "و", "ا", "پ", "ی", "م", "ا"], reqLetters: ["ه", "و", "آ", "پ", "ی", "م", "اَ", "اِ"], lesson: 14, syllables: ["هـَ", "وا", "پِی", "ما"], sounds: ["هـ", "ـَ", "و", "ا", "پـ", "ـِ", "یـ", "مـ", "ا"], emoji: "✈️", hint: "پرنده آهنی در آسمان" },
  { word: "سیاه", vocalized: "سِیاه", tiles: ["س", "ی", "ا", "ه"], reqLetters: ["س", "ی", "آ", "ه", "اِ"], lesson: 14, syllables: ["سِ", "یاه"], sounds: ["سـ", "ـِ", "یـ", "ا", "ه"], emoji: "⚫", hint: "رنگ شب و کلاغ" },
  { word: "مهتاب", vocalized: "مَهتاب", tiles: ["م", "ه", "ت", "ا", "ب"], reqLetters: ["م", "ه", "ت", "آ", "ب", "اَ"], lesson: 14, syllables: ["مَه", "تاب"], sounds: ["مـ", "ـَ", "هـ", "تـ", "ا", "ب"], emoji: "🌕", hint: "نور نقره‌ای ماه در شب (درس ۱۴)" },
  { word: "ماه", vocalized: "ماه", tiles: ["م", "ا", "ه"], reqLetters: ["م", "آ", "ه"], lesson: 14, syllables: ["ماه"], sounds: ["مـ", "ا", "ه"], emoji: "🌙", hint: "شب‌ها در آسمان می‌درخشد" },
  { word: "مهربان", vocalized: "مِهرَبان", tiles: ["م", "ه", "ر", "ب", "ا", "ن"], reqLetters: ["م", "ه", "ر", "ب", "آ", "ن", "اِ", "اَ"], lesson: 14, syllables: ["مِه", "رَ", "بان"], sounds: ["مـ", "ـِ", "هـ", "ر", "ـَ", "بـ", "ا", "ن"], emoji: "❤️", hint: "ای خدای مهربان" },
  { word: "چشمه", vocalized: "چِشمِه", tiles: ["چ", "ش", "م", "ه"], reqLetters: ["چ", "ش", "م", "اِ"], lesson: 14, syllables: ["چِش", "مِه"], sounds: ["چـ", "ـِ", "شـ", "مـ", "ـِ"], emoji: "⛲", hint: "آب زلالی که از دل زمین می‌جوشد" },
  { word: "چراگاه", vocalized: "چَراگاه", tiles: ["چ", "ر", "ا", "گ", "ا", "ه"], reqLetters: ["چ", "ر", "آ", "گ", "ه", "اَ"], lesson: 14, syllables: ["چـَ", "را", "گاه"], sounds: ["چـ", "ـَ", "ر", "ا", "گـ", "ا", "ه"], emoji: "🌿", hint: "دشت سرسبز چریدن گوسفندان" },
  { word: "چوپان", vocalized: "چوپان", tiles: ["چ", "و", "پ", "ا", "ن"], reqLetters: ["چ", "او", "پ", "آ", "ن"], lesson: 14, syllables: ["چو", "پان"], sounds: ["چـ", "او", "پـ", "ا", "ن"], emoji: "🧑‍🌾", hint: "نگهبان گله گوسفندان" },
  { word: "قوچ", vocalized: "قوچ", tiles: ["ق", "و", "چ"], reqLetters: ["ق", "او", "چ"], lesson: 14, syllables: ["قوچ"], sounds: ["قـ", "او", "چ"], emoji: "🐏", hint: "گوسفند نر شاخ‌دار کنار چشمه" },
  { word: "چادر", vocalized: "چادُر", tiles: ["چ", "ا", "د", "ر"], reqLetters: ["چ", "آ", "د", "ر", "اُ"], lesson: 14, syllables: ["چا", "دُر"], sounds: ["چـ", "ا", "د", "ـُ", "ر"], emoji: "⛺", hint: "چادر مسافرتی یا چادر نماز" },
  { word: "چاقو", vocalized: "چاقو", tiles: ["چ", "ا", "ق", "و"], reqLetters: ["چ", "آ", "ق", "او"], lesson: 14, syllables: ["چا", "قو"], sounds: ["چـ", "ا", "قـ", "او"], emoji: "🔪", hint: "وسیله بریدن میوه" },
  { word: "هلو", vocalized: "هُلو", tiles: ["ه", "ل", "و"], reqLetters: ["ه", "ل", "او", "اُ"], lesson: 14, syllables: ["هُ", "لو"], sounds: ["هـ", "ـُ", "لـ", "او"], emoji: "🍑", hint: "میوه خوش‌عطر تابستان" },
  { word: "همکاری", vocalized: "هَمکاری", tiles: ["ه", "م", "ک", "ا", "ر", "ی"], reqLetters: ["ه", "م", "ک", "آ", "ر", "ای", "اَ"], lesson: 14, syllables: ["هَم", "کا", "ری"], sounds: ["هـ", "ـَ", "مـ", "کـ", "ا", "ر", "ی"], emoji: "🤝", hint: "کمک کردن به یکدیگر در خانه" },

  // ==========================================
  // درس ۱۵: ژ - خوا (استثنا)
  // ==========================================
  { word: "مژده", vocalized: "مُژدِه", tiles: ["م", "ژ", "د", "ه"], reqLetters: ["م", "ژ", "د", "اُ", "اِ"], lesson: 15, syllables: ["مُژ", "دِه"], sounds: ["مـ", "ـُ", "ژ", "د", "ـِ"], emoji: "💌", hint: "خبر بسیار خوشحال‌کننده" },
  { word: "پژمرده", vocalized: "پَژمُردِه", tiles: ["پ", "ژ", "م", "ر", "د", "ه"], reqLetters: ["پ", "ژ", "م", "ر", "د", "اَ", "اُ", "اِ"], lesson: 15, syllables: ["پَژ", "مُر", "دِه"], sounds: ["پـ", "ـَ", "ژ", "مـ", "ـُ", "ر", "د", "ـِ"], emoji: "🥀", hint: "گل تشنه و بی‌حال" },
  { word: "ژاله", vocalized: "ژالِه", tiles: ["ژ", "ا", "ل", "ه"], reqLetters: ["ژ", "آ", "ل", "اِ"], lesson: 15, syllables: ["ژا", "لِه"], sounds: ["ژ", "ا", "لـ", "ـِ"], emoji: "💧", hint: "شبنم صبحگاهی روی برگ" },
  { word: "بیژن", vocalized: "بیژَن", tiles: ["ب", "ی", "ژ", "ن"], reqLetters: ["ب", "ای", "ژ", "ن", "اَ"], lesson: 15, syllables: ["بی", "ژَن"], sounds: ["بـ", "یـ", "ژ", "ـَ", "ن"], emoji: "👦", hint: "نام پسر قهرمان شاهنامه" },
  { word: "ژاکت", vocalized: "ژاکِت", tiles: ["ژ", "ا", "ک", "ت"], reqLetters: ["ژ", "آ", "ک", "ت", "اِ"], lesson: 15, syllables: ["ژا", "کِت"], sounds: ["ژ", "ا", "کـ", "ـِ", "ت"], emoji: "🧥", hint: "لباس بافتنی گرم زمستانی" },
  { word: "خواهر", vocalized: "خواهَر", tiles: ["خ", "و", "ا", "ه", "ر"], reqLetters: ["خوا", "ه", "ر", "اَ"], lesson: 15, syllables: ["خا", "هَر"], sounds: ["خـ", "ا", "هـ", "ـَ", "ر"], emoji: "👧", hint: "آبجی مهربان خانواده (خوا استثنا)" },
  { word: "خواب", vocalized: "خواب", tiles: ["خ", "و", "ا", "ب"], reqLetters: ["خوا", "ب"], lesson: 15, syllables: ["خاب"], sounds: ["خـ", "ا", "ب"], emoji: "😴", hint: "استراحت شیرین شبانه (خوا استثنا)" },
  { word: "خواندن", vocalized: "خواندَن", tiles: ["خ", "و", "ا", "ن", "د", "ن"], reqLetters: ["خوا", "ن", "د", "اَ"], lesson: 15, syllables: ["خان", "دَن"], sounds: ["خـ", "ا", "نـ", "د", "ـَ", "ن"], emoji: "📖", hint: "کتاب خواندن (خوا استثنا)" },
  { word: "خواهش", vocalized: "خواهـِش", tiles: ["خ", "و", "ا", "ه", "ش"], reqLetters: ["خوا", "ه", "ش", "اِ"], lesson: 15, syllables: ["خا", "هِش"], sounds: ["خـ", "ا", "هـ", "ـِ", "ش"], emoji: "🙏", hint: "درخواست با ادب (خوا استثنا)" },
  { word: "خواست", vocalized: "خواست", tiles: ["خ", "و", "ا", "س", "ت"], reqLetters: ["خوا", "س", "ت"], lesson: 15, syllables: ["خاست"], sounds: ["خـ", "ا", "سـ", "ت"], emoji: "⭐", hint: "آرزو و خواسته (خوا استثنا)" },
  { word: "منیژه", vocalized: "مَنیژِه", tiles: ["م", "ن", "ی", "ژ", "ه"], reqLetters: ["م", "ن", "ای", "ژ", "اَ", "اِ"], lesson: 15, syllables: ["مـَ", "نی", "ژِه"], sounds: ["مـ", "ـَ", "نـ", "یـ", "ژ", "ـِ"], emoji: "👧", hint: "دوست ژاله در درس پانزدهم" },
  { word: "خوابیدن", vocalized: "خوابیدَن", tiles: ["خ", "و", "ا", "ب", "ی", "د", "ن"], reqLetters: ["خوا", "ب", "ای", "د", "ن", "اَ"], lesson: 15, syllables: ["خا", "بی", "دَن"], sounds: ["خـ", "ا", "بـ", "یـ", "د", "ـَ", "ن"], emoji: "🛏️", hint: "استراحت کردن در شب (خوا استثنا)" },
  { word: "شاداب", vocalized: "شاداب", tiles: ["ش", "ا", "د", "ا", "ب"], reqLetters: ["ش", "آ", "د", "ب"], lesson: 7, syllables: ["شا", "داب"], sounds: ["شـ", "ا", "د", "ا", "ب"], emoji: "🌷", hint: "گل‌ها زیبا و شاداب شدند" },

  // ==========================================
  // درس ۱۶: تشدید (ـّ) — در بازار
  // ==========================================
  { word: "نجار", vocalized: "نَجّار", tiles: ["ن", "ج", "ا", "ر"], reqLetters: ["ن", "ج", "آ", "ر", "اَ", "ّ"], lesson: 16, syllables: ["نَج", "جار"], sounds: ["نـ", "ـَ", "جـ", "جـ", "ا", "ر"], emoji: "🪚", hint: "کسی که با چوب میز و در می‌سازد" },
  { word: "نقاش", vocalized: "نَقّاش", tiles: ["ن", "ق", "ا", "ش"], reqLetters: ["ن", "ق", "آ", "ش", "اَ", "ّ"], lesson: 16, syllables: ["نَق", "قاش"], sounds: ["نـ", "ـَ", "قـ", "قـ", "ا", "ش"], emoji: "🎨", hint: "هنرمندی که تابلوهای زیبا می‌کشد" },
  { word: "بنا", vocalized: "بَنّا", tiles: ["ب", "ن", "ا"], reqLetters: ["ب", "ن", "آ", "اَ", "ّ"], lesson: 16, syllables: ["بَن", "نا"], sounds: ["بـ", "ـَ", "نـ", "نـ", "ا"], emoji: "🧱", hint: "کسی که خانه و دیوار می‌سازد" },
  { word: "بچه", vocalized: "بَچِّه", tiles: ["ب", "چ", "ه"], reqLetters: ["ب", "چ", "اَ", "اِ", "ّ"], lesson: 16, syllables: ["بَچ", "چِه"], sounds: ["بـ", "ـَ", "چـ", "چـ", "ـِ"], emoji: "👶", hint: "کودک شاد و دوست‌داشتنی" },
  { word: "بره", vocalized: "بَرِّه", tiles: ["ب", "ر", "ه"], reqLetters: ["ب", "ر", "اَ", "اِ", "ّ"], lesson: 16, syllables: ["بَر", "رِه"], sounds: ["بـ", "ـَ", "ر", "ر", "ـِ"], emoji: "🐑", hint: "بچه گوسفند سفید و پشمالو" },
  { word: "اره", vocalized: "اَرِّه", tiles: ["ا", "ر", "ه"], reqLetters: ["ر", "اَ", "اِ", "ّ"], lesson: 16, syllables: ["اَر", "رِه"], sounds: ["اَ", "ر", "ر", "ـِ"], emoji: "🪚", hint: "ابزار دندانه‌دار نجار برای بریدن چوب" },
  { word: "پله", vocalized: "پِلِّه", tiles: ["پ", "ل", "ه"], reqLetters: ["پ", "ل", "اِ", "ّ"], lesson: 16, syllables: ["پِل", "لِه"], sounds: ["پـ", "ـِ", "لـ", "لـ", "ـِ"], emoji: "🪜", hint: "از آن بالا و پایین می‌رویم" },
  { word: "سکه", vocalized: "سِکِّه", tiles: ["س", "ک", "ه"], reqLetters: ["س", "ک", "اِ", "ّ"], lesson: 16, syllables: ["سِک", "کِه"], sounds: ["سـ", "ـِ", "کـ", "کـ", "ـِ"], emoji: "🪙", hint: "پول فلزی گرد و براق" },
  { word: "اول", vocalized: "اَوَّل", tiles: ["ا", "و", "ل"], reqLetters: ["و", "ل", "اَ", "ّ"], lesson: 16, syllables: ["اَو", "وَل"], sounds: ["اَ", "و", "و", "ـَ", "ل"], emoji: "🥇", hint: "کلاس اول دبستان" },
  { word: "قناد", vocalized: "قَنّاد", tiles: ["ق", "ن", "ا", "د"], reqLetters: ["ق", "ن", "آ", "د", "اَ", "ّ"], lesson: 16, syllables: ["قَن", "ناد"], sounds: ["قـ", "ـَ", "نـ", "نـ", "ا", "د"], emoji: "🎂", hint: "کسی که شیرینی و کیک می‌پزد" },
  { word: "کفاش", vocalized: "کَفّاش", tiles: ["ک", "ف", "ا", "ش"], reqLetters: ["ک", "ف", "آ", "ش", "اَ", "ّ"], lesson: 16, syllables: ["کَف", "فاش"], sounds: ["کـ", "ـَ", "فـ", "فـ", "ا", "ش"], emoji: "👞", hint: "کسی که کفش می‌دوزد یا تعمیر می‌کند" },
  { word: "تپه", vocalized: "تَپِّه", tiles: ["ت", "پ", "ه"], reqLetters: ["ت", "پ", "اَ", "اِ", "ّ"], lesson: 16, syllables: ["تَپ", "پِه"], sounds: ["تـ", "ـَ", "پـ", "پـ", "ـِ"], emoji: "⛰️", hint: "کوه کوچک و سرسبز" },
  { word: "دکان", vocalized: "دُکّان", tiles: ["د", "ک", "ا", "ن"], reqLetters: ["د", "ک", "آ", "ن", "اُ", "ّ"], lesson: 16, syllables: ["دُک", "کان"], sounds: ["د", "ـُ", "کـ", "کـ", "ا", "ن"], emoji: "🏪", hint: "مغازه در بازار (درس در بازار)" },
  { word: "تشکر", vocalized: "تَشَکُّر", tiles: ["ت", "ش", "ک", "ر"], reqLetters: ["ت", "ش", "ک", "ر", "اَ", "اُ", "ّ"], lesson: 16, syllables: ["تـَ", "شَک", "کُر"], sounds: ["تـ", "ـَ", "شـ", "ـَ", "کـ", "کـ", "ـُ", "ر"], emoji: "🙏", hint: "سپاسگزاری از مادر و پدر" },

  // ==========================================
  // درس ۱۷: صـ ص - ذ
  // ==========================================
  { word: "صابون", vocalized: "صابون", tiles: ["ص", "ا", "ب", "و", "ن"], reqLetters: ["ص", "آ", "ب", "او", "ن"], lesson: 17, syllables: ["صا", "بون"], sounds: ["صـ", "ا", "بـ", "او", "ن"], emoji: "🧼", hint: "برای شستن دست‌ها با کف فراوان" },
  { word: "صورت", vocalized: "صورَت", tiles: ["ص", "و", "ر", "ت"], reqLetters: ["ص", "او", "ر", "ت", "اَ"], lesson: 17, syllables: ["صو", "رَت"], sounds: ["صـ", "او", "ر", "ـَ", "ت"], emoji: "🧒", hint: "چهره خندان و زیبا" },
  { word: "صدا", vocalized: "صِدا", tiles: ["ص", "د", "ا"], reqLetters: ["ص", "د", "آ", "اِ"], lesson: 17, syllables: ["صِ", "دا"], sounds: ["صـ", "ـِ", "د", "ا"], emoji: "🔊", hint: "نوای خوش پرندگان" },
  { word: "قرص", vocalized: "قُرص", tiles: ["ق", "ر", "ص"], reqLetters: ["ق", "ر", "ص", "اُ"], lesson: 17, syllables: ["قُرص"], sounds: ["قـ", "ـُ", "ر", "ص"], emoji: "💊", hint: "داروی پزشک برای سلامتی" },
  { word: "صندوق", vocalized: "صَندوق", tiles: ["ص", "ن", "د", "و", "ق"], reqLetters: ["ص", "ن", "د", "او", "ق", "اَ"], lesson: 17, syllables: ["صَن", "دوق"], sounds: ["صـ", "ـَ", "نـ", "د", "او", "ق"], emoji: "📦", hint: "جعبه نگهداری وسایل ارزشمند" },
  { word: "صدف", vocalized: "صَدَف", tiles: ["ص", "د", "ف"], reqLetters: ["ص", "د", "ف", "اَ"], lesson: 17, syllables: ["صـَ", "دَف"], sounds: ["صـ", "ـَ", "د", "ـَ", "ف"], emoji: "🐚", hint: "گوش‌ماهی زیبای ساحل" },
  { word: "صندلی", vocalized: "صَندَلی", tiles: ["ص", "ن", "د", "ل", "ی"], reqLetters: ["ص", "ن", "د", "ل", "ای", "اَ"], lesson: 17, syllables: ["صَن", "دَ", "لی"], sounds: ["صـ", "ـَ", "نـ", "د", "ـَ", "لـ", "ی"], emoji: "🪑", hint: "روی آن می‌نشینیم" },
  { word: "صف", vocalized: "صَف", tiles: ["ص", "ف"], reqLetters: ["ص", "ف", "اَ"], lesson: 17, syllables: ["صَف"], sounds: ["صـ", "ـَ", "ف"], emoji: "🚶‍♂️", hint: "صف صبحگاهی مدرسه" },
  { word: "ذره‌بین", vocalized: "ذَرّه‌بین", tiles: ["ذ", "ر", "ه", "ب", "ی", "ن"], reqLetters: ["ذ", "ر", "اِ", "ب", "ای", "ن", "اَ", "ّ"], lesson: 17, syllables: ["ذَر", "رِه", "بین"], sounds: ["ذ", "ـَ", "ر", "ر", "ـِ", "بـ", "یـ", "ن"], emoji: "🔍", hint: "بزرگ‌نمایی اشیای ریز" },
  { word: "لذیذ", vocalized: "لَذیذ", tiles: ["ل", "ذ", "ی", "ذ"], reqLetters: ["ل", "ذ", "ای", "اَ"], lesson: 17, syllables: ["لـَ", "ذیذ"], sounds: ["لـ", "ـَ", "ذ", "یـ", "ذ"], emoji: "😋", hint: "غذای بسیار خوشمزه" },
  { word: "بذر", vocalized: "بَذر", tiles: ["ب", "ذ", "ر"], reqLetters: ["ب", "ذ", "ر", "اَ"], lesson: 17, syllables: ["بَذر"], sounds: ["بـ", "ـَ", "ذ", "ر"], emoji: "🌱", hint: "دانه گیاه در دل خاک" },
  { word: "اذان", vocalized: "اَذان", tiles: ["ا", "ذ", "ا", "ن"], reqLetters: ["آ", "ذ", "ن", "اَ"], lesson: 17, syllables: ["اَ", "ذان"], sounds: ["اَ", "ذ", "ا", "ن"], emoji: "🕌", hint: "نوای خوش دعوت به نماز" },
  { word: "ذرت", vocalized: "ذُرَّت", tiles: ["ذ", "ر", "ت"], reqLetters: ["ذ", "ر", "ت", "اُ", "اَ", "ّ"], lesson: 17, syllables: ["ذُر", "رَت"], sounds: ["ذ", "ـُ", "ر", "ر", "ـَ", "ت"], emoji: "🌽", hint: "بلال زرد و شیرین" },
  { word: "صاف", vocalized: "صاف", tiles: ["ص", "ا", "ف"], reqLetters: ["ص", "آ", "ف"], lesson: 17, syllables: ["صاف"], sounds: ["صـ", "ا", "ف"], emoji: "🌤️", hint: "آسمان صاف و آبی دریا" },
  { word: "آذر", vocalized: "آذَر", tiles: ["آ", "ذ", "ر"], reqLetters: ["آ", "ذ", "ر", "اَ"], lesson: 17, syllables: ["آ", "ذَر"], sounds: ["آ", "ذ", "ـَ", "ر"], emoji: "🍂", hint: "آخرین ماه پاییز و نام دختر (درس ۱۷)" },
  { word: "لذت", vocalized: "لِذَّت", tiles: ["ل", "ذ", "ت"], reqLetters: ["ل", "ذ", "ت", "اِ", "اَ", "ّ"], lesson: 17, syllables: ["لِذ", "ذَت"], sounds: ["لـ", "ـِ", "ذ", "ذ", "ـَ", "ت"], emoji: "😊", hint: "از دیدن جنگل‌ها لذت بردیم" },

  // ==========================================
  // درس ۱۸: عـ ـعـ ـع ع - ثـ ث
  // ==========================================
  { word: "عینک", vocalized: "عِینَک", tiles: ["ع", "ی", "ن", "ک"], reqLetters: ["ع", "ی", "ن", "ک", "اِ", "اَ"], lesson: 18, syllables: ["عِی", "نَک"], sounds: ["عـ", "ـِ", "یـ", "نـ", "ـَ", "ک"], emoji: "👓", hint: "دیدن بهتر جهان" },
  { word: "ساعت", vocalized: "ساعَت", tiles: ["س", "ا", "ع", "ت"], reqLetters: ["س", "آ", "ع", "ت", "اَ"], lesson: 18, syllables: ["سا", "عَت"], sounds: ["سـ", "ا", "عـ", "ـَ", "ت"], emoji: "⏰", hint: "نشان دادن زمان دقیق" },
  { word: "مزرعه", vocalized: "مَزرَعِه", tiles: ["م", "ز", "ر", "ع", "ه"], reqLetters: ["م", "ز", "ر", "ع", "اَ", "اِ"], lesson: 18, syllables: ["مَز", "رَ", "عِه"], sounds: ["مـ", "ـَ", "ز", "ر", "ـَ", "عـ", "ـِ"], emoji: "🚜", hint: "زمین سرسبز کشاورزی" },
  { word: "معلم", vocalized: "مُعَلِّم", tiles: ["م", "ع", "ل", "م"], reqLetters: ["م", "ع", "ل", "اُ", "اَ", "اِ", "ّ"], lesson: 18, syllables: ["مُ", "عَل", "لِم"], sounds: ["مـ", "ـُ", "عـ", "ـَ", "لـ", "لـ", "ـِ", "م"], emoji: "👩‍🏫", hint: "آموزگار دانا و مهربان" },
  { word: "عسل", vocalized: "عَسَل", tiles: ["ع", "س", "ل"], reqLetters: ["ع", "س", "ل", "اَ"], lesson: 18, syllables: ["عـَ", "سَل"], sounds: ["عـ", "ـَ", "سـ", "ـَ", "ل"], emoji: "🍯", hint: "شهد شیرین زنبور" },
  { word: "جعبه", vocalized: "جَعبِه", tiles: ["ج", "ع", "ب", "ه"], reqLetters: ["ج", "ع", "ب", "اَ", "اِ"], lesson: 18, syllables: ["جَع", "بِه"], sounds: ["جـ", "ـَ", "عـ", "بـ", "ـِ"], emoji: "📦", hint: "جعبه هدیه و مدادرنگی" },
  { word: "علی", vocalized: "عَلی", tiles: ["ع", "ل", "ی"], reqLetters: ["ع", "ل", "ای", "اَ"], lesson: 18, syllables: ["عـَ", "لی"], sounds: ["عـ", "ـَ", "لـ", "ی"], emoji: "👦", hint: "نام پسر شجاع و مهربان" },
  { word: "کثیف", vocalized: "کَثیف", tiles: ["ک", "ث", "ی", "ف"], reqLetters: ["ک", "ث", "ای", "ف", "اَ"], lesson: 18, syllables: ["کـَ", "ثیف"], sounds: ["کـ", "ـَ", "ثـ", "یـ", "ف"], emoji: "🧽", hint: "نیازمند شست‌وشو" },
  { word: "مثل", vocalized: "مِثل", tiles: ["م", "ث", "ل"], reqLetters: ["م", "ث", "ل", "اِ"], lesson: 18, syllables: ["مِثل"], sounds: ["مـ", "ـِ", "ثـ", "ل"], emoji: "👯", hint: "شبیه و مانند" },
  { word: "اثر", vocalized: "اَثَر", tiles: ["ا", "ث", "ر"], reqLetters: ["ث", "ر", "اَ"], lesson: 18, syllables: ["اَ", "ثَر"], sounds: ["اَ", "ثـ", "ـَ", "ر"], emoji: "👣", hint: "رد پای روی برف" },
  { word: "مثلث", vocalized: "مُثَلَّث", tiles: ["م", "ث", "ل", "ث"], reqLetters: ["م", "ث", "ل", "اُ", "اَ", "ّ"], lesson: 18, syllables: ["مُ", "ثَل", "لَث"], sounds: ["مـ", "ـُ", "ثـ", "ـَ", "لـ", "لـ", "ـَ", "ث"], emoji: "📐", hint: "شکل هندسی سه گوش" },
  { word: "معصومه", vocalized: "مَعصومِه", tiles: ["م", "ع", "ص", "و", "م", "ه"], reqLetters: ["م", "ع", "ص", "او", "اَ", "اِ"], lesson: 18, syllables: ["مَع", "صو", "مِه"], sounds: ["مـ", "ـَ", "عـ", "صـ", "او", "مـ", "ـِ"], emoji: "👧", hint: "علی و معصومه بچه‌های باادبی هستند" },
  { word: "عزیز", vocalized: "عَزیز", tiles: ["ع", "ز", "ی", "ز"], reqLetters: ["ع", "ز", "ای", "اَ"], lesson: 18, syllables: ["عـَ", "زیز"], sounds: ["عـ", "ـَ", "ز", "یـ", "ز"], emoji: "💖", hint: "دوست‌داشتنی و گرامی" },
  { word: "ثانیه", vocalized: "ثانِیِه", tiles: ["ث", "ا", "ن", "ی", "ه"], reqLetters: ["ث", "آ", "ن", "ی", "اِ"], lesson: 18, syllables: ["ثا", "نِ", "یِه"], sounds: ["ثـ", "ا", "نـ", "ـِ", "یـ", "ـِ"], emoji: "⏱️", hint: "من چند ثانیه فکر کردم" },
  { word: "باعث", vocalized: "باعِث", tiles: ["ب", "ا", "ع", "ث"], reqLetters: ["ب", "آ", "ع", "ث", "اِ"], lesson: 18, syllables: ["با", "عِث"], sounds: ["بـ", "ا", "عـ", "ـِ", "ث"], emoji: "☀️", hint: "نور خورشید باعث روشن شدن زمین می‌شود" },

  // ==========================================
  // درس ۱۹: حـ ح
  // ==========================================
  { word: "حوله", vocalized: "حولِه", tiles: ["ح", "و", "ل", "ه"], reqLetters: ["ح", "و", "ل", "اِ"], lesson: 19, syllables: ["حو", "لِه"], sounds: ["حـ", "و", "لـ", "ـِ"], emoji: "🧖", hint: "خشک کردن دست و صورت" },
  { word: "حلزون", vocalized: "حَلَزون", tiles: ["ح", "ل", "ز", "و", "ن"], reqLetters: ["ح", "ل", "ز", "او", "ن", "اَ"], lesson: 19, syllables: ["حـَ", "لـَ", "زون"], sounds: ["حـ", "ـَ", "لـ", "ـَ", "ز", "او", "ن"], emoji: "🐌", hint: "جانور آرام با خانه مارپیچ" },
  { word: "صبح", vocalized: "صُبح", tiles: ["ص", "ب", "ح"], reqLetters: ["ص", "ب", "ح", "اُ"], lesson: 19, syllables: ["صُبح"], sounds: ["صـ", "ـُ", "بـ", "ح"], emoji: "🌄", hint: "طلوع خورشید و بیداری" },
  { word: "ساحل", vocalized: "ساحِل", tiles: ["س", "ا", "ح", "ل"], reqLetters: ["س", "آ", "ح", "ل", "اِ"], lesson: 19, syllables: ["سا", "حِل"], sounds: ["سـ", "ا", "حـ", "ـِ", "ل"], emoji: "🏖️", hint: "کنار دریای زلال" },
  { word: "حمام", vocalized: "حَمّام", tiles: ["ح", "م", "ا", "م"], reqLetters: ["ح", "م", "آ", "اَ", "ّ"], lesson: 19, syllables: ["حَم", "مام"], sounds: ["حـ", "ـَ", "مـ", "مـ", "ا", "م"], emoji: "🛁", hint: "شست‌وشوی بدن و پاکیزگی" },
  { word: "حنا", vocalized: "حَنا", tiles: ["ح", "ن", "ا"], reqLetters: ["ح", "ن", "آ", "اَ"], lesson: 19, syllables: ["حـَ", "نا"], sounds: ["حـ", "ـَ", "نـ", "ا"], emoji: "🌿", hint: "گیاهی با رنگ خوشبو" },
  { word: "صحرا", vocalized: "صَحرا", tiles: ["ص", "ح", "ر", "ا"], reqLetters: ["ص", "ح", "ر", "آ", "اَ"], lesson: 19, syllables: ["صَح", "را"], sounds: ["صـ", "ـَ", "حـ", "ر", "ا"], emoji: "🏜️", hint: "دشت و بیابان پهناور" },
  { word: "تمساح", vocalized: "تِمساح", tiles: ["ت", "م", "س", "ا", "ح"], reqLetters: ["ت", "م", "س", "آ", "ح", "اِ"], lesson: 19, syllables: ["تِم", "ساح"], sounds: ["تـ", "ـِ", "مـ", "سـ", "ا", "ح"], emoji: "🐊", hint: "خزنده بزرگ کنار رودخانه (درس ۱۹)" },
  { word: "حیوان", vocalized: "حِیوان", tiles: ["ح", "ی", "و", "ا", "ن"], reqLetters: ["ح", "ی", "و", "آ", "ن", "اِ"], lesson: 19, syllables: ["حِی", "وان"], sounds: ["حـ", "ـِ", "یـ", "و", "ا", "ن"], emoji: "🐾", hint: "به حلزون حیوان خانه‌به‌دوش می‌گویند" },
  { word: "حرکت", vocalized: "حَرِکَت", tiles: ["ح", "ر", "ک", "ت"], reqLetters: ["ح", "ر", "ک", "ت", "اَ", "اِ"], lesson: 19, syllables: ["حـَ", "رِ", "کَت"], sounds: ["حـ", "ـَ", "ر", "ـِ", "کـ", "ـَ", "ت"], emoji: "🚶", hint: "حلزون خیلی آرام حرکت می‌کند" },

  // ==========================================
  // درس ۲۰: ضـ ض - ط
  // ==========================================
  { word: "حوض", vocalized: "حَوض", tiles: ["ح", "و", "ض"], reqLetters: ["ح", "و", "ض", "اَ"], lesson: 20, syllables: ["حَوض"], sounds: ["حـ", "ـَ", "و", "ض"], emoji: "⛲", hint: "حوض فیروزه‌ای حیاط" },
  { word: "مریض", vocalized: "مَریض", tiles: ["م", "ر", "ی", "ض"], reqLetters: ["م", "ر", "ای", "ض", "اَ"], lesson: 20, syllables: ["مـَ", "ریض"], sounds: ["مـ", "ـَ", "ر", "یـ", "ض"], emoji: "🤒", hint: "نیازمند دارو و استراحت" },
  { word: "رضا", vocalized: "رِضا", tiles: ["ر", "ض", "ا"], reqLetters: ["ر", "ض", "آ", "اِ"], lesson: 20, syllables: ["رِ", "ضا"], sounds: ["ر", "ـِ", "ضـ", "ا"], emoji: "👦", hint: "نام امام مهربان هشتم" },
  { word: "فضا", vocalized: "فَضا", tiles: ["ف", "ض", "ا"], reqLetters: ["ف", "ض", "آ", "اَ"], lesson: 20, syllables: ["فـَ", "ضا"], sounds: ["فـ", "ـَ", "ضـ", "ا"], emoji: "🚀", hint: "آسمان بالای ابرها و ماه" },
  { word: "امضا", vocalized: "اِمضا", tiles: ["ا", "م", "ض", "ا"], reqLetters: ["آ", "م", "ض", "اِ"], lesson: 20, syllables: ["اِم", "ضا"], sounds: ["اِ", "مـ", "ضـ", "ا"], emoji: "✍️", hint: "نشانه تایید پای برگه" },
  { word: "طوطی", vocalized: "طوطی", tiles: ["ط", "و", "ط", "ی"], reqLetters: ["ط", "او", "ای"], lesson: 20, syllables: ["طو", "طی"], sounds: ["ط", "او", "ط", "ی"], emoji: "🦜", hint: "پرنده رنگارنگ سخنگو" },
  { word: "طناب", vocalized: "طَناب", tiles: ["ط", "ن", "ا", "ب"], reqLetters: ["ط", "ن", "آ", "ب", "اَ"], lesson: 20, syllables: ["طـَ", "ناب"], sounds: ["ط", "ـَ", "نـ", "ا", "ب"], emoji: "🪢", hint: "طناب‌بازی شاد" },
  { word: "قطار", vocalized: "قَطار", tiles: ["ق", "ط", "ا", "ر"], reqLetters: ["ق", "ط", "آ", "ر", "اَ"], lesson: 20, syllables: ["قـَ", "طار"], sounds: ["قـ", "ـَ", "ط", "ا", "ر"], emoji: "🚂", hint: "هو هو چی چی روی ریل" },
  { word: "حیاط", vocalized: "حَیاط", tiles: ["ح", "ی", "ا", "ط"], reqLetters: ["ح", "ی", "آ", "ط", "اَ"], lesson: 20, syllables: ["حـَ", "یاط"], sounds: ["حـ", "ـَ", "یـ", "ا", "ط"], emoji: "🏡", hint: "محل بازی در مدرسه" },
  { word: "خط", vocalized: "خَط", tiles: ["خ", "ط"], reqLetters: ["خ", "ط", "اَ"], lesson: 20, syllables: ["خَط"], sounds: ["خـ", "ـَ", "ط"], emoji: "📏", hint: "خط‌کشی دفتر مشق" },
  { word: "خیاط", vocalized: "خَیّاط", tiles: ["خ", "ی", "ا", "ط"], reqLetters: ["خ", "ی", "آ", "ط", "اَ", "ّ"], lesson: 20, syllables: ["خَی", "یاط"], sounds: ["خـ", "ـَ", "یـ", "یـ", "ا", "ط"], emoji: "🧵", hint: "دوختن لباس‌های قشنگ" },
  { word: "طاووس", vocalized: "طاووس", tiles: ["ط", "ا", "و", "و", "س"], reqLetters: ["ط", "آ", "و", "او", "س"], lesson: 20, syllables: ["طا", "ووس"], sounds: ["ط", "ا", "و", "او", "س"], emoji: "🦚", hint: "پرنده بسیار زیبا با پرهای چتری" },
  { word: "سطل", vocalized: "سَطل", tiles: ["س", "ط", "ل"], reqLetters: ["س", "ط", "ل", "اَ"], lesson: 20, syllables: ["سَطل"], sounds: ["سـ", "ـَ", "ط", "ل"], emoji: "🪣", hint: "سطل آب یا زباله" },
  { word: "وضو", vocalized: "وُضو", tiles: ["و", "ض", "و"], reqLetters: ["و", "ض", "او", "اُ"], lesson: 20, syllables: ["وُ", "ضو"], sounds: ["و", "ـُ", "ضـ", "او"], emoji: "💧", hint: "کنار حوض وضو گرفتم (درس ۲۰)" },
  { word: "وطن", vocalized: "وَطَن", tiles: ["و", "ط", "ن"], reqLetters: ["و", "ط", "ن", "اَ"], lesson: 20, syllables: ["وـَ", "طَن"], sounds: ["و", "ـَ", "ط", "ـَ", "ن"], emoji: "🇮🇷", hint: "میهن عزیز و سرزمین ما" },

  // ==========================================
  // درس ۲۱: غـ ـغـ ـغ غ
  // ==========================================
  { word: "غاز", vocalized: "غاز", tiles: ["غ", "ا", "ز"], reqLetters: ["غ", "آ", "ز"], lesson: 21, syllables: ["غاز"], sounds: ["غـ", "ا", "ز"], emoji: "🪿", hint: "پرنده سفید کنار آب" },
  { word: "باغ", vocalized: "باغ", tiles: ["ب", "ا", "غ"], reqLetters: ["ب", "آ", "غ"], lesson: 21, syllables: ["باغ"], sounds: ["بـ", "ا", "غ"], emoji: "🌳", hint: "پر از درختان میوه" },
  { word: "کلاغ", vocalized: "کَلاغ", tiles: ["ک", "ل", "ا", "غ"], reqLetters: ["ک", "ل", "آ", "غ", "اَ"], lesson: 21, syllables: ["کـَ", "لاغ"], sounds: ["کـ", "ـَ", "لـ", "ا", "غ"], emoji: "🐦‍⬛", hint: "قار قار روی درخت" },
  { word: "غوره", vocalized: "غورِه", tiles: ["غ", "و", "ر", "ه"], reqLetters: ["غ", "او", "ر", "اِ"], lesson: 21, syllables: ["غو", "رِه"], sounds: ["غـ", "او", "ر", "ـِ"], emoji: "🍇", hint: "انگور ترش‌مزه" },
  { word: "چراغ", vocalized: "چِراغ", tiles: ["چ", "ر", "ا", "غ"], reqLetters: ["چ", "ر", "آ", "غ", "اِ"], lesson: 21, syllables: ["چِ", "راغ"], sounds: ["چـ", "ـِ", "ر", "ا", "غ"], emoji: "💡", hint: "روشنایی‌بخش شب" },
  { word: "کاغذ", vocalized: "کاغَذ", tiles: ["ک", "ا", "غ", "ذ"], reqLetters: ["ک", "آ", "غ", "ذ", "اَ"], lesson: 21, syllables: ["کا", "غَذ"], sounds: ["کـ", "ا", "غـ", "ـَ", "ذ"], emoji: "📄", hint: "برگه سفید دفتر نقاشی" },
  { word: "مغازه", vocalized: "مَغازِه", tiles: ["م", "غ", "ا", "ز", "ه"], reqLetters: ["م", "غ", "آ", "ز", "اَ", "اِ"], lesson: 21, syllables: ["مـَ", "غا", "زِه"], sounds: ["مـ", "ـَ", "غـ", "ا", "ز", "ـِ"], emoji: "🏪", hint: "محل خرید مواد خوراکی" },
  { word: "روغن", vocalized: "روغَن", tiles: ["ر", "و", "غ", "ن"], reqLetters: ["ر", "او", "غ", "ن", "اَ"], lesson: 21, syllables: ["رو", "غَن"], sounds: ["ر", "او", "غـ", "ـَ", "ن"], emoji: "🫒", hint: "روغن زیتون برای غذا" },
  { word: "مرغابی", vocalized: "مُرغابی", tiles: ["م", "ر", "غ", "ا", "ب", "ی"], reqLetters: ["م", "ر", "غ", "آ", "ب", "ای", "اُ"], lesson: 21, syllables: ["مُر", "غا", "بی"], sounds: ["مـ", "ـُ", "ر", "غـ", "ا", "بـ", "ی"], emoji: "🦆", hint: "پرنده آبی درس لاک‌پشت و مرغابی‌ها" },
  { word: "جغد", vocalized: "جُغد", tiles: ["ج", "غ", "د"], reqLetters: ["ج", "غ", "د", "اُ"], lesson: 21, syllables: ["جُغد"], sounds: ["جـ", "ـُ", "غـ", "د"], emoji: "🦉", hint: "پرنده دانای شب در درس ۲۱" },
  { word: "جیغ", vocalized: "جیغ", tiles: ["ج", "ی", "غ"], reqLetters: ["ج", "ای", "غ"], lesson: 21, syllables: ["جیغ"], sounds: ["جـ", "یـ", "غ"], emoji: "📢", hint: "کلاغ و جغد جیغ زدند" },
  { word: "غمگین", vocalized: "غَمگین", tiles: ["غ", "م", "گ", "ی", "ن"], reqLetters: ["غ", "م", "گ", "ای", "ن", "اَ"], lesson: 21, syllables: ["غَم", "گین"], sounds: ["غـ", "ـَ", "مـ", "گـ", "یـ", "ن"], emoji: "😔", hint: "لاک‌پشت غمگین شد" },
  { word: "غروب", vocalized: "غُروب", tiles: ["غ", "ر", "و", "ب"], reqLetters: ["غ", "ر", "او", "ب", "اُ"], lesson: 21, syllables: ["غُ", "روب"], sounds: ["غـ", "ـُ", "ر", "او", "ب"], emoji: "🌇", hint: "وقت غروب خورشید" },

  // ==========================================
  // درس ۲۲: ظ
  // ==========================================
  { word: "ظرف", vocalized: "ظَرف", tiles: ["ظ", "ر", "ف"], reqLetters: ["ظ", "ر", "ف", "اَ"], lesson: 22, syllables: ["ظَرف"], sounds: ["ظ", "ـَ", "ر", "ف"], emoji: "🍽️", hint: "کاسه و بشقاب غذا" },
  { word: "ناظم", vocalized: "ناظِم", tiles: ["ن", "ا", "ظ", "م"], reqLetters: ["ن", "آ", "ظ", "م", "اِ"], lesson: 22, syllables: ["نا", "ظِم"], sounds: ["نـ", "ا", "ظـ", "ـِ", "م"], emoji: "👨‍💼", hint: "مسئول نظم مهربان مدرسه" },
  { word: "ظهر", vocalized: "ظُهر", tiles: ["ظ", "ه", "ر"], reqLetters: ["ظ", "ه", "ر", "اُ"], lesson: 22, syllables: ["ظُهر"], sounds: ["ظ", "ـُ", "هـ", "ر"], emoji: "☀️", hint: "هنگام اذان ظهر" },
  { word: "حافظ", vocalized: "حافِظ", tiles: ["ح", "ا", "ف", "ظ"], reqLetters: ["ح", "آ", "ف", "ظ", "اِ"], lesson: 22, syllables: ["حا", "فِظ"], sounds: ["حـ", "ا", "فـ", "ـِ", "ظ"], emoji: "📜", hint: "شاعر بزرگ و پرآوازه شیراز" },
  { word: "منظم", vocalized: "مُنَظَّم", tiles: ["م", "ن", "ظ", "م"], reqLetters: ["م", "ن", "ظ", "اُ", "اَ", "ّ"], lesson: 22, syllables: ["مُ", "نَظ", "ظَم"], sounds: ["مـ", "ـُ", "نـ", "ـَ", "ظ", "ظ", "ـَ", "م"], emoji: "⭐", hint: "دانش‌آموز مرتب و باپشتکار" },
  { word: "نظافت", vocalized: "نِظافَت", tiles: ["ن", "ظ", "ا", "ف", "ت"], reqLetters: ["ن", "ظ", "آ", "ف", "ت", "اِ", "اَ"], lesson: 22, syllables: ["نِ", "ظا", "فَت"], sounds: ["نـ", "ـِ", "ظ", "ا", "فـ", "ـَ", "ت"], emoji: "🧹", hint: "تمیزی و پاکیزگی محیط" },
  { word: "ظلم", vocalized: "ظُلم", tiles: ["ظ", "ل", "م"], reqLetters: ["ظ", "ل", "م", "اُ"], lesson: 22, syllables: ["ظُلم"], sounds: ["ظ", "ـُ", "لـ", "م"], emoji: "⚖️", hint: "پیامبر در برابر ظلم و بدی مبارزه می‌کرد" },
  { word: "اعظم", vocalized: "اَعظَم", tiles: ["ا", "ع", "ظ", "م"], reqLetters: ["ع", "ظ", "م", "اَ"], lesson: 22, syllables: ["اَع", "ظَم"], sounds: ["اَ", "عـ", "ظ", "ـَ", "م"], emoji: "🕌", hint: "پیامبر اعظم (ص) — درس ۲۲" }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LESSONS_CONFIG, ALL_LETTERS, WORDS_DATABASE };
}
