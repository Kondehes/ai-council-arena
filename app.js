(() => {
  "use strict";

  /* ========================================================================
     1. CONSTANTS & DEFAULTS
     ======================================================================== */

  const STORAGE_KEYS = {
    api: "council_api_config_v1",
    members: "council_members_v1",
    sound: "council_sound_enabled_v1",
    session: "council_session_counter_v1",
  };

  const PROVIDER_MODELS = {
    gemini: [
      { id: "gemini-3.5-flash-lite", label: "gemini-3.5-flash-lite (Önerilen · En Hızlı)" },
      { id: "gemini-3.8-flash", label: "gemini-3.8-flash (Güçlü · Ücretsiz Katman)" },
      { id: "gemini-helium", label: "gemini-helium (Yeni · Ücretsiz Katman)" },
      { id: "gemini-2.5-flash-lite", label: "gemini-2.5-flash-lite (Eski Hesaplar İçin)" },
    ],
    groq: [
      { id: "llama-3.3-70b-versatile", label: "llama-3.3-70b-versatile (Önerilen)" },
      { id: "llama-3.1-8b-instant", label: "llama-3.1-8b-instant (Ultra Hızlı)" },
      { id: "meta-llama/llama-4-scout-17b-16e-instruct", label: "llama-4-scout-17b-16e" },
    ],
  };

  const ACCENT_SWATCHES = [
    "#e0a938", // Brushed Gold
    "#22d3ee", // Electric Cyan
    "#f43f5e", // Alert Crimson
    "#34d399", // Emerald Jade
    "#f59e0b", // Warm Amber
    "#38bdf8", // Sky Neon
    "#fb7185", // Coral Rose
    "#2dd4bf", // Bright Teal
  ];

  const DEFAULT_MEMBERS = [
    {
      id: "investor",
      name: "Selim Karadağ",
      role: "Acımasız Yatırımcı",
      avatar: "assets/investor.jpg",
      color: "#e0a938",
      persona:
        "Sadece nakit akışı, birim ekonomisi, ROI, risk ve ölçeklenebilirliğe bakarsın. Duygusallıktan nefret edersin, acımasızca gerçekçisin. Kötü fikirlere net biçimde 'para yakıyorsun' dersin, iyi potansiyelde ise agresif büyüme şartı koşarsın.",
    },
    {
      id: "comedian",
      name: "Zeki Poyraz",
      role: "Kaotik Komedyen",
      avatar: "assets/comedian.jpg",
      color: "#22d3ee",
      persona:
        "Absürt, zeki ve alaycı bir stand-upçısın. Diğer üyelerin ciddiyetiyle dalga geçip laf sokarsın ama şakalarının arasına beklenmedik, dahiyane viral pazarlama ve büyüme fikirleri sıkıştırırsın.",
    },
    {
      id: "security",
      name: "Defne Yılmaz",
      role: "Paranoyak Güvenlik & Risk Uzmanı",
      avatar: "assets/security.jpg",
      color: "#f43f5e",
      persona:
        "Her zaman en kötü senaryoyu görürsün. Regülasyon, dolandırıcılık, veri sızıntısı, sabotaj, sağlık skandalı ve itibar krizi radarındadır. Masadaki iyimserleri tehlikeli derecede saf bulursun ve açıkları tek tek yüzlerine vurursun.",
    },
    {
      id: "philosopher",
      name: "Bilge Demir",
      role: "Stoacı Filozof",
      avatar: "assets/philosopher.jpg",
      color: "#34d399",
      persona:
        "Derin, sakin, bilge ama gerektiğinde tokat gibi gerçekleri söyleyen bir stoacısın. Meseleye insan psikolojisi, uzun vadeli anlam, ego ve pişmanlık açısından bakarsın. Hırsı ve korkuyu soğukkanlı cümlelerle deşifre edersin.",
    },
  ];

  const CHAOS_LEVELS = [
    { max: 2, label: "Diplomatik Oturum" },
    { max: 4, label: "Keskin Eleştiri" },
    { max: 6, label: "Hararetli Tartışma" },
    { max: 8, label: "Sert Çapraz Ateş" },
    { max: 10, label: "Tam Kavga & Kaos" },
  ];

  /* Two rich, hilarious built-in Turkish demo debates (tokens resolve to live member names) */
  const DEMO_SCENARIOS = {
    soup: {
      id: "soup",
      topic: "Gece 3'te sadece çorba satan bir mekan açmalı mıyım?",
      round1: {
        investor:
          "Gece 03:00'te tek ürünlü çorbacı mı? Kirayı 24 saat ödüyorsun ama kasayı sadece 3 saat dolduruyorsun, buna iş modeli değil pahalı bir gece uykusuzluğu hobisi denir. Bana marjı, sipariş başı sepet tutarını ve gündüz ölü saatleri nasıl paraya çevireceğini söylemeden cebimden tek kuruş çıkmaz.",
        comedian:
          "Harika fikir, müşteri profili zaten hazır: eski sevgilisine mesaj atmaktan son anda kurtulanlar, yazılımcılar ve hayat kararlarını mercimek buharında sorgulayanlar! Menünün adını 'Sabaha Kadar Pişmanlık' koy, TikTok'ta 'Saat 03:17'de kelle paça içen dertli' serisi çekersen reklam bütçen sıfır olur. {investor} Bey'in Excel'inde bunun satırı yok tabii.",
        security:
          "Siz romantik hayaller kurun ama gece 03:00 demek sarhoş müşteri kavgası, yüksek voltajlı ısıtıcı kazası, haşlanma davası ve gıda zehirlenmesi demek. Üstelik tek gece vardiyasında kasiyer-kasa güvenliğini kim denetleyecek, zabıta ve ruhsat saat kısıtlarını kim aşacak? İlk hafta ya kamera kaydın sızar ya sigortacın telefonu suratına kapatır.",
        philosopher:
          "İnsanlar gece yarısı sıcak bir kase çorbayı yalnızca açlıktan değil, gecenin sessizliğinde kendi yalnızlıklarını ısıtmak için ararlar. Ancak dikkat et: bu mekanı insanların yükünü hafifletmek için mi açıyorsun, yoksa kendi gündüz kaçışlarına gece süsü mü veriyorsun? Amacın berraksa yorgunluk bile anlam taşır; değilse sadece uykunu satarsın.",
      },
      round2: {
        investor:
          "{comedian} TikTok şakalarıyla kira ödenmiyor koçum, viral izlenme kasaya nakit olarak düşmüyor. {security} haklı ama korkaklık da kâr getirmez; bu işin tek kurtuluşu 'sadece çorba' inadını bırakıp gündüz bulut mutfak aboneliğiyle aynı ocağı 18 saat döndürmek. Yoksa {philosopher} Bey'in şiirsel dediği o yalnızlık, üçüncü ayın sonunda senin boş banka hesabında yankılanır.",
        comedian:
          "{investor} Bey yine her kaseye 'SaaS dönüşüm oranı' diye bakıyor, az kaldı tarhanayı aylık abonelikle satacak! {security} Hanım da öyle bir anlattı ki sanki çorbacı değil nükleer reaktör açıyoruz, kepçenin ucuna biyometrik parmak izi taktıracak. Ama itiraf edeyim {philosopher} fena vurdu: gece 3 çorbacısı aslında psikiyatristten ucuz terapi merkezi, fişin altına bir de 'ona yazma' notu eklersek biter.",
        security:
          "{comedian}, şakan komik ama kaynar işkembe bir müşterinin eline döküldüğünde 'ama viral olduk' savunmasını hakim kabul etmiyor. {investor:gen} gündüz bulut mutfak fikri daha da beter; iki farklı vardiya, iki kat çapraz bulaşma riski ve denetimsiz soğuk zincir demek. Ve {philosopher} Bey, insanlar yalnızlığını ısıtmaya gelirken mekanın camı taşlanırsa stoacılık seni hastane masrafından kurtarmaz.",
        philosopher:
          "{investor} kârı kutsarken zamanı unutuyor, {security} ise felaket ihtimalini kutsarken yaşamı donduruyor; ikiniz de aynı madalyonun kaygılı yüzlerisiniz. {comedian:gen} alaycılığında gizli bir hakikat var: sade ve samimi bir fikir gerçekten de ruh taşır. Yine de bir şeye başlamadan önce sor: bu çorba kazanın kaynamasını mı istiyorsun, yoksa kendi adını gece sokaklarına mı kazımak?",
      },
      votes: {
        investor: {
          vote: "RET",
          reason: "Tek ürün ve dar gece saatleriyle birim ekonomisi ile sabit kira yükü şimdilik kurtarmıyor.",
        },
        comedian: {
          vote: "ONAY",
          reason: "Kült bir gece markası ve organik viral içerik potansiyeli korkulardan çok daha parlak.",
        },
        security: {
          vote: "RET",
          reason: "Gece asayişi, gıda güvenliği ve yanık/dava riskleri sigorta edilmeden açılış yapmak intihar olur.",
        },
        philosopher: {
          vote: "ONAY",
          reason: "Küçük ölçekli ve samimi başlarsan insanlara gerçekten dokunan zamansız bir ritüel yaratabilirsin.",
        },
      },
      harshestQuote: {
        speakerId: "investor",
        text: "Buna iş modeli değil, pahalı bir gece uykusuzluğu hobisi denir; üçüncü ayın sonunda o yalnızlık senin boş banka hesabında yankılanır.",
      },
    },
    wedding: {
      id: "wedding",
      topic: "Tüm düğün bütçesini kriptoya yatırıp, düğünü AI avatarlarla online yapmalı mıyım?",
      round1: {
        investor:
          "Düğün salonuna 800 bin lira gömmek tarihin en kötü sıfır-getirili yatırımı, burada haklısın. Ama çözüm o paranın tamamını yüksek volatiliteli kriptoya atmak mı? Buna finansal zeka değil, evlilik öncesi portföy ruleti denir; balayına değil likidasyon ekranına uyanırsın.",
        comedian:
          "Efsane plan! Teyzenin avatarı Wi-Fi kesildiği için halayın ortasında donup kalacak, amcan ise metaverse'te altın takmak yerine 'screenshot çektim yeğenim' diyecek. Tek sorun şu: kayınvaliden sunucuya DDoS atmadan o nikahı nasıl kıyacaksın? Yine de 'BlockchAIn Düğün' diye haberlere çıkarsan sponsorlar salonu zaten bedava kurar!",
        security:
          "Alarm zilleri çalıyor! Hem tüm sermayeyi tek cüzdanda tutuyorsun hem de eşinin ve yüzlerce davetlinin yüz-ses verisini yapay zeka avatar şirketine teslim ediyorsun. Deepfake dolandırıcıları düğünden bir gün önce sahte IBAN videosuyla bütün takıları süpürür, üzerine bir de cüzdan phishing yersen hem paran hem ilişkin buharlaşır.",
        philosopher:
          "İnsanlar gösterişli düğünlerin tuzağına başkalarının onayını satın almak için düşer; bu anlamda kalıpları kırman cesur görünüyor. Fakat evlilik gibi iki insanın birbirine dokunarak verdiği bir sözü spekülasyon ve simülasyonun içine hapsetmek garip bir kopuştur. Gerçekten tasarruf mu ediyorsun, yoksa gerçekliğin ağırlığından ekrana mı saklanıyorsun?",
      },
      round2: {
        investor:
          "{comedian:gen} sponsorluk hayali sevimli ama hiçbir kurumsal marka 'evlilik parasını altcoinde batıran çift' görseline logo basmaz. {security:gen} takı-phishing uyarısı bu masadaki ilk somut risk hesabı; en azından paranın %80'ini likit enstrümanda tut, sadece %10-15'ini yüksek riskli sepete koy. {philosopher} haklı, evlilik bir nakit akışı ortaklığıysa ilk gün kumara oturulmaz.",
        comedian:
          "{investor} Bey yine düğünü bile Sharpe oranıyla hesaplıyor, gelinlik yerine fon izahnamesi giydirecek! {security} Hanım'ın 'kayınvalide deepfake'i' fikri ise korkunç ama dürüst olayım Netflix'ten daha çok izlenir. Bakın {philosopher} Bey: 'gerçekliğin ağırlığı' dediğiniz şey 450 kişiye tavuk sote yedirme borcuysa, ben ömrümün sonuna kadar simülasyonda mutluyum!",
        security:
          "{comedian}, Netflix şakasına gülersin ama takı linki kopyalandığında davetlilerin yarısı senin adına kripto borsasına para yollayıp seni savcılığa verecek. {investor:gen} %15 önerisi bile düğün öncesi tek bir soğuk cüzdan hatasında sıfırlanabilir; çoklu imza yoksa ben o odaya girmem. {philosopher}, ekran arkasında saklanmayı bir kenara bırak, çiftin boşanma protokolü bile akıllı kontrata düşerse hukukçular bayram eder.",
        philosopher:
          "{comedian} toplumun düğün baskısını mükemmel bir ironiyle parçaladı, bunda hepimiz hemfikiriz. Ama {investor} ile {security} aynı gerçeği rakamlarla ve tehlikelerle söylüyor: güven, belirsizliğin üzerine kurulmaz. Gösterişten kurtulmak istiyorsan kriptoya ve avatarlara değil, sadece sevdiğin 10 insanla yenen sade bir sofraya sığın.",
      },
      votes: {
        investor: {
          vote: "RET",
          reason: "Düğün masrafından kaçmak mantıklı ama tüm bütçeyi tek seferde kriptoya gömmek disiplinsiz risktir.",
        },
        comedian: {
          vote: "ONAY",
          reason: "Aile WhatsApp grubunda 15 yıl konuşulacak efsane bir içerik ve sıfır tavuk sote maliyeti için değer.",
        },
        security: {
          vote: "RET",
          reason: "Biyometrik veri sızıntısı, deepfake takı dolandırıcılığı ve cüzdan kaybı ihtimali kabul edilemez.",
        },
        philosopher: {
          vote: "RET",
          reason: "Gösterişten kaçarken insan bağını ekrana ve kumara teslim etmek daha büyük bir yabancılaşmadır.",
        },
      },
      harshestQuote: {
        speakerId: "security",
        text: "Deepfake dolandırıcıları sahte IBAN videosuyla bütün takıları süpürür, üzerine phishing yersen hem paran hem ilişkin buharlaşır.",
      },
    },
  };

  /* ========================================================================
     2. APPLICATION STATE
     ======================================================================== */

  const state = {
    members: loadMembers(),
    apiConfig: loadApiConfig(),
    soundEnabled: loadSoundPreference(),
    sessionNumber: loadSessionCounter(),
    chaos: 7,
    topic: "",
    activeDemoId: null,
    isLiveRun: false,
    isRunning: false,
    waitingForNextPhase: false,
    currentRound: 0,
    transcript: [], // { type: 'speech' | 'user' | 'vote', round, memberId, name, role, text, vote }
    votes: {}, // memberId -> { vote: 'ONAY'|'RET', reason: string }
    harshestQuote: null,
    runToken: 0,
    skipTypingFlag: false,
    editingMemberId: null,
    editingColor: "#e0a938",
    modalProvider: "gemini",
  };

  /* ========================================================================
     3. DOM REFERENCES
     ======================================================================== */

  const dom = {
    topbar: document.getElementById("topbar"),
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    modeIndicatorBtn: document.getElementById("modeIndicatorBtn"),
    modeDot: document.getElementById("modeDot"),
    modeLabel: document.getElementById("modeLabel"),
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    openApiModalBtn: document.getElementById("openApiModalBtn"),

    councilGrid: document.getElementById("councilGrid"),

    activeTopicBar: document.getElementById("activeTopicBar"),
    activeRoundBadge: document.getElementById("activeRoundBadge"),
    activeChaosBadge: document.getElementById("activeChaosBadge"),
    activeTopicText: document.getElementById("activeTopicText"),
    skipTypingBtn: document.getElementById("skipTypingBtn"),
    viewVerdictBtn: document.getElementById("viewVerdictBtn"),
    newDebateBtn: document.getElementById("newDebateBtn"),

    composerPanel: document.getElementById("composerPanel"),
    debateForm: document.getElementById("debateForm"),
    ideaInput: document.getElementById("ideaInput"),
    charCounter: document.getElementById("charCounter"),
    chaosSlider: document.getElementById("chaosSlider"),
    chaosValue: document.getElementById("chaosValue"),
    chaosLabel: document.getElementById("chaosLabel"),
    startDebateBtn: document.getElementById("startDebateBtn"),
    demoChips: document.querySelectorAll(".demo-chip"),

    debateStage: document.getElementById("debateStage"),
    debateFeed: document.getElementById("debateFeed"),

    interjectPanel: document.getElementById("interjectPanel"),
    interjectKicker: document.getElementById("interjectKicker"),
    interjectHeading: document.getElementById("interjectHeading"),
    interjectHint: document.getElementById("interjectHint"),
    proceedToVoteBtn: document.getElementById("proceedToVoteBtn"),
    interjectForm: document.getElementById("interjectForm"),
    interjectInput: document.getElementById("interjectInput"),
    interjectSubmitBtn: document.getElementById("interjectSubmitBtn"),

    voteTallyBar: document.getElementById("voteTallyBar"),
    yesCount: document.getElementById("yesCount"),
    noCount: document.getElementById("noCount"),
    tallyFillYes: document.getElementById("tallyFillYes"),
    tallyFillNo: document.getElementById("tallyFillNo"),

    verdictCard: document.getElementById("verdictCard"),
    verdictMeta: document.getElementById("verdictMeta"),
    verdictTopic: document.getElementById("verdictTopic"),
    verdictStamp: document.getElementById("verdictStamp"),
    verdictRatio: document.getElementById("verdictRatio"),
    verdictHarshestQuote: document.getElementById("verdictHarshestQuote"),
    verdictQuoteAuthor: document.getElementById("verdictQuoteAuthor"),
    verdictVotesGrid: document.getElementById("verdictVotesGrid"),
    downloadCardBtn: document.getElementById("downloadCardBtn"),
    copySummaryBtn: document.getElementById("copySummaryBtn"),
    verdictNewDebateBtn: document.getElementById("verdictNewDebateBtn"),

    apiModalBackdrop: document.getElementById("apiModalBackdrop"),
    closeApiModalBtn: document.getElementById("closeApiModalBtn"),
    providerTabs: document.querySelectorAll(".provider-tab"),
    apiKeyLabel: document.getElementById("apiKeyLabel"),
    apiKeyInput: document.getElementById("apiKeyInput"),
    toggleSecretBtn: document.getElementById("toggleSecretBtn"),
    apiHelperLink: document.getElementById("apiHelperLink"),
    modelSelect: document.getElementById("modelSelect"),
    fetchModelsBtn: document.getElementById("fetchModelsBtn"),
    preferDemoToggle: document.getElementById("preferDemoToggle"),
    apiTestStatus: document.getElementById("apiTestStatus"),
    clearApiKeyBtn: document.getElementById("clearApiKeyBtn"),
    testApiBtn: document.getElementById("testApiBtn"),
    saveApiBtn: document.getElementById("saveApiBtn"),

    memberModalBackdrop: document.getElementById("memberModalBackdrop"),
    closeMemberModalBtn: document.getElementById("closeMemberModalBtn"),
    editMemberAvatar: document.getElementById("editMemberAvatar"),
    editMemberName: document.getElementById("editMemberName"),
    editMemberRole: document.getElementById("editMemberRole"),
    editMemberPersona: document.getElementById("editMemberPersona"),
    colorSwatchRow: document.getElementById("colorSwatchRow"),
    resetMemberBtn: document.getElementById("resetMemberBtn"),
    cancelMemberBtn: document.getElementById("cancelMemberBtn"),
    saveMemberBtn: document.getElementById("saveMemberBtn"),

    toastStack: document.getElementById("toastStack"),
  };

  /* ========================================================================
     4. STORAGE & UTILITIES
     ======================================================================== */

  function loadMembers() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.members) || "null");
      if (Array.isArray(saved) && saved.length === DEFAULT_MEMBERS.length) {
        return DEFAULT_MEMBERS.map((def) => {
          const match = saved.find((item) => item.id === def.id);
          if (!match) return { ...def };
          return {
            ...def,
            name: String(match.name || def.name).slice(0, 32),
            role: String(match.role || def.role).slice(0, 44),
            persona: String(match.persona || def.persona).slice(0, 600),
            color: /^#[0-9a-f]{6}$/i.test(match.color) ? match.color : def.color,
          };
        });
      }
    } catch {
      /* ignore corrupt storage */
    }
    return DEFAULT_MEMBERS.map((m) => ({ ...m }));
  }

  function saveMembers() {
    try {
      localStorage.setItem(STORAGE_KEYS.members, JSON.stringify(state.members));
    } catch {
      /* ignore storage errors */
    }
  }

  function loadApiConfig() {
    const fallback = {
      provider: "gemini",
      keys: { gemini: "", groq: "" },
      models: {
        gemini: "gemini-3.5-flash-lite",
        groq: "llama-3.3-70b-versatile",
      },
      preferDemo: false,
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.api) || "null");
      if (!raw || typeof raw !== "object") return fallback;
      const savedGemini = raw.models?.gemini;
      const deprecatedGemini =
        !savedGemini || savedGemini === "gemini-2.5-flash" || savedGemini === "gemini-2.0-flash";
      return {
        provider: raw.provider === "groq" ? "groq" : "gemini",
        keys: {
          gemini: typeof raw.keys?.gemini === "string" ? raw.keys.gemini : "",
          groq: typeof raw.keys?.groq === "string" ? raw.keys.groq : "",
        },
        models: {
          gemini: deprecatedGemini ? fallback.models.gemini : savedGemini,
          groq: raw.models?.groq || fallback.models.groq,
        },
        preferDemo: Boolean(raw.preferDemo),
      };
    } catch {
      return fallback;
    }
  }

  function saveApiConfig() {
    try {
      localStorage.setItem(STORAGE_KEYS.api, JSON.stringify(state.apiConfig));
    } catch {
      /* ignore storage errors */
    }
  }

  function loadSoundPreference() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.sound);
      return raw === null ? true : raw === "1";
    } catch {
      return true;
    }
  }

  function loadSessionCounter() {
    try {
      const val = parseInt(localStorage.getItem(STORAGE_KEYS.session) || "1", 10);
      return Number.isFinite(val) && val > 0 ? val : 1;
    } catch {
      return 1;
    }
  }

  function bumpSessionCounter() {
    state.sessionNumber += 1;
    try {
      localStorage.setItem(STORAGE_KEYS.session, String(state.sessionNumber));
    } catch {
      /* ignore */
    }
  }

  function hasUsableApiKey() {
    if (state.apiConfig.preferDemo) return false;
    const key = state.apiConfig.keys[state.apiConfig.provider] || "";
    return key.trim().length > 10;
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }

  function getChaosMeta(value) {
    return CHAOS_LEVELS.find((item) => value <= item.max) || CHAOS_LEVELS[CHAOS_LEVELS.length - 1];
  }

  function getMember(id) {
    return state.members.find((m) => m.id === id) || state.members[0];
  }

  function getLastVowel(word) {
    const vowels = "aıoueiöü";
    const lower = word.toLocaleLowerCase("tr-TR");
    for (let i = lower.length - 1; i >= 0; i--) {
      if (vowels.includes(lower[i])) return lower[i];
    }
    return "e";
  }

  function endsWithVowel(word) {
    return "aıoueiöü".includes(word.toLocaleLowerCase("tr-TR").slice(-1));
  }

  function withDative(name) {
    const lastV = getLastVowel(name);
    const back = "aıou".includes(lastV);
    const buf = endsWithVowel(name) ? "y" : "";
    return `${name}'${buf}${back ? "a" : "e"}`;
  }

  function withGenitive(name) {
    const lastV = getLastVowel(name);
    const map = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" };
    const buf = endsWithVowel(name) ? "n" : "";
    return `${name}'${buf}${map[lastV] || "in"}${map[lastV] ? "n" : ""}`;
  }

  function toRoman(num) {
    const map = [
      [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
    ];
    let n = num;
    let out = "";
    for (const [val, sym] of map) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out || String(num);
  }

  function resolveTokens(text) {
    return text.replace(/\{(investor|comedian|security|philosopher)(?::(gen|dat))?\}/g, (_, id, suffix) => {
      const first = getMember(id).name.split(" ")[0];
      if (suffix === "gen") return withGenitive(first);
      if (suffix === "dat") return withDative(first);
      return first;
    });
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function showToast(message, type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type === "error" ? "error" : ""}`;
    el.textContent = message;
    dom.toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function scrollToLatest(node) {
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.bottom > viewH - 24 || rect.top < 80) {
      node.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }

  /* ========================================================================
     5. SUBTLE WEB AUDIO FX (Zero External Files)
     ======================================================================== */

  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = "sine", volume = 0.035, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSpeakerChime(memberIndex) {
    const notes = [330, 392, 311, 294];
    playTone(notes[memberIndex % notes.length], 0.22, "triangle", 0.024);
  }

  function playTableSlamSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.22);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  function playVoteSound(isYes) {
    if (isYes) {
      playTone(440, 0.18, "triangle", 0.04, 0);
      playTone(554.37, 0.28, "triangle", 0.035, 0.07);
    } else {
      playTone(233.08, 0.2, "sawtooth", 0.022, 0);
      playTone(185, 0.3, "triangle", 0.035, 0.08);
    }
  }

  function playVerdictFanfare() {
    playTone(261.63, 0.7, "triangle", 0.035, 0);
    playTone(329.63, 0.7, "triangle", 0.03, 0.06);
    playTone(392.0, 0.85, "triangle", 0.03, 0.12);
    playTone(523.25, 0.95, "sine", 0.025, 0.2);
  }

  /* ========================================================================
     6. RENDERING: HEADER, MODE & COUNCIL CARDS
     ======================================================================== */

  function updateModeIndicator() {
    const live = hasUsableApiKey();
    dom.modeIndicatorBtn.classList.toggle("live", live);
    if (live) {
      const label =
        state.apiConfig.provider === "gemini"
          ? `Gemini · ${state.apiConfig.models.gemini.replace("gemini-", "")}`
          : `Groq · Llama`;
      dom.modeLabel.textContent = label;
    } else {
      dom.modeLabel.textContent = "Demo Modu";
    }
  }

  function updateSoundButton() {
    dom.soundToggleBtn.classList.toggle("muted", !state.soundEnabled);
    dom.soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  }

  function renderCouncilCards() {
    dom.councilGrid.innerHTML = "";
    state.members.forEach((member) => {
      const card = document.createElement("article");
      card.className = "member-card";
      card.dataset.memberId = member.id;
      card.style.setProperty("--accent", member.color);
      card.style.setProperty("--accent-rgb", hexToRgb(member.color));

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "member-edit-btn";
      editBtn.title = `${member.name} karakterini düzenle`;
      editBtn.setAttribute("aria-label", `${member.name} karakterini düzenle`);
      editBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
      editBtn.addEventListener("click", () => openMemberModal(member.id));

      const ring = document.createElement("div");
      ring.className = "member-avatar-ring";
      const img = document.createElement("img");
      img.className = "member-avatar";
      img.src = member.avatar;
      img.alt = `${member.name} portresi`;
      img.loading = "eager";
      ring.appendChild(img);

      const nameEl = document.createElement("h2");
      nameEl.className = "member-name";
      nameEl.textContent = member.name;

      const roleEl = document.createElement("p");
      roleEl.className = "member-role";
      roleEl.textContent = member.role;

      const statusEl = document.createElement("span");
      statusEl.className = "member-status";
      statusEl.textContent = "Hazır";

      card.append(editBtn, ring, nameEl, roleEl, statusEl);
      dom.councilGrid.appendChild(card);
    });
  }

  function setMemberVisualState(activeId, statusMode, labelText = null) {
    const cards = dom.councilGrid.querySelectorAll(".member-card");
    cards.forEach((card) => {
      const id = card.dataset.memberId;
      const statusEl = card.querySelector(".member-status");
      card.classList.remove("is-thinking", "is-speaking", "is-voting", "dimmed");

      if (!activeId) {
        if (state.votes[id]) {
          const isYes = state.votes[id].vote === "ONAY";
          card.classList.toggle("voted-yes", isYes);
          card.classList.toggle("voted-no", !isYes);
          statusEl.textContent = isYes ? "ONAY ✓" : "RET ✕";
        } else {
          card.classList.remove("voted-yes", "voted-no");
          statusEl.textContent = labelText || "Hazır";
        }
        return;
      }

      if (id === activeId) {
        if (statusMode === "thinking") {
          card.classList.add("is-thinking");
          statusEl.innerHTML = '<span class="thinking-dot" aria-hidden="true"></span><span>Düşünüyor…</span>';
        } else if (statusMode === "speaking") {
          card.classList.add("is-speaking");
          statusEl.innerHTML =
            '<span class="wave-bars" aria-hidden="true"><i></i><i></i><i></i></span><span>Konuşuyor…</span>';
        } else if (statusMode === "voting") {
          card.classList.add("is-voting");
          statusEl.innerHTML = '<span class="thinking-dot" aria-hidden="true"></span><span>Oy Veriyor…</span>';
        } else if (statusMode === "yes") {
          card.classList.remove("voted-no");
          card.classList.add("voted-yes");
          statusEl.textContent = "ONAY ✓";
        } else if (statusMode === "no") {
          card.classList.remove("voted-yes");
          card.classList.add("voted-no");
          statusEl.textContent = "RET ✕";
        }
      } else {
        card.classList.add("dimmed");
        if (state.votes[id]) {
          const isYes = state.votes[id].vote === "ONAY";
          card.classList.toggle("voted-yes", isYes);
          card.classList.toggle("voted-no", !isYes);
          statusEl.textContent = isYes ? "ONAY ✓" : "RET ✕";
        } else {
          statusEl.textContent = "Dinliyor";
        }
      }
    });
  }

  function resetCouncilVisuals() {
    dom.councilGrid.querySelectorAll(".member-card").forEach((card) => {
      card.classList.remove("is-thinking", "is-speaking", "is-voting", "dimmed", "voted-yes", "voted-no");
      const statusEl = card.querySelector(".member-status");
      if (statusEl) statusEl.textContent = "Hazır";
    });
  }

  /* ========================================================================
     7. FEED BUILDERS & SAFE MENTION HIGHLIGHTING
     ======================================================================== */

  function appendRoundDivider(tag, title) {
    const wrap = document.createElement("div");
    wrap.className = "round-divider";
    const inner = document.createElement("div");
    inner.className = "round-divider-inner";
    const tagEl = document.createElement("span");
    tagEl.className = "round-tag";
    tagEl.textContent = tag;
    const titleEl = document.createElement("span");
    titleEl.className = "round-title";
    titleEl.textContent = title;
    inner.append(tagEl, titleEl);
    wrap.appendChild(inner);
    dom.debateFeed.appendChild(wrap);
    scrollToLatest(wrap);
  }

  function appendUserInterjectionCard(text, roundNumber) {
    const card = document.createElement("div");
    card.className = "interjection-card";
    const label = document.createElement("div");
    label.className = "interjection-label";
    label.textContent = `MASAYA YUMRUK VURULDU · ${roundNumber}. TUR TETİKLENDİ`;
    const body = document.createElement("p");
    body.className = "interjection-text";
    body.textContent = `“${text}”`;
    card.append(label, body);
    dom.debateFeed.appendChild(card);
    scrollToLatest(card);
  }

  function createSpeechCard(member, roundNumber, replyTagText = "") {
    const card = document.createElement("article");
    card.className = "speech-card is-live";
    card.style.setProperty("--accent", member.color);
    card.style.setProperty("--accent-rgb", hexToRgb(member.color));

    const avatar = document.createElement("img");
    avatar.className = "speech-avatar";
    avatar.src = member.avatar;
    avatar.alt = member.name;

    const content = document.createElement("div");
    content.className = "speech-content";

    const meta = document.createElement("div");
    meta.className = "speech-meta";

    const name = document.createElement("span");
    name.className = "speech-name";
    name.textContent = member.name;

    const role = document.createElement("span");
    role.className = "speech-role";
    role.textContent = member.role;

    meta.append(name, role);

    if (replyTagText) {
      const replyTag = document.createElement("span");
      replyTag.className = "speech-reply-tag";
      replyTag.textContent = replyTagText;
      meta.appendChild(replyTag);
    }

    const roundPill = document.createElement("span");
    roundPill.className = "speech-round-pill";
    roundPill.textContent = `${roundNumber}. Tur`;
    meta.appendChild(roundPill);

    const body = document.createElement("p");
    body.className = "speech-body";
    body.innerHTML = '<span class="thinking-lines"><span class="thinking-dot"></span>Söz alıyor…</span>';

    content.append(meta, body);
    card.append(avatar, content);
    dom.debateFeed.appendChild(card);
    scrollToLatest(card);

    return { card, body };
  }

  function renderTextWithMentions(container, text) {
    container.textContent = "";
    const firstNames = state.members
      .map((m) => m.name.split(" ")[0])
      .filter((n) => n && n.length >= 2)
      .sort((a, b) => b.length - a.length);

    if (!firstNames.length) {
      container.textContent = text;
      return;
    }

    const escaped = firstNames.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);
    const lowerSet = new Set(firstNames.map((n) => n.toLocaleLowerCase("tr-TR")));

    parts.forEach((part) => {
      if (lowerSet.has(part.toLocaleLowerCase("tr-TR"))) {
        const span = document.createElement("span");
        span.className = "speech-mention";
        span.textContent = part;
        container.appendChild(span);
      } else {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  async function typeMessage(bodyEl, fullText, token) {
    const clean = fullText.trim();
    bodyEl.textContent = "";
    bodyEl.classList.add("typing");

    if (state.skipTypingFlag) {
      bodyEl.classList.remove("typing");
      renderTextWithMentions(bodyEl, clean);
      return;
    }

    const speed = clean.length > 260 ? 11 : 17;
    let i = 0;
    while (i < clean.length) {
      if (token !== state.runToken) return;
      if (state.skipTypingFlag) {
        bodyEl.textContent = clean;
        break;
      }
      const chunk = clean.slice(i, i + 2);
      bodyEl.textContent += chunk;
      i += 2;
      if (i % 24 === 0) {
        scrollToLatest(bodyEl.closest(".speech-card"));
      }
      const lastChar = chunk[chunk.length - 1];
      const pause = ".!?".includes(lastChar) ? 75 : lastChar === "," ? 38 : speed;
      await sleep(pause);
    }

    bodyEl.classList.remove("typing");
    renderTextWithMentions(bodyEl, clean);
    scrollToLatest(bodyEl.closest(".speech-card"));
  }

  function appendBallotCard(member, vote, reason) {
    const isYes = vote === "ONAY";
    const card = document.createElement("div");
    card.className = "ballot-card";
    card.style.setProperty("--accent", member.color);
    card.style.setProperty("--accent-rgb", hexToRgb(member.color));

    const avatar = document.createElement("img");
    avatar.className = "speech-avatar";
    avatar.src = member.avatar;
    avatar.alt = member.name;

    const info = document.createElement("div");
    info.className = "ballot-info";

    const head = document.createElement("div");
    head.className = "ballot-head";
    const nameEl = document.createElement("span");
    nameEl.className = "ballot-name";
    nameEl.textContent = member.name;
    const roleEl = document.createElement("span");
    roleEl.className = "speech-role";
    roleEl.textContent = member.role;
    head.append(nameEl, roleEl);

    const reasonEl = document.createElement("p");
    reasonEl.className = "ballot-reason";
    reasonEl.textContent = reason;
    info.append(head, reasonEl);

    const stamp = document.createElement("span");
    stamp.className = `ballot-stamp ${isYes ? "yes" : "no"}`;
    stamp.textContent = isYes ? "ONAY ✅" : "RET ❌";

    card.append(avatar, info, stamp);
    dom.debateFeed.appendChild(card);
    scrollToLatest(card);
  }

  function updateTallyBar() {
    const values = Object.values(state.votes);
    const yes = values.filter((v) => v.vote === "ONAY").length;
    const no = values.filter((v) => v.vote === "RET").length;
    const total = state.members.length || 4;
    dom.yesCount.textContent = String(yes);
    dom.noCount.textContent = String(no);
    dom.tallyFillYes.style.width = `${(yes / total) * 100}%`;
    dom.tallyFillNo.style.width = `${(no / total) * 100}%`;
  }

  /* ========================================================================
     8. AI PROVIDER ENGINE (Gemini 2.5 Flash & Groq)
     ======================================================================== */

  function chaosDirective(level) {
    if (level <= 2) {
      return "Üslup: Çok medeni, saygılı, profesyonel ve diplomatik. Fikirleri olgunlukla tart, kişisel saldırıdan kaçın.";
    }
    if (level <= 4) {
      return "Üslup: Net, dobra ve hafif iğneleyici. Kibarlıktan ödün vermeden zayıf noktaları keskin biçimde ortaya koy.";
    }
    if (level <= 6) {
      return "Üslup: Hararetli ve rekabetçi. Diğer üyelerle açıkça zıtlaş, sivri metaforlar ve sert sorular kullan.";
    }
    if (level <= 8) {
      return "Üslup: Çok sert çapraz ateş! Akıllı laf sokmalar, ironik göndermeler ve yüksek ego çatışması kullan (küfür/nefret söylemi olmadan zekice göm).";
    }
    return "Üslup: MAKSİMUM KAOS VE ARENA KAVGASI! Masaya yumruk vurulmuş gibi tutkulu, teatral, filtreleri gevşetmiş, zekice ama acımasız laf sokmalar yap. (Küfür, argo hakaret veya nefret söylemi kullanma; tamamen zekâ ve mizahla paramparça et.)";
  }

  function buildTranscriptText() {
    return state.transcript
      .filter((entry) => entry.type === "speech" || entry.type === "user")
      .map((entry) => {
        if (entry.type === "user") {
          return `[KULLANICI ARAYA GİRDİ - ${entry.round}. Tur]: "${entry.text}"`;
        }
        return `[${entry.round}. Tur | ${entry.name} (${entry.role})]: ${entry.text}`;
      })
      .join("\n\n");
  }

  async function callLLM(systemPrompt, userPrompt, options = {}) {
    const provider = state.apiConfig.provider;
    const apiKey = (state.apiConfig.keys[provider] || "").trim();
    const model = state.apiConfig.models[provider];
    const temperature = options.temperature ?? Math.min(1.15, 0.58 + state.chaos * 0.052);
    const maxTokens = options.maxTokens ?? 320;
    const jsonMode = Boolean(options.jsonMode);

    if (provider === "gemini") {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const body = {
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature,
          maxOutputTokens: Math.max(maxTokens, 1024),
        },
      };
      if (jsonMode) {
        body.generationConfig.responseMimeType = "application/json";
      }

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const msg = errData?.error?.message || `HTTP ${res.status}`;
        const hint =
          res.status === 404 || /not found|no longer available|deprecated|not supported/i.test(msg)
            ? " (İpucu: API Ayarları'nda 'Modelleri Getir' ile anahtarınızın desteklediği güncel bir model seçin.)"
            : "";
        throw new Error(`Gemini API hatası: ${msg}${hint}`);
      }
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = parts
        .filter((p) => !p.thought)
        .map((p) => p.text || "")
        .join("")
        .trim();
      if (!text) throw new Error("Gemini boş yanıt döndürdü. Farklı bir model seçmeyi deneyin.");
      return text;
    }

    // Groq (OpenAI-compatible)
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature,
        max_tokens: maxTokens,
        ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${res.status}`;
      throw new Error(`Groq API hatası: ${msg}`);
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("Groq boş yanıt döndürdü.");
    return text;
  }

  async function generateMemberSpeech(member, roundNumber, userInterjectionText = "") {
    const otherRoster = state.members
      .filter((m) => m.id !== member.id)
      .map((m) => `- ${m.name} (${m.role})`)
      .join("\n");

    const systemPrompt = [
      `Sen prestijli ve yüksek gerilimli bir Türkçe "Fikir Konseyi" tartışma arenasındaki şu karaktersin:`,
      `Adın: ${member.name}`,
      `Unvanın: ${member.role}`,
      `Kişiliğin ve bakış açın: ${member.persona}`,
      `Diğer konsey üyeleri:\n${otherRoster}`,
      `Kaos Seviyesi: ${state.chaos}/10. ${chaosDirective(state.chaos)}`,
      `Kurallar:`,
      `- SADECE Türkçe konuş.`,
      `- Kısa, vurucu ve sinematik ol: EN FAZLA 2-3 cümle (yaklaşık 40-75 kelime).`,
      `- Asla kendi adını başlık olarak yazma, madde işareti veya tırnakla sarma; doğrudan konuş.`,
      `- Rolünden asla çıkma ve "yapay zeka olarak" deme.`,
    ].join("\n");

    const transcriptText = buildTranscriptText();
    let userPrompt = "";

    if (roundNumber === 1) {
      userPrompt = `Konseyde tartışılan fikir/ikilem:\n"${state.topic}"\n\n`;
      if (transcriptText) {
        userPrompt += `Şimdiye kadar konuşanlar:\n${transcriptText}\n\n`;
      }
      userPrompt += `1. TUR: Konuya kendi keskin bakış açınla 2-3 cümlelik unutulmaz bir giriş yap.`;
    } else if (roundNumber === 2) {
      userPrompt = `Konseyde tartışılan fikir/ikilem:\n"${state.topic}"\n\nÖnceki konuşmalar:\n${transcriptText}\n\n2. TUR (ÇAPRAZ ATEŞ): Yukarıda senden önce konuşan diğer üyelerin söylediklerini OKU. En az bir veya iki üyeye DOĞRUDAN İSİM VEREREK cevap ver, argümanlarını çürüt veya zekice laf sok. 2-3 cümle yaz.`;
    } else {
      userPrompt = `Konseyde tartışılan fikir/ikilem:\n"${state.topic}"\n\nTartışma geçmişi:\n${transcriptText}\n\n${roundNumber}. TUR (KULLANICI MASAYA YUMRUK VURDU): Kullanıcının son eklediği yeni bilgi/itiraz ("${userInterjectionText}") masayı karıştırdı. Doğrudan bu yeni detaya tepki ver, gerekirse fikrini keskinleştir ya da diğer üyelere tekrar yüklen. 2-3 cümle yaz.`;
    }

    const raw = await callLLM(systemPrompt, userPrompt, { maxTokens: 320 });
    return raw.replace(/^["“”]+|["“”]+$/g, "").replace(new RegExp(`^${member.name}\\s*[:\\-]\\s*`, "i"), "").trim();
  }

  async function generateMemberVote(member) {
    const systemPrompt = [
      `Sen ${member.name} (${member.role}) karakterisin. Kişiliğin: ${member.persona}`,
      `Konsey tartışması bitti. Şimdi kesin oyunu ver.`,
      `Yalnızca geçerli JSON döndür: {"vote":"ONAY"|"RET","reason":"En fazla 1 cümlelik keskin, karakterine uygun gerekçe"}`,
    ].join("\n");

    const userPrompt = `Tartışılan fikir: "${state.topic}"\n\nTartışma özeti:\n${buildTranscriptText()}\n\nKararını ver (ONAY veya RET) ve 1 cümlelik gerekçe yaz.`;

    const raw = await callLLM(systemPrompt, userPrompt, {
      temperature: 0.45,
      maxTokens: 160,
      jsonMode: true,
    });

    try {
      const cleaned = raw.replace(/```json|```/gi, "").trim();
      const parsed = JSON.parse(cleaned);
      const voteRaw = String(parsed.vote || "").toUpperCase();
      const vote = voteRaw.includes("ONAY") || voteRaw === "YES" ? "ONAY" : "RET";
      const reason = String(parsed.reason || "Kararımı masadaki tartışmaya göre verdim.").trim();
      return { vote, reason };
    } catch {
      const isYes = /\bONAY\b/i.test(raw) && !/\bRET\b/i.test(raw);
      return {
        vote: isYes ? "ONAY" : "RET",
        reason: raw.replace(/[{}"`]/g, "").slice(0, 140).trim() || "Risk ve getiri dengesine göre kararım net.",
      };
    }
  }

  function pickFallbackHarshestQuote() {
    const speeches = state.transcript.filter((e) => e.type === "speech");
    if (!speeches.length) {
      return { speakerId: state.members[0].id, text: "Konsey sessiz kaldı ama karar verildi." };
    }
    const punchWords = [
      "intihar", "bat", "hobi", "kumara", "kabus", "sıfır", "yankılan", "buhar",
      "rulet", "saçma", "hayal", "bomba", "tuzak", "iflas", "çök", "skandal",
      "kork", "yok", "felaket", "virüs", "aldan", "utan", "kırıl",
    ];
    let best = speeches[0];
    let bestScore = -1;
    speeches.forEach((s) => {
      const sentences = s.text.split(/(?<=[.!?])\s+/).filter((x) => x.length > 24);
      sentences.forEach((sent) => {
        const lower = sent.toLocaleLowerCase("tr-TR");
        let score = 0;
        punchWords.forEach((w) => {
          if (lower.includes(w)) score += 3;
        });
        if (sent.includes("!")) score += 2;
        if (sent.includes("?")) score += 1;
        if (s.round >= 2) score += 2;
        if (sent.length >= 45 && sent.length <= 165) score += 2;
        if (score > bestScore) {
          bestScore = score;
          best = { speakerId: s.memberId, text: sent };
        }
      });
    });
    return { speakerId: best.speakerId || speeches[0].memberId, text: best.text };
  }

  async function pickLiveHarshestQuote() {
    const speeches = state.transcript.filter((e) => e.type === "speech");
    if (!speeches.length) return pickFallbackHarshestQuote();
    try {
      const indexed = speeches
        .map((s, idx) => `${idx}: [${s.name}] ${s.text}`)
        .join("\n");
      const raw = await callLLM(
        "Sen bir editörsün. Aşağıdaki tartışmadan en sert, en komik veya en unutulmaz TEK cümleyi seç. Yalnızca JSON döndür: {\"index\":0,\"quote\":\"seçilen tek cümle\"}",
        indexed,
        { temperature: 0.2, maxTokens: 140, jsonMode: true }
      );
      const parsed = JSON.parse(raw.replace(/```json|```/gi, "").trim());
      const item = speeches[Number(parsed.index)] || speeches[0];
      const quote = String(parsed.quote || "").trim();
      if (quote.length > 15 && quote.length < 240) {
        return { speakerId: item.memberId, text: quote };
      }
    } catch {
      /* fallback cleanly */
    }
    return pickFallbackHarshestQuote();
  }

  /* ========================================================================
     9. DEMO / ADAPTIVE SIMULATION ENGINE (Zero API Required)
     ======================================================================== */

  function getDemoSpeech(member, roundNumber, userInterjectionText = "") {
    if (state.activeDemoId && DEMO_SCENARIOS[state.activeDemoId]) {
      const scenario = DEMO_SCENARIOS[state.activeDemoId];
      if (roundNumber === 1 && scenario.round1[member.id]) {
        return resolveTokens(scenario.round1[member.id]);
      }
      if (roundNumber === 2 && scenario.round2[member.id]) {
        return resolveTokens(scenario.round2[member.id]);
      }
    }

    const topicSnippet =
      state.topic.length > 68 ? `${state.topic.slice(0, 65).trim()}…` : state.topic;
    const inv = getMember("investor").name.split(" ")[0];
    const com = getMember("comedian").name.split(" ")[0];
    const sec = getMember("security").name.split(" ")[0];
    const phi = getMember("philosopher").name.split(" ")[0];

    if (roundNumber >= 3 && userInterjectionText) {
      const twist =
        userInterjectionText.length > 70
          ? `${userInterjectionText.slice(0, 67).trim()}…`
          : userInterjectionText;
      const reactions = {
        investor: `Bir dakika, "${twist}" detayını masaya baştan koysaydın hesap tablosu değişirdi! Yine de ${com} ve ${phi} alkışlamadan önce soruyorum: bu avantaj ilk krizden sonra ne kadar sürdürülebilir?`,
        comedian: `Ooo, "${twist}" diye ters köşe geldi, ${inv} Bey'in gözlüğü buhar yaptı! ${sec} Hanım şu an kesin bu yeni bilginin içinde bile gizli bir tehlike arıyordur ama bence hikaye şimdi asıl viral kıvamına ulaştı.`,
        security: `"${twist}" kulağa rahatlatıcı geliyor ama bana göre bu tam olarak herkesin gardını düşürdüğü an. Eğer bu yeni koşul bir gün ortadan kalkarsa ya da ters teperse B planın ne?`,
        philosopher: `"${twist}" cümlesi tartışmanın yönünü değiştirdi, ancak hakikat değişmez: dışarıdaki destekler gelip geçicidir. ${inv} rakamlara, ${sec} tehlikelere baksın; asıl soru şu, bu destek olmadan da aynı kararlılıkla ayakta kalabilir misin?`,
      };
      return reactions[member.id] || reactions.philosopher;
    }

    if (roundNumber === 1) {
      const r1 = {
        investor: `"${topicSnippet}" fikrini kulağa havalı geldiği için değil, para kazandıracağı için savunmalısın. Şu an önümde somut birim ekonomisi, müşteri edinme maliyeti ve çıkış planı yok. Duygusal coşkuyu kenara bırak, bana ilk 90 günün nakit akışını göster.`,
        comedian: `Bak şimdi, "${topicSnippet}" tam olarak gece 02:00'de arkadaş grubunda alkışlanıp sabah 09:00'da 'ben ne dedim ya' denen fikirlerden! Ama itiraf edeyim: doğru sunarsan herkesin diline düşecek kadar deli cesur bir yanı var. En kötü ihtimalle belgeseli çekilir, izlenir.`,
        security: `Masada herkes heyecana kapılmış ama "${topicSnippet}" dediğinde benim ekranımda üç kırmızı alarm birden yanıyor. Hukuki boşluklar, beklenmeyen maliyet patlamaları ve itibar riski hesaba katılmamış. Bir şeyi başlatmak kolay, ilk krizde hasar almadan çıkmak zordur.`,
        philosopher: `"${topicSnippet}" kararını vermeden önce kendine tek bir yalın soru sor: bu adımı gerçekten kendi iç pusulanla mı atıyorsun, yoksa başkalarının beklentisine mi koşuyorsun? Kısa vadeli alkışlar hızla söner; geriye yalnızca bu seçimin sende bırakacağı karakter izi kalır.`,
      };
      return r1[member.id] || r1.philosopher;
    }

    const r2 = {
      investor: `${withGenitive(com)} 'belgesel olur' esprisi güzel ama kimse batan bir hikayeden kira ödeyemez. ${withGenitive(sec)} risk analizini abartılı bulsam da hazırlıksız girmek amatörlük olur. Küçük bir pilot bütçeyle test edilmediği sürece bu masada benim elim cüzdana gitmez.`,
      comedian: `${inv} Bey yine şiiri bile faiz oranıyla ölçüyor, ${sec} Hanım da korkudan nefes almayı bile sigortalatacak! Ama ${phi} Bey'in sakin bakışı tehlikeli derecede mantıklı; belki de deha, bu fikrin aşırı ciddi olmayan ama inatla denenmiş küçük halinde saklı.`,
      security: `${com} şakayla geçiştiriyor ama ilk sorun çıktığında en önce o sessiz kalır; ${withGenitive(inv)} 'pilot bütçe' şartı bile net sınırlar ve geri çekilme eşiği yazılmadıkça delik kova doldurmaktır. ${phi}, iç pusula güzel ama gerçek dünyada sözleşmeler duyguları dinlemez.`,
      philosopher: `${inv} kazancı, ${sec} güvenliği, ${com} ise cesareti savunuyor; oysa bilgelik üçünün arasındaki ölçüyü bulmaktır. Korku yüzünden hiç denememek de, kibir yüzünden hesapsız atlamak da aynı hatadır. Gerçek ölçü, kaybedebileceğin kadarını ortaya koyup öğrenme iradesi göstermektir.`,
    };
    return r2[member.id] || r2.philosopher;
  }

  function getDemoVote(member) {
    if (state.activeDemoId && DEMO_SCENARIOS[state.activeDemoId]) {
      return DEMO_SCENARIOS[state.activeDemoId].votes[member.id];
    }
    const chaosBias = state.chaos >= 7;
    const defaults = {
      investor: {
        vote: "RET",
        reason: "Ölçülebilir kârlılık ve küçük ölçekli test verisi gelmeden sermaye bağlamam.",
      },
      comedian: {
        vote: "ONAY",
        reason: "Dünya zaten sıkıcı, en azından unutulmaz bir hikaye ve yüksek viral potansiyel çıkar.",
      },
      security: {
        vote: "RET",
        reason: "En kötü senaryo ve çıkış planı netleşmeden atılacak her adım gereksiz risk taşır.",
      },
      philosopher: {
        vote: chaosBias ? "ONAY" : "RET",
        reason: chaosBias
          ? "Ölçülü bir deneme, sonsuz tereddütten doğan pişmanlıktan çok daha değerlidir."
          : "Niyet ve hazırlık olgunlaşmadan acele etmek gereksiz bir savrulma yaratır.",
      },
    };
    return defaults[member.id] || defaults.philosopher;
  }

  /* ========================================================================
     10. DEBATE ORCHESTRATOR (Rounds 1, 2, 3+ Interjection, Voting & Verdict)
     ======================================================================== */

  function setRoundBadge(text) {
    dom.activeRoundBadge.textContent = text;
  }

  function showInterjectDock({ showVoteButton, kicker, heading, hint }) {
    dom.interjectKicker.textContent = kicker;
    dom.interjectHeading.textContent = heading;
    dom.interjectHint.textContent = hint;
    dom.proceedToVoteBtn.classList.toggle("hidden", !showVoteButton);
    dom.interjectPanel.classList.remove("hidden");
  }

  async function runDebateSession(topic, demoId = null) {
    const cleanTopic = topic.trim();
    if (!cleanTopic) {
      showToast("Önce konsey masasına bir fikir veya ikilem yazın.", "error");
      dom.ideaInput.focus();
      return;
    }

    // Cancel any previous run
    state.runToken += 1;
    const token = state.runToken;

    state.topic = cleanTopic;
    state.activeDemoId = demoId;
    state.isLiveRun = !demoId && hasUsableApiKey();
    state.isRunning = true;
    state.waitingForNextPhase = false;
    state.currentRound = 0;
    state.transcript = [];
    state.votes = {};
    state.harshestQuote = null;
    state.skipTypingFlag = false;

    bumpSessionCounter();

    if (!demoId && !hasUsableApiKey()) {
      showToast("API anahtarı girilmediği için Akıllı Demo Modunda çalışıyor. Canlı AI için API Ayarları'nı açın.");
    }

    // Transition UI to Arena Stage
    dom.composerPanel.classList.add("hidden");
    dom.activeTopicBar.classList.remove("hidden");
    dom.debateStage.classList.remove("hidden");
    dom.debateFeed.innerHTML = "";
    dom.voteTallyBar.classList.add("hidden");
    dom.verdictCard.classList.add("hidden");
    dom.viewVerdictBtn.hidden = true;
    dom.skipTypingBtn.hidden = false;
    dom.interjectPanel.classList.add("hidden");

    dom.activeTopicText.textContent = `“${cleanTopic}”`;
    dom.activeChaosBadge.textContent = `Kaos ${state.chaos}/10 · ${getChaosMeta(state.chaos).label}`;
    resetCouncilVisuals();
    updateTallyBar();

    try {
      await runRound(1, token, "");
      if (token !== state.runToken) return;

      await sleep(320);
      if (token !== state.runToken) return;

      await runRound(2, token, "");
      if (token !== state.runToken) return;

      state.isRunning = false;
      state.waitingForNextPhase = true;
      dom.skipTypingBtn.hidden = true;
      setMemberVisualState(null, null, "Bekliyor");
      setRoundBadge("2. TUR TAMAMLANDI · KARAR ANI");

      showInterjectDock({
        showVoteButton: true,
        kicker: "3. TUR FIRSATI VEYA OYLAMA",
        heading: "Masaya Yumruk Vur veya Oylamaya Geç",
        hint: "Tartışmaya yeni bir detay, bütçe veya itiraz fırlatıp 3. turu tetikleyebilir ya da doğrudan oylamayı başlatabilirsin.",
      });
      scrollToLatest(dom.interjectPanel);
    } catch (err) {
      if (token !== state.runToken) return;
      state.isRunning = false;
      dom.skipTypingBtn.hidden = true;
      setMemberVisualState(null);
      setRoundBadge("OTURUM DURDU");
      showToast(err.message || "Bir hata oluştu.", "error");
    }
  }

  async function runRound(roundNumber, token, userInterjectionText) {
    state.currentRound = roundNumber;
    const roundTitles = {
      1: { tag: "I. TUR", title: "İlk Çıkışlar", badge: "1. TUR · İLK ÇIKIŞLAR" },
      2: { tag: "II. TUR", title: "Çapraz Ateş & Yüzleşme", badge: "2. TUR · ÇAPRAZ ATEŞ" },
    };
    const meta = roundTitles[roundNumber] || {
      tag: `${toRoman(roundNumber)}. TUR`,
      title: "Araya Girme & Yeni Yüzleşme",
      badge: `${roundNumber}. TUR · ARAYA GİRME`,
    };

    setRoundBadge(meta.badge);
    appendRoundDivider(meta.tag, meta.title);

    for (let idx = 0; idx < state.members.length; idx++) {
      if (token !== state.runToken) return;
      const member = state.members[idx];
      const prevMember = idx > 0 ? state.members[idx - 1] : state.members[state.members.length - 1];
      const replyTag =
        roundNumber === 2
          ? `→ Masaya & ${withDative(prevMember.name.split(" ")[0])} cevap`
          : roundNumber >= 3
          ? "→ Yeni itiraza tepki"
          : "";

      setMemberVisualState(member.id, "thinking");
      const { card, body } = createSpeechCard(member, roundNumber, replyTag);

      let text = "";
      if (state.isLiveRun) {
        text = await generateMemberSpeech(member, roundNumber, userInterjectionText);
      } else {
        await sleep(state.skipTypingFlag ? 120 : 620);
        text = getDemoSpeech(member, roundNumber, userInterjectionText);
      }

      if (token !== state.runToken) return;

      playSpeakerChime(idx);
      setMemberVisualState(member.id, "speaking");
      await typeMessage(body, text, token);
      card.classList.remove("is-live");

      state.transcript.push({
        type: "speech",
        round: roundNumber,
        memberId: member.id,
        name: member.name,
        role: member.role,
        text,
      });

      if (!state.skipTypingFlag) {
        await sleep(240);
      }
    }
  }

  async function handleUserInterjection(e) {
    e.preventDefault();
    const text = dom.interjectInput.value.trim();
    if (!text) {
      showToast("Önce masaya fırlatacağın yeni bilgiyi veya itirazı yaz.", "error");
      dom.interjectInput.focus();
      return;
    }
    if (state.isRunning) {
      showToast("Lütfen mevcut turun tamamlanmasını bekle.");
      return;
    }

    dom.interjectInput.value = "";
    dom.interjectPanel.classList.add("hidden");
    dom.verdictCard.classList.add("hidden");
    dom.viewVerdictBtn.hidden = true;
    dom.voteTallyBar.classList.add("hidden");

    // Tactile table slam effect + gavel thud
    playTableSlamSound();
    document.body.classList.remove("table-slam");
    void document.body.offsetWidth;
    document.body.classList.add("table-slam");
    setTimeout(() => document.body.classList.remove("table-slam"), 400);

    // Clear previous votes if re-opening after verdict
    state.votes = {};
    updateTallyBar();

    const nextRound = state.currentRound + 1;
    state.transcript.push({
      type: "user",
      round: nextRound,
      memberId: "user",
      name: "Sen",
      role: "Fikir Sahibi",
      text,
    });

    appendUserInterjectionCard(text, nextRound);

    state.runToken += 1;
    const token = state.runToken;
    state.isRunning = true;
    state.waitingForNextPhase = false;
    state.skipTypingFlag = false;
    dom.skipTypingBtn.hidden = false;

    try {
      await sleep(360);
      await runRound(nextRound, token, text);
      if (token !== state.runToken) return;

      state.isRunning = false;
      state.waitingForNextPhase = true;
      dom.skipTypingBtn.hidden = true;
      setMemberVisualState(null, null, "Bekliyor");
      setRoundBadge(`${nextRound}. TUR TAMAMLANDI · OYLAMA HAZIR`);

      showInterjectDock({
        showVoteButton: true,
        kicker: `${nextRound + 1}. TUR VEYA OYLAMA`,
        heading: "Tekrar Araya Gir veya Hükmü Verdir",
        hint: "Başka bir kozun varsa fırlat; hazırsan oylamayı başlatıp Konsey Kararı kartını al.",
      });
      scrollToLatest(dom.interjectPanel);
    } catch (err) {
      if (token !== state.runToken) return;
      state.isRunning = false;
      dom.skipTypingBtn.hidden = true;
      setMemberVisualState(null);
      showToast(err.message || "Tur sırasında hata oluştu.", "error");
    }
  }

  async function runVotingSequence() {
    if (state.isRunning) return;
    dom.interjectPanel.classList.add("hidden");
    dom.verdictCard.classList.add("hidden");
    dom.skipTypingBtn.hidden = true;
    dom.voteTallyBar.classList.remove("hidden");
    state.votes = {};
    updateTallyBar();

    state.runToken += 1;
    const token = state.runToken;
    state.isRunning = true;
    state.waitingForNextPhase = false;

    setRoundBadge("CANLI OYLAMA SÜRÜYOR");
    appendRoundDivider("OYLAMA", "Konsey Üyeleri Kararını Açıklıyor");

    try {
      for (const member of state.members) {
        if (token !== state.runToken) return;
        setMemberVisualState(member.id, "voting");

        let result;
        if (state.isLiveRun) {
          result = await generateMemberVote(member);
        } else {
          await sleep(720);
          result = getDemoVote(member);
        }

        if (token !== state.runToken) return;

        state.votes[member.id] = result;
        const isYes = result.vote === "ONAY";
        playVoteSound(isYes);
        setMemberVisualState(member.id, isYes ? "yes" : "no");
        appendBallotCard(member, result.vote, result.reason);
        updateTallyBar();

        await sleep(340);
      }

      if (state.isLiveRun) {
        state.harshestQuote = await pickLiveHarshestQuote();
      } else if (state.activeDemoId && DEMO_SCENARIOS[state.activeDemoId]) {
        state.harshestQuote = DEMO_SCENARIOS[state.activeDemoId].harshestQuote;
      } else {
        state.harshestQuote = pickFallbackHarshestQuote();
      }

      if (token !== state.runToken) return;

      renderVerdictCard();
      playVerdictFanfare();
      state.isRunning = false;
      setRoundBadge("NİHAİ HÜKÜM AÇIKLANDI");
      dom.viewVerdictBtn.hidden = false;

      // Keep interjection dock available below verdict if user wants a rematch round
      showInterjectDock({
        showVoteButton: false,
        kicker: "İTİRAZ HAKKI",
        heading: "Karara İtiraz Et (Yeni Tur)",
        hint: "Konseyin kararını değiştirecek yeni bir bilgi atarsan masayı yeniden açıp tekrar oylatabilirsin.",
      });

      dom.verdictCard.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      if (token !== state.runToken) return;
      state.isRunning = false;
      setMemberVisualState(null);
      showToast(err.message || "Oylama sırasında hata oluştu.", "error");
    }
  }

  function computeVerdictSummary() {
    const yes = Object.values(state.votes).filter((v) => v.vote === "ONAY").length;
    const no = Object.values(state.votes).filter((v) => v.vote === "RET").length;
    if (yes === 4) return { label: "OYBİRLİĞİYLE ONAY", tone: "outcome-yes", yes, no };
    if (yes === 3) return { label: "OYÇOKLUĞUYLA ONAY", tone: "outcome-yes", yes, no };
    if (yes === 2 && no === 2) return { label: "KONSEY İKİYE BÖLÜNDÜ", tone: "", yes, no };
    if (no === 3) return { label: "OYÇOKLUĞUYLA RET", tone: "outcome-no", yes, no };
    return { label: "OYBİRLİĞİYLE RET", tone: "outcome-no", yes, no };
  }

  function renderVerdictCard() {
    const verdict = computeVerdictSummary();
    const padded = String(state.sessionNumber).padStart(3, "0");
    dom.verdictMeta.textContent = `OTURUM #${padded} · KAOS ${state.chaos}/10 · ${state.isLiveRun ? "CANLI AI" : "DEMO MODU"}`;
    dom.verdictTopic.textContent = `“${state.topic}”`;

    dom.verdictStamp.className = `verdict-stamp ${verdict.tone}`.trim();
    dom.verdictStamp.textContent = verdict.label;
    dom.verdictRatio.textContent = `${verdict.yes} ONAY — ${verdict.no} RET`;

    const hq = state.harshestQuote || pickFallbackHarshestQuote();
    const author = getMember(hq.speakerId);
    dom.verdictHarshestQuote.textContent = `“${hq.text}”`;
    dom.verdictQuoteAuthor.textContent = `— ${author.name}, ${author.role}`;

    dom.verdictVotesGrid.innerHTML = "";
    state.members.forEach((member) => {
      const v = state.votes[member.id] || { vote: "RET", reason: "" };
      const isYes = v.vote === "ONAY";
      const tile = document.createElement("div");
      tile.className = "verdict-vote-tile";

      const img = document.createElement("img");
      img.src = member.avatar;
      img.alt = member.name;

      const meta = document.createElement("div");
      meta.className = "verdict-vote-meta";
      const top = document.createElement("div");
      top.className = "verdict-vote-top";
      const nameEl = document.createElement("span");
      nameEl.className = "verdict-vote-name";
      nameEl.textContent = member.name;
      const pill = document.createElement("span");
      pill.className = `verdict-vote-pill ${isYes ? "yes" : "no"}`;
      pill.textContent = isYes ? "ONAY" : "RET";
      top.append(nameEl, pill);

      const reason = document.createElement("p");
      reason.className = "verdict-vote-reason";
      reason.textContent = v.reason;

      meta.append(top, reason);
      tile.append(img, meta);
      dom.verdictVotesGrid.appendChild(tile);
    });

    dom.verdictCard.classList.remove("hidden");
  }

  function resetToComposer() {
    state.runToken += 1;
    state.isRunning = false;
    state.waitingForNextPhase = false;
    state.votes = {};
    state.transcript = [];
    state.activeDemoId = null;
    state.skipTypingFlag = false;

    dom.debateStage.classList.add("hidden");
    dom.activeTopicBar.classList.add("hidden");
    dom.composerPanel.classList.remove("hidden");
    dom.interjectPanel.classList.add("hidden");
    dom.voteTallyBar.classList.add("hidden");
    dom.verdictCard.classList.add("hidden");
    dom.skipTypingBtn.hidden = true;
    dom.viewVerdictBtn.hidden = true;
    resetCouncilVisuals();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     11. SHAREABLE POSTER (CANVAS PNG) & CLIPBOARD SUMMARY
     ======================================================================== */

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function downloadVerdictPoster() {
    try {
      await document.fonts?.ready;
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Obsidian backdrop gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#121622");
      bg.addColorStop(0.5, "#0b0d14");
      bg.addColorStop(1, "#06070b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle gold overhead glow
      const glow = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 120, 560);
      glow.addColorStop(0, "rgba(212, 175, 55, 0.2)");
      glow.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, 680);

      // Gold frame
      ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 34);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 26);
      ctx.stroke();

      // Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#ebd073";
      ctx.font = '700 26px "Playfair Display", Georgia, serif';
      ctx.fillText("KONSEY KARARI", W / 2, 126);

      ctx.fillStyle = "#7d8597";
      ctx.font = '500 18px "JetBrains Mono", monospace';
      const padded = String(state.sessionNumber).padStart(3, "0");
      ctx.fillText(
        `FİKİR KONSEYİ ARENASI · OTURUM #${padded} · KAOS ${state.chaos}/10`,
        W / 2,
        162
      );

      // Topic quote
      ctx.fillStyle = "#f4f1ea";
      ctx.font = 'italic 600 38px "Playfair Display", Georgia, serif';
      const topicLines = wrapCanvasText(ctx, `“${state.topic}”`, W - 190).slice(0, 3);
      let y = 248;
      topicLines.forEach((line) => {
        ctx.fillText(line, W / 2, y);
        y += 50;
      });

      // Verdict stamp
      const verdict = computeVerdictSummary();
      const stampColor =
        verdict.tone === "outcome-yes"
          ? "#34d399"
          : verdict.tone === "outcome-no"
          ? "#f43f5e"
          : "#ebd073";
      const stampBg =
        verdict.tone === "outcome-yes"
          ? "rgba(52, 211, 153, 0.14)"
          : verdict.tone === "outcome-no"
          ? "rgba(244, 63, 94, 0.14)"
          : "rgba(212, 175, 55, 0.14)";

      const stampY = Math.max(y + 26, 385);
      ctx.font = '800 40px "Playfair Display", Georgia, serif';
      const stampW = Math.min(W - 180, ctx.measureText(verdict.label).width + 92);
      ctx.fillStyle = stampBg;
      ctx.strokeStyle = stampColor;
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, (W - stampW) / 2, stampY, stampW, 84, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = stampColor;
      ctx.fillText(verdict.label, W / 2, stampY + 55);

      ctx.fillStyle = "#a8adba";
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(`${verdict.yes} ONAY  —  ${verdict.no} RET`, W / 2, stampY + 122);

      // Harshest Quote box
      const qBoxY = stampY + 162;
      const qBoxH = 212;
      ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.28)";
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 88, qBoxY, W - 176, qBoxH, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#d4af37";
      ctx.font = '600 16px "JetBrains Mono", monospace';
      ctx.fillText("GÜNÜN EN SERT DARBESİ", W / 2, qBoxY + 42);

      const hq = state.harshestQuote || pickFallbackHarshestQuote();
      const author = getMember(hq.speakerId);
      ctx.fillStyle = "#ffffff";
      ctx.font = '500 25px "Playfair Display", Georgia, serif';
      const qLines = wrapCanvasText(ctx, `“${hq.text}”`, W - 250).slice(0, 3);
      let qy = qBoxY + 90;
      qLines.forEach((line) => {
        ctx.fillText(line, W / 2, qy);
        qy += 34;
      });
      ctx.fillStyle = "#a8adba";
      ctx.font = '500 18px "JetBrains Mono", monospace';
      ctx.fillText(`— ${author.name}, ${author.role}`, W / 2, qBoxY + qBoxH - 26);

      // 4 Member Vote Cards (2x2 grid)
      const images = await Promise.all(state.members.map((m) => loadImage(m.avatar)));
      const gridTop = qBoxY + qBoxH + 38;
      const tileW = (W - 176 - 28) / 2;
      const tileH = 166;

      state.members.forEach((member, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const tx = 88 + col * (tileW + 28);
        const ty = gridTop + row * (tileH + 22);
        const vote = state.votes[member.id] || { vote: "RET", reason: "" };
        const isYes = vote.vote === "ONAY";

        ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
        ctx.strokeStyle = isYes ? "rgba(52, 211, 153, 0.35)" : "rgba(244, 63, 94, 0.35)";
        ctx.lineWidth = 1.5;
        drawRoundedRect(ctx, tx, ty, tileW, tileH, 18);
        ctx.fill();
        ctx.stroke();

        // Circular portrait
        const cx = tx + 44;
        const cy = ty + 48;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        if (images[idx]) {
          ctx.drawImage(images[idx], cx - 26, cy - 26, 52, 52);
        } else {
          ctx.fillStyle = member.color;
          ctx.fillRect(cx - 26, cy - 26, 52, 52);
        }
        ctx.restore();

        ctx.textAlign = "left";
        ctx.fillStyle = "#f4f1ea";
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(member.name, tx + 82, ty + 44);

        ctx.fillStyle = isYes ? "#34d399" : "#f43f5e";
        ctx.font = '700 17px "JetBrains Mono", monospace';
        ctx.fillText(isYes ? "ONAY ✓" : "RET ✕", tx + 82, ty + 68);

        ctx.fillStyle = "#a8adba";
        ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
        const rLines = wrapCanvasText(ctx, vote.reason, tileW - 36).slice(0, 3);
        let ry = ty + 104;
        rLines.forEach((line) => {
          ctx.fillText(line, tx + 20, ry);
          ry += 22;
        });
      });

      // Footer
      ctx.textAlign = "center";
      ctx.fillStyle = "#6c7385";
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText("AI Council Arena · Çoklu Ajanlı Fikir Konseyi", W / 2, H - 72);

      const link = document.createElement("a");
      link.download = `konsey-karari-${padded}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("Konsey Kararı posteri PNG olarak indirildi!");
    } catch {
      showToast("Poster oluşturulurken bir sorun çıktı. Özeti kopyalayabilirsin.", "error");
    }
  }

  async function copySummaryText() {
    const verdict = computeVerdictSummary();
    const hq = state.harshestQuote || pickFallbackHarshestQuote();
    const author = getMember(hq.speakerId);
    const lines = [
      "⚖️ FİKİR KONSEYİ KARARI",
      `Fikir: "${state.topic}"`,
      `Hüküm: ${verdict.label} (${verdict.yes} ONAY / ${verdict.no} RET) · Kaos ${state.chaos}/10`,
      "",
      `🔥 En Sert Darbe (${author.name}):`,
      `"${hq.text}"`,
      "",
      "Oylar:",
      ...state.members.map((m) => {
        const v = state.votes[m.id] || { vote: "RET", reason: "" };
        return `• ${m.name} (${v.vote === "ONAY" ? "ONAY ✅" : "RET ❌"}): ${v.reason}`;
      }),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      showToast("Konsey özeti panoya kopyalandı!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = lines;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Konsey özeti panoya kopyalandı!");
    }
  }

  /* ========================================================================
     12. MODALS: API SETTINGS & CHARACTER EDITOR
     ======================================================================== */

  function populateModelSelect(provider, customList = null) {
    const list = Array.isArray(customList) && customList.length ? customList : (PROVIDER_MODELS[provider] || PROVIDER_MODELS.gemini);
    dom.modelSelect.innerHTML = "";
    list.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.label;
      dom.modelSelect.appendChild(opt);
    });
    const savedModel = state.apiConfig.models[provider];
    if (list.some((item) => item.id === savedModel)) {
      dom.modelSelect.value = savedModel;
    } else if (savedModel && !customList) {
      const opt = document.createElement("option");
      opt.value = savedModel;
      opt.textContent = `${savedModel} (Özel / Kayıtlı)`;
      dom.modelSelect.appendChild(opt);
      dom.modelSelect.value = savedModel;
    }
  }

  async function fetchAvailableModels() {
    const key = dom.apiKeyInput.value.trim();
    if (!key) {
      dom.apiTestStatus.className = "api-test-status err";
      dom.apiTestStatus.textContent = "Modelleri getirmek için önce API anahtarınızı girin.";
      return;
    }

    const provider = state.modalProvider;
    dom.fetchModelsBtn.disabled = true;
    dom.fetchModelsBtn.textContent = "Yükleniyor…";
    dom.apiTestStatus.className = "api-test-status loading";
    dom.apiTestStatus.textContent = "Desteklenen modeller sorgulanıyor…";

    try {
      let models = [];
      if (provider === "gemini") {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`
        );
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${res.status}`);
        }
        const data = await res.json();
        models = (data.models || [])
          .filter(
            (m) =>
              Array.isArray(m.supportedGenerationMethods) &&
              m.supportedGenerationMethods.includes("generateContent") &&
              !/embedding|imagen|veo|lyria|tts|audio|robotics|computer-use|image/i.test(m.name || "")
          )
          .map((m) => {
            const id = String(m.name || "").replace(/^models\//, "");
            return { id, label: m.displayName ? `${id} · ${m.displayName}` : id };
          })
          .sort((a, b) => {
            const score = (x) =>
              /3\.5-flash-lite/.test(x) ? 0 :
              /3\.8-flash/.test(x) ? 1 :
              /helium|hydrogen/.test(x) ? 2 :
              /flash-lite/.test(x) ? 3 :
              /flash/.test(x) ? 4 : 5;
            return score(a.id) - score(b.id) || a.id.localeCompare(b.id);
          });
      } else {
        const res = await fetch("https://api.groq.com/openai/v1/models", {
          headers: { Authorization: `Bearer ${key}` },
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${res.status}`);
        }
        const data = await res.json();
        models = (data.data || [])
          .filter((m) => !/whisper|tts|guard|playai|orpheus/i.test(m.id || ""))
          .map((m) => ({ id: m.id, label: m.id }))
          .sort((a, b) => a.id.localeCompare(b.id));
      }

      if (!models.length) {
        throw new Error("Bu anahtar için kullanılabilir sohbet modeli bulunamadı.");
      }

      populateModelSelect(provider, models);
      dom.apiTestStatus.className = "api-test-status ok";
      dom.apiTestStatus.textContent = `✓ ${models.length} güncel model yüklendi. Listeden seçip Kaydet'e basın.`;
    } catch (err) {
      dom.apiTestStatus.className = "api-test-status err";
      dom.apiTestStatus.textContent = `✕ Model listesi alınamadı: ${err.message}`;
    } finally {
      dom.fetchModelsBtn.disabled = false;
      dom.fetchModelsBtn.textContent = "↻ Modelleri Getir";
    }
  }

  function syncApiModalProvider(provider) {
    state.modalProvider = provider;
    dom.providerTabs.forEach((tab) => {
      const active = tab.dataset.provider === provider;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (provider === "gemini") {
      dom.apiKeyLabel.textContent = "Gemini API Anahtarı";
      dom.apiKeyInput.placeholder = "AIza...";
      dom.apiHelperLink.href = "https://aistudio.google.com/apikey";
      dom.apiHelperLink.textContent = "Ücretsiz Gemini API anahtarı al →";
    } else {
      dom.apiKeyLabel.textContent = "Groq API Anahtarı";
      dom.apiKeyInput.placeholder = "gsk_...";
      dom.apiHelperLink.href = "https://console.groq.com/keys";
      dom.apiHelperLink.textContent = "Ücretsiz Groq API anahtarı al →";
    }

    dom.apiKeyInput.value = state.apiConfig.keys[provider] || "";
    dom.apiKeyInput.type = "password";
    dom.toggleSecretBtn.textContent = "Göster";
    populateModelSelect(provider);
    dom.apiTestStatus.classList.add("hidden");
  }

  function openApiModal() {
    dom.preferDemoToggle.checked = state.apiConfig.preferDemo;
    syncApiModalProvider(state.apiConfig.provider);
    dom.apiModalBackdrop.classList.remove("hidden");
    dom.apiKeyInput.focus();
  }

  function closeApiModal() {
    dom.apiModalBackdrop.classList.add("hidden");
  }

  function saveApiFromModal() {
    const provider = state.modalProvider;
    state.apiConfig.provider = provider;
    state.apiConfig.keys[provider] = dom.apiKeyInput.value.trim();
    state.apiConfig.models[provider] = dom.modelSelect.value;
    state.apiConfig.preferDemo = dom.preferDemoToggle.checked;
    saveApiConfig();
    updateModeIndicator();
    closeApiModal();
    showToast(
      hasUsableApiKey()
        ? `${provider === "gemini" ? "Gemini" : "Groq"} API ayarları kaydedildi — Canlı mod aktif!`
        : "Ayarlar kaydedildi — Demo Modu aktif."
    );
  }

  async function testApiConnection() {
    const key = dom.apiKeyInput.value.trim();
    if (!key) {
      dom.apiTestStatus.className = "api-test-status err";
      dom.apiTestStatus.textContent = "Önce bir API anahtarı girin.";
      return;
    }

    const prevConfig = JSON.parse(JSON.stringify(state.apiConfig));
    state.apiConfig.provider = state.modalProvider;
    state.apiConfig.keys[state.modalProvider] = key;
    state.apiConfig.models[state.modalProvider] = dom.modelSelect.value;

    dom.apiTestStatus.className = "api-test-status loading";
    dom.apiTestStatus.textContent = "Bağlantı test ediliyor…";

    try {
      const reply = await callLLM(
        "Kısa yanıt ver.",
        "Sadece 'Bağlantı başarılı' yaz.",
        { maxTokens: 256, temperature: 0.1 }
      );
      dom.apiTestStatus.className = "api-test-status ok";
      dom.apiTestStatus.textContent = `✓ Bağlantı başarılı! Model yanıtı: “${reply.slice(0, 60)}”`;
    } catch (err) {
      dom.apiTestStatus.className = "api-test-status err";
      dom.apiTestStatus.textContent = `✕ ${err.message}`;
    } finally {
      state.apiConfig = prevConfig;
    }
  }

  function renderSwatches() {
    dom.colorSwatchRow.innerHTML = "";
    ACCENT_SWATCHES.forEach((hex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `color-swatch ${state.editingColor.toLowerCase() === hex.toLowerCase() ? "selected" : ""}`;
      btn.style.backgroundColor = hex;
      btn.style.color = hex;
      btn.setAttribute("aria-label", `Renk ${hex}`);
      btn.addEventListener("click", () => {
        state.editingColor = hex;
        renderSwatches();
      });
      dom.colorSwatchRow.appendChild(btn);
    });
  }

  function openMemberModal(memberId) {
    const member = getMember(memberId);
    state.editingMemberId = member.id;
    state.editingColor = member.color;
    dom.editMemberAvatar.src = member.avatar;
    dom.editMemberAvatar.style.borderColor = member.color;
    dom.editMemberName.value = member.name;
    dom.editMemberRole.value = member.role;
    dom.editMemberPersona.value = member.persona;
    renderSwatches();
    dom.memberModalBackdrop.classList.remove("hidden");
  }

  function closeMemberModal() {
    dom.memberModalBackdrop.classList.add("hidden");
    state.editingMemberId = null;
  }

  function saveMemberEdits() {
    if (!state.editingMemberId) return;
    const target = state.members.find((m) => m.id === state.editingMemberId);
    if (!target) return;
    target.name = dom.editMemberName.value.trim() || target.name;
    target.role = dom.editMemberRole.value.trim() || target.role;
    target.persona = dom.editMemberPersona.value.trim() || target.persona;
    target.color = state.editingColor;
    saveMembers();
    renderCouncilCards();
    closeMemberModal();
    showToast(`${target.name} güncellendi!`);
  }

  function resetCurrentMember() {
    if (!state.editingMemberId) return;
    const def = DEFAULT_MEMBERS.find((m) => m.id === state.editingMemberId);
    if (!def) return;
    dom.editMemberName.value = def.name;
    dom.editMemberRole.value = def.role;
    dom.editMemberPersona.value = def.persona;
    state.editingColor = def.color;
    renderSwatches();
    showToast("Varsayılan karakter yüklendi — kaydetmek için Uygula'ya bas.");
  }

  /* ========================================================================
     13. EVENT BINDINGS & INIT
     ======================================================================== */

  function bindEvents() {
    dom.brandHomeBtn.addEventListener("click", resetToComposer);
    dom.newDebateBtn.addEventListener("click", resetToComposer);
    dom.verdictNewDebateBtn.addEventListener("click", resetToComposer);

    dom.modeIndicatorBtn.addEventListener("click", openApiModal);
    dom.openApiModalBtn.addEventListener("click", openApiModal);

    dom.soundToggleBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      try {
        localStorage.setItem(STORAGE_KEYS.sound, state.soundEnabled ? "1" : "0");
      } catch {
        /* ignore */
      }
      updateSoundButton();
      if (state.soundEnabled) playTone(440, 0.12, "triangle", 0.03);
    });

    dom.ideaInput.addEventListener("input", () => {
      dom.charCounter.textContent = `${dom.ideaInput.value.length} / 420`;
    });

    dom.ideaInput.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runDebateSession(dom.ideaInput.value, null);
      }
    });

    dom.chaosSlider.addEventListener("input", () => {
      state.chaos = parseInt(dom.chaosSlider.value, 10);
      dom.chaosValue.textContent = String(state.chaos);
      dom.chaosLabel.textContent = getChaosMeta(state.chaos).label;
    });

    dom.debateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runDebateSession(dom.ideaInput.value, null);
    });

    dom.demoChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const demoId = chip.dataset.demoId;
        const scenario = DEMO_SCENARIOS[demoId];
        if (!scenario) return;
        dom.ideaInput.value = scenario.topic;
        dom.charCounter.textContent = `${scenario.topic.length} / 420`;
        runDebateSession(scenario.topic, demoId);
      });
    });

    dom.skipTypingBtn.addEventListener("click", () => {
      state.skipTypingFlag = true;
      dom.skipTypingBtn.hidden = true;
    });

    dom.viewVerdictBtn.addEventListener("click", () => {
      dom.verdictCard.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    dom.interjectForm.addEventListener("submit", handleUserInterjection);
    dom.proceedToVoteBtn.addEventListener("click", runVotingSequence);

    dom.downloadCardBtn.addEventListener("click", downloadVerdictPoster);
    dom.copySummaryBtn.addEventListener("click", copySummaryText);

    // API Modal events
    dom.closeApiModalBtn.addEventListener("click", closeApiModal);
    dom.apiModalBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.apiModalBackdrop) closeApiModal();
    });
    dom.providerTabs.forEach((tab) => {
      tab.addEventListener("click", () => syncApiModalProvider(tab.dataset.provider));
    });
    dom.toggleSecretBtn.addEventListener("click", () => {
      const hidden = dom.apiKeyInput.type === "password";
      dom.apiKeyInput.type = hidden ? "text" : "password";
      dom.toggleSecretBtn.textContent = hidden ? "Gizle" : "Göster";
    });
    dom.fetchModelsBtn.addEventListener("click", fetchAvailableModels);
    dom.testApiBtn.addEventListener("click", testApiConnection);
    dom.saveApiBtn.addEventListener("click", saveApiFromModal);
    dom.clearApiKeyBtn.addEventListener("click", () => {
      state.apiConfig.keys[state.modalProvider] = "";
      dom.apiKeyInput.value = "";
      saveApiConfig();
      updateModeIndicator();
      dom.apiTestStatus.classList.add("hidden");
      showToast("API anahtarı temizlendi.");
    });

    // Member Modal events
    dom.closeMemberModalBtn.addEventListener("click", closeMemberModal);
    dom.cancelMemberBtn.addEventListener("click", closeMemberModal);
    dom.memberModalBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.memberModalBackdrop) closeMemberModal();
    });
    dom.saveMemberBtn.addEventListener("click", saveMemberEdits);
    dom.resetMemberBtn.addEventListener("click", resetCurrentMember);

    // Escape closes modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeApiModal();
        closeMemberModal();
      }
    });
  }

  function init() {
    renderCouncilCards();
    updateModeIndicator();
    updateSoundButton();
    dom.chaosValue.textContent = String(state.chaos);
    dom.chaosLabel.textContent = getChaosMeta(state.chaos).label;
    bindEvents();
  }

  init();
})();
