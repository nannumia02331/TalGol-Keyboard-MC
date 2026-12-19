import { applySmartVoiceFormatting } from './aiVoiceHub';

export type AiStudioAction =
  | 'rewrite'
  | 'correct'
  | 'translate'
  | 'reply'
  | 'summarize'
  | 'improve'
  | 'paraphrase'
  | 'ai_chat'
  | 'prompt'
  | 'ideas'
  | 'caption'
  | 'spelling';

export type ReplyTone =
  | 'Friendly'
  | 'Professional'
  | 'Formal'
  | 'Casual'
  | 'Funny'
  | 'Emotional'
  | 'Confident'
  | 'Polite';

export interface ReplyToneMeta {
  id: ReplyTone;
  label: string;
  bnLabel: string;
  emoji: string;
  gradient: string;
  border: string;
  textColor: string;
}

export const REPLY_TONES: ReplyToneMeta[] = [
  {
    id: 'Friendly',
    label: 'Friendly',
    bnLabel: 'বন্ধুত্বপূর্ণ',
    emoji: '😊',
    gradient: 'linear-gradient(180deg, #A3E635 0%, #4ADE80 100%)',
    border: '#16A34A',
    textColor: '#052E16',
  },
  {
    id: 'Professional',
    label: 'Professional',
    bnLabel: 'পেশাদার',
    emoji: '💼',
    gradient: 'linear-gradient(180deg, #7DD3FC 0%, #38BDF8 100%)',
    border: '#0284C7',
    textColor: '#082F49',
  },
  {
    id: 'Formal',
    label: 'Formal',
    bnLabel: 'আনুষ্ঠানিক',
    emoji: '🎩',
    gradient: 'linear-gradient(180deg, #C4B5FD 0%, #8B5CF6 100%)',
    border: '#6D28D9',
    textColor: '#FFFFFF',
  },
  {
    id: 'Casual',
    label: 'Casual',
    bnLabel: 'স্বাভাবিক',
    emoji: '😎',
    gradient: 'linear-gradient(180deg, #FDE047 0%, #FB923C 100%)',
    border: '#EA580C',
    textColor: '#431407',
  },
  {
    id: 'Funny',
    label: 'Funny',
    bnLabel: 'মজার',
    emoji: '😂',
    gradient: 'linear-gradient(180deg, #F9A8D4 0%, #EC4899 100%)',
    border: '#BE185D',
    textColor: '#FFFFFF',
  },
  {
    id: 'Emotional',
    label: 'Emotional',
    bnLabel: 'আবেগপ্রবণ',
    emoji: '💖',
    gradient: 'linear-gradient(180deg, #FDA4AF 0%, #F43F5E 100%)',
    border: '#BE123C',
    textColor: '#FFFFFF',
  },
  {
    id: 'Confident',
    label: 'Confident',
    bnLabel: 'আত্মবিশ্বাসী',
    emoji: '🚀',
    gradient: 'linear-gradient(180deg, #5EEAD4 0%, #0D9488 100%)',
    border: '#0F766E',
    textColor: '#FFFFFF',
  },
  {
    id: 'Polite',
    label: 'Polite',
    bnLabel: 'ভদ্র ও বিনয়ী',
    emoji: '🙏',
    gradient: 'linear-gradient(180deg, #A5B4FC 0%, #6366F1 100%)',
    border: '#4338CA',
    textColor: '#FFFFFF',
  },
];

export interface AiStudioResult {
  action: AiStudioAction;
  title: string;
  output: string;
  variants: string[];
  tone?: ReplyTone;
  language: 'bn' | 'en';
  corrections?: string[];
}

const BENGALI_RE = /[\u0980-\u09FF]/;

export function detectTextLanguage(text: string): 'bn' | 'en' {
  const bnMatches = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const enMatches = (text.match(/[A-Za-z]/g) || []).length;
  if (bnMatches === 0 && enMatches > 0) return 'en';
  if (bnMatches >= enMatches) return 'bn';
  return 'en';
}

// Common Bengali spelling & spacing corrections
const BN_SPELLING_RULES: Array<[RegExp, string, string]> = [
  [/বাঁধায়/g, 'বাধায়', 'বাঁধায় → বাধায়'],
  [/মনেহয়/g, 'মনে হয়', 'মনেহয় → মনে হয়'],
  [/\bভাল\b/g, 'ভালো', 'ভাল → ভালো'],
  [/ভাল(?=\s|[।,?!]|$)/g, 'ভালো', 'ভাল → ভালো'],
  [/এখনো/g, 'এখনও', 'এখনো → এখনও'],
  [/জন্যে/g, 'জন্য', 'জন্যে → জন্য'],
  [/অনেকগুলো/g, 'অনেকগুলো', ''],
  [/সবসময়/g, 'সব সময়', 'সবসময় → সব সময়'],
  [/কোনোদিন/g, 'কোনো দিন', 'কোনোদিন → কোনো দিন'],
  [/\s+([।,?!;:])/g, '$1', 'যতিচিহ্নের আগের বাড়তি স্পেস সরানো হয়েছে'],
];

// Common English spelling/grammar corrections
const EN_SPELLING_RULES: Array<[RegExp, string, string]> = [
  [/\bteh\b/gi, 'the', 'teh → the'],
  [/\brecieve\b/gi, 'receive', 'recieve → receive'],
  [/\bseperate\b/gi, 'separate', 'seperate → separate'],
  [/\bdefinately\b/gi, 'definitely', 'definately → definitely'],
  [/\boccured\b/gi, 'occurred', 'occured → occurred'],
  [/\buntill\b/gi, 'until', 'untill → until'],
  [/\bbecuase\b/gi, 'because', 'becuase → because'],
  [/\bwich\b/gi, 'which', 'wich → which'],
  [/\bdont\b/gi, "don't", "dont → don't"],
  [/\bcant\b/gi, "can't", "cant → can't"],
  [/\bwont\b/gi, "won't", "wont → won't"],
  [/\bim\b/gi, "I'm", "im → I'm"],
  [/\bi\b/g, 'I', 'i → I'],
  [/\bur\b/gi, 'your', 'ur → your'],
  [/\bpls\b/gi, 'please', 'pls → please'],
  [/\bthx\b/gi, 'thanks', 'thx → thanks'],
  [/\btmrw\b/gi, 'tomorrow', 'tmrw → tomorrow'],
  [/\bgood morning\b/gi, 'Good morning', ''],
  [/\bhow r u\b/gi, 'How are you', 'how r u → How are you'],
];

// Practical EN <-> BN translation dictionary (phrases first, then words)
const EN_TO_BN_PHRASES: Array<[RegExp, string]> = [
  [/\bhow are you\b/gi, 'আপনি কেমন আছেন'],
  [/\bthank you so much\b/gi, 'আপনাকে অনেক ধন্যবাদ'],
  [/\bthank you\b/gi, 'ধন্যবাদ'],
  [/\bthanks\b/gi, 'ধন্যবাদ'],
  [/\bgood morning\b/gi, 'শুভ সকাল'],
  [/\bgood afternoon\b/gi, 'শুভ অপরাহ্ণ'],
  [/\bgood evening\b/gi, 'শুভ সন্ধ্যা'],
  [/\bgood night\b/gi, 'শুভ রাত্রি'],
  [/\bi love you\b/gi, 'আমি তোমাকে ভালোবাসি'],
  [/\bi am fine\b/gi, 'আমি ভালো আছি'],
  [/\bi am\b/gi, 'আমি'],
  [/\bplease\b/gi, 'দয়া করে'],
  [/\bsorry\b/gi, 'দুঃখিত'],
  [/\bcongratulations\b/gi, 'অভিনন্দন'],
  [/\bhappy birthday\b/gi, 'শুভ জন্মদিন'],
  [/\bsee you soon\b/gi, 'শীঘ্রই দেখা হবে'],
  [/\bwelcome\b/gi, 'স্বাগতম'],
  [/\bhello\b/gi, 'হ্যালো'],
  [/\bhi\b/gi, 'হাই'],
  [/\bmy name is\b/gi, 'আমার নাম'],
  [/\bwhere are you\b/gi, 'আপনি কোথায় আছেন'],
  [/\bwhat is your name\b/gi, 'আপনার নাম কী'],
  [/\bi need help\b/gi, 'আমার সাহায্য প্রয়োজন'],
  [/\bgood\b/gi, 'ভালো'],
  [/\bbad\b/gi, 'খারাপ'],
  [/\btoday\b/gi, 'আজ'],
  [/\btomorrow\b/gi, 'আগামীকাল'],
  [/\byesterday\b/gi, 'গতকাল'],
  [/\bfriend\b/gi, 'বন্ধু'],
  [/\bwork\b/gi, 'কাজ'],
  [/\bhome\b/gi, 'বাড়ি'],
  [/\blove\b/gi, 'ভালোবাসা'],
  [/\bhappy\b/gi, 'খুশি'],
  [/\bvery\b/gi, 'খুব'],
  [/\bbeautiful\b/gi, 'সুন্দর'],
  [/\bnice\b/gi, 'চমৎকার'],
  [/\bmessage\b/gi, 'বার্তা'],
  [/\bkeyboard\b/gi, 'কিবোর্ড'],
  [/\byes\b/gi, 'হ্যাঁ'],
  [/\bno\b/gi, 'না'],
];

const BN_TO_EN_PHRASES: Array<[string, string]> = [
  ['আপনি কেমন আছেন', 'How are you'],
  ['তুমি কেমন আছো', 'How are you'],
  ['আমি ভালো আছি', 'I am fine'],
  ['অনেক ধন্যবাদ', 'Thank you very much'],
  ['ধন্যবাদ', 'Thank you'],
  ['শুভ সকাল', 'Good morning'],
  ['শুভ সন্ধ্যা', 'Good evening'],
  ['শুভ রাত্রি', 'Good night'],
  ['শুভ জন্মদিন', 'Happy birthday'],
  ['আমি তোমাকে ভালোবাসি', 'I love you'],
  ['দয়া করে', 'Please'],
  ['দুঃখিত', 'Sorry'],
  ['অভিনন্দন', 'Congratulations'],
  ['স্বাগতম', 'Welcome'],
  ['শীঘ্রই দেখা হবে', 'See you soon'],
  ['আমার নাম', 'My name is'],
  ['আমার সাহায্য প্রয়োজন', 'I need help'],
  ['আজকে', 'Today'],
  ['আজ', 'Today'],
  ['আগামীকাল', 'Tomorrow'],
  ['গতকাল', 'Yesterday'],
  ['খুব সুন্দর', 'Very beautiful'],
  ['সুন্দর', 'Beautiful'],
  ['ভালো', 'Good'],
  ['বন্ধু', 'Friend'],
  ['কাজ', 'Work'],
  ['বাড়ি', 'Home'],
  ['কিবোর্ড', 'Keyboard'],
  ['হ্যাঁ', 'Yes'],
  ['না', 'No'],
  ['খুশি', 'Happy'],
  ['সাহায্য', 'Help'],
];

function cleanText(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

function correctText(raw: string): { text: string; corrections: string[]; language: 'bn' | 'en' } {
  const input = cleanText(raw);
  const language = detectTextLanguage(input);
  let out = input;
  const corrections: string[] = [];

  if (language === 'bn') {
    for (const [regex, replacement, note] of BN_SPELLING_RULES) {
      if (regex.test(out)) {
        out = out.replace(regex, replacement);
        if (note && !corrections.includes(note)) corrections.push(note);
      }
      regex.lastIndex = 0;
    }
    out = applySmartVoiceFormatting(out, 'bn-BD');
  } else {
    for (const [regex, replacement, note] of EN_SPELLING_RULES) {
      if (regex.test(out)) {
        out = out.replace(regex, replacement);
        if (note && !corrections.includes(note)) corrections.push(note);
      }
      regex.lastIndex = 0;
    }
    out = applySmartVoiceFormatting(out, 'en-US');
  }

  return { text: out, corrections, language };
}

function translateText(raw: string): { text: string; alt: string; language: 'bn' | 'en' } {
  const input = cleanText(raw);
  const srcLang = detectTextLanguage(input);

  if (srcLang === 'en') {
    let translated = input;
    let hits = 0;
    for (const [re, bn] of EN_TO_BN_PHRASES) {
      if (re.test(translated)) {
        translated = translated.replace(re, bn);
        hits += 1;
      }
      re.lastIndex = 0;
    }
    if (hits > 0) {
      const polished = applySmartVoiceFormatting(translated, 'bn-BD');
      return { text: polished, alt: `বাংলা অনুবাদ: ${polished}`, language: 'bn' };
    }
    return {
      text: `বাংলা অনুবাদ: "${input}"`,
      alt: `অনুবাদযোগ্য টেক্সট: ${input}`,
      language: 'bn',
    };
  }

  let translated = input.replace(/[।?!]/g, '').trim();
  let hits = 0;
  for (const [bn, en] of BN_TO_EN_PHRASES) {
    if (translated.includes(bn)) {
      translated = translated.split(bn).join(en);
      hits += 1;
    }
  }
  if (hits > 0) {
    const polished = applySmartVoiceFormatting(translated, 'en-US');
    return { text: polished, alt: `English: ${polished}`, language: 'en' };
  }
  return {
    text: `English Translation: "${input}"`,
    alt: input,
    language: 'en',
  };
}

function detectReplyIntent(input: string): 'greeting' | 'thanks' | 'question' | 'apology' | 'congrats' | 'general' {
  const low = input.toLowerCase();
  if (/thank|ধন্যবাদ|থ্যাংকস|শুকরিয়া/.test(low)) return 'thanks';
  if (/sorry|দুঃখিত|সরি|মাফ/.test(low)) return 'apology';
  if (/congrat|অভিনন্দন|শুভ জন্মদিন|happy birthday|ঈদ মোবারক/.test(low)) return 'congrats';
  if (/hello|hi\b|assalamu|আসসালামু|হ্যালো|হাই|শুভ সকাল|good morning/.test(low)) return 'greeting';
  if (/\?|কেমন|কি|কী|কখন|কোথায়|কোথায়|how|what|when|where|can you/.test(low)) return 'question';
  return 'general';
}

export function generateReplyForTone(inputRaw: string, tone: ReplyTone): string {
  const input = cleanText(inputRaw);
  const lang = input ? detectTextLanguage(input) : 'bn';
  const intent = detectReplyIntent(input);

  if (lang === 'bn') {
    const snippet = input ? ` "${input.slice(0, 32)}${input.length > 32 ? '...' : ''}"` : '';
    const map: Record<ReplyTone, Record<typeof intent, string>> = {
      Friendly: {
        greeting: 'হ্যালো বন্ধু! অনেক ভালো আছি, তুমি কেমন আছো? 😊',
        thanks: 'আরে কোনো ব্যাপার না! তোমার কাজে লাগতে পেরে খুব ভালো লাগল। 😊',
        question: 'দারুণ প্রশ্ন করেছো! আমি এখনই সহজ করে জানিয়ে দিচ্ছি। 😊',
        apology: 'কোনো সমস্যা নেই একদম, এটা নিয়ে একদমই ভেবো না! 😊',
        congrats: 'অনেক অনেক শুভেচ্ছা ও ভালোবাসা! এমন দারুণ খবর শুনে মনটা ভরে গেল। 🎉',
        general: `হ্যাঁ, একদম বুঝতে পেরেছি!${snippet} বিষয়টি দারুণ, চলো একসাথে এগিয়ে যাই। 😊`,
      },
      Professional: {
        greeting: 'শুভেচ্ছা। আমি ভালো আছি, আপনার সাথে কীভাবে সহযোগিতা করতে পারি?',
        thanks: 'আপনাকে ধন্যবাদ। ভবিষ্যতেও যেকোনো সহায়তায় পাশে আছি।',
        question: 'আপনার বার্তার জন্য ধন্যবাদ। বিষয়টি যাচাই করে দ্রুত বিস্তারিত জানাচ্ছি।',
        apology: 'বিষয়টি জানানোর জন্য ধন্যবাদ। এটি সম্পূর্ণ গ্রহণযোগ্য, আমরা এগিয়ে যেতে পারি।',
        congrats: 'এই অসাধারণ অর্জনের জন্য আন্তরিক অভিনন্দন। আপনার উত্তরোত্তর সাফল্য কামনা করছি।',
        general: `আপনার বার্তাটি পেয়েছি।${snippet} বিষয়ে প্রয়োজনীয় ব্যবস্থা নিয়ে দ্রুত আপডেট জানাচ্ছি।`,
      },
      Formal: {
        greeting: 'আসসালামু আলাইকুম ও শুভেচ্ছা। আশা করি আপনি সুস্থ ও কুশলে আছেন।',
        thanks: 'আপনার আন্তরিক কৃতজ্ঞতার জন্য ধন্যবাদ। এটি আমার জন্য সম্মানের বিষয়।',
        question: 'সবিনয় অনুরোধসহ জানাচ্ছি, আপনার প্রশ্নের যথাযথ উত্তর শীঘ্রই প্রদান করা হবে।',
        apology: 'আপনার বিনয়ের জন্য ধন্যবাদ। এতে কোনো অসুবিধা হয়নি, নিশ্চিন্ত থাকতে পারেন।',
        congrats: 'আপনার এই কৃতিত্বের জন্য সশ্রদ্ধ অভিনন্দন ও শুভকামনা জানাচ্ছি।',
        general: `আপনার বার্তাটি সাদরে গৃহীত হয়েছে।${snippet} বিষয়ে যথাসময়ে বিস্তারিত অবহিত করা হবে।`,
      },
      Casual: {
        greeting: 'এই যে! কী খবর, সব ঠিকঠাক তো? 😎',
        thanks: 'ওয়েলকাম! কোনো প্যারা নাই। 😎',
        question: 'আচ্ছা দেখছি, একটু পরেই জানাচ্ছি তোকে। 👍',
        apology: 'আরে চিল! ছোটখাটো ব্যাপার, সব ওকে। 😎',
        congrats: 'ওয়াও, জবরদস্ত! ট্রিট কিন্তু বাকি রইল। 🎉',
        general: `বুঝেছি ব্যাপারটা!${snippet} একদম ঠিক আছে, পরে কথা হচ্ছে। 👍`,
      },
      Funny: {
        greeting: 'হ্যালো! ওয়াই-ফাই আর চা দুটোই ভালো আছে, তোমার কী খবর? 😂',
        thanks: 'ধন্যবাদ নিলাম, তবে এক কাপ চা কিন্তু পাওনা থাকল! 😂',
        question: 'এটা তো কঠিন পরীক্ষা হয়ে গেল! দাঁড়াও গুগল মামার সাথে একটু পরামর্শ করি। 😂',
        apology: 'মাফ করলাম, তবে জরিমানা হিসেবে মজার একটা গল্প শোনাতে হবে! 😂',
        congrats: 'বাহ! আজকে তো তাহলে সেলিব্রেশন হবে, নাচানাচি শুরু করো! 🥳😂',
        general: `পড়ে হাসি পেল ভাই!${snippet} এই লাইনটা তো একদম সুপারহিট হয়ে গেল। 😂`,
      },
      Emotional: {
        greeting: 'তোমার মেসেজ দেখে মনটা সত্যিই খুব ভালো হয়ে গেল। কেমন আছো তুমি? 💖',
        thanks: 'তোমার এই সুন্দর কথাগুলো আমার হৃদয় ছুঁয়ে গেল। সবসময় পাশে থেকো। 💖',
        question: 'আমি মন দিয়ে তোমার কথাটা ভাবছি, সবসময় তোমার ভালোটাই চাই। 💖',
        apology: 'তোমার কথায় আমার কষ্ট লাগেনি, বরং তোমার সততা আমাকে আরও কাছের করে দিল। 💖',
        congrats: 'তোমার আনন্দে আমার চোখ ভিজে গেল! তুমি সত্যিই এই সাফল্যের যোগ্য। 💖',
        general: `তোমার এই কথাটা খুব গভীরভাবে অনুভব করলাম।${snippet} সবসময় তোমার সাথেই আছি। 💖`,
      },
      Confident: {
        greeting: 'হ্যালো! আমি প্রস্তুত, আজকে দারুণ কিছু করে দেখাই! 🚀',
        thanks: 'অবশ্যই! আমরা সবসময় সেরা ফলাফলটাই নিশ্চিত করি। 🚀',
        question: 'একদম স্পষ্ট সমাধান আছে আমার কাছে—চলুন এখনই বাস্তবায়ন করি। 🚀',
        apology: 'কোনো সমস্যা নেই, এখন থেকেই আমরা আরও শক্তভাবে এগিয়ে যাব। 🚀',
        congrats: 'আমি জানতাম তুমি পারবেই! এটা তো কেবল শুরু, আরও বড় সাফল্য আসছে। 🚀',
        general: `আমি নিশ্চিত আমরা এটা দারুণভাবে করতে পারব!${snippet} শুরু করা যাক। 🚀`,
      },
      Polite: {
        greeting: 'নমস্কার/সালাম, কেমন আছেন? আপনার দিনটি শুভ হোক। 🙏',
        thanks: 'আপনাকে অসংখ্য ধন্যবাদ। আপনার সদয় ব্যবহারে আমি অত্যন্ত আনন্দিত। 🙏',
        question: 'দয়া করে একটু সময় দিন, আমি খুব যত্নের সাথে আপনার উত্তরটি জানিয়ে দিচ্ছি। 🙏',
        apology: 'অনুগ্রহ করে বিব্রত হবেন না, কোনো অসুবিধা হয়নি। ভালো থাকবেন। 🙏',
        congrats: 'আপনার সাফল্যে আন্তরিক শুভেচ্ছা রইল। দোয়া ও ভালোবাসা সবসময়। 🙏',
        general: `আপনার সুন্দর বার্তার জন্য ধন্যবাদ।${snippet} বিষয়টি গুরুত্বসহকারে দেখছি। 🙏`,
      },
    };
    return map[tone][intent];
  }

  // English smart replies across all 8 tones
  const mapEn: Record<ReplyTone, Record<typeof intent, string>> = {
    Friendly: {
      greeting: "Hey friend! I'm doing great—how are you doing today? 😊",
      thanks: "You're so welcome! Always happy to help out anytime. 😊",
      question: "Great question! Let me get that sorted out for you right away. 😊",
      apology: 'No worries at all! Everything is totally fine between us. 😊',
      congrats: "Huge congratulations! I'm genuinely thrilled for you! 🎉",
      general: "Got it, thanks for sharing! Sounds awesome—let's stay in touch. 😊",
    },
    Professional: {
      greeting: 'Hello! Thank you for reaching out. How may I assist you today?',
      thanks: 'You are very welcome. Please let me know if I can help with anything else.',
      question: 'Thank you for your question. I will review the details and follow up shortly.',
      apology: 'Thank you for letting me know. No issue at all—we can move forward smoothly.',
      congrats: 'Congratulations on this impressive achievement! Wishing you continued success.',
      general: 'Thank you for your message. I have noted this and will get back to you promptly.',
    },
    Formal: {
      greeting: 'Greetings. I trust this message finds you well. How may I be of assistance?',
      thanks: 'It is my sincere pleasure. Thank you kindly for your gracious words.',
      question: 'I appreciate your inquiry and shall provide a comprehensive response shortly.',
      apology: 'Please do not be troubled; your consideration is deeply appreciated.',
      congrats: 'Please accept my warmest congratulations on this remarkable accomplishment.',
      general: 'Your message has been duly received. I will respond with further details in due course.',
    },
    Casual: {
      greeting: "Hey! What's up? Everything going good on your end? 😎",
      thanks: 'Anytime! No big deal at all. 😎',
      question: "Gotcha, I'll check and hit you back in a bit! 👍",
      apology: "All good, don't even sweat it! 😎",
      congrats: 'Whoa, nice one! Celebration time for sure! 🎉',
      general: 'Sounds good to me! Catch you soon. 👍',
    },
    Funny: {
      greeting: 'Hello! My coffee is hot and my Wi-Fi is cooperating—how about you? 😂',
      thanks: 'You owe me one digital high-five and a slice of pizza! 😂',
      question: "Ooh, tough quiz! Let me ask my brain—hope it's not on vacation. 😂",
      apology: 'Forgiven! Your penalty is telling me your best joke later. 😂',
      congrats: 'Boom! Someone deserves confetti and an extra-large dessert! 🥳😂',
      general: 'Plot twist accepted! That message made my day brighter. 😂',
    },
    Emotional: {
      greeting: 'Hearing from you truly warmed my heart today. How have you been? 💖',
      thanks: 'Your kindness means more to me than words can say. Thank you for being there. 💖',
      question: 'I truly care about getting this right for you—give me just a moment. 💖',
      apology: 'Please never feel bad about it. Your honesty means everything to me. 💖',
      congrats: "I'm so proud of you—you truly deserve every bit of this happiness! 💖",
      general: 'That really touched my heart. Thank you for sharing this with me. 💖',
    },
    Confident: {
      greeting: "Hey! I'm ready to make great things happen today. Let's go! 🚀",
      thanks: 'Glad to deliver! We always make sure to get the best result. 🚀',
      question: "I've got a clear plan for this—let's put it into action right away. 🚀",
      apology: "No setback at all. We're moving forward stronger than ever. 🚀",
      congrats: 'I knew you would crush it! This is just the beginning of something huge. 🚀',
      general: "I'm completely on top of this—let's get it done cleanly. 🚀",
    },
    Polite: {
      greeting: 'Hello, I hope you are having a wonderful day. How can I help you? 🙏',
      thanks: 'Thank you so very much for your kind message. I truly appreciate it. 🙏',
      question: 'Thank you for asking. I will gladly share the details with you very soon. 🙏',
      apology: 'Please do not worry at all—thank you for being so considerate. 🙏',
      congrats: 'Heartfelt congratulations to you! Wishing you endless joy and peace. 🙏',
      general: 'Thank you kindly for letting me know. I truly appreciate your thoughtful note. 🙏',
    },
  };
  return mapEn[tone][intent];
}

export function runAiStudioAction(
  action: AiStudioAction,
  rawInput: string,
  options?: { tone?: ReplyTone }
): AiStudioResult {
  const input = cleanText(rawInput);
  const lang = input ? detectTextLanguage(input) : 'bn';
  const tone: ReplyTone = options?.tone ?? 'Friendly';

  if (action === 'reply') {
    const output = generateReplyForTone(input, tone);
    const variants = [
      output,
      generateReplyForTone(input, tone === 'Friendly' ? 'Polite' : 'Friendly'),
      generateReplyForTone(input, tone === 'Professional' ? 'Casual' : 'Professional'),
    ];
    return {
      action,
      title: `Reply (${tone})`,
      output,
      variants,
      tone,
      language: lang,
    };
  }

  if (action === 'correct' || action === 'spelling') {
    if (!input) {
      return {
        action,
        title: action === 'spelling' ? 'Spelling Check' : 'Correct',
        output: lang === 'bn' ? 'সংশোধনের জন্য কিছু লিখুন বা সিলেক্ট করুন।' : 'Type or paste text to check spelling.',
        variants: [],
        language: lang,
      };
    }
    const fixed = correctText(input);
    return {
      action,
      title: action === 'spelling' ? 'Spelling Check' : 'Correct',
      output: fixed.text,
      variants: [fixed.text],
      corrections: fixed.corrections,
      language: fixed.language,
    };
  }

  if (action === 'translate') {
    if (!input) {
      return {
        action,
        title: 'Translate',
        output: 'অনুবাদের জন্য বাংলা বা ইংরেজি বাক্য লিখুন।',
        variants: [],
        language: 'bn',
      };
    }
    const res = translateText(input);
    return {
      action,
      title: res.language === 'bn' ? 'English → বাংলা' : 'বাংলা → English',
      output: res.text,
      variants: [res.text, res.alt].filter(Boolean),
      language: res.language,
    };
  }

  if (action === 'rewrite') {
    const base = input ? correctText(input).text : '';
    if (!base) {
      return {
        action,
        title: 'Rewrite',
        output: 'পুনরায় লেখার জন্য আপনার বাক্যটি লিখুন।',
        variants: [],
        language: 'bn',
      };
    }
    const variants =
      lang === 'bn'
        ? [
            base,
            `সহজভাবে বললে, ${base.replace(/[।?!]$/, '')}।`,
            `স্পষ্টভাবে জানাই: ${base}`,
          ]
        : [
            base,
            `Simply put, ${base.charAt(0).toLowerCase() + base.slice(1)}`,
            `To be clear: ${base}`,
          ];
    return {
      action,
      title: 'Rewrite',
      output: variants[0],
      variants,
      language: lang,
    };
  }

  if (action === 'paraphrase') {
    const base = input ? correctText(input).text : '';
    if (!base) {
      return {
        action,
        title: 'Paraphrase',
        output: 'ভিন্নভাবে লেখার জন্য টেক্সট লিখুন।',
        variants: [],
        language: 'bn',
      };
    }
    const swapped =
      lang === 'bn'
        ? base
            .replace(/খুব/g, 'অত্যন্ত')
            .replace(/ভালো/g, 'চমৎকার')
            .replace(/দরকার/g, 'প্রয়োজন')
            .replace(/কিন্তু/g, 'তবে')
        : base
            .replace(/\bvery\b/gi, 'really')
            .replace(/\bgood\b/gi, 'great')
            .replace(/\bneed\b/gi, 'require')
            .replace(/\bhelp\b/gi, 'assist');
    const variants =
      lang === 'bn'
        ? [
            swapped,
            `অন্যভাবে বললে, ${base.replace(/[।?!]$/, '')}।`,
            `সংক্ষেপে: ${swapped}`,
          ]
        : [
            swapped,
            `In other words, ${base.charAt(0).toLowerCase() + base.slice(1)}`,
            `Put differently: ${swapped}`,
          ];
    return {
      action,
      title: 'Paraphrase',
      output: variants[0],
      variants,
      language: lang,
    };
  }

  if (action === 'improve') {
    const base = input ? correctText(input).text : '';
    if (!base) {
      return {
        action,
        title: 'Improve Text',
        output: 'মানোন্নয়নের জন্য আপনার লেখাটি দিন।',
        variants: [],
        language: 'bn',
      };
    }
    const polished =
      lang === 'bn'
        ? `${base.replace(/[।?!]$/, '')}। আশা করি এটি আপনার কাছে স্পষ্ট ও সুন্দর লাগবে।`
        : `${base.replace(/[.?!]$/, '')}. Hope this comes across clearly and effectively!`;
    return {
      action,
      title: 'Improve Text',
      output: polished,
      variants: [polished, base],
      language: lang,
    };
  }

  if (action === 'summarize') {
    if (!input) {
      return {
        action,
        title: 'Summarize',
        output: 'সারাংশ তৈরির জন্য একটি অনুচ্ছেদ লিখুন।',
        variants: [],
        language: 'bn',
      };
    }
    const parts = input.split(/[।.?!\n]+/).map((s) => s.trim()).filter(Boolean);
    const short = parts[0]
      ? parts.length > 1
        ? `${parts[0]}${lang === 'bn' ? '।' : '.'} (${parts.length} বাক্যের মূল সারাংশ)`
        : `${parts[0]}${lang === 'bn' ? '।' : '.'}`
      : input.slice(0, 90);
    return {
      action,
      title: 'Summarize',
      output: short,
      variants: [short, parts.slice(0, 2).join(lang === 'bn' ? '। ' : '. ') || short],
      language: lang,
    };
  }

  if (action === 'ideas') {
    const topic = input || (lang === 'bn' ? 'নতুন পোস্ট' : 'your topic');
    const variants =
      lang === 'bn'
        ? [
            `💡 ${topic} নিয়ে ৩টি সহজ টিপস শেয়ার করুন।`,
            `✨ ${topic}-এর পেছনের মজার একটি অভিজ্ঞতা লিখুন।`,
            `🎯 ${topic} সম্পর্কে দর্শকদের একটি প্রশ্ন জিজ্ঞাসা করুন।`,
            `🚀 ${topic}-এর সেরা ফলাফল ছবি/ভিডিও সহ তুলে ধরুন।`,
          ]
        : [
            `💡 Share 3 quick practical tips about ${topic}.`,
            `✨ Tell a short relatable story behind ${topic}.`,
            `🎯 Ask your audience one engaging question on ${topic}.`,
            `🚀 Post a before-and-after highlight of ${topic}.`,
          ];
    return {
      action,
      title: 'Ideas',
      output: variants[0],
      variants,
      language: lang,
    };
  }

  if (action === 'caption') {
    const topic = input || (lang === 'bn' ? 'সুন্দর মুহূর্ত' : 'Good vibes');
    const variants =
      lang === 'bn'
        ? [
            `✨ ${topic} — ছোট্ট মুহূর্ত, বড় আনন্দ! #TalGol #Trending`,
            `🌟 আজকের সেরা অনুভূতি: ${topic} 💖 #BanglaCaption #DailyVibes`,
            `🚀 স্বপ্ন বড়, পথচলা সুন্দর — ${topic}! #Inspiration`,
          ]
        : [
            `✨ ${topic} — simple moments, big joy! #GoodVibes #Trending`,
            `🌟 Making memories with ${topic} 💖 #DailyMood`,
            `🚀 Dream big, shine bright — ${topic}! #Inspired`,
          ];
    return {
      action,
      title: 'Caption',
      output: variants[0],
      variants,
      language: lang,
    };
  }

  if (action === 'ai_chat' || action === 'prompt') {
    if (!input) {
      return {
        action,
        title: action === 'ai_chat' ? 'AI Chat' : 'AI Prompt',
        output: lang === 'bn' ? 'প্রশ্ন বা নির্দেশনা লিখুন—আমি এখনই উত্তর তৈরি করে দেব।' : 'Ask anything or enter a prompt to generate text.',
        variants: [],
        language: lang,
      };
    }
    const low = input.toLowerCase();
    if (/অনুবাদ|translate/.test(low)) {
      const cleanedPrompt = input.replace(/অনুবাদ করো|অনুবাদ|translate/gi, '').trim() || input;
      const tr = translateText(cleanedPrompt);
      return {
        action,
        title: 'AI Prompt · Translate',
        output: tr.text,
        variants: [tr.text],
        language: tr.language,
      };
    }
    if (/জন্মদিন|birthday/.test(low)) {
      const out =
        lang === 'bn'
          ? 'শুভ জন্মদিন! তোমার জীবন আনন্দ, সুস্থতা ও অসংখ্য সুন্দর স্মৃতিতে ভরে উঠুক। 🎂✨'
          : 'Happy Birthday! Wishing you a joyful year filled with love, laughter, and success! 🎂✨';
      return { action, title: 'AI Generated', output: out, variants: [out], language: lang };
    }
    if (/ইমেইল|email|mail/.test(low)) {
      const out =
        lang === 'bn'
          ? 'আসসালামু আলাইকুম, আশা করি ভালো আছেন। আমি একটি গুরুত্বপূর্ণ বিষয়ে আপনার সাথে যোগাযোগ করছি। অনুগ্রহ করে সুবিধামতো সময়ে জানাবেন। ধন্যবাদ।'
          : 'Hello, I hope you are doing well. I am writing to follow up on an important matter. Please let me know your availability. Best regards.';
      return { action, title: 'AI Email Draft', output: out, variants: [out], language: lang };
    }
    if (/ক্যাপশন|caption/.test(low)) {
      return runAiStudioAction('caption', input.replace(/ক্যাপশন|caption/gi, '').trim());
    }
    if (/আইডিয়া|idea/.test(low)) {
      return runAiStudioAction('ideas', input.replace(/আইডিয়া|ideas?/gi, '').trim());
    }
    if (/রিপ্লাই|reply/.test(low)) {
      return runAiStudioAction('reply', input.replace(/রিপ্লাই|reply/gi, '').trim(), { tone });
    }
    const polished = applySmartVoiceFormatting(input, lang === 'bn' ? 'bn-BD' : 'en-US');
    const out =
      lang === 'bn'
        ? `${polished} — আপনার নির্দেশনা অনুযায়ী একটি সুন্দর খসড়া প্রস্তুত করা হলো।`
        : `${polished} — Here is a crisp draft ready to send!`;
    return {
      action,
      title: action === 'ai_chat' ? 'AI Chat' : 'AI Generated',
      output: out,
      variants: [out, generateReplyForTone(input, tone)],
      language: lang,
    };
  }

  return {
    action,
    title: 'TalGol AI Studio',
    output: input,
    variants: [input],
    language: lang,
  };
}
