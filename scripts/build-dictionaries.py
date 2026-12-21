import argparse
import math
import os
import re
import sqlite3
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_DIR = os.path.join(ROOT_DIR, "public", "db")
os.makedirs(DB_DIR, exist_ok=True)

GOOGLE_10K_URL = "https://raw.githubusercontent.com/first20hours/google-10000-english/master/google-10000-english-no-swears.txt"
GOOGLE_20K_URL = "https://raw.githubusercontent.com/first20hours/google-10000-english/master/20k.txt"
EN_FREQ_50K_URL = "https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_50k.txt"
EN_ENABLE1_URL = "https://raw.githubusercontent.com/dolph/dictionary/master/enable1.txt"
BN_FREQ_50K_URL = "https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/bn/bn_50k.txt"
BN_DICT_40K_URL = "https://raw.githubusercontent.com/MinhasKamal/BengaliDictionary/master/BengaliWordList_40.txt"

ENGLISH_EXTRA_MODERN = [
    "TalGol", "Keyboard", "Bangla", "Bengali", "Banglish", "Avro", "Bijoy",
    "Unicode", "WhatsApp", "Facebook", "YouTube", "Instagram", "Telegram",
    "Messenger", "TikTok", "LinkedIn", "Google", "Android", "iPhone", "Windows",
    "WiFi", "Bluetooth", "Screenshot", "Wallpaper", "Notification", "Download",
    "Upload", "Livestream", "Podcast", "Playlist", "Subtitle", "Emoji", "Sticker",
    "Grammar", "Translate", "Translation", "Paraphrase", "Summarize", "Rewrite",
    "Bangladesh", "Dhaka", "Gaibandha", "Chattogram", "Chittagong", "Rajshahi",
    "Khulna", "Sylhet", "Barishal", "Barisal", "Rangpur", "Mymensingh", "Bogura",
    "Cumilla", "Comilla", "Narayanganj", "Gazipur", "Savar", "Tangail", "Jessore",
    "Jashore", "Dinajpur", "Kushtia", "Pabna", "Noakhali", "Feni", "Brahmanbaria",
    "Sirajganj", "Narsingdi", "Jamalpur", "Faridpur", "Satkhira", "Bogra",
    "Assalamu", "Alaikum", "Waalaikum", "Alhamdulillah", "Mashallah", "Inshallah",
    "Subhanallah", "Jazakallah", "Ramadan", "Eid", "Namaz", "Salah", "Biryani",
    "Kacchi", "Fuchka", "Pitha", "Mishti", "Rasmalai", "Hilsa", "Ilish",
    "Offline", "Online", "Smartphone", "Laptop", "Tablet", "Charger", "Headphone",
    "Earphone", "Microphone", "Speaker", "Dashboard", "Workflow", "Template",
    "Calendar", "Reminder", "Bookmark", "Clipboard", "Backspace", "Spacebar",
    "Autocorrect", "Autocomplete", "Dictionary", "Vocabulary", "Pronunciation",
    "Punctuation", "Paragraph", "Sentence", "Syllabus", "Assignment", "Presentation",
    "Scholarship", "Certificate", "Registration", "Verification", "Confirmation",
    "Subscription", "Transaction", "Invoice", "Receipt", "Password", "Passcode",
    "Feedback", "Checklist", "Timetable", "Roadtrip", "Staycation", "Mindfulness",
    "Productivity", "Collaboration", "Sustainability", "Entrepreneur", "Freelancer",
    "Cybersecurity", "Blockchain", "Cryptocurrency", "Automation", "Optimization",
    "Personalization", "Customization", "Accessibility", "Compatibility",
    "Congratulations", "Appreciation", "Encouragement", "Understanding",
    "Unbelievable", "Unforgettable", "Extraordinary", "Recommended", "Immediately",
    "Approximately", "Fortunately", "Unfortunately", "Particularly", "Especially",
    "Significantly", "Successfully", "Independently", "Professionally", "Beautifully",
]

# Light profanity filter so autocomplete suggestions stay clean
ENGLISH_BLOCKLIST = {
    "fuck", "fucking", "fucked", "fucker", "shit", "shitty", "bitch", "bastard",
    "asshole", "dick", "cock", "pussy", "cunt", "slut", "whore", "nigger",
    "nigga", "faggot", "porn", "porno", "pornography", "hentai", "xxx", "nude",
    "nudes", "boobs", "tits", "penis", "vagina", "dildo", "sex", "sexy",
    "milf", "bdsm", "rape", "rapist", "incest", "anal", "blowjob", "cum",
    "orgasm", "erotic", "viagra", "cialis", "casino", "poker",
}

BENGALI_VALID_RE = re.compile(r"^[\u0981-\u09FF]+$")
BENGALI_HAS_LETTER_RE = re.compile(r"[\u0985-\u09B9\u09CE\u09DC-\u09DF]")
ENGLISH_VALID_RE = re.compile(r"^[a-zA-Z]+$")


def normalize_bengali_word(word: str) -> str:
    """Normalize Bengali word to TalGol's precomposed characters (য়, ড়, ঢ়)."""
    w = word.strip().lstrip("\ufeff").replace("\u200c", "").replace("\u200d", "")
    # Decomposed nukta -> precomposed matching TalGol keyboard keys
    w = w.replace("\u09AF\u09BC", "\u09DF")  # য + ় -> য়
    w = w.replace("\u09A1\u09BC", "\u09DC")  # ড + ় -> ড়
    w = w.replace("\u09A2\u09BC", "\u09DD")  # ঢ + ় -> ঢ়
    # Remove any leading stray vowel signs, hasanta, visarga, anusvara, chandrabindu
    w = re.sub(r"^[\u0981-\u0983\u09BC\u09BE-\u09CD\u09D7]+", "", w)
    return w


def is_valid_bengali_word(word: str) -> bool:
    if not word or len(word) < 2:
        return word in {"ও", "এ", "আ", "ই", "বা", "না", "মা", "চা", "পা", "হা"}
    if len(word) > 24:
        return False
    if not BENGALI_VALID_RE.match(word):
        return False
    if not BENGALI_HAS_LETTER_RE.search(word):
        return False
    # Exclude leading combining marks/signs or Bengali digits (০-৯)
    if re.match(r"^[\u0981-\u0983\u09BC\u09BE-\u09CD\u09D7]", word):
        return False
    if re.search(r"[\u09E6-\u09EF]", word):
        return False
    return True


def fetch_text(url: str, timeout: int = 15) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "TalGol-DictBuilder/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def english_skeleton(word: str) -> str:
    w = word.lower()
    if not w:
        return ""
    first = w[0]
    rest = re.sub(r"[aeiou]", "", w[1:])
    combined = first + rest
    dedup = []
    for ch in combined:
        if not dedup or dedup[-1] != ch:
            dedup.append(ch)
    return "".join(dedup)


def bengali_skeleton(word: str) -> str:
    # Bengali uses direct prefix/exact suggestions only (no Guess Missing Letters)
    return ""


def build_sqlite_db(db_path: str, rows: list[tuple[str, str, int]], is_english: bool) -> None:
    if os.path.exists(db_path):
        os.remove(db_path)

    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE words (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            word TEXT NOT NULL UNIQUE,
            word_lower TEXT NOT NULL,
            skeleton TEXT NOT NULL,
            first_char TEXT NOT NULL,
            freq INTEGER NOT NULL DEFAULT 100
        )
        """
    )

    seen: dict[str, tuple[str, str, int]] = {}
    for word, skel, freq in rows:
        clean = word.strip()
        if not clean:
            continue
        key = clean.lower() if is_english else clean
        if key not in seen or freq > seen[key][2]:
            seen[key] = (clean, skel, freq)

    records = []
    for clean, skel, freq in seen.values():
        lower = clean.lower() if is_english else clean
        first_char = lower[0]
        records.append((clean, lower, skel, first_char, freq))

    records.sort(key=lambda r: (-r[4], r[1]))

    cur.executemany(
        "INSERT INTO words (word, word_lower, skeleton, first_char, freq) VALUES (?, ?, ?, ?, ?)",
        records,
    )
    cur.execute("CREATE INDEX idx_words_lower ON words(word_lower)")
    if is_english:
        cur.execute("CREATE INDEX idx_words_skeleton ON words(skeleton)")
    cur.execute("CREATE INDEX idx_words_first ON words(first_char, freq DESC)")
    cur.execute("ANALYZE")
    conn.commit()
    cur.execute("VACUUM")
    conn.close()
    size_kb = os.path.getsize(db_path) / 1024
    print(f"Created {db_path} with {len(records)} entries ({size_kb:.1f} KB)")


ENGLISH_CORE_HIGH = [
    "TalGol", "Keyboard", "Bangla", "English", "Thanks", "thank", "thankful",
    "birthday", "necessary", "unnecessary", "internationalization", "international",
    "hello", "hi", "hey", "how", "are", "you", "your", "yours", "what", "when",
    "where", "why", "who", "which", "this", "that", "these", "those", "here",
    "there", "please", "sorry", "welcome", "good", "great", "awesome", "amazing",
    "wonderful", "beautiful", "perfect", "excellent", "fantastic", "nice", "fine",
    "morning", "afternoon", "evening", "night", "today", "tomorrow", "yesterday",
    "tonight", "weekend", "birthday", "anniversary", "congratulations", "happy",
    "friends", "friend", "family", "mother", "father", "brother", "sister",
    "because", "before", "after", "between", "through", "during", "without",
    "within", "around", "about", "above", "below", "always", "never", "sometimes",
    "often", "usually", "already", "actually", "probably", "definitely",
    "especially", "immediately", "suddenly", "seriously", "finally", "really",
    "almost", "enough", "everything", "something", "nothing", "anything",
    "everyone", "someone", "anyone", "nobody", "understand", "remember",
    "forget", "believe", "think", "thought", "know", "known", "write", "writing",
    "written", "read", "reading", "speak", "speaking", "listen", "listening",
    "learn", "learning", "teach", "teacher", "student", "school", "college",
    "university", "education", "knowledge", "information", "important",
    "different", "difference", "difficult", "possible", "impossible", "available",
    "experience", "experiment", "government", "technology", "application",
    "development", "developer", "environment", "opportunity", "organization",
    "performance", "relationship", "responsibility", "communication", "community",
    "computer", "software", "hardware", "internet", "website", "network",
    "database", "password", "username", "account", "settings", "message",
    "messenger", "notification", "download", "upload", "backup", "restore",
    "export", "import", "update", "upgrade", "install", "uninstall", "delete",
    "remove", "create", "change", "modify", "select", "copy", "paste", "undo",
    "redo", "search", "replace", "confirm", "cancel", "submit", "continue",
    "finish", "complete", "problem", "solution", "question", "answer", "reason",
    "result", "example", "project", "program", "process", "system", "service",
    "support", "feature", "custom", "layout", "theme", "suggestion", "gesture",
    "swipe", "cursor", "spacebar", "typing", "voice", "clipboard", "shortcut",
    "number", "symbol", "emoji", "screen", "window", "button", "slider",
    "folder", "storage", "memory", "battery", "camera", "gallery", "video",
    "audio", "music", "photo", "picture", "image", "document", "report",
    "schedule", "meeting", "appointment", "calendar", "minute", "second", "hour",
    "month", "year", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday",
    "Saturday", "Sunday", "January", "February", "March", "April", "May",
    "June", "July", "August", "September", "October", "November", "December",
    "Bangladesh", "Dhaka", "Gaibandha", "Chattogram", "Rajshahi", "Khulna",
    "Sylhet", "Barishal", "Rangpur", "Mymensingh",
]

ENGLISH_GENERAL = [
    "able", "accept", "access", "according", "achieve", "across", "action",
    "active", "activity", "address", "adjust", "admin", "advance", "advantage",
    "advice", "advise", "affect", "afford", "afraid", "against", "agency",
    "agenda", "agree", "agreement", "ahead", "allow", "alone", "along",
    "already", "also", "although", "among", "amount", "analysis", "ancient",
    "angle", "angry", "animal", "announce", "another", "appear", "apply",
    "approach", "appropriate", "approve", "area", "argue", "argument", "arrange",
    "arrive", "article", "artist", "aside", "ask", "aspect", "assist",
    "assistant", "associate", "assume", "attach", "attack", "attempt", "attend",
    "attention", "attitude", "attract", "audience", "author", "authority",
    "auto", "automatic", "average", "avoid", "award", "aware", "away",
    "baby", "back", "background", "balance", "ball", "band", "bank", "base",
    "basic", "basis", "basket", "beach", "bear", "beat", "became", "become",
    "begin", "beginning", "behave", "behavior", "behind", "being", "benefit",
    "beside", "best", "better", "beyond", "bicycle", "big", "bill", "billion",
    "bird", "black", "blame", "blank", "bless", "blind", "block", "blood",
    "blue", "board", "boat", "body", "book", "border", "born", "borrow",
    "both", "bother", "bottle", "bottom", "bought", "bound", "box", "boy",
    "brain", "branch", "brand", "brave", "bread", "break", "breakfast",
    "breath", "breathe", "bridge", "brief", "bright", "bring", "broad",
    "broken", "brown", "budget", "build", "building", "burn", "business",
    "busy", "butter", "button", "buy", "buyer",
    "cabin", "cable", "cake", "calculate", "calculator", "call", "calm",
    "campaign", "campus", "cancel", "cancer", "candidate", "candle", "capable",
    "capacity", "capital", "captain", "capture", "card", "care", "career",
    "careful", "carefully", "carry", "case", "cash", "cast", "castle", "cat",
    "catch", "category", "cause", "celebrate", "cell", "center", "central",
    "century", "certain", "certainly", "chain", "chair", "challenge", "champion",
    "chance", "channel", "chapter", "character", "charge", "charity", "chart",
    "chase", "cheap", "check", "cheer", "cheese", "chemical", "chest", "chicken",
    "chief", "child", "childhood", "children", "choice", "choose", "church",
    "circle", "citizen", "city", "civil", "claim", "class", "classic",
    "classroom", "clean", "clear", "clearly", "clever", "click", "client",
    "climate", "climb", "clock", "close", "closed", "closely", "closer",
    "cloth", "clothes", "cloud", "club", "coach", "coal", "coast", "coat",
    "code", "coffee", "cold", "collect", "collection", "color", "column",
    "combination", "combine", "come", "comfort", "comfortable", "command",
    "comment", "commercial", "commission", "commit", "committee", "common",
    "commonly", "company", "compare", "comparison", "compete", "competition",
    "complain", "complaint", "complex", "component", "compose", "compound",
    "comprehensive", "concentrate", "concept", "concern", "concert", "conclude",
    "conclusion", "condition", "conduct", "conference", "confidence", "confident",
    "conflict", "confuse", "connect", "connection", "consider", "considerable",
    "consist", "consistent", "constant", "construct", "construction", "consult",
    "consumer", "contact", "contain", "content", "contest", "context", "contract",
    "contrast", "contribute", "control", "convenient", "conversation", "convert",
    "cook", "cookie", "cool", "cooperate", "coordinate", "corner", "corporate",
    "correct", "correctly", "cost", "cotton", "could", "council", "count",
    "counter", "country", "county", "couple", "courage", "course", "court",
    "cousin", "cover", "coverage", "cow", "crack", "craft", "crash", "crazy",
    "cream", "creative", "creature", "credit", "crew", "crime", "criminal",
    "crisis", "criteria", "critic", "critical", "criticism", "crop", "cross",
    "crowd", "crucial", "cry", "cultural", "culture", "cup", "curious",
    "current", "currently", "curriculum", "curtain", "curve", "customer", "cycle",
    "daily", "damage", "dance", "danger", "dangerous", "dare", "dark",
    "darkness", "data", "date", "daughter", "day", "dead", "deal", "dealer",
    "dear", "death", "debate", "debt", "decade", "decide", "decision",
    "declare", "decline", "decorate", "decrease", "deep", "deeply", "defeat",
    "defend", "defense", "define", "definite", "definition", "degree", "delay",
    "deliver", "delivery", "demand", "democracy", "demonstrate", "deny",
    "depart", "department", "depend", "dependent", "deposit", "describe",
    "description", "desert", "deserve", "design", "designer", "desire", "desk",
    "desperate", "despite", "destroy", "destruction", "detail", "detailed",
    "detect", "determine", "develop", "device", "devote", "dialogue", "diamond",
    "dictionary", "die", "diet", "digital", "dimension", "dining", "dinner",
    "direct", "direction", "directly", "director", "dirt", "dirty", "disagree",
    "disappear", "disappoint", "disaster", "discipline", "discount", "discover",
    "discovery", "discuss", "discussion", "disease", "dish", "dismiss",
    "display", "distance", "distant", "distinct", "distribute", "district",
    "disturb", "divide", "division", "doctor", "dog", "dollar", "domain",
    "domestic", "dominant", "dominate", "door", "double", "doubt", "down",
    "downtown", "dozen", "draft", "drag", "drama", "dramatic", "draw", "drawer",
    "drawing", "dream", "dress", "drink", "drive", "driver", "drop", "drug",
    "dry", "due", "dust", "duty", "dynamic",
    "each", "eager", "early", "earn", "earth", "ease", "easily", "east",
    "eastern", "easy", "eat", "economic", "economics", "economy", "edge",
    "edit", "edition", "editor", "effect", "effective", "effectively", "efficiency",
    "efficient", "effort", "egg", "eight", "either", "elderly", "elect",
    "election", "electric", "electricity", "electronic", "element", "elementary",
    "elevator", "eliminate", "else", "elsewhere", "email", "embarrass", "emerge",
    "emergency", "emotion", "emotional", "emphasis", "emphasize", "employ",
    "employee", "employer", "employment", "empty", "enable", "encounter",
    "encourage", "end", "enemy", "energy", "engage", "engine", "engineer",
    "engineering", "enhance", "enjoy", "enormous", "ensure", "enter",
    "enterprise", "entertain", "entertainment", "entire", "entirely", "entitle",
    "entrance", "entry", "envelope", "equal", "equally", "equipment", "era",
    "error", "escape", "essay", "essential", "essentially", "establish", "estate",
    "estimate", "ethnic", "evaluate", "even", "event", "eventually", "ever",
    "every", "everybody", "everyday", "everywhere", "evidence", "evil", "exact",
    "exactly", "exam", "examination", "examine", "exceed", "except", "exception",
    "exchange", "excite", "excited", "exciting", "exclude", "excuse", "execute",
    "executive", "exercise", "exhibit", "exhibition", "exist", "existence",
    "expand", "expansion", "expect", "expectation", "expense", "expensive",
    "expert", "explain", "explanation", "explode", "explore", "express",
    "expression", "extend", "extension", "extensive", "extent", "external",
    "extra", "extraordinary", "extreme", "extremely", "eye",
    "fabric", "face", "facility", "fact", "factor", "factory", "fade", "fail",
    "failure", "fair", "fairly", "faith", "fall", "false", "familiar", "famous",
    "fan", "fancy", "far", "farm", "farmer", "fashion", "fast", "fat", "fate",
    "fault", "favor", "favorite", "fear", "feather", "feature", "federal",
    "fee", "feed", "feedback", "feel", "feeling", "fellow", "female", "fence",
    "festival", "fever", "few", "fiber", "fiction", "field", "fifteen", "fifth",
    "fifty", "fight", "figure", "file", "fill", "film", "filter", "final",
    "finance", "financial", "find", "finding", "finger", "fire", "firm", "first",
    "fish", "fishing", "fit", "five", "fix", "flag", "flame", "flash", "flat",
    "flavor", "flesh", "flight", "float", "flood", "floor", "flour", "flow",
    "flower", "fluid", "fly", "focus", "fold", "folk", "follow", "following",
    "food", "foot", "football", "force", "foreign", "forest", "forever",
    "formal", "format", "formation", "former", "formula", "forth", "fortune",
    "forty", "forward", "found", "foundation", "founder", "four", "fourth",
    "frame", "framework", "free", "freedom", "freeze", "frequent", "frequently",
    "fresh", "friendly", "friendship", "frighten", "from", "front", "fruit",
    "frustrate", "fuel", "full", "fully", "fun", "function", "fund",
    "fundamental", "funding", "funny", "furniture", "further", "furthermore",
    "future",
    "gain", "galaxy", "game", "gang", "gap", "garage", "garbage", "garden",
    "garlic", "gas", "gate", "gather", "gear", "gender", "gene", "general",
    "generally", "generate", "generation", "generous", "genius", "gentle",
    "gentleman", "gently", "genuine", "geography", "get", "ghost", "giant",
    "gift", "girl", "give", "glad", "glance", "glass", "global", "globe",
    "glory", "glove", "glow", "goal", "god", "gold", "golden", "golf", "gone",
    "goods", "govern", "grab", "grace", "grade", "gradually", "graduate",
    "grain", "grand", "grandfather", "grandmother", "grant", "grape", "graph",
    "grasp", "grass", "grateful", "grave", "gravity", "gray", "greatly",
    "green", "greet", "greeting", "grey", "grid", "grief", "grocery", "ground",
    "group", "grow", "growth", "guarantee", "guard", "guess", "guest", "guide",
    "guideline", "guilty", "guitar", "gun", "guy", "gym",
    "habit", "habitat", "hair", "half", "hall", "hand", "handle", "handsome",
    "hang", "happen", "happily", "happiness", "harbor", "hard", "hardly",
    "harm", "harmony", "hat", "hate", "have", "head", "headline", "headquarters",
    "heal", "health", "healthy", "hear", "hearing", "heart", "heat", "heaven",
    "heavily", "heavy", "heel", "height", "helicopter", "hell", "help",
    "helpful", "hence", "her", "herb", "heritage", "hero", "herself", "hesitate",
    "hide", "high", "highlight", "highly", "highway", "hill", "him", "himself",
    "hint", "hire", "his", "historian", "historic", "historical", "history",
    "hit", "hold", "holder", "hole", "holiday", "holy", "home", "homeless",
    "homework", "honest", "honestly", "honey", "honor", "hook", "hope",
    "horizon", "horror", "horse", "hospital", "host", "hot", "hotel", "house",
    "household", "housing", "however", "huge", "human", "humor", "hundred",
    "hungry", "hunt", "hunter", "hurry", "hurt", "husband", "hypothesis",
    "ice", "idea", "ideal", "identify", "identity", "ignore", "ill", "illegal",
    "illness", "illustrate", "imagination", "imagine", "immediate", "impact",
    "implement", "implication", "imply", "import", "importance", "impose",
    "impress", "impression", "impressive", "improve", "improvement", "incident",
    "include", "including", "income", "incorporate", "increase", "increasingly",
    "incredible", "indeed", "independence", "independent", "index", "indicate",
    "indication", "individual", "industrial", "industry", "infant", "infection",
    "inflation", "influence", "inform", "ingredient", "initial", "initially",
    "initiative", "injury", "inner", "innocent", "innovation", "input",
    "inquiry", "inside", "insight", "insist", "inspire", "instance", "instant",
    "instead", "instinct", "institution", "institutional", "instruct",
    "instruction", "instructor", "instrument", "insurance", "intellectual",
    "intelligence", "intelligent", "intend", "intense", "intensity", "intent",
    "intention", "interact", "interaction", "interest", "interested",
    "interesting", "interior", "internal", "interpret", "interpretation",
    "interrupt", "interval", "intervention", "interview", "into", "introduce",
    "introduction", "invade", "invent", "invention", "invest", "investigate",
    "investigation", "investor", "invisible", "invitation", "invite", "involve",
    "involvement", "iron", "island", "isolate", "issue", "item", "itself",
    "jacket", "jail", "jam", "jar", "jaw", "jazz", "jeans", "jet", "jewel",
    "jewelry", "job", "join", "joint", "joke", "journal", "journalist",
    "journey", "joy", "judge", "judgment", "juice", "jump", "jungle", "junior",
    "jury", "just", "justice", "justify",
    "keep", "key", "kick", "kid", "kill", "killer", "kind", "king", "kingdom",
    "kiss", "kitchen", "knee", "knife", "knock", "label", "labor",
    "laboratory", "lack", "ladder", "lady", "lake", "lamp", "land", "landscape",
    "lane", "language", "lap", "large", "largely", "last", "late", "lately",
    "later", "latest", "latter", "laugh", "laughter", "launch", "law", "lawn",
    "lawsuit", "lawyer", "lay", "layer", "lazy", "lead", "leader", "leadership",
    "leading", "leaf", "league", "lean", "leather", "leave", "lecture", "left",
    "leg", "legacy", "legal", "legend", "legislation", "legitimate", "lemon",
    "lend", "length", "less", "lesson", "let", "letter", "level", "liberal",
    "liberty", "library", "license", "lid", "lie", "life", "lifestyle", "lift",
    "light", "like", "likely", "limit", "limitation", "limited", "line", "link",
    "lion", "lip", "liquid", "list", "literature", "little", "live", "lively",
    "liver", "living", "load", "loan", "local", "locate", "location", "lock",
    "log", "logic", "logical", "lonely", "long", "look", "loop", "loose",
    "lose", "loss", "lost", "lot", "lots", "loud", "love", "lovely", "lover",
    "low", "lower", "loyal", "loyalty", "luck", "lucky", "lunch", "lung",
    "machine", "mad", "magazine", "magic", "magnet", "mail", "main", "mainly",
    "maintain", "maintenance", "major", "majority", "make", "maker", "male",
    "mall", "man", "manage", "management", "manager", "manner", "manual",
    "manufacture", "manufacturer", "many", "map", "margin", "marine", "mark",
    "market", "marketing", "marriage", "married", "marry", "mask", "mass",
    "massive", "master", "match", "mate", "material", "math", "mathematics",
    "matter", "maximum", "maybe", "mayor", "meal", "mean", "meaning",
    "meanwhile", "measure", "measurement", "meat", "mechanic", "mechanism",
    "media", "medical", "medicine", "medium", "meet", "melt", "member",
    "membership", "mental", "mention", "menu", "merchant", "mere", "merely",
    "merit", "mess", "metal", "meter", "method", "middle", "might", "military",
    "milk", "mill", "million", "mind", "mine", "mineral", "minimum", "minister",
    "minor", "minority", "miracle", "mirror", "miss", "mission", "mistake",
    "mix", "mixture", "mobile", "mode", "model", "moderate", "modern", "modest",
    "moment", "money", "monitor", "monkey", "mood", "moon", "moral", "more",
    "moreover", "mortgage", "most", "mostly", "motion", "motivate", "motivation",
    "motor", "mount", "mountain", "mouse", "mouth", "move", "movement", "movie",
    "much", "mud", "multiple", "multiply", "murder", "muscle", "museum",
    "musical", "musician", "must", "mutual", "myself", "mystery", "myth",
    "nail", "naked", "name", "narrative", "narrow", "nation", "national",
    "native", "natural", "naturally", "nature", "near", "nearby", "nearly",
    "neat", "neck", "need", "negative", "negotiate", "neighbor", "neighborhood",
    "neither", "nerve", "nervous", "nest", "net", "neutral", "new", "newly",
    "news", "newspaper", "next", "noble", "noise", "nominate", "none",
    "nonetheless", "noon", "nor", "normal", "normally", "north", "northern",
    "nose", "not", "note", "notebook", "notice", "notion", "novel", "now",
    "nowhere", "nuclear", "numerous", "nurse", "nut",
    "object", "objective", "obligation", "observe", "observer", "obtain",
    "obvious", "obviously", "occasion", "occasionally", "occupation", "occupy",
    "occur", "ocean", "odd", "odds", "off", "offend", "offense", "offer",
    "office", "officer", "official", "oil", "okay", "old", "olive", "once",
    "one", "ongoing", "onion", "online", "only", "onto", "open", "opening",
    "operate", "operating", "operation", "operator", "opinion", "opponent",
    "oppose", "opposite", "opposition", "option", "orange", "orbit", "order",
    "ordinary", "organ", "organic", "organize", "orientation", "origin",
    "original", "originally", "other", "otherwise", "ought", "our", "ourselves",
    "out", "outcome", "outdoor", "outer", "outline", "output", "outside",
    "outstanding", "oven", "over", "overall", "overcome", "overlook", "owe",
    "own", "owner", "ownership", "oxygen",
    "pace", "pack", "package", "page", "pain", "painful", "paint", "painter",
    "painting", "pair", "palace", "pale", "palm", "pan", "panel", "panic",
    "pants", "paper", "paragraph", "parallel", "parent", "park", "parking",
    "part", "participant", "participate", "participation", "particular",
    "particularly", "partly", "partner", "partnership", "party", "pass",
    "passage", "passenger", "passion", "past", "patch", "path", "patience",
    "patient", "pattern", "pause", "pay", "payment", "peace", "peaceful",
    "peak", "peanut", "pear", "pen", "penalty", "pencil", "people", "pepper",
    "per", "perceive", "percent", "percentage", "perception", "perform",
    "perhaps", "period", "permanent", "permission", "permit", "person",
    "personal", "personality", "personally", "personnel", "perspective",
    "persuade", "pet", "phase", "phenomenon", "philosophy", "phone",
    "photograph", "photographer", "phrase", "physical", "physically",
    "physician", "piano", "pick", "pie", "piece", "pig", "pile", "pill",
    "pilot", "pin", "pink", "pioneer", "pipe", "pitch", "place", "plain",
    "plan", "plane", "planet", "planning", "plant", "plastic", "plate",
    "platform", "play", "player", "pleasant", "pleasure", "plenty", "plot",
    "plus", "pocket", "poem", "poet", "poetry", "point", "poison", "pole",
    "police", "policy", "polish", "polite", "political", "politician",
    "politics", "poll", "pollution", "pond", "pool", "poor", "pop", "popular",
    "population", "porch", "port", "portion", "portrait", "pose", "position",
    "positive", "possess", "possibility", "possibly", "post", "pot", "potato",
    "potential", "potentially", "pound", "pour", "poverty", "powder", "power",
    "powerful", "practical", "practice", "praise", "pray", "prayer", "predict",
    "prefer", "preference", "pregnant", "prepare", "presence", "present",
    "presentation", "preserve", "president", "presidential", "press", "pressure",
    "pretend", "pretty", "prevent", "previous", "previously", "price", "pride",
    "priest", "primarily", "primary", "prime", "prince", "princess", "principal",
    "principle", "print", "prior", "priority", "prison", "prisoner", "privacy",
    "private", "prize", "procedure", "proceed", "produce", "producer",
    "product", "production", "profession", "professional", "professor",
    "profile", "profit", "progress", "prominent", "promise", "promote",
    "promotion", "prompt", "proof", "proper", "properly", "property",
    "proportion", "proposal", "propose", "proposed", "prosecutor", "prospect",
    "protect", "protection", "protein", "protest", "proud", "prove", "provide",
    "provider", "province", "provision", "psychological", "psychology",
    "public", "publication", "publicly", "publish", "publisher", "pull",
    "punish", "punishment", "purchase", "pure", "purple", "purpose", "pursue",
    "push", "put", "puzzle",
    "qualify", "quality", "quantity", "quarter", "queen", "quick", "quickly",
    "quiet", "quietly", "quit", "quite", "quote",
    "rabbit", "race", "racial", "radical", "radio", "rail", "rain", "rainbow",
    "raise", "range", "rank", "rapid", "rapidly", "rare", "rarely", "rate",
    "rather", "rating", "ratio", "raw", "reach", "react", "reaction", "reader",
    "ready", "real", "reality", "realize", "rear", "reasonable", "recall",
    "receive", "recent", "recently", "recipe", "recognition", "recognize",
    "recommend", "recommendation", "record", "recording", "recover", "recovery",
    "recruit", "red", "reduce", "reduction", "refer", "reference", "reflect",
    "reflection", "reform", "refrigerator", "refuse", "regard", "regarding",
    "regardless", "region", "regional", "register", "regret", "regular",
    "regularly", "regulate", "regulation", "reinforce", "reject", "relate",
    "relation", "relative", "relatively", "relax", "release", "relevant",
    "relief", "religion", "religious", "rely", "remain", "remaining",
    "remarkable", "remind", "remote", "rent", "repair", "repeat", "reply",
    "reporter", "represent", "representation", "representative", "republic",
    "reputation", "request", "require", "requirement", "rescue", "research",
    "researcher", "resemble", "reserve", "resident", "resist", "resistance",
    "resolution", "resolve", "resort", "resource", "respect", "respond",
    "response", "responsible", "rest", "restaurant", "restrict", "retain",
    "retire", "retirement", "return", "reveal", "revenue", "review",
    "revolution", "reward", "rhythm", "rice", "rich", "rid", "ride", "rider",
    "ridge", "rifle", "right", "ring", "rise", "risk", "river", "road", "roar",
    "robot", "rock", "rocket", "role", "roll", "romantic", "roof", "room",
    "root", "rope", "rose", "rough", "roughly", "round", "route", "routine",
    "row", "royal", "rub", "rubber", "ruin", "rule", "run", "runner", "rural",
    "rush", "russian",
    "sacred", "sad", "safe", "safely", "safety", "sail", "salad", "salary",
    "sale", "sales", "salt", "same", "sample", "sand", "sandwich", "satellite",
    "satisfaction", "satisfy", "sauce", "save", "saving", "say", "scale",
    "scan", "scandal", "scared", "scatter", "scenario", "scene", "scholar",
    "scholarship", "science", "scientific", "scientist", "scope", "score",
    "scream", "script", "sculpture", "sea", "seal", "season", "seat",
    "secret", "secretary", "section", "sector", "secure", "security", "see",
    "seed", "seek", "seem", "segment", "seize", "seldom", "self", "sell",
    "senate", "senator", "send", "senior", "sense", "sensitive", "sentence",
    "separate", "sequence", "series", "serious", "serve", "session", "set",
    "settle", "settlement", "seven", "several", "severe", "shade", "shadow",
    "shake", "shall", "shallow", "shame", "shape", "share", "sharp", "she",
    "sheet", "shelf", "shell", "shelter", "shift", "shine", "ship", "shirt",
    "shock", "shoe", "shoot", "shop", "shopping", "shore", "short", "shortly",
    "shot", "should", "shoulder", "shout", "show", "shower", "shut", "shy",
    "sick", "side", "sigh", "sight", "sign", "signal", "signature",
    "significance", "significant", "significantly", "silence", "silent", "silk",
    "silly", "silver", "similar", "similarly", "simple", "simply", "sin",
    "since", "sing", "singer", "single", "sink", "sir", "sit", "site",
    "situation", "six", "size", "ski", "skill", "skin", "sky", "slave",
    "sleep", "slice", "slide", "slight", "slightly", "slip", "slow", "slowly",
    "small", "smart", "smell", "smile", "smoke", "smooth", "snake", "snap",
    "snow", "soap", "soccer", "social", "society", "sock", "soft", "soil",
    "solar", "soldier", "solid", "solve", "some", "somebody", "somehow",
    "somewhat", "somewhere", "son", "song", "soon", "soul", "sound", "soup",
    "source", "south", "southern", "space", "spare", "speaker", "special",
    "specialist", "species", "specific", "specifically", "speech", "speed",
    "spell", "spend", "spending", "sphere", "spider", "spin", "spirit",
    "spiritual", "split", "spokesman", "sponsor", "spoon", "sport", "spot",
    "spouse", "spread", "spring", "square", "squeeze", "stability", "stable",
    "stack", "stadium", "staff", "stage", "stair", "stake", "stamp", "stand",
    "standard", "standing", "star", "stare", "start", "state", "statement",
    "station", "statistics", "status", "stay", "steady", "steal", "steam",
    "steel", "steep", "steer", "stem", "step", "stick", "stiff", "still",
    "stimulate", "stock", "stomach", "stone", "stop", "store", "storm",
    "story", "straight", "strange", "stranger", "strategic", "strategy",
    "stream", "street", "strength", "strengthen", "stress", "stretch", "strict",
    "strike", "string", "strip", "stroke", "strong", "strongly", "structure",
    "struggle", "studio", "study", "stuff", "stupid", "style", "subject",
    "subsequent", "substance", "substantial", "succeed", "success",
    "successful", "successfully", "such", "sudden", "suffer", "sufficient",
    "sugar", "suggest", "suit", "suitable", "suite", "sum", "summary", "summer",
    "summit", "sun", "super", "supermarket", "supply", "supporter", "suppose",
    "supposed", "supreme", "sure", "surely", "surface", "surgery", "surprise",
    "surprised", "surprising", "surround", "survey", "survival", "survive",
    "survivor", "suspect", "sustain", "swear", "sweep", "sweet", "swim",
    "swing", "switch", "symptom",
    "table", "tablespoon", "tactic", "tail", "take", "tale", "talent", "talk",
    "tall", "tank", "tap", "tape", "target", "task", "taste", "tax",
    "taxpayer", "tea", "teaching", "team", "tear", "teaspoon", "technical",
    "technique", "teen", "teenager", "telephone", "telescope", "television",
    "tell", "temperature", "temple", "temporary", "ten", "tend", "tendency",
    "tennis", "tension", "tent", "term", "terms", "terrible", "territory",
    "terror", "test", "text", "than", "that", "theater", "their", "them",
    "themselves", "then", "theory", "therapy", "therefore", "they", "thick",
    "thin", "thing", "thinking", "third", "thirty", "though", "thousand",
    "thread", "threat", "threaten", "three", "throat", "throughout", "throw",
    "thumb", "thus", "ticket", "tide", "tie", "tight", "tile", "till", "time",
    "tiny", "tip", "tire", "tired", "tissue", "title", "tobacco", "toe",
    "together", "toilet", "tomato", "tone", "tongue", "too", "tool", "tooth",
    "top", "topic", "toss", "total", "totally", "touch", "tough", "tour",
    "tourist", "tournament", "toward", "towards", "tower", "town", "toy",
    "trace", "track", "trade", "tradition", "traditional", "traffic",
    "tragedy", "trail", "train", "training", "transfer", "transform",
    "transition", "translate", "translation", "transport", "transportation",
    "trap", "trash", "travel", "tray", "treat", "treatment", "treaty", "tree",
    "tremendous", "trend", "trial", "tribe", "trick", "trip", "troop",
    "trouble", "truck", "true", "truly", "trust", "truth", "try", "tube",
    "tunnel", "turn", "twelve", "twenty", "twice", "twin", "two", "type",
    "typical", "typically",
    "ugly", "ultimate", "ultimately", "unable", "uncle", "under", "undergo",
    "understanding", "undertake", "unemployment", "unexpected", "unfair",
    "unfortunate", "unfortunately", "uniform", "union", "unique", "unit",
    "united", "universe", "unknown", "unless", "unlike", "unlikely", "until",
    "unusual", "upon", "upper", "upset", "urban", "urge", "use", "used",
    "useful", "user", "usual", "utility",
    "vacation", "valley", "valuable", "value", "van", "variable", "variation",
    "variety", "various", "vary", "vast", "vegetable", "vehicle", "venture",
    "version", "versus", "very", "vessel", "veteran", "via", "victim",
    "victory", "view", "viewer", "village", "violate", "violation", "violence",
    "violent", "virtual", "virtually", "virtue", "virus", "visible", "vision",
    "visit", "visitor", "visual", "vital", "vitamin", "vocabulary", "volume",
    "volunteer", "vote", "voter", "vs", "vulnerable",
    "wage", "wait", "wake", "walk", "wall", "wander", "want", "war", "warm",
    "warn", "warning", "wash", "waste", "watch", "water", "wave", "way",
    "weak", "weakness", "wealth", "wealthy", "weapon", "wear", "weather",
    "web", "wedding", "week", "weekly", "weigh", "weight", "weird", "welfare",
    "well", "west", "western", "wet", "whale", "whatever", "wheat", "wheel",
    "whenever", "whereas", "whether", "while", "whisper", "white", "whole",
    "whom", "whose", "wide", "widely", "widespread", "wife", "wild", "will",
    "willing", "win", "wind", "wine", "wing", "winner", "winter", "wipe",
    "wire", "wise", "wish", "withdraw", "witness", "wolf", "woman", "women",
    "wonder", "wood", "wooden", "word", "work", "worker", "working", "works",
    "workshop", "world", "worried", "worry", "worth", "would", "wound", "wrap",
    "wrist", "writer", "wrong", "yard", "yeah", "yellow", "yes", "yet",
    "yield", "young", "youth", "zero", "zone", "zoom",
]

BENGALI_CORE_HIGH = [
    "আমি", "আমরা", "আমার", "আমাদের", "আমাদেরকে", "আপনি", "আপনার", "আপনারা",
    "আপনাদের", "তুমি", "তোমার", "তোমরা", "তোমাদের", "তুই", "তোর", "সে", "তার",
    "তারা", "তাদের", "তিনি", "তাঁর", "তাঁরা", "তাঁদের", "এটা", "এটি", "এই",
    "ওটা", "ওটি", "সেটা", "সেটি", "যারা", "যাদের", "কারা", "কাদের", "কে",
    "কাকে", "কি", "কী", "কেন", "কবে", "কখন", "কোথায়", "কিভাবে", "কেমন", "কত",
    "কোন", "কোনো", "কিছু", "সব", "সবাই", "সকল", "সকলে", "অনেক", "বেশি",
    "কম", "একটু", "অল্প", "খুব", "অত্যন্ত", "দারুণ", "চমৎকার", "অসাধারণ",
    "বাংলা", "বাংলাদেশ", "বাংলায়", "বাঙালি", "বাংলার", "ঢাকা", "গাইবান্ধা",
    "চট্টগ্রাম", "রাজশাহী", "খুলনা", "সিলেট", "বরিশাল", "রংপুর", "ময়মনসিংহ",
    "তালগোল", "কিবোর্ড", "কীবোর্ড", "অ্যাপ", "অ্যাপস", "মোবাইল", "ফোন",
    "কম্পিউটার", "ইন্টারনেট", "সফটওয়্যার", "সেটিংস", "থিম", "লেআউট", "ব্যাকআপ",
    "ধন্যবাদ", "স্বাগতম", "শুভেচ্ছা", "অভিনন্দন", "জন্মদিন", "ভালো", "ভালোবাসা",
    "ভালোবাসি", "ভালোবাসে", "সুন্দর", "খুশি", "আনন্দ", "দুঃখিত", "ক্ষমা",
    "দয়া", "অনুগ্রহ", "সাহায্য", "সহযোগিতা", "প্রয়োজন", "প্রয়োজনীয়", "দরকার",
    "দরকারি", "গুরুত্ব", "গুরুত্বপূর্ণ", "সমস্যা", "সমাধান", "উত্তর", "প্রশ্ন",
    "অবশ্যই", "নিশ্চয়ই", "আসলে", "সম্ভবত", "হয়তো", "যদি", "তবে", "কিন্তু",
    "এবং", "অথবা", "বা", "আর", "আরও", "কারণ", "তাই", "সুতরাং", "যেহেতু",
    "যখন", "তখন", "এখন", "এখনই", "আজ", "আজকে", "আগামীকাল", "গতকাল", "পরশু",
    "সকাল", "সকালে", "দুপুর", "দুপুরে", "বিকাল", "বিকালে", "সন্ধ্যা", "রাত",
    "রাতে", "দিন", "সপ্তাহ", "মাস", "বছর", "সময়", "মুহূর্ত", "ঘণ্টা", "মিনিট",
    "হ্যাঁ", "না", "জি", "ঠিক", "ঠিকআছে", "আচ্ছা", "বেশ", "ভুল", "সত্য",
    "মিথ্যা", "কাজ", "চেষ্টা", "শুরু", "শেষ", "বন্ধ", "চালু", "নতুন", "পুরাতন",
    "বড়", "ছোট", "লম্বা", "খাটো", "উঁচু", "নিচু", "সহজ", "কঠিন", "দ্রুত",
    "ধীরে", "আস্তে", "ভেতরে", "বাইরে", "উপরে", "নিচে", "সামনে", "পিছনে",
    "পাশে", "মাঝে", "কাছে", "দূরে", "আগে", "পরে", "সাথে", "সঙ্গে", "ছাড়া",
    "জন্য", "থেকে", "দিকে", "পর্যন্ত", "মধ্যে", "উপর", "নিয়ে", "দিয়ে", "করে",
    "হয়ে", "গেছে", "হবে", "হচ্ছে", "হয়", "ছিল", "আছে", "আছি", "আছো", "আছেন",
    "নেই", "নাই", "পারি", "পারো", "পারেন", "পারে", "পারবো", "চাই", "চাও",
    "চান", "চায়", "করি", "করো", "করেন", "করে", "করবো", "করছি", "করছে",
    "করেছি", "করেছে", "বলি", "বলো", "বলেন", "বলে", "বলবো", "বলছি", "বলেছি",
    "জানি", "জানো", "জানেন", "জানে", "বুঝি", "বোঝো", "বোঝেন", "বুঝেছি",
    "দেখি", "দেখো", "দেখেন", "দেখেছি", "শুনছি", "শুনেছি", "পড়ি", "পড়ছি",
    "লিখি", "লিখছি", "লিখুন", "খাই", "খাচ্ছি", "খাবো", "যাই", "যাচ্ছি", "যাবো",
    "আসি", "আসছি", "আসবো", "দিয়েছি", "নিয়েছি", "পাঠিয়েছি", "পেয়েছি",
]

BENGALI_GENERAL = [
    "আকাশ", "আগুন", "আলো", "আশা", "ইচ্ছা", "ইতিহাস", "উৎসব", "উন্নতি",
    "উপকার", "উপহার", "উপায়", "একতা", "একসাথে", "এখানে", "ওখানে", "সেখানে",
    "কথা", "কবিতা", "কলম", "কল্পনা", "কাগজ", "কাপড়", "কারখানা", "কামনা",
    "কিনতে", "কিশোর", "কুকুর", "কৃষক", "কৃষি", "কেউ", "কেন্দ্র", "কোটি",
    "খবর", "খাবার", "খাতা", "খেলা", "খেলোয়াড়", "খোঁজ", "খোলা", "গল্প",
    "গাছ", "গাড়ি", "গান", "গ্রাম", "গ্রাহক", "ঘর", "ঘড়ি", "ঘটনা", "ঘুম",
    "চাকরি", "চাঁদ", "চা", "চিনি", "চিন্তা", "চোখ", "ছবি", "ছাত্র", "ছাত্রী",
    "ছুটি", "ছেলে", "জগত", "জনগণ", "জনপ্রিয়", "জমিন", "জল", "জবাব", "জামা",
    "জায়গা", "জীবন", "জিজ্ঞাসা", "জিনিস", "জ্ঞান", "ঝড়", "টাকা", "টেলিফোন",
    "টেবিল", "ঠান্ডা", "ঠিকানা", "ডাক্তার", "ডাক", "ডিজাইন", "ডিম", "তথ্য",
    "তদন্ত", "তরকারি", "তালিকা", "তাড়াতাড়ি", "তৈরি", "থাকা", "থামুন", "দক্ষ",
    "দক্ষিণ", "দল", "দাম", "দায়িত্ব", "দিনকাল", "দীর্ঘ", "দুঃখ", "দুনিয়া",
    "দুর্নীতি", "দৃশ্য", "দৃষ্টি", "দেশ", "দেশের", "দোকান", "দোষ", "দ্বারা",
    "ধরন", "ধর্ম", "ধারণা", "নগর", "নদী", "নমস্কার", "নম্বর", "নাম", "নামাজ",
    "নানা", "নারী", "নিরাপদ", "নিরাপত্তা", "নির্বাচন", "নির্মাণ", "নিয়ম",
    "নীতি", "নীল", "নৌকা", "পছন্দ", "পড়াশোনা", "পথে", "পদক্ষেপ", "পত্রিকা",
    "পরিবার", "পরিবেশ", "পরিকল্পনা", "পরীক্ষা", "পরিবর্তন", "পরিচয়", "পরিষ্কার",
    "পশু", "পাখি", "পাঠানো", "পানি", "পাওয়া", "পাহাড়", "পিতা", "পুত্র",
    "পুরস্কার", "পুলিশ", "পৃথিবী", "পোশাক", "প্রকৃতি", "প্রকার", "প্রকাশ",
    "প্রতিদিন", "প্রতিষ্ঠান", "প্রথম", "প্রধান", "প্রভাব", "প্রমাণ", "প্রযুক্তি",
    "প্রশাসন", "প্রস্তুত", "প্রিয়", "ফসল", "ফল", "ফলাফল", "ফিরে", "ফুল",
    "বই", "বক্তব্য", "বয়স", "বর্ষা", "বলা", "বসন্ত", "বস্তু", "বাইরে",
    "বাজার", "বাড়ি", "বাতাস", "বাদ", "বানানো", "বাবা", "বার্তা", "বালক",
    "বালিকা", "বাসা", "বাহির", "বিজ্ঞান", "বিচার", "বিদেশ", "বিদ্যুৎ",
    "বিদ্যালয়", "বিনোদন", "বিপদ", "বিভিন্ন", "বিভাগ", "বিমান", "বিরোধ",
    "বিলম্ব", "বিশ্ব", "বিশ্বাস", "বিশ্ববিদ্যালয়", "বিশেষ", "বিষয়", "বৃষ্টি",
    "বেতন", "ব্যক্তি", "ব্যবসা", "ব্যবস্থা", "ব্যবহার", "ব্যাখ্যা", "ব্যাংক",
    "ভাই", "ভাগ", "ভাগ্য", "ভাত", "ভাবনা", "ভারত", "ভাষা", "ভিন্ন", "ভবিষ্যৎ",
    "ভ্রমণ", "মতামত", "মন্দ", "মন", "মনোযোগ", "মন্তব্য", "মরণ", "মসজিদ",
    "মহান", "মহিলা", "মা", "মাছ", "মাঠ", "মাথা", "মানব", "মানুষ", "মানসম্মত",
    "মায়া", "মার্কেট", "মাসিক", "মিষ্টি", "মুখ", "মুক্তি", "মুক্তিযুদ্ধ",
    "মূল", "মূল্য", "মেঘ", "মেয়ে", "মেলা", "মোটরসাইকেল", "মৌসুম", "যন্ত্র",
    "যাত্রী", "যুদ্ধ", "যোগ", "যোগাযোগ", "যোগ্য", "রকম", "রক্ত", "রক্ষা",
    "রচনা", "রং", "রবিবার", "রাস্তা", "রোগ", "রোজ", "রোদ", "লক্ষ্য", "লজ্জা",
    "লাভ", "লেখক", "লেখা", "লেখাপড়া", "লোক", "শক্তি", "শত", "শব্দ", "শহর",
    "শান্তি", "শিক্ষক", "শিক্ষা", "শিক্ষার্থী", "শিল্প", "শিশু", "শীত",
    "শুক্রবার", "শুভ", "শনিবার", "শূন্য", "শেষ", "শ্রম", "শ্রমিক", "শ্রেণী",
    "সংবাদ", "সংস্কৃতি", "সংস্থা", "সংখ্যা", "সঙ্গীত", "সচেতন", "সকালবেলা",
    "সফল", "সফলতা", "সবুজ", "সম্মান", "সমাজ", "সমুদ্র", "সম্পদ", "সম্পর্ক",
    "সম্পূর্ণ", "সম্ভব", "সরকার", "সরকারি", "সর্বদা", "সাহস", "সাহিত্য",
    "সিদ্ধান্ত", "সুখ", "সুখী", "সুযোগ", "সুবর্ণ", "সুর", "সুরক্ষা", "সূর্য",
    "সেনাবাহিনী", "সোমবার", "সোনালী", "স্বপ্ন", "স্বাধীন", "স্বাধীনতা",
    "স্বাস্থ্য", "হাসি", "হাসপাতাল", "হাত", "হাজার", "হিসাব", "হৃদয়",
    "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি",
    "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক",
    "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র",
    "সালাম", "আসসালামু", "আলাইকুম", "ওয়ালাইকুম", "আলহামদুলিল্লাহ",
    "মাশাআল্লাহ", "ইনশাআল্লাহ", "সুবহানাল্লাহ", "জাযাকাল্লাহ",
    "নববর্ষ", "পহেলা", "ঈদ", "পূজা", "বড়দিন", "বিজয়", "একুশে",
]


def main() -> None:
    parser = argparse.ArgumentParser(description="Build TalGol word suggestion SQLite DBs")
    parser.add_argument("--english-only", action="store_true", help="Only rebuild English.db")
    parser.add_argument("--bengali-only", action="store_true", help="Only rebuild bengali.db")
    args = parser.parse_args()

    build_en = not args.bengali_only
    build_bn = not args.english_only

    if build_en:
        # ===== Build Rich English.db (~175k+ words with missing-letter skeletons & corpus frequencies) =====
        en_rows: list[tuple[str, str, int]] = []
        for idx, w in enumerate(ENGLISH_CORE_HIGH):
            freq = 1000 - min(idx, 200)
            en_rows.append((w, english_skeleton(w), freq))
        for idx, w in enumerate(ENGLISH_EXTRA_MODERN):
            freq = 920 - min(idx, 180)
            en_rows.append((w, english_skeleton(w), freq))
        for idx, w in enumerate(ENGLISH_GENERAL):
            freq = 760 - min(idx // 4, 240)
            en_rows.append((w, english_skeleton(w), freq))

        try:
            g10 = fetch_text(GOOGLE_10K_URL).splitlines()
            total = max(1, len(g10))
            added_10 = 0
            for rank, line in enumerate(g10):
                w = line.strip().lower()
                if not w or not ENGLISH_VALID_RE.match(w):
                    continue
                if w in ENGLISH_BLOCKLIST:
                    continue
                if len(w) == 1 and w not in {"a", "i"}:
                    continue
                if len(w) > 26:
                    continue
                ratio = rank / total
                freq = int(900 - 550 * (ratio ** 0.72))
                en_rows.append((w, english_skeleton(w), max(350, freq)))
                added_10 += 1
            print(f"Loaded {added_10} English words from google-10k")
        except Exception as exc:
            print(f"Warning: could not fetch google-10k: {exc}")

        try:
            g20 = fetch_text(GOOGLE_20K_URL).splitlines()
            total = max(1, len(g20))
            added_20 = 0
            for rank, line in enumerate(g20):
                w = line.strip().lower()
                if not w or not ENGLISH_VALID_RE.match(w):
                    continue
                if w in ENGLISH_BLOCKLIST:
                    continue
                if len(w) < 2 or len(w) > 26:
                    continue
                ratio = rank / total
                freq = int(520 - 300 * ratio)
                en_rows.append((w, english_skeleton(w), max(220, freq)))
                added_20 += 1
            print(f"Loaded {added_20} English words from google-20k")
        except Exception as exc:
            print(f"Warning: could not fetch google-20k: {exc}")

        try:
            en_freq_lines = fetch_text(EN_FREQ_50K_URL).splitlines()
            parsed_en: list[tuple[str, int]] = []
            for line in en_freq_lines:
                parts = line.strip().split()
                if len(parts) < 2:
                    continue
                w = parts[0].strip().lower()
                if not ENGLISH_VALID_RE.match(w) or w in ENGLISH_BLOCKLIST:
                    continue
                if len(w) < 2 or len(w) > 24:
                    continue
                if len(w) >= 3 and not re.search(r"[aeiouy]", w):
                    continue
                try:
                    count = int(parts[1])
                except ValueError:
                    continue
                if count < 5:
                    continue
                parsed_en.append((w, count))
            max_log = max(1.0, math.log1p(parsed_en[0][1])) if parsed_en else 1.0
            for w, count in parsed_en:
                norm = math.log1p(count) / max_log
                freq = int(240 + 640 * (norm ** 0.85))
                en_rows.append((w, english_skeleton(w), min(880, max(240, freq))))
            print(f"Loaded {len(parsed_en)} English words from en_50k")
        except Exception as exc:
            print(f"Warning: could not fetch en_50k: {exc}")

        try:
            enable1_lines = fetch_text(EN_ENABLE1_URL).splitlines()
            added_enable1 = 0
            for line in enable1_lines:
                w = line.strip().lower()
                if not w or not ENGLISH_VALID_RE.match(w) or w in ENGLISH_BLOCKLIST:
                    continue
                if len(w) < 2 or len(w) > 24:
                    continue
                # Baseline dictionary frequency (common words in google/en_50k rank higher)
                freq = 160 if len(w) <= 8 else 130
                en_rows.append((w, english_skeleton(w), freq))
                added_enable1 += 1
            print(f"Loaded {added_enable1} English words from enable1")
        except Exception as exc:
            print(f"Warning: could not fetch enable1: {exc}")

        build_sqlite_db(os.path.join(DB_DIR, "English.db"), en_rows, is_english=True)

    if build_bn:
        # ===== Build Rich bengali.db (~35k+ precomposed-normalized Bengali words) =====
        bn_rows: list[tuple[str, str, int]] = []
        for idx, w in enumerate(BENGALI_CORE_HIGH):
            nw = normalize_bengali_word(w)
            if not nw:
                continue
            freq = 1000 - min(idx, 200)
            bn_rows.append((nw, bengali_skeleton(nw), freq))
        for idx, w in enumerate(BENGALI_GENERAL):
            nw = normalize_bengali_word(w)
            if not nw:
                continue
            freq = 780 - min(idx // 2, 180)
            bn_rows.append((nw, bengali_skeleton(nw), freq))

        try:
            bn_freq_lines = fetch_text(BN_FREQ_50K_URL).splitlines()
            added_bn_freq = 0
            max_log = 1.0
            parsed_bn: list[tuple[str, int]] = []
            for line in bn_freq_lines:
                parts = line.strip().split()
                if len(parts) < 2:
                    continue
                raw_word = normalize_bengali_word(parts[0])
                if not is_valid_bengali_word(raw_word):
                    continue
                try:
                    count = int(parts[1])
                except ValueError:
                    continue
                if count < 4:
                    continue
                parsed_bn.append((raw_word, count))
            if parsed_bn:
                max_log = max(1.0, math.log1p(parsed_bn[0][1]))
            for raw_word, count in parsed_bn:
                # Map real log frequency to 260..920
                norm = math.log1p(count) / max_log
                freq = int(260 + 660 * (norm ** 0.85))
                bn_rows.append((raw_word, bengali_skeleton(raw_word), min(920, max(260, freq))))
                added_bn_freq += 1
            print(f"Loaded {added_bn_freq} Bengali words from bn_50k")
        except Exception as exc:
            print(f"Warning: could not fetch bn_50k: {exc}")

        try:
            bn_dict_lines = fetch_text(BN_DICT_40K_URL).splitlines()
            added_bn_dict = 0
            for idx, line in enumerate(bn_dict_lines):
                raw_word = normalize_bengali_word(line)
                if not is_valid_bengali_word(raw_word):
                    continue
                # Lower baseline so real-world frequent words rank above rare dictionary entries
                freq = max(120, 230 - min(idx // 400, 100))
                bn_rows.append((raw_word, bengali_skeleton(raw_word), freq))
                added_bn_dict += 1
            print(f"Loaded {added_bn_dict} Bengali words from BengaliWordList_40")
        except Exception as exc:
            print(f"Warning: could not fetch BengaliWordList_40: {exc}")

        build_sqlite_db(os.path.join(DB_DIR, "bengali.db"), bn_rows, is_english=False)


if __name__ == "__main__":
    main()
