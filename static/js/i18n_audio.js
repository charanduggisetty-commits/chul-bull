/* ==========================================================================
   CHUL BULL — Multilingual Dictionary, Gentle Sound Effects & Read-Aloud
   ========================================================================== */

window.ChulBullSupport = (() => {
  const STRINGS = {
    en: {
      tagline: "Little Minds, Big Dreams!",
      nav_home: "Home",
      nav_stories: "Story World",
      nav_gk: "GK Corner",
      nav_maths: "Maths Fun",
      nav_science: "Science Lab",
      nav_nature: "Nature Walk",
      nav_games: "Brain Games",
      nav_dashboard: "My Scrapbook",
      nav_admin: "Parents & Teachers",
      welcome_kicker: "Welcome to Whispering Woods",
      welcome_title: "Where Curiosity Blooms Into Big Dreams",
      welcome_body:
        "Join Pip the Bear, Hootie the Owl, and Clover the Rabbit for illustrated stories, playful puzzles, maths wonders, science discoveries, and gentle woodland adventures.",
      btn_read_story: "Open Story World",
      btn_daily_quest: "Today's Challenge",
      daily_kicker: "Daily Learning Quest",
      encourage: [
        "Wonderful try! Let's learn together!",
        "You're getting smarter every day!",
        "Great effort, little champion!",
      ],
      speechLang: "en-US",
    },
    te: {
      tagline: "చిన్న మనసులు, పెద్ద కలలు!",
      nav_home: "హోమ్",
      nav_stories: "కథల లోకం",
      nav_gk: "సాధారణ జ్ఞానం",
      nav_maths: "గణిత సరదా",
      nav_science: "విజ్ఞాన ప్రయోగం",
      nav_nature: "ప్రకృతి విహారం",
      nav_games: "మెదడు ఆటలు",
      nav_dashboard: "నా స్క్రాప్‌బుక్",
      nav_admin: "తల్లిదండ్రులు & ఉపాధ్యాయులు",
      welcome_kicker: "విస్పరింగ్ వుడ్స్‌కు స్వాగతం",
      welcome_title: "కుతూహలం పెద్ద కలలుగా వికసించే చోటు",
      welcome_body:
        "పిప్ ఎలుగుబంటి, హూటీ గుడ్లగూబ మరియు క్లోవర్ కుందేలుతో కలిసి చిత్రకథలు, పజిల్స్, గణితం, విజ్ఞానం మరియు ప్రకృతి సాహసాలను ఆస్వాదించండి.",
      btn_read_story: "కథల లోకం తెరవండి",
      btn_daily_quest: "నేటి సవాల్",
      daily_kicker: "రోజువారీ అభ్యాస అన్వేషణ",
      encourage: [
        "అద్భుతమైన ప్రయత్నం! కలిసి నేర్చుకుందాం!",
        "మీరు ప్రతిరోజూ మరింత తెలివిగా మారుతున్నారు!",
        "భలే ప్రయత్నం, చిన్న ఛాంపియన్!",
      ],
      speechLang: "te-IN",
    },
    hi: {
      tagline: "नन्हे मन, बड़े सपने!",
      nav_home: "मुख्य पृष्ठ",
      nav_stories: "कहानी संसार",
      nav_gk: "सामान्य ज्ञान",
      nav_maths: "मज़ेदार गणित",
      nav_science: "विज्ञान खोज",
      nav_nature: "प्रकृति सैर",
      nav_games: "दिमागी खेल",
      nav_dashboard: "मेरी स्क्रैपबुक",
      nav_admin: "माता-पिता व शिक्षक",
      welcome_kicker: "व्हिस्परिंग वुड्स में स्वागत है",
      welcome_title: "जहाँ जिज्ञासा बड़े सपनों में खिलती है",
      welcome_body:
        "पिप भालू, हूटी उल्लू और क्लोवर खरगोश के साथ चित्रित कहानियाँ, पहेलियाँ, गणित और विज्ञान के मज़ेदार सफ़र पर चलें।",
      btn_read_story: "कहानी संसार खोलें",
      btn_daily_quest: "आज की चुनौती",
      daily_kicker: "दैनिक सीखने की खोज",
      encourage: [
        "बहुत बढ़िया प्रयास! आइए साथ मिलकर सीखें!",
        "आप हर दिन और समझदार बन रहे हैं!",
        "शाबाश, नन्हे चैंपियन! बहुत अच्छी कोशिश!",
      ],
      speechLang: "hi-IN",
    },
    ta: {
      tagline: "சிறிய மனங்கள், பெரிய கனவுகள்!",
      nav_home: "முகப்பு",
      nav_stories: "கதை உலகம்",
      nav_gk: "பொது அறிவு",
      nav_maths: "கணித விளையாட்டு",
      nav_science: "அறிவியல் ஆய்வகம்",
      nav_nature: "இயற்கை நடை",
      nav_games: "மூளை விளையாட்டுகள்",
      nav_dashboard: "என் குறிப்பேடு",
      nav_admin: "பெற்றோர் & ஆசிரியர்கள்",
      welcome_kicker: "விஸ்பரிங் வூட்ஸிற்கு நல்வரவு",
      welcome_title: "ஆர்வம் பெரிய கனவுகளாக மலரும் இடம்",
      welcome_body:
        "பிப் கரடி, ஹூட்டி ஆந்தை மற்றும் குளோவர் முயலுடன் படக்கதைகள், புதிர்கள், கணிதம், அறிவியல் மற்றும் இயற்கை சாகசங்களில் இணையுங்கள்.",
      btn_read_story: "கதை உலகத்தைத் திற",
      btn_daily_quest: "இன்றைய சவால்",
      daily_kicker: "தினசரி கற்றல் பயணம்",
      encourage: [
        "அருமையான முயற்சி! ஒன்றாகக் கற்றுக்கொள்வோம்!",
        "நீங்கள் ஒவ்வொரு நாளும் மேலும் புத்திசாலியாகிறீர்கள்!",
        "நல்ல முயற்சி, குட்டி சாம்பியன்!",
      ],
      speechLang: "ta-IN",
    },
    kn: {
      tagline: "ಪುಟ್ಟ ಮನಸ್ಸುಗಳು, ದೊಡ್ಡ ಕನಸುಗಳು!",
      nav_home: "ಮುಖಪುಟ",
      nav_stories: "ಕಥಾ ಲೋಕ",
      nav_gk: "ಸಾಮಾನ್ಯ ಜ್ಞಾನ",
      nav_maths: "ಮೋಜಿನ ಗಣಿತ",
      nav_science: "ವಿಜ್ಞಾನ ಪ್ರಯೋಗ",
      nav_nature: "ಪ್ರಕೃತಿ ನಡಿಗೆ",
      nav_games: "ಮೆದುಳಿನ ಆಟಗಳು",
      nav_dashboard: "ನನ್ನ ಸ್ಕ್ರ್ಯಾಪ್‌ಬುಕ್",
      nav_admin: "ಪೋಷಕರು & ಶಿಕ್ಷಕರು",
      welcome_kicker: "ವಿಸ್ಪರಿಂಗ್ ವುಡ್ಸ್‌ಗೆ ಸ್ವಾಗತ",
      welcome_title: "ಕುತೂಹಲವು ದೊಡ್ಡ ಕನಸುಗಳಾಗಿ ಅರಳುವ ತಾಣ",
      welcome_body:
        "ಪಿಪ್ ಕರಡಿ, ಹೂಟಿ ಗೂಬೆ ಮತ್ತು ಕ್ಲೋವರ್ ಮೊಲದೊಂದಿಗೆ ಚಿತ್ರಕಥೆಗಳು, ಒಗಟುಗಳು, ಗಣಿತ, ವಿಜ್ಞಾನ ಮತ್ತು ಪ್ರಕೃತಿ ಸಾಹಸಗಳನ್ನು ಆನಂದಿಸಿ.",
      btn_read_story: "ಕಥಾ ಲೋಕ ತೆರೆಯಿರಿ",
      btn_daily_quest: "ಇಂದಿನ ಸವಾಲು",
      daily_kicker: "ದೈನಂದಿನ ಕಲಿಕಾ ಸಾಹಸ",
      encourage: [
        "ಅದ್ಭುತ ಪ್ರಯತ್ನ! ಒಟ್ಟಿಗೆ ಕಲಿಯೋಣ!",
        "ನೀವು ಪ್ರತಿದಿನ ಇನ್ನಷ್ಟು ಚುರುಕಾಗುತ್ತಿದ್ದೀರಿ!",
        "ಭಲೇ ಪ್ರಯತ್ನ, ಪುಟ್ಟ ಚಾಂಪಿಯನ್!",
      ],
      speechLang: "kn-IN",
    },
  };

  let audioCtx = null;

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.16, delay = 0, type = "sine", volume = 0.08) {
    const ctx = getCtx();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playSound(kind, enabled = true) {
    if (!enabled) return;
    try {
      if (kind === "star") {
        playTone(523.25, 0.15, 0, "triangle", 0.09);
        playTone(659.25, 0.16, 0.08, "triangle", 0.09);
        playTone(783.99, 0.24, 0.16, "triangle", 0.09);
      } else if (kind === "page") {
        playTone(340, 0.08, 0, "sine", 0.04);
        playTone(420, 0.08, 0.04, "sine", 0.03);
      } else if (kind === "encourage") {
        playTone(392, 0.16, 0, "sine", 0.06);
        playTone(440, 0.2, 0.1, "sine", 0.06);
      } else if (kind === "badge") {
        playTone(523.25, 0.14, 0, "triangle", 0.09);
        playTone(659.25, 0.14, 0.1, "triangle", 0.09);
        playTone(783.99, 0.14, 0.2, "triangle", 0.09);
        playTone(1046.5, 0.35, 0.3, "triangle", 0.1);
      }
    } catch (_) {
      // Audio playback is strictly optional and safe to ignore if blocked.
    }
  }

  function speakText(text, langCode = "en", onEnd = null) {
    if (!("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return false;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const dict = STRINGS[langCode] || STRINGS.en;
    utter.lang = dict.speechLang || "en-US";
    utter.rate = 0.92;
    utter.pitch = 1.06;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
    return true;
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function t(lang, key) {
    const set = STRINGS[lang] || STRINGS.en;
    return set[key] || STRINGS.en[key] || key;
  }

  function randomEncourage(lang) {
    const set = STRINGS[lang] || STRINGS.en;
    const pool = set.encourage || STRINGS.en.encourage;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  return {
    playSound,
    speakText,
    stopSpeaking,
    t,
    randomEncourage,
  };
})();
