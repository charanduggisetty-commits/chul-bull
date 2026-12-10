/* ==========================================================================
   CHUL BULL — Multilingual Dictionary, Sound Effects & Warm Female Voice
   Note: Non-English translations (te, hi, ta, kn) should be reviewed by
   native speakers for regional phrasing preferences.
   ========================================================================== */

window.ChulBullSupport = (() => {
  const STRINGS = {
    en: {
      tagline: "Little Minds, Big Dreams!",
      label_age_path: "Age Path:",
      label_language: "Language:",
      label_large_text: "Large Text",
      label_calm_motion: "Calm Motion",
      day_sky: "Day Sky",
      night_sky: "Night Moon",
      sound_on: "Sound On",
      sound_muted: "Muted",
      nav_home: "Home",
      nav_storytime: "Story Time",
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
        "Join Pip the Bear, Hootie the Owl, and Clover the Rabbit for illustrated stories, rhymes, playful puzzles, maths wonders, science discoveries, and gentle woodland adventures.",
      btn_storytime: "Listen to Story Time",
      btn_read_story: "Open Story World",
      btn_daily_quest: "Today's Challenge",
      btn_games: "Brain Games",
      daily_kicker: "Daily Learning Quest",
      home_storytime_kicker: "Cozy Read-Along Corner",
      home_storytime_title: "Story Time Rhymes & Tales",
      home_featured_kicker: "Illustrated Story World",
      home_featured_title: "Featured Storybooks",
      home_realms_kicker: "Curious Learning Realms",
      home_realms_title: "Explore Every Corner",
      pip_greet_day: "Pip waves under the smiling sun!",
      pip_greet_night: "Pip wishes you cosy starry learning!",
      encourage: [
        "Wonderful try! Let's learn together!",
        "You're getting smarter every day!",
        "Great effort, little champion!",
      ],
      speechLang: "en-US",
    },
    te: {
      tagline: "చిన్న మనసులు, పెద్ద కలలు!",
      label_age_path: "వయసు స్థాయి:",
      label_language: "భాష:",
      label_large_text: "పెద్ద అక్షరాలు",
      label_calm_motion: "శాంత కదలిక",
      day_sky: "పగటి ఆకాశం",
      night_sky: "రాత్రి చంద్రుడు",
      sound_on: "శబ్దం ఆన్",
      sound_muted: "మ్యూట్",
      nav_home: "హోమ్",
      nav_storytime: "కథా సమయం",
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
        "పిప్ ఎలుగుబంటి, హూటీ గుడ్లగూబ మరియు క్లోవర్ కుందేలుతో కలిసి చిత్రకథలు, గేయాలు, పజిల్స్, గణితం, విజ్ఞానం మరియు ప్రకృతి సాహసాలను ఆస్వాదించండి.",
      btn_storytime: "కథా సమయం వినండి",
      btn_read_story: "కథల లోకం తెరవండి",
      btn_daily_quest: "నేటి సవాల్",
      btn_games: "మెదడు ఆటలు",
      daily_kicker: "రోజువారీ అభ్యాస అన్వేషణ",
      home_storytime_kicker: "వినే కథలు & గేయాలు",
      home_storytime_title: "కథా సమయం",
      home_featured_kicker: "చిత్రకథల ప్రపంచం",
      home_featured_title: "ప్రత్యేక కథా పుస్తకాలు",
      home_realms_kicker: "అభ్యాస లోకాలు",
      home_realms_title: "ప్రతి మూల అన్వేషించండి",
      pip_greet_day: "నవ్వే సూర్యుని కింద పిప్ మీకు నమస్కరిస్తున్నాడు!",
      pip_greet_night: "నక్షత్రాల రాత్రిలో పిప్ శుభాకాంక్షలు!",
      encourage: [
        "అద్భుతమైన ప్రయత్నం! కలిసి నేర్చుకుందాం!",
        "మీరు ప్రతిరోజూ మరింత తెలివిగా మారుతున్నారు!",
        "భలే ప్రయత్నం, చిన్న ఛాంపియన్!",
      ],
      speechLang: "te-IN",
    },
    hi: {
      tagline: "नन्हे मन, बड़े सपने!",
      label_age_path: "आयु स्तर:",
      label_language: "भाषा:",
      label_large_text: "बड़े अक्षर",
      label_calm_motion: "शांत गति",
      day_sky: "दिन का आकाश",
      night_sky: "रात का चाँद",
      sound_on: "ध्वनि चालू",
      sound_muted: "म्यूट",
      nav_home: "मुख्य पृष्ठ",
      nav_storytime: "कहानी समय",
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
        "पिप भालू, हूटी उल्लू और क्लोवर खरगोश के साथ चित्रित कहानियाँ, कविताएँ, पहेलियाँ, गणित और विज्ञान के मज़ेदार सफ़र पर चलें।",
      btn_storytime: "कहानी समय सुनें",
      btn_read_story: "कहानी संसार खोलें",
      btn_daily_quest: "आज की चुनौती",
      btn_games: "दिमागी खेल",
      daily_kicker: "दैनिक सीखने की खोज",
      home_storytime_kicker: "कविताएँ और लघुकथाएँ",
      home_storytime_title: "कहानी समय कोना",
      home_featured_kicker: "चित्रित कहानी संसार",
      home_featured_title: "चुनिंदा कहानियाँ",
      home_realms_kicker: "जिज्ञासु सीखने के क्षेत्र",
      home_realms_title: "हर कोना खोजें",
      pip_greet_day: "मुस्कुराते सूरज के नीचे पिप हाथ हिला रहा है!",
      pip_greet_night: "तारों भरी रात में पिप की शुभकामनाएँ!",
      encourage: [
        "बहुत बढ़िया प्रयास! आइए साथ मिलकर सीखें!",
        "आप हर दिन और समझदार बन रहे हैं!",
        "शाबाश, नन्हे चैंपियन! बहुत अच्छी कोशिश!",
      ],
      speechLang: "hi-IN",
    },
    ta: {
      tagline: "சிறிய மனங்கள், பெரிய கனவுகள்!",
      label_age_path: "வயது நிலை:",
      label_language: "மொழி:",
      label_large_text: "பெரிய எழுத்து",
      label_calm_motion: "அமைதி இயக்கம்",
      day_sky: "பகல் வானம்",
      night_sky: "இரவு நிலா",
      sound_on: "ஒலி ஆன்",
      sound_muted: "ஒலி நிறுத்து",
      nav_home: "முகப்பு",
      nav_storytime: "கதை நேரம்",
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
        "பிப் கரடி, ஹூட்டி ஆந்தை மற்றும் குளோவர் முயலுடன் படக்கதைகள், பாடல்கள், புதிர்கள், கணிதம், அறிவியல் மற்றும் இயற்கை சாகசங்களில் இணையுங்கள்.",
      btn_storytime: "கதை நேரம் கேளுங்கள்",
      btn_read_story: "கதை உலகத்தைத் திற",
      btn_daily_quest: "இன்றைய சவால்",
      btn_games: "மூளை விளையாட்டுகள்",
      daily_kicker: "தினசரி கற்றல் பயணம்",
      home_storytime_kicker: "இனிமையான பாடல்கள் & கதைகள்",
      home_storytime_title: "கதை நேரம்",
      home_featured_kicker: "படக்கதை உலகம்",
      home_featured_title: "சிறப்பு கதைப் புத்தகங்கள்",
      home_realms_kicker: "கற்றல் உலகங்கள்",
      home_realms_title: "ஒவ்வொரு பகுதியையும் பாருங்கள்",
      pip_greet_day: "சிரிக்கும் சூரியனின் கீழ் பிப் வரவேற்கிறான்!",
      pip_greet_night: "நட்சத்திர இரவில் பிப்பின் இனிய வாழ்த்துகள்!",
      encourage: [
        "அருமையான முயற்சி! ஒன்றாகக் கற்றுக்கொள்வோம்!",
        "நீங்கள் ஒவ்வொரு நாளும் மேலும் புத்திசாலியாகிறீர்கள்!",
        "நல்ல முயற்சி, குட்டி சாம்பியன்!",
      ],
      speechLang: "ta-IN",
    },
    kn: {
      tagline: "ಪುಟ್ಟ ಮನಸ್ಸುಗಳು, ದೊಡ್ಡ ಕನಸುಗಳು!",
      label_age_path: "ವಯಸ್ಸಿನ ಹಂತ:",
      label_language: "ಭಾಷೆ:",
      label_large_text: "ದೊಡ್ಡ ಅಕ್ಷರ",
      label_calm_motion: "ಶಾಂತ ಚಲನೆ",
      day_sky: "ಹಗಲು ಆಕಾಶ",
      night_sky: "ರಾತ್ರಿ ಚಂದ್ರ",
      sound_on: "ಧ್ವನಿ ಆನ್",
      sound_muted: "ಮ್ಯೂಟ್",
      nav_home: "ಮುಖಪುಟ",
      nav_storytime: "ಕಥಾ ಸಮಯ",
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
        "ಪಿಪ್ ಕರಡಿ, ಹೂಟಿ ಗೂಬೆ ಮತ್ತು ಕ್ಲೋವರ್ ಮೊಲದೊಂದಿಗೆ ಚಿತ್ರಕಥೆಗಳು, ಪದ್ಯಗಳು, ಒಗಟುಗಳು, ಗಣಿತ, ವಿಜ್ಞಾನ ಮತ್ತು ಪ್ರಕೃತಿ ಸಾಹಸಗಳನ್ನು ಆನಂದಿಸಿ.",
      btn_storytime: "ಕಥಾ ಸಮಯ ಕೇಳಿ",
      btn_read_story: "ಕಥಾ ಲೋಕ ತೆರೆಯಿರಿ",
      btn_daily_quest: "ಇಂದಿನ ಸವಾಲು",
      btn_games: "ಮೆದುಳಿನ ಆಟಗಳು",
      daily_kicker: "ದೈನಂದಿನ ಕಲಿಕಾ ಸಾಹಸ",
      home_storytime_kicker: "ಪದ್ಯಗಳು ಮತ್ತು ಕಿರುಕಥೆಗಳು",
      home_storytime_title: "ಕಥಾ ಸಮಯ",
      home_featured_kicker: "ಚಿತ್ರಕಥಾ ಲೋಕ",
      home_featured_title: "ವಿಶೇಷ ಕಥಾ ಪುಸ್ತಕಗಳು",
      home_realms_kicker: "ಕಲಿಕಾ ಲೋಕಗಳು",
      home_realms_title: "ಪ್ರತಿ ಮೂಲೆಯನ್ನು ಅನ್ವೇಷಿಸಿ",
      pip_greet_day: "ನಗುವ ಸೂರ್ಯನ ಕೆಳಗೆ ಪಿಪ್ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸುತ್ತಿದ್ದಾನೆ!",
      pip_greet_night: "ನಕ್ಷತ್ರಗಳ ರಾತ್ರಿಯಲ್ಲಿ ಪಿಪ್ ಶುಭಾಶಯಗಳು!",
      encourage: [
        "ಅದ್ಭುತ ಪ್ರಯತ್ನ! ಒಟ್ಟಿಗೆ ಕಲಿಯೋಣ!",
        "ನೀವು ಪ್ರತಿದಿನ ಇನ್ನಷ್ಟು ಚುರುಕಾಗುತ್ತಿದ್ದೀರಿ!",
        "ಭಲೇ ಪ್ರಯತ್ನ, ಪುಟ್ಟ ಚಾಂಪಿಯನ್!",
      ],
      speechLang: "kn-IN",
    },
  };

  let audioCtx = null;
  let activeAudioEl = null;
  let activeTimer = null;
  let storyRunToken = 0;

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
      } else if (kind === "storytime") {
        playTone(392.0, 0.18, 0, "sine", 0.06);
        playTone(493.88, 0.18, 0.1, "sine", 0.06);
        playTone(587.33, 0.25, 0.2, "sine", 0.06);
      }
    } catch (_) {}
  }

  function pickWarmFemaleVoice(targetLang = "en-US") {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const langPrefix = targetLang.split("-")[0].toLowerCase();
    const femaleHints = [
      "zira", "samantha", "victoria", "karen", "aria", "jenny",
      "ava", "heera", "kalpana", "lekha", "shruti", "female",
      "google uk english female", "google us english", "natural",
    ];

    const score = (v) => {
      let s = 0;
      const vLang = (v.lang || "").toLowerCase();
      const name = (v.name || "").toLowerCase();
      if (vLang === targetLang.toLowerCase()) s += 40;
      else if (vLang.startsWith(langPrefix)) s += 25;
      else if (vLang.startsWith("en")) s += 5;

      if (femaleHints.some((hint) => name.includes(hint))) s += 30;
      if (name.includes("male") || name.includes("david") || name.includes("mark")) s -= 25;
      return s;
    };

    return [...voices].sort((a, b) => score(b) - score(a))[0] || null;
  }

  function pickTeluguStorytellerVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const teluguVoices = voices.filter((v) => (v.lang || "").toLowerCase().startsWith("te"));
    if (!teluguVoices.length) return null;

    const score = (v) => {
      let s = 0;
      const vLang = (v.lang || "").toLowerCase();
      const name = (v.name || "").toLowerCase();
      if (vLang === "te-in") s += 60;
      if (name.includes("mohan") || name.includes("male")) s += 20;
      if (name.includes("natural")) s += 10;
      return s;
    };

    return [...teluguVoices].sort((a, b) => score(b) - score(a))[0] || null;
  }

  function playReactionClip(audioUrl, soundEnabled = true, onDone = null) {
    if (!soundEnabled || !audioUrl) {
      if (onDone) onDone();
      return;
    }
    try {
      if (activeAudioEl) {
        activeAudioEl.pause();
        activeAudioEl.src = "";
        activeAudioEl = null;
      }
      const audio = new Audio(audioUrl);
      activeAudioEl = audio;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (activeAudioEl === audio) activeAudioEl = null;
        if (onDone) onDone();
      };
      audio.addEventListener("ended", finish);
      audio.addEventListener("error", finish);
      audio.play().catch(finish);
    } catch (_) {
      if (onDone) onDone();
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
    const voice = langCode === "te" ? pickTeluguStorytellerVoice() : pickWarmFemaleVoice(utter.lang);
    if (voice) utter.voice = voice;
    utter.rate = langCode === "te" ? 0.94 : 0.91;
    utter.pitch = langCode === "te" ? 1.03 : 1.08;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
    return true;
  }

  function speakStoryPageWithReaction({ text, langCode = "en", reactionClip = null, soundEnabled = true, onReactionStart = null, onDone = null }) {
    stopStoryTimePlayback();
    const token = storyRunToken;
    if (!soundEnabled) {
      if (onDone) onDone();
      return;
    }
    speakText(text, langCode, () => {
      if (token !== storyRunToken) return;
      if (reactionClip && reactionClip.audio_url) {
        if (onReactionStart) onReactionStart(reactionClip);
        playReactionClip(reactionClip.audio_url, soundEnabled, () => {
          if (token === storyRunToken && onDone) onDone();
        });
      } else if (onDone) {
        onDone();
      }
    });
  }

  function stopStoryTimePlayback() {
    storyRunToken += 1;
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl.src = "";
      activeAudioEl = null;
    }
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  /**
   * Play Story Time rhymes/stories line-by-line.
   * Uses a Telugu expressive storyteller voice + interleaved comedy clips when
   * item.language === "te", or a warm female voice for English stories/rhymes.
   */
  function playStoryTimeLines({
    item,
    reactionClips = [],
    startIdx = 0,
    soundEnabled = true,
    onLineChange,
    onReactionPlay,
    onDone,
    onModeInfo,
  }) {
    stopStoryTimePlayback();
    const token = storyRunToken;
    const lines = item.lines || [];
    if (!lines.length) {
      if (onDone) onDone();
      return;
    }

    const clipMap = Object.fromEntries((reactionClips || []).map((c) => [c.id, c]));

    if (item.recorded_audio_url && soundEnabled) {
      const audio = new Audio(item.recorded_audio_url);
      activeAudioEl = audio;
      const startSec = lines[startIdx]?.start ?? 0;
      audio.currentTime = startSec;
      if (onModeInfo) onModeInfo("Playing warm studio recording");
      audio.addEventListener("timeupdate", () => {
        if (token !== storyRunToken) return;
        const tNow = audio.currentTime;
        const activeIdx = lines.findIndex((ln, i) => tNow >= ln.start && (tNow < ln.end || i === lines.length - 1));
        if (activeIdx >= 0 && onLineChange) onLineChange(activeIdx);
      });
      audio.addEventListener("ended", () => {
        if (token === storyRunToken && onDone) onDone();
      });
      audio.play().catch(() => {
        runSpeechLineSequence(item, lines, clipMap, startIdx, soundEnabled, token, onLineChange, onReactionPlay, onDone, onModeInfo);
      });
      return;
    }

    runSpeechLineSequence(item, lines, clipMap, startIdx, soundEnabled, token, onLineChange, onReactionPlay, onDone, onModeInfo);
  }

  function runSpeechLineSequence(item, lines, clipMap, idx, soundEnabled, token, onLineChange, onReactionPlay, onDone, onModeInfo) {
    if (token !== storyRunToken) return;
    if (idx >= lines.length) {
      if (onDone) onDone();
      return;
    }
    if (onLineChange) onLineChange(idx);
    const line = lines[idx];
    const approxMs = Math.max(1800, ((line.end || 3) - (line.start || 0)) * 1000);
    const isTelugu = item.language === "te";
    const reactionClip = line.reaction_after ? clipMap[line.reaction_after] : null;

    const proceedNext = () => {
      if (token !== storyRunToken) return;
      if (reactionClip && soundEnabled) {
        if (onReactionPlay) onReactionPlay(reactionClip);
        if (onModeInfo) onModeInfo(`🎭 Comedy Break: ${reactionClip.label}`);
        playReactionClip(reactionClip.audio_url, soundEnabled, () => {
          if (token !== storyRunToken) return;
          if (onReactionPlay) onReactionPlay(null);
          activeTimer = setTimeout(() => {
            runSpeechLineSequence(item, lines, clipMap, idx + 1, soundEnabled, token, onLineChange, onReactionPlay, onDone, onModeInfo);
          }, 260);
        });
      } else {
        activeTimer = setTimeout(() => {
          runSpeechLineSequence(item, lines, clipMap, idx + 1, soundEnabled, token, onLineChange, onReactionPlay, onDone, onModeInfo);
        }, 260);
      }
    };

    if (soundEnabled && "speechSynthesis" in window) {
      const chosenVoice = isTelugu ? pickTeluguStorytellerVoice() : pickWarmFemaleVoice("en-US");
      // If Telugu is requested but no Telugu TTS voice is installed on this browser/OS,
      // pace the visual line highlight naturally and play all comedy MP3 clips in between!
      if (isTelugu && !chosenVoice) {
        if (onModeInfo) onModeInfo("🎭 Telugu Read-Along + Comedy Audio Clips");
        activeTimer = setTimeout(proceedNext, approxMs);
        return;
      }

      if (onModeInfo) {
        onModeInfo(isTelugu ? "🎭 Telugu Storyteller + Comedy Clips Active" : "🎙️ Warm female storyteller voice active");
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = isTelugu ? "te-IN" : "en-US";
      if (chosenVoice) utter.voice = chosenVoice;
      utter.rate = isTelugu ? 0.94 : 0.89;
      utter.pitch = isTelugu ? 1.02 : 1.08;
      const startedAt = Date.now();
      let advanced = false;
      const advance = () => {
        if (advanced || token !== storyRunToken) return;
        advanced = true;
        const elapsed = Date.now() - startedAt;
        // Guard against instant empty-speech callbacks so lines never flash past unreadably.
        const minHold = elapsed < 450 ? Math.max(0, approxMs - elapsed) : 0;
        activeTimer = setTimeout(proceedNext, minHold);
      };
      utter.onend = advance;
      utter.onerror = advance;
      window.speechSynthesis.speak(utter);
    } else {
      if (onModeInfo) onModeInfo(soundEnabled ? "Visual follow-along highlight" : "Muted — visual line highlight");
      activeTimer = setTimeout(proceedNext, approxMs);
    }
  }

  const PIANO_NOTES = [
    { label: "Do", freq: 261.63 },
    { label: "Re", freq: 293.66 },
    { label: "Mi", freq: 329.63 },
    { label: "Fa", freq: 349.23 },
    { label: "Sol", freq: 392.0 },
    { label: "La", freq: 440.0 },
    { label: "Ti", freq: 493.88 },
    { label: "Do+", freq: 523.25 },
  ];

  const MELODIOUS_SONGS = [
    {
      id: "twinkle",
      title: "Twinkle, Twinkle, Little Star",
      notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0],
      stepMs: 420,
    },
    {
      id: "lamb",
      title: "Mary Had a Little Lamb",
      notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4],
      stepMs: 390,
    },
    {
      id: "wheels",
      title: "The Wheels on the Bus",
      notes: [0, 3, 3, 3, 3, 5, 7, 5, 3, 4, 4, 4, 2, 0],
      stepMs: 370,
    },
    {
      id: "row",
      title: "Row, Row, Row Your Boat",
      notes: [0, 0, 0, 1, 2, 2, 1, 2, 3, 4, 7, 7, 7, 4, 4, 4, 2, 2, 2, 0, 0, 0],
      stepMs: 340,
    },
  ];

  let songRunToken = 0;
  let songTimer = null;

  function playNote(noteIndex, soundEnabled = true) {
    if (!soundEnabled) return;
    const note = PIANO_NOTES[noteIndex];
    if (!note) return;
    try {
      playTone(note.freq, 0.34, 0, "triangle", 0.09);
      playTone(note.freq * 2, 0.2, 0, "sine", 0.03);
    } catch (_) {}
  }

  function stopSongPlayback() {
    songRunToken += 1;
    if (songTimer) {
      clearTimeout(songTimer);
      songTimer = null;
    }
  }

  function playMelodiousSong({ songId, soundEnabled = true, onNoteLit, onDone }) {
    stopSongPlayback();
    const song = MELODIOUS_SONGS.find((s) => s.id === songId) || MELODIOUS_SONGS[0];
    const token = songRunToken;
    let i = 0;
    const step = () => {
      if (token !== songRunToken) return;
      if (i >= song.notes.length) {
        if (onNoteLit) onNoteLit(-1);
        if (onDone) onDone(song);
        return;
      }
      const noteIdx = song.notes[i];
      if (onNoteLit) onNoteLit(noteIdx);
      playNote(noteIdx, soundEnabled);
      i += 1;
      songTimer = setTimeout(step, song.stepMs);
    };
    step();
    return song;
  }

  function playTalkingTom({ clipUrl = "", text = "", soundEnabled = true, onStart, onEnd }) {
    if (onStart) onStart();
    if (clipUrl) {
      if (!soundEnabled) {
        setTimeout(() => { if (onEnd) onEnd(); }, 900);
        return;
      }
      playReactionClip(clipUrl, soundEnabled, () => {
        if (onEnd) onEnd();
      });
      return;
    }
    if (soundEnabled && "speechSynthesis" in window && text) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.pitch = 1.48;
      utter.rate = 1.03;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        if (onEnd) onEnd();
      };
      utter.onend = finish;
      utter.onerror = finish;
      window.speechSynthesis.speak(utter);
      return;
    }
    setTimeout(() => { if (onEnd) onEnd(); }, 1000);
  }

  function stopSpeaking() {
    stopStoryTimePlayback();
    stopSongPlayback();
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
    PIANO_NOTES,
    MELODIOUS_SONGS,
    playSound,
    playNote,
    playMelodiousSong,
    stopSongPlayback,
    playTalkingTom,
    playReactionClip,
    speakText,
    speakStoryPageWithReaction,
    stopSpeaking,
    playStoryTimeLines,
    stopStoryTimePlayback,
    t,
    randomEncourage,
  };
})();
