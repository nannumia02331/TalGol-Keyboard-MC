/**
 * Fast phonetic Banglish (English letters) -> Bengali transliteration engine.
 * Works together with `public/db/banglish.db` so typing English letters
 * produces accurate, instant Bengali word suggestions and spacebar conversion.
 */

export const BANGLISH_CURATED_WORDS: Record<string, string[]> = {
  ami: ['আমি', 'আমী'],
  amra: ['আমরা'],
  amar: ['আমার'],
  amader: ['আমাদের'],
  amake: ['আমাকে'],
  tumi: ['তুমি'],
  tomra: ['তোমরা'],
  tomar: ['তোমার'],
  tomader: ['তোমাদের'],
  tomake: ['তোমাকে'],
  apni: ['আপনি'],
  apnar: ['আপনার'],
  apnara: ['আপনারা'],
  apnader: ['আপনাদের'],
  apnake: ['আপনাকে'],
  tini: ['তিনি'],
  tar: ['তার'],
  tara: ['তারা'],
  tader: ['তাদের'],
  take: ['তাকে'],
  she: ['সে'],
  se: ['সে'],
  o: ['ও'],
  ora: ['ওরা'],
  oder: ['ওদের'],
  bangla: ['বাংলা'],
  bangladesh: ['বাংলাদেশ'],
  bangladeshi: ['বাংলাদেশি'],
  banglish: ['বাংলিশ'],
  talgol: ['তালগোল'],
  keyboard: ['কিবোর্ড'],
  dhonnobad: ['ধন্যবাদ'],
  dhonyobad: ['ধন্যবাদ'],
  shagotom: ['স্বাগতম'],
  swagatam: ['স্বাগতম'],
  valo: ['ভালো', 'ভাল'],
  bhalo: ['ভালো', 'ভাল'],
  valobasha: ['ভালোবাসা', 'ভালবাসা'],
  bhalobasha: ['ভালোবাসা', 'ভালবাসা'],
  valobashi: ['ভালোবাসি'],
  bhalobashi: ['ভালোবাসি'],
  kemon: ['কেমন'],
  acho: ['আছো', 'আছ'],
  achen: ['আছেন'],
  achi: ['আছি'],
  ache: ['আছে'],
  achhe: ['আছে'],
  chilo: ['ছিল', 'ছিলো'],
  kotha: ['কথা'],
  kothay: ['কোথায়'],
  kivabe: ['কিভাবে', 'কীভাবে'],
  kibhabe: ['কিভাবে', 'কীভাবে'],
  keno: ['কেন'],
  ki: ['কি', 'কী'],
  kokhon: ['কখন'],
  ke: ['কে'],
  kar: ['কার'],
  kake: ['কাকে'],
  aj: ['আজ'],
  ajke: ['আজকে'],
  kal: ['কাল'],
  kalke: ['কালকে'],
  ekhon: ['এখন'],
  ekhane: ['এখানে'],
  okhane: ['ওখানে'],
  sekhane: ['সেখানে'],
  onek: ['অনেক'],
  khub: ['খুব'],
  biddut: ['বিদ্যুৎ'],
  bidyut: ['বিদ্যুৎ'],
  bidhut: ['বিদ্যুৎ'],
  sundor: ['সুন্দর'],
  shundor: ['সুন্দর'],
  manush: ['মানুষ'],
  manusher: ['মানুষের'],
  jibon: ['জীবন'],
  shomoy: ['সময়'],
  somoy: ['সময়'],
  desh: ['দেশ'],
  desher: ['দেশের'],
  bari: ['বাড়ি'],
  ghor: ['ঘর'],
  bhat: ['ভাত'],
  pani: ['পানি'],
  jol: ['জল'],
  cha: ['চা'],
  khabar: ['খাবার'],
  khawa: ['খাওয়া'],
  khai: ['খাই'],
  khao: ['খাও'],
  khabe: ['খাবে'],
  jai: ['যাই'],
  jao: ['যাও'],
  jabe: ['যাবে'],
  jachi: ['যাচ্ছি'],
  asho: ['আসো'],
  ashen: ['আসেন'],
  aschi: ['আসছি'],
  asbe: ['আসবে'],
  kori: ['করি'],
  koro: ['করো', 'কর'],
  korun: ['করুন'],
  korte: ['করতে'],
  korchi: ['করছি'],
  korbo: ['করবো', 'করব'],
  korbe: ['করবে'],
  kora: ['করা'],
  kaj: ['কাজ'],
  kaje: ['কাজে'],
  nam: ['নাম'],
  na: ['না'],
  ha: ['হ্যাঁ'],
  hya: ['হ্যাঁ'],
  ji: ['জি', 'জ্বি'],
  ji_haan: ['জি হ্যাঁ'],
  thik: ['ঠিক'],
  achi_valo: ['ভালো আছি'],
  bondhu: ['বন্ধু'],
  bondhura: ['বন্ধুরা'],
  baba: ['বাবা'],
  ma: ['মা'],
  bhai: ['ভাই'],
  vai: ['ভাই'],
  bon: ['বোন'],
  apu: ['আপু'],
  dada: ['দাদা'],
  didi: ['দিদি'],
  sir: ['স্যার'],
  cholo: ['চলো', 'চল'],
  dekhi: ['দেখি'],
  dekho: ['দেখো', 'দেখ'],
  dekhte: ['দেখতে'],
  dekha: ['দেখা'],
  boli: ['বলি'],
  bolo: ['বলো', 'বল'],
  bolen: ['বলেন'],
  bolchi: ['বলছি'],
  bolbo: ['বলবো', 'বলব'],
  bujhi: ['বুঝি'],
  bujho: ['বুঝো', 'বুঝ'],
  bujte: ['বুঝতে'],
  bujhechi: ['বুঝেছি'],
  jani: ['জানি'],
  jano: ['জানো', 'জান'],
  janina: ['জানিনা'],
  lagbe: ['লাগবে'],
  lage: ['লাগে'],
  pari: ['পারি'],
  paro: ['পারো', 'পার'],
  parbo: ['পারবো', 'পারব'],
  parbe: ['পারবে'],
  chai: ['চাই'],
  chao: ['চাও'],
  hobe: ['হবে'],
  hoy: ['হয়'],
  hoye: ['হয়ে'],
  hoyeche: ['হয়েছে'],
  hoyechilo: ['হয়েছিল'],
  ekta: ['একটা'],
  ekti: ['একটি'],
  duita: ['দুইটা'],
  duti: ['দুটি'],
  shob: ['সব'],
  sob: ['সব'],
  shobai: ['সবাই'],
  sobai: ['সবাই'],
  shobar: ['সবার'],
  sobar: ['সবার'],
  shomossa: ['সমস্যা'],
  somossa: ['সমস্যা'],
  somadhan: ['সমাধান'],
  shomadhan: ['সমাধান'],
  shikkha: ['শিক্ষা'],
  school: ['স্কুল'],
  college: ['কলেজ'],
  university: ['বিশ্ববিদ্যালয়'],
  mobile: ['মোবাইল'],
  phone: ['ফোন'],
  internet: ['ইন্টারনেট'],
  bazar: ['বাজার'],
  taka: ['টাকা'],
  poisha: ['পয়সা'],
  din: ['দিন'],
  rat: ['রাত'],
  shokal: ['সকাল'],
  sokal: ['সকাল'],
  bikal: ['বিকাল'],
  shondha: ['সন্ধ্যা'],
  gaibandha: ['গাইবান্ধা'],
  dhaka: ['ঢাকা'],
  chittagong: ['চট্টগ্রাম'],
  chattogram: ['চট্টগ্রাম'],
  rajshahi: ['রাজশাহী'],
  khulna: ['খুলনা'],
  sylhet: ['সিলেট'],
  barisal: ['বরিশাল'],
  rangpur: ['রংপুর'],
  mymensingh: ['ময়মনসিংহ'],
  jonmodin: ['জন্মদিন'],
  shuvo: ['শুভ'],
  subho: ['শুভ'],
  eid: ['ঈদ'],
  mubarak: ['মোবারক'],
  assalamu: ['আসসালামু'],
  alaikum: ['আলাইকুম'],
  salam: ['সালাম'],
  khoda: ['খোদা'],
  hafez: ['হাফেজ'],
  allah: ['আল্লাহ'],
  inshallah: ['ইনশাআল্লাহ'],
  alhamdulillah: ['আলহামদুলিল্লাহ'],
  mashallah: ['মাশাআল্লাহ'],
  dukkhito: ['দুঃখিত'],
  khoma: ['ক্ষমা'],
  proyojon: ['প্রয়োজন'],
  proyojonio: ['প্রয়োজনীয়'],
  shesh: ['শেষ'],
  shuru: ['শুরু'],
  suru: ['শুরু'],
  notun: ['নতুন'],
  purono: ['পুরোনো', 'পুরনো'],
  boro: ['বড়'],
  choto: ['ছোট'],
  chhoto: ['ছোট'],
  beshi: ['বেশি'],
  kom: ['কম'],
  bujhte: ['বুঝতে'],
  shuncho: ['শুনছো'],
  shuni: ['শুনি'],
  khelbo: ['খেলবো'],
  khela: ['খেলা'],
  gaan: ['গান'],
  gan: ['গান'],
  boi: ['বই'],
  likha: ['লিখা', 'লেখা'],
  lekha: ['লেখা'],
  pora: ['পড়া'],
  porashona: ['পড়াশোনা'],
  pore: ['পরে'],
  age: ['আগে'],
  ekdom: ['একদম'],
  ekbare: ['একবারে'],
  shei: ['সেই'],
  sei: ['সেই'],
  ei: ['এই'],
  oi: ['ওই'],
  aro: ['আরো', 'আরও'],
  ar: ['আর'],
  kintu: ['কিন্তু'],
  tobe: ['তবে'],
  jodi: ['যদি'],
  hole: ['হলে'],
  tai: ['তাই'],
  ebong: ['এবং'],
  othoba: ['অথবা'],
  ba: ['বা'],
  theke: ['থেকে'],
  jonno: ['জন্য'],
  sathe: ['সাথে'],
  shathe: ['সাথে'],
  moddhe: ['মধ্যে'],
  upor: ['উপর'],
  upore: ['উপরে'],
  niche: ['নিচে'],
  pase: ['পাশে'],
  samne: ['সামনে'],
  shamne: ['সামনে'],
  pichone: ['পিছনে'],
  ekhonkar: ['এখনকার'],
};

const CONSONANT_MAP: Array<[string, string]> = [
  ['ng', 'ঙ'],
  ['kh', 'খ'],
  ['gh', 'ঘ'],
  ['chh', 'ছ'],
  ['ch', 'চ'],
  ['jh', 'ঝ'],
  ['th', 'থ'],
  ['dh', 'ধ'],
  ['ph', 'ফ'],
  ['bh', 'ভ'],
  ['sh', 'শ'],
  ['Sh', 'ষ'],
  ['Ng', 'ঞ'],
  ['Th', 'ঠ'],
  ['Dh', 'ঢ'],
  ['Ph', 'ফ'],
  ['Bh', 'ভ'],
  ['TT', 'ট'],
  ['DD', 'ড'],
  ['NN', 'ণ'],
  ['SS', 'ষ'],
  ['RR', 'ড়'],
  ['k', 'ক'],
  ['g', 'গ'],
  ['c', 'চ'],
  ['j', 'জ'],
  ['t', 'ত'],
  ['d', 'দ'],
  ['n', 'ন'],
  ['p', 'প'],
  ['f', 'ফ'],
  ['b', 'ব'],
  ['v', 'ভ'],
  ['m', 'ম'],
  ['z', 'য'],
  ['y', 'য়'],
  ['r', 'র'],
  ['l', 'ল'],
  ['s', 'স'],
  ['h', 'হ'],
  ['w', 'ও'],
  ['x', 'ক্স'],
  ['q', 'ক'],
  ['T', 'ট'],
  ['D', 'ড'],
  ['N', 'ণ'],
  ['S', 'ষ'],
  ['R', 'ড়'],
  ['J', 'জ'],
];

const VOWEL_INDEPENDENT: Array<[string, string]> = [
  ['aa', 'আ'],
  ['ee', 'ঈ'],
  ['ii', 'ঈ'],
  ['oo', 'ঊ'],
  ['uu', 'ঊ'],
  ['oi', 'ঐ'],
  ['ou', 'ঔ'],
  ['O', 'ও'],
  ['I', 'ঈ'],
  ['U', 'ঊ'],
  ['a', 'আ'],
  ['i', 'ই'],
  ['u', 'উ'],
  ['e', 'এ'],
  ['o', 'ও'],
];

const VOWEL_KAR: Array<[string, string]> = [
  ['aa', 'া'],
  ['ee', 'ী'],
  ['ii', 'ী'],
  ['oo', 'ু'],
  ['uu', 'ূ'],
  ['oi', 'ৈ'],
  ['ou', 'ৌ'],
  ['O', 'ো'],
  ['I', 'ী'],
  ['U', 'ূ'],
  ['a', 'া'],
  ['i', 'ি'],
  ['u', 'ু'],
  ['e', 'ে'],
  ['o', 'ো'],
];

/**
 * Deterministic rule-based phonetic transliterator for Banglish -> Bengali.
 * Guarantees instant conversion even for words absent from banglish.db.
 */
export function transliterateBanglishToBengali(raw: string): string {
  const input = (raw || '').trim();
  if (!input) return '';
  const lower = input.toLowerCase();
  if (BANGLISH_CURATED_WORDS[lower]?.[0]) {
    return BANGLISH_CURATED_WORDS[lower][0];
  }

  let out = '';
  let i = 0;
  let afterConsonant = false;
  let pendingRaw = input;

  while (i < pendingRaw.length) {
    const ch = pendingRaw[i];
    if (!/[a-zA-Z]/.test(ch)) {
      // Bengali digits or punctuation pass straight through
      out += ch;
      afterConsonant = false;
      i += 1;
      continue;
    }

    // Try vowel kar / independent vowel first
    const vowelTable = afterConsonant ? VOWEL_KAR : VOWEL_INDEPENDENT;
    let matchedVowel = false;
    for (const [lat, bn] of vowelTable) {
      if (
        pendingRaw.startsWith(lat, i) ||
        (lat === lat.toLowerCase() && lower.startsWith(lat, i))
      ) {
        // Special rule: word-initial 'o' often writes অ (e.g. onek -> অনেক)
        if (!afterConsonant && i === 0 && lat === 'o') {
          out += 'অ';
        } else if (afterConsonant && lat === 'o') {
          // Inherent 'o' inside a word often drops kar unless final syllable
          const nextIdx = i + lat.length;
          if (nextIdx === pendingRaw.length || !/[a-zA-Z]/.test(pendingRaw[nextIdx])) {
            out += 'ো';
          } else {
            out += '';
          }
        } else {
          out += bn;
        }
        i += lat.length;
        afterConsonant = false;
        matchedVowel = true;
        break;
      }
    }
    if (matchedVowel) continue;

    // Try consonant cluster (longest match first)
    let matchedCons = false;
    for (const [lat, bn] of CONSONANT_MAP) {
      const sliceMatch =
        pendingRaw.startsWith(lat, i) ||
        (lat === lat.toLowerCase() && lower.startsWith(lat, i));
      if (sliceMatch) {
        // If two consonants appear back-to-back without vowel, join with hasanta for common clusters
        if (afterConsonant) {
          const prevChar = out[out.length - 1];
          const joinablePrev = prevChar && /[\u0995-\u09B9]/.test(prevChar);
          if (joinablePrev && (lat === 'r' || lat === 'y' || lat === 'l' || lat === 'b' || lat === 'm' || lat === 'n' || lat === 't' || lat === 'd' || lat === 'k' || lat === 'g' || lat === 's' || lat === 'sh' || lat === 'p')) {
            out += '\u09CD';
          }
        }
        out += bn;
        i += lat.length;
        afterConsonant = true;
        matchedCons = true;
        break;
      }
    }
    if (matchedCons) continue;

    out += ch;
    afterConsonant = false;
    i += 1;
  }

  return out;
}

/**
 * Generates multiple ranked Banglish transliteration fallback candidates
 * when the SQLite banglish.db is still loading or for unseen words.
 */
export function getBanglishQuickSuggestions(typedRaw: string, limit = 10): string[] {
  const q = (typedRaw || '').trim().toLowerCase();
  if (!q) {
    return ['আমি', 'বাংলা', 'ধন্যবাদ', 'কেমন', 'ভালোবাসা', 'তুমি', 'আমার', 'সুন্দর'].slice(0, limit);
  }

  const out: string[] = [];
  const seen = new Set<string>();
  const push = (w: string) => {
    if (w && !seen.has(w)) {
      seen.add(w);
      out.push(w);
    }
  };

  // 1. Exact curated matches first
  if (BANGLISH_CURATED_WORDS[q]) {
    BANGLISH_CURATED_WORDS[q].forEach(push);
  }

  // 2. Prefix curated matches
  const prefixes: Array<{ key: string; words: string[] }> = [];
  for (const [k, words] of Object.entries(BANGLISH_CURATED_WORDS)) {
    if (k !== q && k.startsWith(q)) {
      prefixes.push({ key: k, words });
    }
  }
  prefixes.sort((a, b) => a.key.length - b.key.length);
  for (const p of prefixes) {
    for (const w of p.words) {
      push(w);
      if (out.length >= limit) return out;
    }
  }

  // 3. Phonetic live transliteration
  const live = transliterateBanglishToBengali(q);
  if (live) push(live);

  return out.slice(0, limit);
}

/**
 * Generates an alternate phonetic key (useful for DB indexing & fuzzy matching).
 */
export function normalizeBanglishKey(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/bh/g, 'v')
    .replace(/ph/g, 'f')
    .replace(/sh/g, 's')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/chh/g, 'ch')
    .replace(/(.)\1+/g, '$1');
}
