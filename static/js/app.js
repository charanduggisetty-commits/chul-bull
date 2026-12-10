/* ==========================================================================
   CHUL BULL — Interactive Storybook Application Logic
   ========================================================================== */

(() => {
  const Art = window.ChulBullArt;
  const Support = window.ChulBullSupport;

  const AGE_META = {
    explorers: { label: "Little Explorers", ages: "Ages 5–6", badge: "🌱 Ages 5–6" },
    learners: { label: "Curious Learners", ages: "Ages 7–8", badge: "🦊 Ages 7–8" },
    champions: { label: "Young Champions", ages: "Ages 9–10", badge: "🦉 Ages 9–10" },
  };

  const MODULE_META = {
    gk: {
      title: "General Knowledge Corner",
      kicker: "World Wonders & Curious Facts",
      subtitle: "Explore planets, oceans, music, inventions, and timeless facts with Hootie the Owl.",
      tone: "sky-tone",
      icon: "owl",
    },
    maths: {
      title: "Maths Fun Meadow",
      kicker: "Playful Numbers & Patterns",
      subtitle: "Count woodland acorns, solve story problems, and build number confidence step by step.",
      tone: "gold-tone",
      icon: "abacus",
    },
    science: {
      title: "Science Discovery Lab",
      kicker: "Experiments & Everyday Magic",
      subtitle: "Discover how plants drink, why rainbows shine, and what forces shape our world.",
      tone: "rose-tone",
      icon: "flask",
    },
    nature: {
      title: "Nature Exploration Walk",
      kicker: "Forests, Creatures & Seasons",
      subtitle: "Meet busy honeybees, silent owls, and mighty oak trees growing from tiny acorns.",
      tone: "sage-tone",
      icon: "leaf",
    },
  };

  const state = {
    page: document.body.dataset.initialPage || "home",
    storySlug: document.body.dataset.storySlug || "",
    profile: {
      nickname: "Little Explorer",
      age_level: "explorers",
      language: "en",
      theme_mode: "day",
      sound_enabled: true,
      calm_motion: false,
      large_text: false,
      stars: 15,
      streak_days: 1,
      last_daily_date: "",
    },
    stories: [],
    storytime: [],
    reactionClips: [],
    questions: [],
    dailyChallenges: {},
    progress: {
      badges: [],
      recent_logs: [],
      completed_keys: [],
      module_stats: {},
      daily_completed: false,
    },
    // View-local state
    activeStory: null,
    storyPageIdx: 0,
    storyQuizStep: 0,
    storyQuizDone: false,
    storyWorldTeluguMode: false,
    showAllAgesStories: false,
    storytimeFilter: "all",
    activeStoryTimeSlug: "",
    storytimeActiveLine: -1,
    storytimeActiveReaction: null,
    storytimePlaying: false,
    storytimeModeInfo: "Tap Play to listen with warm female voice",
    tomTalking: false,
    tomMood: "happy",
    tomBubble: "Meow! What is your favourite animal, or want to try a fun riddle?",
    tomFollowups: [
      "My favourite animal is a Bear! 🐻",
      "Ask me a fun riddle! 🧩",
      "Don't mess with the fire! 🔥",
      "What is 8 + 7?",
      "Why does rain fall?",
    ],
    tomHistory: [
      {
        sender: "tom",
        text: "Meow and hello, little explorer! I'm Talking Tom, your friendly CHUL BULL buddy!",
        question: "What is your favourite animal, or want to solve a fun puzzle together?",
      },
    ],
    songActiveId: "",
    songNoteLit: -1,
    toyRallyIdx: 0,
    toyRallyFeedback: "",
    moduleBrowseLevel: null,
    quizIndices: { gk: 0, maths: 0, science: 0, nature: 0 },
    acornCountA: 3,
    acornCountB: 2,
    memory: {
      cards: [],
      flipped: [],
      matchedCount: 0,
      moves: 0,
      locked: false,
      completed: false,
    },
    adminAuth: {
      checked: false,
      authenticated: false,
      csrfToken: "",
      passwordConfigured: true,
      isProduction: false,
      errorMsg: "",
    },
  };

  const $view = document.getElementById("app-view");

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function cornersHtml() {
    const svg = Art.cornerFlourish();
    return `
      <span class="corner-ornament tl">${svg}</span>
      <span class="corner-ornament tr">${svg}</span>
      <span class="corner-ornament bl">${svg}</span>
      <span class="corner-ornament br">${svg}</span>`;
  }

  function dividerHtml() {
    return `<div class="botanical-divider" aria-hidden="true">${Art.dividerLeaf()}</div>`;
  }

  function tomChatLogHtml() {
    return state.tomHistory
      .slice(-6)
      .map((item) => {
        if (item.sender === "kid") {
          return `<div class="tom-msg kid">🧒 <strong>You:</strong> ${esc(item.text)}</div>`;
        }
        return `
          <div class="tom-msg tom">
            🐱 <strong>Tom:</strong> ${esc(item.text)}
            ${item.question ? `<span class="tom-ask-badge">💬 Tom asks you: ${esc(item.question)}</span>` : ""}
          </div>`;
      })
      .join("");
  }

  function tomFollowupsHtml(prefix, compact = false) {
    const items = (state.tomFollowups || []).slice(0, compact ? 3 : 4);
    return items
      .map(
        (q) => `
      <button type="button" class="btn-storybook small sky ${prefix}-quick-q" data-question="${esc(q)}">
        💬 ${esc(q)}
      </button>`
      )
      .join("");
  }

  function talkingTomCardHtml(prefix = "tom", compact = false) {
    const inner = `
        ${compact ? "" : `${cornersHtml()}<span class="section-kicker">Two-Way Interactive Friend</span><h2 style="font-size:1.5rem; text-align:center;">🐱 Talk &amp; Chat With Talking Tom</h2>`}
        <div class="talking-tom-stage" style="margin-top:${compact ? "0.25rem" : "0.75rem"};">
          <button type="button" class="talking-tom-avatar ${state.tomTalking ? "is-talking" : ""}" id="${prefix}-avatar" style="${compact ? "width:104px; height:104px;" : ""}" aria-label="Tap Talking Tom">
            ${Art.talkingTomSvg(state.tomMood || "happy", state.tomTalking)}
          </button>
          <div class="tom-chat-log" id="${prefix}-log" aria-live="polite">
            ${tomChatLogHtml()}
          </div>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.4rem;" id="${prefix}-followups">
            ${tomFollowupsHtml(prefix, compact)}
          </div>
          <form id="${prefix}-form" style="display:flex; flex-wrap:wrap; gap:0.5rem; width:100%; margin-top:0.25rem;">
            <input id="${prefix}-input" class="storybook-input" style="flex:1; min-width:150px;" maxlength="160" placeholder="Reply to Tom or ask anything..." aria-label="Reply to Talking Tom or ask a question" />
            <button type="submit" class="btn-storybook small primary">🐾 Send</button>
            <button type="button" class="btn-storybook small lavender" id="${prefix}-mic">🎤 Voice</button>
          </form>
          ${
            state.reactionClips.length
              ? `<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.45rem; width:100%; padding-top:0.45rem; border-top:1.5px dashed var(--gold);">
                  <span style="width:100%; font-size:0.84rem; font-weight:800; color:var(--ink-muted);">🎭 Tap a Funny Dialogue Clip:</span>
                  ${state.reactionClips
                    .map(
                      (clip) => `
                    <button type="button" class="btn-storybook small ${prefix}-clip-btn" data-audio-url="${esc(clip.audio_url)}" data-label="${esc(clip.label)}">
                      ${esc(clip.label)}
                    </button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>`;

    if (compact) return inner;
    return `
      <article class="storybook-card gold-tone corner-ornaments" aria-label="Talk and Chat With Talking Tom">
        ${inner}
      </article>`;
  }

  function wireTalkingTomWidget(prefix = "tom", compact = false) {
    const avatar = document.getElementById(`${prefix}-avatar`);
    const logEl = document.getElementById(`${prefix}-log`);
    const followupsEl = document.getElementById(`${prefix}-followups`);
    const input = document.getElementById(`${prefix}-input`);

    const syncChatUi = () => {
      if (logEl) {
        logEl.innerHTML = tomChatLogHtml();
        logEl.scrollTop = logEl.scrollHeight;
      }
      if (followupsEl) {
        followupsEl.innerHTML = tomFollowupsHtml(prefix, compact);
        followupsEl.querySelectorAll(`.${prefix}-quick-q`).forEach((btn) => {
          btn.addEventListener("click", () => {
            if (input) input.value = "";
            askTom(btn.dataset.question);
          });
        });
      }
    };

    const setTomVisual = (talking, mood = "happy", bubbleText = null) => {
      state.tomTalking = talking;
      state.tomMood = mood;
      if (bubbleText !== null) state.tomBubble = bubbleText;
      if (avatar) {
        avatar.classList.toggle("is-talking", talking);
        avatar.innerHTML = Art.talkingTomSvg(mood, talking);
      }
    };

    const askTom = async (questionText) => {
      const q = (questionText || "").trim();
      if (!q) return;
      state.tomHistory.push({ sender: "kid", text: q });
      syncChatUi();
      setTomVisual(true, "curious", "Thinking... 🐾");
      try {
        const res = await api("/api/tom/ask", {
          method: "POST",
          body: JSON.stringify({ question: q, language: state.profile.language }),
        });
        state.tomHistory.push({
          sender: "tom",
          text: res.answer_text || res.reply,
          question: res.tom_question || "",
        });
        if (Array.isArray(res.followups) && res.followups.length) {
          state.tomFollowups = res.followups;
        }
        syncChatUi();
        if (input) input.value = "";
        setTomVisual(true, res.mood || "happy", res.reply);
        const clip = res.clip_id
          ? state.reactionClips.find((c) => c.id === res.clip_id)
          : null;
        Support.playTalkingTom({
          text: res.reply,
          soundEnabled: state.profile.sound_enabled,
          onEnd: () => {
            if (clip && state.profile.sound_enabled) {
              Support.playTalkingTom({
                clipUrl: clip.audio_url,
                soundEnabled: state.profile.sound_enabled,
                onEnd: () => setTomVisual(false, res.mood || "happy"),
              });
            } else {
              setTomVisual(false, res.mood || "happy");
            }
          },
        });
      } catch (err) {
        state.tomHistory.push({ sender: "tom", text: err.message, question: "Try another friendly question!" });
        syncChatUi();
        setTomVisual(false, "curious", err.message);
      }
    };

    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    followupsEl?.querySelectorAll(`.${prefix}-quick-q`).forEach((btn) => {
      btn.addEventListener("click", () => {
        if (input) input.value = "";
        askTom(btn.dataset.question);
      });
    });

    avatar?.addEventListener("click", () => {
      if (!state.reactionClips.length) {
        askTom("Hello Talking Tom!");
        return;
      }
      const pick = state.reactionClips[Math.floor(Math.random() * state.reactionClips.length)];
      state.tomHistory.push({
        sender: "tom",
        text: `${pick.label} (${pick.caption})`,
        question: "Hehe! Wanna hear another comedy dialogue or solve a puzzle?",
      });
      syncChatUi();
      setTomVisual(true, "laugh", pick.label);
      Support.playTalkingTom({
        clipUrl: pick.audio_url,
        soundEnabled: state.profile.sound_enabled,
        onEnd: () => setTomVisual(false, "happy"),
      });
    });

    document.getElementById(`${prefix}-form`)?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (input) askTom(input.value);
    });

    document.getElementById(`${prefix}-mic`)?.addEventListener("click", () => {
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Rec) {
        state.tomHistory.push({
          sender: "tom",
          text: "Voice mic is not available in this browser—type your reply or tap a quick button!",
          question: "",
        });
        syncChatUi();
        setTomVisual(false, "curious");
        return;
      }
      try {
        const rec = new Rec();
        rec.lang = state.profile.language === "te" ? "te-IN" : "en-US";
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        setTomVisual(true, "curious", "Listening... speak your question! 🎤");
        rec.onresult = (ev) => {
          const spoken = ev.results?.[0]?.[0]?.transcript || "";
          if (input) input.value = spoken;
          askTom(spoken);
        };
        rec.onerror = () => {
          setTomVisual(false, "curious", "Didn't catch that—try typing your answer or tapping a chip!");
        };
        rec.start();
      } catch (_) {
        setTomVisual(false, "curious", "Could not start voice mic—type your answer above!");
      }
    });

    document.querySelectorAll(`.${prefix}-clip-btn`).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tomHistory.push({
          sender: "tom",
          text: `Playing dialogue: ${btn.dataset.label}`,
          question: "That was hilarious! Which question shall we explore next?",
        });
        syncChatUi();
        setTomVisual(true, "laugh", btn.dataset.label);
        Support.playTalkingTom({
          clipUrl: btn.dataset.audioUrl,
          soundEnabled: state.profile.sound_enabled,
          onEnd: () => setTomVisual(false, "happy"),
        });
      });
    });
  }

  function headingHtml(kicker, title, subtitle = "") {
    return `
      <div class="section-heading-wrap">
        <span class="section-kicker">${esc(kicker)}</span>
        <h2 class="section-heading">${esc(title)}</h2>
        ${subtitle ? `<p class="section-subtitle">${esc(subtitle)}</p>` : ""}
        <div class="heading-underline">${Art.headingUnderline()}</div>
      </div>`;
  }

  function showToast(title, msg, iconName = "star") {
    const toast = document.getElementById("star-toast");
    document.getElementById("star-toast-title").textContent = title;
    document.getElementById("star-toast-msg").textContent = msg;
    document.getElementById("star-toast-icon").innerHTML = Art.iconBadge(iconName);
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add("hidden"), 4200);
  }

  async function api(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (state.adminAuth.csrfToken && (path.startsWith("/api/admin") || path === "/api/progress/reset")) {
      headers["X-CSRF-Token"] = state.adminAuth.csrfToken;
    }
    const res = await fetch(path, {
      credentials: "same-origin",
      ...options,
      headers,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function syncLocalCache() {
    try {
      localStorage.setItem("chulbull_prefs", JSON.stringify(state.profile));
    } catch (_) {}
  }

  async function savePreferences(patch) {
    Object.assign(state.profile, patch);
    applyShellPreferences();
    syncLocalCache();
    try {
      const data = await api("/api/preferences", {
        method: "POST",
        body: JSON.stringify(patch),
      });
      state.profile = data.profile;
      applyShellPreferences();
    } catch (_) {
      // Keep responsive client state if offline.
    }
  }

  async function recordReward(payload) {
    try {
      const summary = await api("/api/progress/complete", {
        method: "POST",
        body: JSON.stringify({
          ...payload,
          age_level: payload.age_level || state.profile.age_level,
        }),
      });
      state.progress = summary;
      state.profile = summary.profile;
      applyShellPreferences();
      if (summary.newly_unlocked && summary.newly_unlocked.length > 0) {
        const badge = summary.newly_unlocked[0];
        Support.playSound("badge", state.profile.sound_enabled);
        showToast(
          `New Badge: ${badge.title}!`,
          summary.stars_just_earned > 0 ? `+${summary.stars_just_earned} Golden Stars` : "Badge unlocked!",
          badge.icon
        );
      } else if (summary.stars_just_earned > 0) {
        Support.playSound("star", state.profile.sound_enabled);
        showToast(`+${summary.stars_just_earned} Golden Stars!`, "Pip added stars to your jar!", "star");
      } else {
        Support.playSound("star", state.profile.sound_enabled);
      }
      return summary;
    } catch (_) {
      Support.playSound("star", state.profile.sound_enabled);
      return null;
    }
  }

  function applyShellPreferences() {
    const { language, age_level, theme_mode, sound_enabled, calm_motion, large_text, stars } = state.profile;
    const isNight = theme_mode === "night";

    document.body.classList.toggle("night-mode", isNight);
    document.body.classList.toggle("day-mode", !isNight);
    document.body.classList.toggle("large-text", Boolean(large_text));
    document.body.classList.toggle("calm-motion", Boolean(calm_motion));

    document.getElementById("header-star-count").textContent = String(stars ?? 0);
    document.getElementById("lang-selector").value = language || "en";
    document.getElementById("brand-tagline").textContent = Support.t(language, "tagline");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = Support.t(language, key);
    });

    document.querySelectorAll(".age-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.ageLevel === age_level);
    });

    const themeBtn = document.getElementById("btn-theme-toggle");
    themeBtn.setAttribute("aria-pressed", isNight ? "true" : "false");
    document.getElementById("theme-icon").textContent = isNight ? "🌙" : "☀️";
    document.getElementById("theme-label").textContent = Support.t(language, isNight ? "night_sky" : "day_sky");

    const soundBtn = document.getElementById("btn-sound-toggle");
    soundBtn.setAttribute("aria-pressed", sound_enabled ? "true" : "false");
    document.getElementById("sound-icon").textContent = sound_enabled ? "🔔" : "🔕";
    document.getElementById("sound-label").textContent = Support.t(language, sound_enabled ? "sound_on" : "sound_muted");

    document.getElementById("btn-text-toggle").setAttribute("aria-pressed", large_text ? "true" : "false");
    document.getElementById("btn-motion-toggle").setAttribute("aria-pressed", calm_motion ? "true" : "false");

    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.route === state.page);
    });
  }

  function navigate(route, push = true, storySlug = "") {
    Support.stopSpeaking();
    state.storytimePlaying = false;
    state.storytimeActiveLine = -1;
    state.page = route;
    state.storySlug = storySlug;
    if (route === "stories" && !storySlug) {
      state.activeStory = null;
    }
    if (push) {
      const url = route === "home" ? "/" : storySlug ? `/stories/${storySlug}` : `/${route}`;
      window.history.pushState({ route, storySlug }, "", url);
    }
    document.getElementById("main-nav").classList.remove("open");
    document.getElementById("nav-toggle").setAttribute("aria-expanded", "false");
    applyShellPreferences();
    renderCurrentPage();
    window.scrollTo({ top: 0, behavior: state.profile.calm_motion ? "auto" : "smooth" });
  }

  function bookCardHtml(story) {
    const ageInfo = AGE_META[story.age_level] || AGE_META.explorers;
    const isRead = (state.progress.completed_keys || []).includes(story.slug);
    return `
      <article class="book-cover-card theme-${esc(story.cover_theme)}">
        <div>
          <span class="book-ribbon">${esc(ageInfo.badge)} • ${story.reading_minutes} min ${isRead ? "• ✓ Read" : ""}</span>
          <div class="book-medallion">${Art.iconBadge(story.cover_icon)}</div>
          <h3 style="text-align:center; font-size:1.25rem;">${esc(story.title)}</h3>
          <p style="text-align:center; font-size:0.94rem; color:var(--ink-muted);">${esc(story.subtitle)}</p>
        </div>
        <div style="text-align:center; margin-top:0.75rem;">
          <button type="button" class="btn-storybook primary small open-story-btn" data-story-id="${story.id}">
            📖 Open Storybook
          </button>
        </div>
      </article>`;
  }

  /* ========================================================================
     1. HOME PAGE
     ======================================================================== */
  function renderHome() {
    const lang = state.profile.language;
    const level = state.profile.age_level;
    const isNight = state.profile.theme_mode === "night";
    const ageInfo = AGE_META[level] || AGE_META.explorers;
    const daily = state.dailyChallenges[level] || state.dailyChallenges.explorers;

    const levelStories = state.stories.filter((s) => s.age_level === level);
    const featuredStories = (levelStories.length >= 2 ? levelStories : state.stories).slice(0, 3);

    const previewCards = ["gk", "maths", "science", "nature"]
      .map((mod) => {
        const meta = MODULE_META[mod];
        const sample = state.questions.find((q) => q.module === mod && q.age_level === level) ||
          state.questions.find((q) => q.module === mod);
        return `
          <article class="storybook-card ${meta.tone} corner-ornaments" style="display:flex; flex-direction:column; justify-content:space-between;">
            ${cornersHtml()}
            <div>
              <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                <div class="mascot-avatar-sm">${Art.iconBadge(meta.icon)}</div>
                <div>
                  <span style="font-size:0.78rem; font-weight:800; color:var(--gold); text-transform:uppercase;">${esc(meta.kicker)}</span>
                  <h3 style="font-size:1.25rem; margin:0;">${esc(meta.title)}</h3>
                </div>
              </div>
              <p style="font-size:0.96rem; color:var(--ink-muted);">${esc(meta.subtitle)}</p>
              ${
                sample
                  ? `<div style="background:var(--paper); border:1.5px dashed var(--gold); border-radius:12px; padding:0.75rem; font-size:0.92rem; margin-bottom:1rem;">
                      <strong>Peek Inside:</strong> ${esc(sample.prompt)}
                    </div>`
                  : ""
              }
            </div>
            <div>
              <a href="/${mod}" class="btn-storybook small" data-route="${mod}">Explore ${esc(meta.title.split(" ")[0])} →</a>
            </div>
          </article>`;
      })
      .join("");

    const earnedBadges = (state.progress.badges || []).filter((b) => b.earned);
    const pipGreet = Support.t(lang, isNight ? "pip_greet_night" : "pip_greet_day");

    $view.innerHTML = `
      <!-- Welcome Hero Section -->
      <section class="storybook-card paper-tone corner-ornaments" aria-label="Welcome to CHUL BULL">
        ${cornersHtml()}
        <div class="welcome-grid">
          <div>
            <span class="welcome-badge">✨ ${esc(Support.t(lang, "welcome_kicker"))} • ${esc(ageInfo.badge)}</span>
            <h1 class="welcome-title">${esc(Support.t(lang, "welcome_title"))}</h1>
            <p style="font-size:1.08rem; color:var(--ink-muted);">
              Hello, <strong>${esc(state.profile.nickname)}</strong>! ${esc(Support.t(lang, "welcome_body"))}
            </p>
            <div class="mascot-bubble" style="margin:0.85rem 0;">
              <div class="mascot-avatar-sm mascot-animated">${Art.mascotFace("happy")}</div>
              <div>
                <strong>Pip says:</strong>
                <span style="font-size:0.96rem;">"${esc(pipGreet)}"</span>
              </div>
            </div>
            <div class="welcome-actions">
              <button type="button" id="hero-tom-btn" class="btn-storybook gold">🐱 Talk to Tom</button>
              <a href="/storytime" class="btn-storybook lavender" data-route="storytime">🎙️ ${esc(Support.t(lang, "btn_storytime"))}</a>
              <a href="/stories" class="btn-storybook primary" data-route="stories">📖 ${esc(Support.t(lang, "btn_read_story"))}</a>
              <a href="#daily-challenge-card" class="btn-storybook gold">🌟 ${esc(Support.t(lang, "btn_daily_quest"))}</a>
              <a href="/games" class="btn-storybook sky" data-route="games">🎲 ${esc(Support.t(lang, "btn_games"))}</a>
              <a href="/review" class="btn-storybook rose" data-route="review">🗺️ Review All Pages</a>
            </div>
          </div>
          <div class="picture-frame">
            ${Art.welcomeScene()}
          </div>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Interactive Talking Tom Cat Buddy on Home -->
      <section id="home-tom-section" aria-label="Talk to Talking Tom">
        ${talkingTomCardHtml("home-tom")}
      </section>

      ${dividerHtml()}

      <!-- Story Time Spotlight Card -->
      <section class="storybook-card lavender-tone corner-ornaments" aria-label="Story Time Area">
        ${cornersHtml()}
        <div class="welcome-grid" style="grid-template-columns: 1.25fr 0.75fr;">
          <div>
            <span class="section-kicker">${esc(Support.t(lang, "home_storytime_kicker"))}</span>
            <h2 style="font-size:1.75rem;">${esc(Support.t(lang, "home_storytime_title"))}</h2>
            <p>Listen to original woodland rhymes and cosy short stories read in a warm female voice, with every single line softly highlighted as you follow along.</p>
            <a href="/storytime" class="btn-storybook primary" data-route="storytime">🎵 Open Story Time</a>
          </div>
          <div style="display:flex; justify-content:center; gap:0.85rem; flex-wrap:wrap;">
            <div class="storybook-card paper-tone" style="padding:1rem 1.2rem; text-align:center; min-width:135px;">
              ${Art.iconBadge("music")}
              <strong style="display:block; margin-top:0.3rem;">Original Rhymes</strong>
            </div>
            <div class="storybook-card paper-tone" style="padding:1rem 1.2rem; text-align:center; min-width:135px;">
              ${Art.iconBadge("book")}
              <strong style="display:block; margin-top:0.3rem;">Line Highlight</strong>
            </div>
          </div>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Daily Learning Challenge & Daily Rewards -->
      <section class="grid-2" id="daily-challenge-card" aria-label="Daily Challenge and Rewards">
        <div class="storybook-card gold-tone corner-ornaments">
          ${cornersHtml()}
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <span class="section-kicker">${esc(Support.t(lang, "daily_kicker"))} • ${esc(ageInfo.label)}</span>
            ${state.progress.daily_completed ? `<span class="book-ribbon" style="margin:0;">✓ Completed Today</span>` : ""}
          </div>
          <h2 style="font-size:1.5rem; margin-top:0.35rem;">${esc(daily.title)}</h2>
          <p style="font-weight:700; font-size:1.06rem;">${esc(daily.question)}</p>
          <div id="daily-options" style="display:grid; gap:0.65rem; margin:0.9rem 0;">
            ${daily.options
              .map(
                (opt, idx) => `
              <button type="button" class="quiz-option-btn daily-opt-btn" data-idx="${idx}">
                <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
          <div id="daily-feedback"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-top:0.75rem;">
            <span style="font-weight:800; color:var(--brown);">Reward: ⭐ ${daily.reward_stars} Golden Stars</span>
            <button type="button" class="btn-storybook small" id="btn-read-daily">🔊 Read Aloud</button>
          </div>
        </div>

        <div class="storybook-card paper-tone dashed-inner corner-ornaments">
          ${cornersHtml()}
          <span class="section-kicker">Daily Rewards &amp; Woodland Jar</span>
          <h2 style="font-size:1.5rem; margin-top:0.25rem;">Your Adventure Treasures</h2>
          <div class="grid-2" style="margin:1rem 0;">
            <div style="background:var(--gold-soft); border:2px solid var(--gold); border-radius:16px; padding:1rem; text-align:center;">
              <div style="font-size:2rem;">⭐</div>
              <strong style="font-size:1.5rem; font-family:var(--font-display);">${state.profile.stars}</strong>
              <div style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">Golden Stars</div>
            </div>
            <div style="background:var(--sage-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem; text-align:center;">
              <div style="font-size:2rem;">🏅</div>
              <strong style="font-size:1.5rem; font-family:var(--font-display);">${earnedBadges.length} / ${(state.progress.badges || []).length || 9}</strong>
              <div style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">Badges • ${state.profile.streak_days}d Streak</div>
            </div>
          </div>
          <div class="mascot-bubble">
            <div class="mascot-avatar-sm">${Art.mascotFace("happy")}</div>
            <div>
              <strong>Pip says:</strong>
              <p style="margin:0; font-size:0.95rem;">"Every rhyme, story, and puzzle you explore lights up our woodland library!"</p>
            </div>
          </div>
          <div style="margin-top:1rem;">
            <a href="/dashboard" class="btn-storybook small" data-route="dashboard">📒 Open My Scrapbook</a>
          </div>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Featured Storybook Cards -->
      <section aria-label="Featured Storybooks">
        ${headingHtml(Support.t(lang, "home_featured_kicker"), Support.t(lang, "home_featured_title"), "Tap any book cover to step inside warm paper pages, illustrations, read-aloud narration, and moral cards.")}
        <div class="grid-3">
          ${featuredStories.map(bookCardHtml).join("")}
        </div>
        <div style="text-align:center; margin-top:1.35rem;">
          <a href="/stories" class="btn-storybook gold" data-route="stories">📚 Browse All Storybooks</a>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Four Learning Worlds: GK, Maths, Science, Nature -->
      <section aria-label="Learning Worlds">
        ${headingHtml(Support.t(lang, "home_realms_kicker"), Support.t(lang, "home_realms_title"), "Tailored automatically to your selected age path—and open to explore freely anytime.")}
        <div class="grid-2">
          ${previewCards}
        </div>
      </section>

      ${dividerHtml()}

      <!-- Brain Games Preview -->
      <section class="storybook-card sage-tone corner-ornaments" aria-label="Brain Games">
        ${cornersHtml()}
        <div class="welcome-grid">
          <div>
            <span class="section-kicker">Playful Thinking</span>
            <h2 style="font-size:1.75rem;">Entertainment &amp; Brain Game Zone</h2>
            <p>Talk with Talking Tom, play melodious nursery songs on the piano, match toy memory pairs, and solve cars &amp; bikes puzzles!</p>
            <a href="/games" class="btn-storybook primary" data-route="games">🧩 Enter Game Zone</a>
          </div>
          <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;">
            <div class="storybook-card paper-tone" style="padding:1rem 1.25rem; text-align:center; min-width:140px;">
              ${Art.iconBadge("car")}
              <strong style="display:block; margin-top:0.35rem;">Toy &amp; Bike Games</strong>
            </div>
            <div class="storybook-card paper-tone" style="padding:1rem 1.25rem; text-align:center; min-width:140px;">
              ${Art.iconBadge("music")}
              <strong style="display:block; margin-top:0.35rem;">Melodious Piano</strong>
            </div>
          </div>
        </div>
      </section>
    `;

    wireTalkingTomWidget("home-tom");
    document.getElementById("hero-tom-btn")?.addEventListener("click", () => {
      document.getElementById("home-tom-section")?.scrollIntoView({ behavior: state.profile.reduced_motion ? "auto" : "smooth" });
      document.getElementById("home-tom-input")?.focus();
    });

    document.querySelectorAll(".open-story-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const story = state.stories.find((s) => String(s.id) === btn.dataset.storyId);
        if (story) {
          state.activeStory = story;
          state.storyPageIdx = 0;
          state.storyQuizStep = 0;
          state.storyQuizDone = false;
          navigate("stories", true, story.slug);
        }
      });
    });

    document.getElementById("btn-read-daily")?.addEventListener("click", () => {
      Support.speakText(`${daily.title}. ${daily.question}`, state.profile.language);
    });

    document.querySelectorAll(".daily-opt-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.idx);
        const fb = document.getElementById("daily-feedback");
        document.querySelectorAll(".daily-opt-btn").forEach((b) => b.classList.remove("correct", "try-again"));
        if (idx === daily.correct_index) {
          btn.classList.add("correct");
          if (!state.progress.daily_completed) {
            await recordReward({
              activity_type: "daily_challenge",
              activity_key: `daily-${level}`,
              title: daily.title,
              module: "daily",
              stars_earned: daily.reward_stars,
            });
            fb.innerHTML = `<div class="feedback-banner success">🌟 Bravo! ${esc(daily.explanation)}</div>`;
          } else {
            Support.playSound("star", state.profile.sound_enabled);
            fb.innerHTML = `<div class="feedback-banner success">🌟 Spot on! ${esc(daily.explanation)} (Already earned today's daily stars!)</div>`;
          }
        } else {
          btn.classList.add("try-again");
          Support.playSound("encourage", state.profile.sound_enabled);
          fb.innerHTML = `<div class="feedback-banner encourage">💛 ${esc(Support.randomEncourage(state.profile.language))}</div>`;
        }
      });
    });
  }

  /* ========================================================================
     1B. STORY TIME AREA (Original Rhymes & Short Stories + Line Highlight)
     ======================================================================== */
  function renderStoryTime() {
    if (state.profile.language === "te" && state.storytimeFilter === "all" && !state.activeStoryTimeSlug) {
      state.storytimeFilter = "telugu_comedy";
    }
    const items = state.storytime.filter((item) =>
      state.storytimeFilter === "all" ? true : item.kind === state.storytimeFilter
    );
    const active =
      items.find((it) => it.slug === state.activeStoryTimeSlug) || items[0] || state.storytime[0];
    if (active) state.activeStoryTimeSlug = active.slug;

    const toneMap = { gold: "gold-tone", sky: "sky-tone", sage: "sage-tone", rose: "rose-tone" };
    const clipMap = Object.fromEntries((state.reactionClips || []).map((c) => [c.id, c]));

    $view.innerHTML = `
      ${headingHtml("Cozy Listen-Along Theatre", "Story Time Rhymes & Telugu Comedy Tales", "Listen in English (warm female voice) or enjoy Telugu Comedy Stories with real comedy voice clips between lines!")}

      <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap; margin-bottom:1.5rem;">
        <button type="button" class="btn-storybook small ${state.storytimeFilter === "all" ? "primary" : ""}" data-st-filter="all">All (${state.storytime.length})</button>
        <button type="button" class="btn-storybook small ${state.storytimeFilter === "telugu_comedy" ? "primary" : ""}" data-st-filter="telugu_comedy">🎭 తెలుగు హాస్య కథలు (Telugu Comedy)</button>
        <button type="button" class="btn-storybook small ${state.storytimeFilter === "rhyme" ? "primary" : ""}" data-st-filter="rhyme">🎵 Original Rhymes</button>
        <button type="button" class="btn-storybook small ${state.storytimeFilter === "story" ? "primary" : ""}" data-st-filter="story">📖 Short Stories</button>
      </div>

      <section class="grid-2" style="grid-template-columns: 0.85fr 1.15fr; align-items:start;">
        <div style="display:grid; gap:0.9rem;">
          ${items
            .map((item) => {
              const isSelected = active && item.slug === active.slug;
              const isDone = (state.progress.completed_keys || []).includes(`storytime-${item.slug}`);
              const kindBadge =
                item.kind === "telugu_comedy"
                  ? "🎭 తెలుగు హాస్య కథ"
                  : item.kind === "rhyme"
                  ? "🎵 Rhyme"
                  : "📖 Story";
              return `
              <button type="button" class="storybook-card ${toneMap[item.theme] || "paper-tone"} st-select-btn" data-slug="${esc(item.slug)}" style="text-align:left; cursor:pointer; width:100%; ${isSelected ? "box-shadow: 0 0 0 3px var(--gold), var(--shadow-card);" : ""}">
                <div style="display:flex; align-items:center; gap:0.85rem;">
                  <div class="mascot-avatar-sm">${Art.iconBadge(item.icon)}</div>
                  <div>
                    <span class="book-ribbon" style="margin:0 0 0.25rem;">${kindBadge} • ${esc(AGE_META[item.age_level].badge)} ${isDone ? "• ✓ Listened" : ""}</span>
                    <h3 style="font-size:1.15rem; margin:0;">${esc(item.title)}</h3>
                    <p style="font-size:0.88rem; color:var(--ink-muted); margin:0.15rem 0 0;">${esc(item.subtitle)}</p>
                  </div>
                </div>
              </button>`;
            })
            .join("")}
        </div>

        ${
          active
            ? `<article class="storybook-card paper-tone corner-ornaments" aria-label="Story Time Player">
                ${cornersHtml()}
                <div style="display:flex; align-items:center; gap:0.9rem; flex-wrap:wrap; justify-content:space-between;">
                  <div style="display:flex; align-items:center; gap:0.85rem;">
                    <div class="mascot-avatar-sm">${Art.iconBadge(active.icon)}</div>
                    <div>
                      <span class="book-ribbon" style="margin:0 0 0.25rem;">${
                        active.language === "te"
                          ? "🎭 Telugu Storyteller + Comedy Clips"
                          : active.recorded_audio_url
                          ? "🎙️ Recorded Female Voice"
                          : "🎙️ Warm Female Storyteller Voice"
                      }</span>
                      <h2 style="font-size:1.55rem; margin:0;">${esc(active.title)}</h2>
                    </div>
                  </div>
                </div>

                <div class="storytime-controls" style="margin-top:1rem;">
                  <button type="button" class="btn-storybook primary" id="btn-st-play">
                    ${state.storytimePlaying ? "🔄 Restart From Top" : "▶️ Play Story Time"}
                  </button>
                  <button type="button" class="btn-storybook rose small" id="btn-st-stop" ${state.storytimePlaying ? "" : "disabled"}>
                    ⏹ Stop
                  </button>
                  <span id="st-mode-info" style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">
                    ${esc(state.storytimeModeInfo)}
                  </span>
                </div>

                <div id="st-reaction-banner" class="${state.storytimeActiveReaction ? "feedback-banner success" : "hidden"}" style="margin-top:0.85rem;">
                  ${state.storytimeActiveReaction ? `🎭 Playing Comedy Clip: <strong>${esc(state.storytimeActiveReaction.label)}</strong>` : ""}
                </div>

                <div class="storytime-lines" id="st-lines-list">
                  ${active.lines
                    .map((ln, idx) => {
                      const clip = ln.reaction_after ? clipMap[ln.reaction_after] : null;
                      return `
                      <button type="button" class="storytime-line ${state.storytimeActiveLine === idx ? "is-active" : ""}" data-line-idx="${idx}">
                        <span>${esc(ln.text)}</span>
                        ${clip ? `<span class="book-ribbon" style="margin:0.35rem 0 0 0; display:inline-block;">🎭 ${esc(clip.label)}</span>` : ""}
                      </button>`;
                    })
                    .join("")}
                </div>

                ${
                  state.reactionClips.length
                    ? `<div class="storybook-card gold-tone" style="margin:1rem 0; padding:1rem 1.15rem;">
                        <div style="display:flex; align-items:center; gap:1rem; flex-wrap:wrap;">
                          <button type="button" class="talking-tom-avatar ${state.tomTalking || state.storytimeActiveReaction ? "is-talking" : ""}" id="st-talking-tom-btn" style="width:108px; height:108px; flex-shrink:0;" aria-label="Tap Talking Tom for a funny comedy clip">
                            ${Art.talkingTomSvg("laugh", Boolean(state.tomTalking || state.storytimeActiveReaction))}
                          </button>
                          <div style="flex:1; min-width:210px;">
                            <span class="book-ribbon" style="margin:0 0 0.3rem;">🐱 Talking Tom Comedy Buddy</span>
                            <p style="margin:0 0 0.6rem; font-weight:700;" id="st-tom-bubble">${esc(
                              state.storytimeActiveReaction ? state.storytimeActiveReaction.label : state.tomBubble
                            )}</p>
                            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
                              ${state.reactionClips
                                .map(
                                  (clip) => `
                                <button type="button" class="btn-storybook small st-clip-btn" data-audio-url="${esc(clip.audio_url)}" data-clip-label="${esc(clip.label)}">
                                  🔊 ${esc(clip.label)}
                                </button>`
                                )
                                .join("")}
                            </div>
                          </div>
                        </div>
                      </div>`
                    : ""
                }

                <div style="margin:0.85rem 0; padding:0.85rem 1rem; border:1.5px dashed var(--gold); border-radius:16px; background:var(--sky-soft);">
                  <strong style="display:block; margin-bottom:0.45rem;">🎹 Melodious Sing-Along Songs:</strong>
                  <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
                    ${Support.MELODIOUS_SONGS.map(
                      (song) => `
                      <button type="button" class="btn-storybook small ${state.songActiveId === song.id ? "primary" : ""} st-song-btn" data-song-id="${esc(song.id)}">
                        🎵 ${esc(song.title)}
                      </button>`
                    ).join("")}
                    <button type="button" class="btn-storybook small rose" id="st-song-stop">⏹ Stop Song</button>
                  </div>
                </div>

                <div class="mascot-bubble" id="st-mascot-note">
                  <div class="mascot-avatar-sm">${Art.mascotFace(state.storytimePlaying ? "happy" : "curious")}</div>
                  <div style="font-size:0.94rem;">
                    <strong>Pip says:</strong> "${state.storytimePlaying ? "Listen closely as each line lights up and funny clips chime in!" : "Tap Play or tap any line to begin listening!"}"
                  </div>
                </div>
              </article>`
            : ""
        }
      </section>
    `;

    document.querySelectorAll("[data-st-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Support.stopStoryTimePlayback();
        state.storytimePlaying = false;
        state.storytimeActiveLine = -1;
        state.storytimeActiveReaction = null;
        state.storytimeFilter = btn.dataset.stFilter;
        renderStoryTime();
      });
    });

    document.querySelectorAll(".st-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        Support.stopStoryTimePlayback();
        state.storytimePlaying = false;
        state.storytimeActiveLine = -1;
        state.storytimeActiveReaction = null;
        state.activeStoryTimeSlug = btn.dataset.slug;
        state.storytimeModeInfo = "Tap Play to listen";
        Support.playSound("page", state.profile.sound_enabled);
        renderStoryTime();
      });
    });

    document.getElementById("st-talking-tom-btn")?.addEventListener("click", () => {
      if (!state.reactionClips.length) return;
      const pick = state.reactionClips[Math.floor(Math.random() * state.reactionClips.length)];
      state.tomTalking = true;
      state.tomBubble = pick.label;
      renderStoryTime();
      Support.playTalkingTom({
        clipUrl: pick.audio_url,
        soundEnabled: state.profile.sound_enabled,
        onEnd: () => {
          state.tomTalking = false;
          if (state.page === "storytime") renderStoryTime();
        },
      });
    });

    document.querySelectorAll(".st-song-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.profile.sound_enabled) {
          showToast("Sound is Muted", "Tap 'Muted' at the top to hear melodious songs!", "music");
          return;
        }
        state.songActiveId = btn.dataset.songId;
        Support.playMelodiousSong({
          songId: btn.dataset.songId,
          soundEnabled: state.profile.sound_enabled,
          onDone: () => {
            state.songActiveId = "";
            if (state.page === "storytime") renderStoryTime();
          },
        });
        renderStoryTime();
      });
    });

    document.getElementById("st-song-stop")?.addEventListener("click", () => {
      Support.stopSongPlayback();
      state.songActiveId = "";
      renderStoryTime();
    });

    document.querySelectorAll(".st-clip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.profile.sound_enabled) {
          showToast("Sound is Muted", "Tap 'Muted' at the top to turn Sound On!", "owl");
          return;
        }
        const label = btn.dataset.clipLabel;
        state.tomTalking = true;
        state.tomBubble = label;
        const tomAvatar = document.getElementById("st-talking-tom-btn");
        if (tomAvatar) {
          tomAvatar.classList.add("is-talking");
          tomAvatar.innerHTML = Art.talkingTomSvg("laugh", true);
        }
        const tomTxt = document.getElementById("st-tom-bubble");
        if (tomTxt) tomTxt.textContent = label;
        const banner = document.getElementById("st-reaction-banner");
        if (banner) {
          banner.className = "feedback-banner success";
          banner.innerHTML = `🎭 Talking Tom Comedy Clip: <strong>${esc(label)}</strong>`;
        }
        Support.playTalkingTom({
          clipUrl: btn.dataset.audioUrl,
          soundEnabled: state.profile.sound_enabled,
          onEnd: () => {
            state.tomTalking = false;
            if (tomAvatar) {
              tomAvatar.classList.remove("is-talking");
              tomAvatar.innerHTML = Art.talkingTomSvg("laugh", false);
            }
            if (banner && !state.storytimePlaying) banner.className = "hidden";
          },
        });
      });
    });

    const startPlayback = (startIdx = 0) => {
      if (!active) return;
      state.storytimePlaying = true;
      state.storytimeActiveReaction = null;
      Support.playSound("storytime", state.profile.sound_enabled);
      Support.playStoryTimeLines({
        item: active,
        reactionClips: state.reactionClips,
        startIdx,
        soundEnabled: state.profile.sound_enabled,
        onModeInfo: (info) => {
          state.storytimeModeInfo = info;
          const el = document.getElementById("st-mode-info");
          if (el) el.textContent = info;
        },
        onReactionPlay: (clip) => {
          state.storytimeActiveReaction = clip;
          const banner = document.getElementById("st-reaction-banner");
          if (banner) {
            if (clip) {
              banner.className = "feedback-banner success";
              banner.innerHTML = `🎭 Comedy Break: <strong>${esc(clip.label)}</strong>`;
            } else {
              banner.className = "hidden";
            }
          }
        },
        onLineChange: (lineIdx) => {
          state.storytimeActiveLine = lineIdx;
          document.querySelectorAll(".storytime-line").forEach((el, i) => {
            el.classList.toggle("is-active", i === lineIdx);
            if (i === lineIdx && !state.profile.calm_motion) {
              el.scrollIntoView({ block: "nearest", behavior: "smooth" });
            }
          });
        },
        onDone: async () => {
          state.storytimePlaying = false;
          state.storytimeActiveLine = -1;
          state.storytimeActiveReaction = null;
          await recordReward({
            activity_type: "storytime",
            activity_key: `storytime-${active.slug}`,
            title: `Story Time: ${active.title}`,
            module: "storytime",
            age_level: active.age_level,
            stars_earned: 8,
          });
          if (state.page === "storytime") renderStoryTime();
        },
      });
      renderStoryTime();
    };

    document.getElementById("btn-st-play")?.addEventListener("click", () => startPlayback(0));
    document.getElementById("btn-st-stop")?.addEventListener("click", () => {
      Support.stopStoryTimePlayback();
      state.storytimePlaying = false;
      state.storytimeActiveLine = -1;
      state.storytimeActiveReaction = null;
      state.storytimeModeInfo = "Paused — tap Play or any line to continue";
      renderStoryTime();
    });
    document.querySelectorAll(".storytime-line").forEach((btn) => {
      btn.addEventListener("click", () => {
        startPlayback(Number(btn.dataset.lineIdx));
      });
    });
  }

  /* ========================================================================
     2. INTERACTIVE STORYBOOK EXPERIENCE
     ======================================================================== */
  function renderStories() {
    if (!state.activeStory && state.storySlug) {
      state.activeStory =
        state.stories.find((s) => s.slug === state.storySlug || String(s.id) === state.storySlug) || null;
      state.storyPageIdx = 0;
      state.storyQuizStep = 0;
      state.storyQuizDone = false;
    }

    if (state.activeStory) {
      renderOpenBookReader(state.activeStory);
      return;
    }

    const level = state.profile.age_level;
    const filtered = state.showAllAgesStories
      ? state.stories
      : state.stories.filter((s) => s.age_level === level);
    const list = filtered.length ? filtered : state.stories;

    $view.innerHTML = `
      ${headingHtml("CHUL BULL Library", "Illustrated Story World", "Choose a classic book cover below. Each story adapts length and vocabulary to young readers.")}
      <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap; margin-bottom:1.75rem;">
        <button type="button" class="btn-storybook small ${!state.showAllAgesStories ? "primary" : ""}" id="filter-my-age">
          My Age Path (${esc(AGE_META[level].label)})
        </button>
        <button type="button" class="btn-storybook small ${state.showAllAgesStories ? "primary" : ""}" id="filter-all-ages">
          Explore All Books (${state.stories.length})
        </button>
      </div>
      <div class="grid-3">
        ${list.map(bookCardHtml).join("")}
      </div>
    `;

    document.getElementById("filter-my-age").addEventListener("click", () => {
      state.showAllAgesStories = false;
      renderStories();
    });
    document.getElementById("filter-all-ages").addEventListener("click", () => {
      state.showAllAgesStories = true;
      renderStories();
    });
    document.querySelectorAll(".open-story-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const story = state.stories.find((s) => String(s.id) === btn.dataset.storyId);
        if (story) {
          state.activeStory = story;
          state.storyPageIdx = 0;
          state.storyQuizStep = 0;
          state.storyQuizDone = false;
          Support.playSound("page", state.profile.sound_enabled);
          navigate("stories", true, story.slug);
        }
      });
    });
  }

  function renderOpenBookReader(story) {
    const totalPages = story.pages.length;
    const onEndingSpread = state.storyPageIdx >= totalPages;
    const hasTelugu = Boolean(story.te_localization);
    const useTelugu = hasTelugu && (state.profile.language === "te" || state.storyWorldTeluguMode);
    const te = story.te_localization;
    const clipMap = Object.fromEntries((state.reactionClips || []).map((c) => [c.id, c]));

    const activeTitle = useTelugu ? te.title : story.title;
    const activeSubtitle = useTelugu ? te.subtitle : story.subtitle;
    const activeMoral = useTelugu ? te.moral : story.moral;

    let rightSheetHtml = "";
    let leftIllustration = "";

    if (!onEndingSpread) {
      const page = story.pages[state.storyPageIdx];
      const tePage = useTelugu && te.pages[state.storyPageIdx] ? te.pages[state.storyPageIdx] : null;
      const pageHeading = tePage ? tePage.heading : page.heading;
      const pageText = tePage ? tePage.text : page.text;
      const pageClip = tePage && tePage.reaction_after ? clipMap[tePage.reaction_after] : null;

      leftIllustration = Art.storyScene(page.scene);
      rightSheetHtml = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span class="book-ribbon">Page ${state.storyPageIdx + 1} of ${totalPages}</span>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              ${pageClip ? `<button type="button" class="btn-storybook small rose" id="btn-page-reaction">🎭 ${esc(pageClip.label)}</button>` : ""}
              <button type="button" class="btn-storybook small gold" id="btn-read-page">🔊 ${useTelugu ? "తెలుగులో వినండి" : "Read Page Aloud"}</button>
            </div>
          </div>
          <h2 style="font-size:1.55rem; margin-top:0.75rem;">${esc(pageHeading)}</h2>
          <p class="story-text">${esc(pageText)}</p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; margin-top:1rem;">
          <button type="button" class="btn-storybook small" id="btn-prev-page" ${state.storyPageIdx === 0 ? "disabled" : ""}>
            ← Previous Page
          </button>
          <button type="button" class="btn-storybook primary small" id="btn-next-page">
            ${state.storyPageIdx === totalPages - 1 ? "Moral & Quiz →" : "Next Page →"}
          </button>
        </div>`;
    } else {
      leftIllustration = Art.storyScene("lantern");
      const q = story.quiz[state.storyQuizStep];
      rightSheetHtml = `
        <div>
          <span class="book-ribbon">🌟 Story Complete!</span>
          <div class="moral-card" style="margin:0.75rem 0 1.15rem;">
            <strong style="display:block; font-style:normal; color:var(--gold); margin-bottom:0.25rem;">Heart of the Story</strong>
            "${esc(activeMoral)}"
          </div>
          ${
            !state.storyQuizDone && q
              ? `<div>
                  <h3 style="font-size:1.15rem;">Story Check (${state.storyQuizStep + 1} of ${story.quiz.length})</h3>
                  <p style="font-weight:700;">${esc(q.prompt)}</p>
                  <div style="display:grid; gap:0.55rem; margin-bottom:0.75rem;">
                    ${q.options
                      .map(
                        (opt, idx) => `
                      <button type="button" class="quiz-option-btn story-quiz-opt" data-idx="${idx}">
                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                        <span>${esc(opt)}</span>
                      </button>`
                      )
                      .join("")}
                  </div>
                  <div id="story-quiz-feedback"></div>
                </div>`
              : `<div class="feedback-banner success">
                  🎉 Hooray! You finished <strong>${esc(activeTitle)}</strong>!
                </div>`
          }
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-top:1rem;">
          <button type="button" class="btn-storybook small" id="btn-prev-page">← Back to Last Page</button>
          <button type="button" class="btn-storybook gold small" id="btn-back-shelf">📚 Return to Library</button>
        </div>`;
    }

    $view.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.15rem;">
        <button type="button" class="btn-storybook small" id="btn-back-shelf-top">← All Storybooks</button>
        <div style="text-align:center;">
          <h1 style="font-family:var(--font-deco); font-size:1.65rem; margin:0;">${esc(activeTitle)}</h1>
          <span style="font-size:0.9rem; font-weight:700; color:var(--gold);">${esc(AGE_META[story.age_level].label)} • ${esc(activeSubtitle)}</span>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          ${
            hasTelugu
              ? `<button type="button" class="btn-storybook small ${useTelugu ? "primary" : "lavender"}" id="btn-toggle-book-telugu">
                  🎭 ${useTelugu ? "Telugu Comedy: ON" : "తెలుగు కామెడీ"}
                </button>`
              : ""
          }
          <button type="button" class="btn-storybook small" id="btn-stop-speech">🔇 Stop Voice</button>
        </div>
      </div>

      <div class="storybook-reader-shell">
        <div class="book-spread">
          <div class="book-page-sheet">
            <div class="picture-frame">${leftIllustration}</div>
            <div style="text-align:center; margin-top:0.75rem; font-size:0.88rem; color:var(--ink-muted); font-weight:700;">
              Illustrated Scene • CHUL BULL Classic Press
            </div>
          </div>
          <div class="book-page-sheet">
            ${rightSheetHtml}
          </div>
        </div>
      </div>
    `;

    const backShelf = () => {
      Support.stopSpeaking();
      state.activeStory = null;
      navigate("stories", true, "");
    };

    document.getElementById("btn-back-shelf-top").addEventListener("click", backShelf);
    document.getElementById("btn-back-shelf")?.addEventListener("click", backShelf);
    document.getElementById("btn-stop-speech").addEventListener("click", () => Support.stopSpeaking());

    document.getElementById("btn-toggle-book-telugu")?.addEventListener("click", () => {
      Support.stopSpeaking();
      state.storyWorldTeluguMode = !useTelugu;
      renderOpenBookReader(story);
    });

    document.getElementById("btn-page-reaction")?.addEventListener("click", () => {
      const tePage = useTelugu && te.pages[state.storyPageIdx] ? te.pages[state.storyPageIdx] : null;
      const pageClip = tePage && tePage.reaction_after ? clipMap[tePage.reaction_after] : null;
      if (pageClip) {
        Support.playReactionClip(pageClip.audio_url, state.profile.sound_enabled);
      }
    });

    document.getElementById("btn-read-page")?.addEventListener("click", () => {
      const page = story.pages[state.storyPageIdx];
      const tePage = useTelugu && te.pages[state.storyPageIdx] ? te.pages[state.storyPageIdx] : null;
      if (tePage) {
        const pageClip = tePage.reaction_after ? clipMap[tePage.reaction_after] : null;
        Support.speakStoryPageWithReaction({
          text: `${tePage.heading}. ${tePage.text}`,
          langCode: "te",
          reactionClip: pageClip,
          soundEnabled: state.profile.sound_enabled,
        });
      } else {
        Support.speakText(`${page.heading}. ${page.text}`, state.profile.language);
      }
    });

    document.getElementById("btn-prev-page")?.addEventListener("click", () => {
      Support.stopSpeaking();
      if (state.storyPageIdx > 0) {
        state.storyPageIdx -= 1;
        Support.playSound("page", state.profile.sound_enabled);
        renderOpenBookReader(story);
      }
    });

    document.getElementById("btn-next-page")?.addEventListener("click", () => {
      Support.stopSpeaking();
      state.storyPageIdx += 1;
      Support.playSound("page", state.profile.sound_enabled);
      renderOpenBookReader(story);
    });

    document.querySelectorAll(".story-quiz-opt").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.idx);
        const q = story.quiz[state.storyQuizStep];
        const fb = document.getElementById("story-quiz-feedback");
        document.querySelectorAll(".story-quiz-opt").forEach((b) => b.classList.remove("correct", "try-again"));
        if (idx === q.correct_index) {
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-banner success">⭐ ${esc(q.explanation)}</div>`;
          if (state.storyQuizStep < story.quiz.length - 1) {
            setTimeout(() => {
              state.storyQuizStep += 1;
              renderOpenBookReader(story);
            }, 950);
          } else {
            state.storyQuizDone = true;
            await recordReward({
              activity_type: "story",
              activity_key: story.slug,
              title: story.title,
              module: "stories",
              age_level: story.age_level,
              stars_earned: 10,
            });
            setTimeout(() => renderOpenBookReader(story), 900);
          }
        } else {
          btn.classList.add("try-again");
          Support.playSound("encourage", state.profile.sound_enabled);
          fb.innerHTML = `<div class="feedback-banner encourage">💛 ${esc(Support.randomEncourage(state.profile.language))}</div>`;
        }
      });
    });
  }

  /* ========================================================================
     3. LEARNING MODULES (GK, MATHS, SCIENCE, NATURE)
     ======================================================================== */
  function renderModule(moduleKey) {
    const meta = MODULE_META[moduleKey];
    const browseLevel = state.moduleBrowseLevel || state.profile.age_level;
    const pool = state.questions.filter((q) => q.module === moduleKey && q.age_level === browseLevel);
    const activePool = pool.length ? pool : state.questions.filter((q) => q.module === moduleKey);
    const idx = (state.quizIndices[moduleKey] || 0) % Math.max(1, activePool.length);
    const q = activePool[idx];

    const completedSet = new Set(state.progress.completed_keys || []);
    const solvedCount = activePool.filter((item) => completedSet.has(`${moduleKey}-${item.id}`)).length;
    const isCurrentSolved = q && completedSet.has(`${moduleKey}-${q.id}`);

    const acornWorkshopHtml =
      moduleKey === "maths"
        ? `
      ${dividerHtml()}
      <section class="storybook-card paper-tone corner-ornaments" aria-label="Interactive Acorn Counting Workshop">
        ${cornersHtml()}
        <span class="section-kicker">Hands-On Activity</span>
        <h2 style="font-size:1.55rem;">Pip's Acorn Counting Table</h2>
        <p>Tap + or − on each basket to practice adding and multiplying acorns visually!</p>
        <div class="grid-3" style="align-items:center; text-align:center;">
          <div style="background:var(--sage-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem;">
            <strong>Basket A</strong>
            <div style="font-size:1.45rem; min-height:2.5rem; margin:0.5rem 0;">${"🌰".repeat(state.acornCountA) || "—"}</div>
            <div style="display:flex; justify-content:center; gap:0.5rem;">
              <button type="button" class="btn-storybook small" id="acorn-a-minus" aria-label="Decrease Basket A">−</button>
              <strong style="font-size:1.25rem; min-width:2rem; align-self:center;">${state.acornCountA}</strong>
              <button type="button" class="btn-storybook small" id="acorn-a-plus" aria-label="Increase Basket A">+</button>
            </div>
          </div>
          <div style="background:var(--rose-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem;">
            <strong>Basket B</strong>
            <div style="font-size:1.45rem; min-height:2.5rem; margin:0.5rem 0;">${"🌰".repeat(state.acornCountB) || "—"}</div>
            <div style="display:flex; justify-content:center; gap:0.5rem;">
              <button type="button" class="btn-storybook small" id="acorn-b-minus" aria-label="Decrease Basket B">−</button>
              <strong style="font-size:1.25rem; min-width:2rem; align-self:center;">${state.acornCountB}</strong>
              <button type="button" class="btn-storybook small" id="acorn-b-plus" aria-label="Increase Basket B">+</button>
            </div>
          </div>
          <div style="background:var(--gold-soft); border:2px solid var(--gold); border-radius:16px; padding:1.1rem;">
            <strong>Total Acorns</strong>
            <div style="font-family:var(--font-deco); font-size:2.2rem; color:var(--ink);">
              ${state.acornCountA} + ${state.acornCountB} = ${state.acornCountA + state.acornCountB}
            </div>
            <div style="font-size:0.9rem; font-weight:700;">Product: ${state.acornCountA} × ${state.acornCountB} = ${state.acornCountA * state.acornCountB}</div>
          </div>
        </div>
      </section>`
        : "";

    $view.innerHTML = `
      <section class="storybook-card ${meta.tone} corner-ornaments">
        ${cornersHtml()}
        <div style="display:flex; align-items:center; gap:1rem; flex-wrap:wrap; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:1rem;">
            <div class="mascot-avatar-sm" style="width:74px; height:74px;">${Art.iconBadge(meta.icon)}</div>
            <div>
              <span class="section-kicker">${esc(meta.kicker)}</span>
              <h1 style="font-family:var(--font-deco); font-size:clamp(1.6rem, 3vw, 2.2rem); margin:0.15rem 0 0;">${esc(meta.title)}</h1>
              <p style="margin:0.25rem 0 0; color:var(--ink-muted);">${esc(meta.subtitle)}</p>
            </div>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;" role="group" aria-label="Explore level">
            ${["explorers", "learners", "champions"]
              .map(
                (lvl) => `
              <button type="button" class="btn-storybook small ${browseLevel === lvl ? "primary" : ""} mod-lvl-btn" data-lvl="${lvl}">
                ${esc(AGE_META[lvl].badge)}
              </button>`
              )
              .join("")}
          </div>
        </div>
      </section>

      ${dividerHtml()}

      ${
        q
          ? `<section class="storybook-card paper-tone corner-ornaments" aria-label="Interactive picture quiz">
              ${cornersHtml()}
              <div class="welcome-grid" style="grid-template-columns: 0.72fr 1.28fr;">
                <div style="text-align:center;">
                  <div class="picture-frame" style="padding:1.5rem; background:var(--paper);">
                    <div style="max-width:120px; margin:0 auto;">${Art.iconBadge(q.illustration)}</div>
                    <div style="margin-top:0.5rem; font-weight:800; color:var(--gold);">Question ${idx + 1} of ${activePool.length}</div>
                    <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">Score: ${solvedCount} / ${activePool.length} Solved</div>
                  </div>
                  <div class="mascot-bubble" style="margin-top:1rem; text-align:left;" id="module-mascot-box">
                    <div class="mascot-avatar-sm">${Art.mascotFace("curious")}</div>
                    <div style="font-size:0.93rem;"><strong>Pip says:</strong> "Take your time and tap your favourite answer!"</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                    <span class="book-ribbon">${isCurrentSolved ? "✓ Star Earned • Practice Mode" : `⭐ Reward: ${q.stars_reward} Stars`}</span>
                    <button type="button" class="btn-storybook small gold" id="btn-read-question">🔊 Read Question Aloud</button>
                  </div>
                  <h2 style="font-size:1.45rem; margin-bottom:1rem;">${esc(q.prompt)}</h2>
                  <div style="display:grid; gap:0.75rem;">
                    ${q.options
                      .map(
                        (opt, oIdx) => `
                      <button type="button" class="quiz-option-btn mod-quiz-opt" data-idx="${oIdx}">
                        <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${esc(opt)}</span>
                      </button>`
                      )
                      .join("")}
                  </div>
                  <div id="module-quiz-feedback"></div>
                  <div style="display:flex; justify-content:space-between; margin-top:1.15rem;">
                    <button type="button" class="btn-storybook small" id="btn-prev-q">← Previous</button>
                    <button type="button" class="btn-storybook primary small" id="btn-next-q">Next Question →</button>
                  </div>
                </div>
              </div>
            </section>`
          : `<div class="storybook-card">No questions yet for this level—parents can add more in the Parent & Teacher Desk!</div>`
      }

      ${acornWorkshopHtml}
    `;

    document.querySelectorAll(".mod-lvl-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.moduleBrowseLevel = btn.dataset.lvl;
        state.quizIndices[moduleKey] = 0;
        renderModule(moduleKey);
      });
    });

    document.getElementById("btn-read-question")?.addEventListener("click", () => {
      if (q) Support.speakText(`${q.prompt} Options: ${q.options.join(", ")}`, state.profile.language);
    });

    document.getElementById("btn-prev-q")?.addEventListener("click", () => {
      state.quizIndices[moduleKey] = (idx - 1 + activePool.length) % activePool.length;
      renderModule(moduleKey);
    });

    document.getElementById("btn-next-q")?.addEventListener("click", () => {
      state.quizIndices[moduleKey] = (idx + 1) % activePool.length;
      renderModule(moduleKey);
    });

    document.querySelectorAll(".mod-quiz-opt").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const chosen = Number(btn.dataset.idx);
        const fb = document.getElementById("module-quiz-feedback");
        const mascot = document.getElementById("module-mascot-box");
        document.querySelectorAll(".mod-quiz-opt").forEach((b) => b.classList.remove("correct", "try-again"));

        if (chosen === q.correct_index) {
          btn.classList.add("correct");
          mascot.innerHTML = `<div class="mascot-avatar-sm">${Art.mascotFace("happy")}</div><div style="font-size:0.93rem;"><strong>Pip cheers:</strong> "Hooray! You solved it, little champion!"</div>`;
          const summary = await recordReward({
            activity_type: "quiz",
            activity_key: `${moduleKey}-${q.id}`,
            title: `${meta.title}: ${q.prompt.slice(0, 48)}`,
            module: moduleKey,
            age_level: q.age_level,
            stars_earned: q.stars_reward,
          });
          const note = summary?.already_completed ? " (Already solved — great practice!)" : "";
          fb.innerHTML = `<div class="feedback-banner success">🌟 Correct! ${esc(q.fun_fact)}${esc(note)}</div>`;
        } else {
          btn.classList.add("try-again");
          Support.playSound("encourage", state.profile.sound_enabled);
          const msg = Support.randomEncourage(state.profile.language);
          mascot.innerHTML = `<div class="mascot-avatar-sm">${Art.mascotFace("encourage")}</div><div style="font-size:0.93rem;"><strong>Pip smiles:</strong> "${esc(msg)}"</div>`;
          fb.innerHTML = `<div class="feedback-banner encourage">💛 ${esc(msg)} Try another choice!</div>`;
        }
      });
    });

    if (moduleKey === "maths") {
      document.getElementById("acorn-a-plus")?.addEventListener("click", () => {
        state.acornCountA = Math.min(9, state.acornCountA + 1);
        renderModule("maths");
      });
      document.getElementById("acorn-a-minus")?.addEventListener("click", () => {
        state.acornCountA = Math.max(0, state.acornCountA - 1);
        renderModule("maths");
      });
      document.getElementById("acorn-b-plus")?.addEventListener("click", () => {
        state.acornCountB = Math.min(9, state.acornCountB + 1);
        renderModule("maths");
      });
      document.getElementById("acorn-b-minus")?.addEventListener("click", () => {
        state.acornCountB = Math.max(0, state.acornCountB - 1);
        renderModule("maths");
      });
    }
  }

  /* ========================================================================
     4. ENTERTAINMENT & BRAIN GAME ZONE (Talking Tom, Songs, Memory, Toy Rally)
     ======================================================================== */
  const TOY_RALLY_CHALLENGES = [
    {
      icon: "car",
      prompt: "🚗 Two toy cars + two toy bikes are parked on the road. How many toy vehicles are there?",
      options: ["3 vehicles", "4 vehicles", "5 vehicles"],
      correct: 1,
      fact: "2 cars + 2 bikes = 4 awesome rolling vehicles!",
    },
    {
      icon: "toy_train",
      prompt: "🚂 Look at the toy pattern: Car, Bike, Train, Car, Bike, ___!",
      options: ["Train", "Kite", "Apple"],
      correct: 0,
      fact: "Car → Bike → Train repeats cleanly—next comes Train!",
    },
    {
      icon: "bike",
      prompt: "🚲 Three bicycles are lined up at the park. How many wheels touch the path altogether?",
      options: ["4 wheels", "6 wheels", "8 wheels"],
      correct: 1,
      fact: "3 bikes × 2 wheels each = 6 spinning wheels!",
    },
  ];

  function initMemoryDeck() {
    const level = state.profile.age_level;
    const pairCount = level === "explorers" ? 3 : level === "learners" ? 6 : 8;
    const pool = [
      { key: "bear", label: "Pip Bear" },
      { key: "owl", label: "Hootie Owl" },
      { key: "car", label: "Toy Car" },
      { key: "bike", label: "Toy Bike" },
      { key: "toy_train", label: "Toy Train" },
      { key: "acorns", label: "Acorn" },
      { key: "bee", label: "Honeybee" },
      { key: "book", label: "Storybook" },
    ].slice(0, pairCount);

    const deck = [...pool, ...pool]
      .map((item, idx) => ({ ...item, uid: idx, sort: Math.random(), flipped: false, matched: false }))
      .sort((a, b) => a.sort - b.sort);

    state.memory = {
      cards: deck,
      flipped: [],
      matchedCount: 0,
      moves: 0,
      locked: false,
      completed: false,
    };
  }

  function renderGames() {
    if (!state.memory.cards.length) {
      initMemoryDeck();
    }
    const level = state.profile.age_level;
    const colsClass = state.memory.cards.length <= 6 ? "cols-3" : "";
    const rally = TOY_RALLY_CHALLENGES[state.toyRallyIdx % TOY_RALLY_CHALLENGES.length];

    $view.innerHTML = `
      ${headingHtml("CHUL BULL Entertainment Zone", "Games, Talking Tom & Melodious Songs", "Play with Talking Tom's Telugu comedy clips, sing along on the rainbow piano, match memory toys, and count cars & bikes!")}

      <!-- Row 1: Interactive Talking Tom Q&A + Melodious Songs Piano -->
      <section class="grid-2" aria-label="Talking Tom and Melodious Songs">
        ${talkingTomCardHtml("gz-tom")}

        <article class="storybook-card sky-tone corner-ornaments">
          ${cornersHtml()}
          <span class="section-kicker">Music Corner</span>
          <h2 style="font-size:1.5rem; text-align:center;">🎹 Melodious Songs &amp; Piano</h2>
          <p style="text-align:center; font-size:0.94rem; color:var(--ink-muted);">Tap a melodious nursery song or play your own tune on the keys!</p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.45rem; margin-bottom:0.75rem;">
            ${Support.MELODIOUS_SONGS.map(
              (song) => `
              <button type="button" class="btn-storybook small ${state.songActiveId === song.id ? "primary" : ""} gz-song-btn" data-song-id="${esc(song.id)}">
                🎵 ${esc(song.title)}
              </button>`
            ).join("")}
            <button type="button" class="btn-storybook small rose" id="gz-song-stop">⏹ Stop</button>
          </div>
          <div class="piano-keys" id="gz-piano-keys">
            ${Support.PIANO_NOTES.map(
              (n, i) => `
              <button type="button" class="piano-key ${state.songNoteLit === i ? "is-lit" : ""}" data-note-idx="${i}">
                <span>${esc(n.label)}</span>
              </button>`
            ).join("")}
          </div>
          <div style="text-align:center; font-size:0.88rem; font-weight:700; color:var(--ink-muted);">
            Soft wooden chimes—controlled anytime by Sound On / Muted!
          </div>
        </article>
      </section>

      ${dividerHtml()}

      <!-- Row 2: Woodland & Toy Memory Pairs + Toy & Vehicle Counting Rally -->
      <section class="grid-2" style="align-items:start;">
        <article class="storybook-card paper-tone corner-ornaments" aria-label="Woodland Memory Game">
          ${cornersHtml()}
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.1rem;">
            <div>
              <span class="book-ribbon">${esc(AGE_META[level].label)} (${state.memory.cards.length / 2} Pairs)</span>
              <strong style="margin-left:0.5rem;">Moves: ${state.memory.moves}</strong>
            </div>
            <button type="button" class="btn-storybook small gold" id="btn-reset-memory">🔄 Shuffle</button>
          </div>

          <div class="memory-grid ${colsClass}">
            ${state.memory.cards
              .map((card, i) => {
                const showFront = card.flipped || card.matched;
                return `
                <button type="button" class="memory-tile ${card.flipped ? "flipped" : ""} ${card.matched ? "matched" : ""}" data-card-idx="${i}" ${card.matched ? "disabled" : ""} aria-label="${showFront ? esc(card.label) : "Hidden toy card"}">
                  ${
                    showFront
                      ? `<div style="text-align:center;">${Art.iconBadge(card.key)}<div style="font-size:0.75rem; font-weight:800;">${esc(card.label)}</div></div>`
                      : `<div style="text-align:center; color:var(--gold); font-family:var(--font-deco); font-size:1.35rem;">✦<div style="font-size:0.7rem; color:var(--brown);">CHUL BULL</div></div>`
                  }
                </button>`;
              })
              .join("")}
          </div>

          <div id="memory-status" style="margin-top:1rem; text-align:center;">
            ${
              state.memory.completed
                ? `<div class="feedback-banner success">🎉 Wonderful memory! Matched in ${state.memory.moves} moves!</div>`
                : `<span style="color:var(--ink-muted); font-weight:700;">Tap two cards to match toys &amp; woodland friends!</span>`
            }
          </div>
        </article>

        <article class="storybook-card rose-tone corner-ornaments" aria-label="Cars, Bikes and Toys Rally">
          ${cornersHtml()}
          <span class="section-kicker">Toybox Challenge</span>
          <h2 style="font-size:1.45rem;">🚗 Cars, Bikes &amp; Toys Rally</h2>
          <div class="picture-frame" style="padding:1.1rem; text-align:center; margin:0.85rem 0; background:var(--paper);">
            <div style="max-width:86px; margin:0 auto;">${Art.iconBadge(rally.icon)}</div>
          </div>
          <p style="font-weight:800; font-size:1.05rem;">${esc(rally.prompt)}</p>
          <div style="display:grid; gap:0.6rem; margin-bottom:0.85rem;">
            ${rally.options
              .map(
                (opt, oIdx) => `
              <button type="button" class="quiz-option-btn toy-rally-opt" data-idx="${oIdx}">
                <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
                <span>${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
          <div id="toy-rally-fb">${state.toyRallyFeedback}</div>
          <div style="margin-top:0.85rem; text-align:right;">
            <button type="button" class="btn-storybook small gold" id="btn-next-rally">Next Toy Puzzle →</button>
          </div>
        </article>
      </section>
    `;

    // Interactive Talking Tom Q&A + Comedy Clips
    wireTalkingTomWidget("gz-tom");

    // Piano & Songs events
    document.querySelectorAll(".piano-key").forEach((keyBtn) => {
      keyBtn.addEventListener("click", () => {
        const noteIdx = Number(keyBtn.dataset.noteIdx);
        Support.playNote(noteIdx, state.profile.sound_enabled);
        keyBtn.classList.add("is-lit");
        setTimeout(() => keyBtn.classList.remove("is-lit"), 220);
      });
    });

    document.querySelectorAll(".gz-song-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.profile.sound_enabled) {
          showToast("Sound is Muted", "Tap 'Muted' at the top to hear melodious songs!", "music");
          return;
        }
        state.songActiveId = btn.dataset.songId;
        Support.playMelodiousSong({
          songId: btn.dataset.songId,
          soundEnabled: state.profile.sound_enabled,
          onNoteLit: (noteIdx) => {
            state.songNoteLit = noteIdx;
            document.querySelectorAll(".piano-key").forEach((el, idx) => {
              el.classList.toggle("is-lit", idx === noteIdx);
            });
          },
          onDone: () => {
            state.songActiveId = "";
            state.songNoteLit = -1;
            if (state.page === "games") renderGames();
          },
        });
        renderGames();
      });
    });

    document.getElementById("gz-song-stop")?.addEventListener("click", () => {
      Support.stopSongPlayback();
      state.songActiveId = "";
      state.songNoteLit = -1;
      renderGames();
    });

    // Toy Rally events
    document.querySelectorAll(".toy-rally-opt").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const chosen = Number(btn.dataset.idx);
        const fb = document.getElementById("toy-rally-fb");
        document.querySelectorAll(".toy-rally-opt").forEach((b) => b.classList.remove("correct", "try-again"));
        if (chosen === rally.correct) {
          btn.classList.add("correct");
          state.toyRallyFeedback = `<div class="feedback-banner success">🌟 Zoom zoom! ${esc(rally.fact)}</div>`;
          fb.innerHTML = state.toyRallyFeedback;
          await recordReward({
            activity_type: "toy_rally",
            activity_key: `toy-rally-${state.toyRallyIdx}`,
            title: "Cars, Bikes & Toys Rally",
            module: "games",
            stars_earned: 6,
          });
        } else {
          btn.classList.add("try-again");
          Support.playSound("encourage", state.profile.sound_enabled);
          state.toyRallyFeedback = `<div class="feedback-banner encourage">💛 ${esc(Support.randomEncourage(state.profile.language))}</div>`;
          fb.innerHTML = state.toyRallyFeedback;
        }
      });
    });

    document.getElementById("btn-next-rally")?.addEventListener("click", () => {
      state.toyRallyIdx = (state.toyRallyIdx + 1) % TOY_RALLY_CHALLENGES.length;
      state.toyRallyFeedback = "";
      renderGames();
    });

    // Memory Pairs events
    document.getElementById("btn-reset-memory").addEventListener("click", () => {
      initMemoryDeck();
      renderGames();
    });

    document.querySelectorAll(".memory-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (state.memory.locked) return;
        const idx = Number(tile.dataset.cardIdx);
        const card = state.memory.cards[idx];
        if (!card || card.flipped || card.matched) return;

        card.flipped = true;
        state.memory.flipped.push(idx);
        Support.playSound("page", state.profile.sound_enabled);
        renderGames();

        if (state.memory.flipped.length === 2) {
          state.memory.moves += 1;
          const [i1, i2] = state.memory.flipped;
          const c1 = state.memory.cards[i1];
          const c2 = state.memory.cards[i2];

          if (c1.key === c2.key) {
            c1.matched = true;
            c2.matched = true;
            state.memory.flipped = [];
            state.memory.matchedCount += 2;
            Support.playSound("star", state.profile.sound_enabled);

            if (state.memory.matchedCount === state.memory.cards.length) {
              state.memory.completed = true;
              recordReward({
                activity_type: "memory_game",
                activity_key: `memory-${level}`,
                title: `Woodland Memory (${state.memory.cards.length / 2} Pairs)`,
                module: "games",
                stars_earned: 12,
              });
            }
            renderGames();
          } else {
            state.memory.locked = true;
            setTimeout(() => {
              c1.flipped = false;
              c2.flipped = false;
              state.memory.flipped = [];
              state.memory.locked = false;
              renderGames();
            }, 800);
          }
        }
      });
    });
  }

  /* ========================================================================
     5. MY ADVENTURE SCRAPBOOK
     ======================================================================== */
  function renderDashboard() {
    const badges = state.progress.badges || [];
    const logs = state.progress.recent_logs || [];
    const stats = state.progress.module_stats || {};

    $view.innerHTML = `
      ${headingHtml("Personal Explorer Journal", "My Adventure Scrapbook", "Collect Golden Stars, unlock illustrated badges, and look back on every tale and puzzle you enjoyed.")}

      <section class="grid-3">
        <div class="storybook-card gold-tone corner-ornaments" style="text-align:center;">
          ${cornersHtml()}
          <div style="font-size:2.4rem;">⭐</div>
          <div style="font-family:var(--font-deco); font-size:2.3rem;">${state.profile.stars}</div>
          <strong>Golden Stars Collected</strong>
        </div>

        <div class="storybook-card sage-tone corner-ornaments" style="text-align:center;">
          ${cornersHtml()}
          <div style="font-size:2.4rem;">🌿</div>
          <div style="font-family:var(--font-deco); font-size:2.3rem;">${state.profile.streak_days} Day${state.profile.streak_days === 1 ? "" : "s"}</div>
          <strong>Woodland Streak</strong>
        </div>

        <div class="storybook-card sky-tone corner-ornaments">
          ${cornersHtml()}
          <label class="field-label" for="nickname-input">Explorer Nickname (No real name needed)</label>
          <div style="display:flex; gap:0.5rem;">
            <input id="nickname-input" class="storybook-input" maxlength="32" value="${esc(state.profile.nickname)}" />
            <button type="button" class="btn-storybook small primary" id="btn-save-nick">Save</button>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:0.45rem 0 0;">Current Path: <strong>${esc(AGE_META[state.profile.age_level].label)}</strong></p>
        </div>
      </section>

      ${dividerHtml()}

      <section class="storybook-card paper-tone corner-ornaments">
        ${cornersHtml()}
        <h2 style="font-size:1.55rem; margin-bottom:1rem;">🏅 Illustrated Achievement Badges</h2>
        <div class="badge-grid">
          ${badges
            .map(
              (b) => `
            <div class="badge-card ${b.earned ? "" : "locked"}">
              <div style="margin-bottom:0.45rem;">${Art.iconBadge(b.icon)}</div>
              <strong style="display:block;">${esc(b.title)}</strong>
              <p style="font-size:0.86rem; color:var(--ink-muted); margin:0.3rem 0;">${esc(b.description)}</p>
              <span class="book-ribbon" style="margin:0;">${b.earned ? "✓ Unlocked" : "Waiting to Discover"}</span>
            </div>`
            )
            .join("")}
        </div>
      </section>

      ${dividerHtml()}

      <section class="grid-2">
        <div class="storybook-card paper-tone">
          <h2 style="font-size:1.35rem;">📚 Adventures by Realm</h2>
          <div style="display:grid; gap:0.65rem; margin-top:0.75rem;">
            ${["storytime", "stories", "gk", "maths", "science", "nature", "games"]
              .map((key) => {
                const s = stats[key] || { count: 0, stars: 0 };
                const totalQ = ["gk", "maths", "science", "nature"].includes(key)
                  ? state.questions.filter((q) => q.module === key).length
                  : 0;
                const progressLabel = totalQ ? `${s.count}/${totalQ} solved` : `${s.count} completed`;
                return `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0.85rem; border:1.5px solid var(--gold); border-radius:12px; background:var(--cream);">
                  <strong style="text-transform:capitalize;">${esc(key)}</strong>
                  <span>${progressLabel} • ⭐ ${s.stars}</span>
                </div>`;
              })
              .join("")}
          </div>
        </div>

        <div class="storybook-card paper-tone">
          <h2 style="font-size:1.35rem;">📜 Recent Journal Entries</h2>
          ${
            logs.length
              ? `<div style="display:grid; gap:0.6rem; margin-top:0.75rem;">
                  ${logs
                    .slice(0, 6)
                    .map(
                      (log) => `
                    <div style="padding:0.6rem 0.85rem; border:1.5px dashed var(--gold); border-radius:12px; background:var(--paper); display:flex; justify-content:space-between; gap:0.5rem;">
                      <span><strong>${esc(log.title)}</strong></span>
                      <span style="white-space:nowrap; font-weight:800; color:var(--gold);">+${log.stars_earned} ⭐</span>
                    </div>`
                    )
                    .join("")}
                </div>`
              : `<p style="color:var(--ink-muted); margin-top:0.75rem;">Your scrapbook is waiting for your first story or quiz!</p>`
          }
        </div>
      </section>
    `;

    document.getElementById("btn-save-nick").addEventListener("click", async () => {
      const val = document.getElementById("nickname-input").value.trim() || "Little Explorer";
      await savePreferences({ nickname: val });
      showToast("Scrapbook Updated!", `Welcome, ${val}!`, "bear");
    });
  }

  /* ========================================================================
     6. PROTECTED PARENT & TEACHER ADMIN LIBRARY MANAGER
     ======================================================================== */
  async function loadAdminSession() {
    try {
      const data = await api("/api/admin/session");
      state.adminAuth.checked = true;
      state.adminAuth.authenticated = Boolean(data.authenticated);
      state.adminAuth.csrfToken = data.csrf_token || "";
      state.adminAuth.passwordConfigured = Boolean(data.password_configured);
      state.adminAuth.isProduction = Boolean(data.is_production);
    } catch (_) {
      state.adminAuth.checked = true;
      state.adminAuth.authenticated = false;
    }
  }

  async function renderAdmin() {
    if (!state.adminAuth.checked) {
      $view.innerHTML = `<div class="storybook-card paper-tone" style="text-align:center; padding:2rem;">Checking Parent &amp; Teacher pass...</div>`;
      await loadAdminSession();
    }

    if (!state.adminAuth.authenticated) {
      $view.innerHTML = `
        ${headingHtml("Protected Grown-Up Area", "Parent & Teacher Sign-In", "Sign in with your parent or teacher passcode to publish stories, edit questions, or reset stars.")}
        <section class="storybook-card paper-tone corner-ornaments" style="max-width:520px; margin:0 auto;">
          ${cornersHtml()}
          <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:1rem;">
            <div class="mascot-avatar-sm">${Art.iconBadge("owl")}</div>
            <div>
              <strong style="font-size:1.1rem;">Hootie's Library Gate</strong>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">Server-protected with session cookies &amp; login rate limiting.</p>
            </div>
          </div>

          ${
            !state.adminAuth.passwordConfigured
              ? `<div class="feedback-banner encourage" style="margin-bottom:1rem;">
                  Parent/teacher sign-in is disabled until <code>CHULBULL_ADMIN_PASSWORD</code> is set in your server environment variables.
                </div>`
              : ""
          }

          <form id="admin-login-form" class="form-grid">
            <div>
              <label class="field-label" for="admin-password-input">Parent / Teacher Passcode</label>
              <input id="admin-password-input" type="password" class="storybook-input" autocomplete="current-password" required placeholder="Enter parent or teacher passcode" />
            </div>
            ${state.adminAuth.errorMsg ? `<div class="feedback-banner encourage" style="margin:0;">${esc(state.adminAuth.errorMsg)}</div>` : ""}
            <button type="submit" class="btn-storybook primary" ${state.adminAuth.passwordConfigured ? "" : "disabled"}>🔓 Sign In to Library Desk</button>
          </form>
        </section>
      `;

      document.getElementById("admin-login-form")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        state.adminAuth.errorMsg = "";
        const password = document.getElementById("admin-password-input").value;
        try {
          const data = await api("/api/admin/login", {
            method: "POST",
            body: JSON.stringify({ password }),
          });
          state.adminAuth.authenticated = Boolean(data.authenticated);
          state.adminAuth.csrfToken = data.csrf_token || "";
          showToast("Signed In", "Welcome to the Parent & Teacher Library Desk!", "owl");
          renderAdmin();
        } catch (err) {
          state.adminAuth.errorMsg = err.message;
          renderAdmin();
        }
      });
      return;
    }

    $view.innerHTML = `
      ${headingHtml("Parent & Teacher Library Desk", "Curate Stories & Questions", "Add custom tales, create classroom quiz cards, and review the CHUL BULL learning catalog.")}

      <div style="display:flex; justify-content:flex-end; margin-bottom:1rem;">
        <button type="button" class="btn-storybook small rose" id="btn-admin-logout">🔒 Sign Out</button>
      </div>

      <section class="grid-2">
        <form id="admin-story-form" class="storybook-card paper-tone corner-ornaments">
          ${cornersHtml()}
          <h2 style="font-size:1.45rem; margin-bottom:0.85rem;">📖 Add New Storybook</h2>
          <div class="form-grid">
            <div>
              <label class="field-label" for="story-title">Story Title</label>
              <input id="story-title" class="storybook-input" required minlength="2" maxlength="100" placeholder="e.g., Barnaby's Rainy Day Tea" />
            </div>
            <div>
              <label class="field-label" for="story-subtitle">Short Subtitle</label>
              <input id="story-subtitle" class="storybook-input" maxlength="160" placeholder="A warm story about curiosity" />
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label" for="story-age">Age Level</label>
                <select id="story-age" class="storybook-select">
                  <option value="explorers">Little Explorers (5–6)</option>
                  <option value="learners">Curious Learners (7–8)</option>
                  <option value="champions">Young Champions (9–10)</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="story-theme">Book Cover Colour</label>
                <select id="story-theme" class="storybook-select">
                  <option value="sage">Sage Green</option>
                  <option value="sky">Soft Sky Blue</option>
                  <option value="rose">Dusty Rose</option>
                  <option value="gold">Antique Gold</option>
                </select>
              </div>
            </div>
            <div>
              <label class="field-label" for="story-moral">Moral Lesson</label>
              <input id="story-moral" class="storybook-input" required minlength="3" maxlength="220" placeholder="Kindness makes every rainy day bright." />
            </div>
            <div>
              <label class="field-label" for="story-text">Opening Page Text</label>
              <textarea id="story-text" class="storybook-textarea" required minlength="10" maxlength="2500" placeholder="Write the opening scene of the storybook..."></textarea>
            </div>
            <button type="submit" class="btn-storybook primary">✨ Publish Storybook</button>
          </div>
        </form>

        <form id="admin-question-form" class="storybook-card paper-tone corner-ornaments">
          ${cornersHtml()}
          <h2 style="font-size:1.45rem; margin-bottom:0.85rem;">🌟 Add Quiz Question</h2>
          <div class="form-grid">
            <div class="grid-2">
              <div>
                <label class="field-label" for="q-module">Learning Module</label>
                <select id="q-module" class="storybook-select">
                  <option value="gk">General Knowledge</option>
                  <option value="maths">Maths Fun</option>
                  <option value="science">Science Discovery</option>
                  <option value="nature">Nature Exploration</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="q-age">Age Level</label>
                <select id="q-age" class="storybook-select">
                  <option value="explorers">Little Explorers (5–6)</option>
                  <option value="learners">Curious Learners (7–8)</option>
                  <option value="champions">Young Champions (9–10)</option>
                </select>
              </div>
            </div>
            <div>
              <label class="field-label" for="q-prompt">Question Prompt</label>
              <input id="q-prompt" class="storybook-input" required minlength="4" maxlength="260" placeholder="e.g., Which tree grows from an acorn?" />
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label" for="q-opt-0">Option A (Correct)</label>
                <input id="q-opt-0" class="storybook-input" required maxlength="120" placeholder="Oak tree" />
              </div>
              <div>
                <label class="field-label" for="q-opt-1">Option B</label>
                <input id="q-opt-1" class="storybook-input" required maxlength="120" placeholder="Coconut palm" />
              </div>
            </div>
            <div>
              <label class="field-label" for="q-opt-2">Option C</label>
              <input id="q-opt-2" class="storybook-input" required maxlength="120" placeholder="Cactus" />
            </div>
            <div>
              <label class="field-label" for="q-fact">Encouraging Fun Fact</label>
              <input id="q-fact" class="storybook-input" required maxlength="280" placeholder="Mighty oak trees begin as tiny acorns!" />
            </div>
            <button type="submit" class="btn-storybook gold">➕ Add Question Card</button>
          </div>
        </form>
      </section>

      ${dividerHtml()}

      <section class="storybook-card paper-tone">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
          <h2 style="font-size:1.45rem; margin:0;">📚 Library Catalog (${state.stories.length} Books • ${state.questions.length} Questions)</h2>
          <button type="button" class="btn-storybook rose small" id="btn-reset-progress">🔄 Reset Explorer Stars</button>
        </div>

        <h3 style="font-size:1.15rem; margin-top:0.5rem;">Storybooks</h3>
        <div style="display:grid; gap:0.55rem; margin-bottom:1.25rem;">
          ${state.stories
            .map(
              (s) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.65rem 0.9rem; border:1.5px solid var(--gold); border-radius:12px; background:var(--cream);">
              <div>
                <strong>${esc(s.title)}</strong>
                <span style="font-size:0.85rem; color:var(--ink-muted); margin-left:0.5rem;">${esc(AGE_META[s.age_level].label)}</span>
              </div>
              <button type="button" class="btn-storybook small rose del-story-btn" data-id="${s.id}">Remove</button>
            </div>`
            )
            .join("")}
        </div>

        <h3 style="font-size:1.15rem;">Recent Quiz Questions</h3>
        <div style="display:grid; gap:0.55rem;">
          ${state.questions
            .slice(-10)
            .reverse()
            .map(
              (q) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.65rem 0.9rem; border:1.5px dashed var(--gold); border-radius:12px; background:var(--paper);">
              <div>
                <span class="book-ribbon" style="margin:0 0.45rem 0 0;">${esc(q.module.toUpperCase())}</span>
                <strong>${esc(q.prompt)}</strong>
              </div>
              <button type="button" class="btn-storybook small rose del-question-btn" data-id="${q.id}">Remove</button>
            </div>`
            )
            .join("")}
        </div>
      </section>
    `;

    document.getElementById("btn-admin-logout").addEventListener("click", async () => {
      await api("/api/admin/logout", { method: "POST" });
      state.adminAuth.authenticated = false;
      state.adminAuth.csrfToken = "";
      renderAdmin();
    });

    document.getElementById("admin-story-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = {
          title: document.getElementById("story-title").value,
          subtitle: document.getElementById("story-subtitle").value,
          age_level: document.getElementById("story-age").value,
          cover_theme: document.getElementById("story-theme").value,
          moral: document.getElementById("story-moral").value,
          story_text: document.getElementById("story-text").value,
        };
        const res = await api("/api/admin/stories", { method: "POST", body: JSON.stringify(payload) });
        state.stories.push(res.story);
        showToast("Storybook Published!", res.story.title, "book");
        renderAdmin();
      } catch (err) {
        showToast("Could Not Save", err.message, "owl");
      }
    });

    document.getElementById("admin-question-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = {
          module: document.getElementById("q-module").value,
          age_level: document.getElementById("q-age").value,
          prompt: document.getElementById("q-prompt").value,
          options: [
            document.getElementById("q-opt-0").value,
            document.getElementById("q-opt-1").value,
            document.getElementById("q-opt-2").value,
          ],
          correct_index: 0,
          fun_fact: document.getElementById("q-fact").value,
        };
        const res = await api("/api/admin/questions", { method: "POST", body: JSON.stringify(payload) });
        state.questions.push(res.question);
        showToast("Question Added!", "Ready in the learning realm.", "star");
        renderAdmin();
      } catch (err) {
        showToast("Could Not Save", err.message, "owl");
      }
    });

    document.querySelectorAll(".del-story-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = Number(btn.dataset.id);
        await api(`/api/admin/stories/${id}`, { method: "DELETE" });
        state.stories = state.stories.filter((s) => s.id !== id);
        renderAdmin();
      });
    });

    document.querySelectorAll(".del-question-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = Number(btn.dataset.id);
        await api(`/api/admin/questions/${id}`, { method: "DELETE" });
        state.questions = state.questions.filter((q) => q.id !== id);
        renderAdmin();
      });
    });

    document.getElementById("btn-reset-progress").addEventListener("click", async () => {
      const summary = await api("/api/progress/reset", { method: "POST" });
      state.progress = summary;
      state.profile = summary.profile;
      applyShellPreferences();
      showToast("Progress Reset", "Stars restored to a fresh start (15 ⭐).", "bear");
    });
  }

  /* ========================================================================
     7. COMBINED ALL-IN-ONE WEBSITE REVIEW LINK (/review & /all)
     ======================================================================== */
  function renderReviewHub() {
    const baseUrl = window.location.origin;
    const pages = [
      { route: "home", path: "/", icon: "bear", tone: "paper-tone", title: "Home", desc: "Woodland sky header, smiling sun / night moon, green hills, toys backdrop & Daily Challenge." },
      { route: "storytime", path: "/storytime", icon: "music", tone: "lavender-tone", title: "Story Time", desc: "Telugu comedy stories with 5 audio clips between lines, line highlighting & rhymes." },
      { route: "stories", path: "/stories", icon: "book", tone: "gold-tone", title: "Story World", desc: "Illustrated picture books, moral cards, Telugu mode & quizzes." },
      { route: "gk", path: "/gk", icon: "owl", tone: "sky-tone", title: "GK Corner", desc: "Age-scaled general knowledge picture quizzes." },
      { route: "maths", path: "/maths", icon: "abacus", tone: "gold-tone", title: "Maths Fun", desc: "Rhyme & song maths puzzles + interactive Acorn Table." },
      { route: "science", path: "/science", icon: "flask", tone: "rose-tone", title: "Science Lab", desc: "Easy song-based science discovery quizzes." },
      { route: "nature", path: "/nature", icon: "leaf", tone: "sage-tone", title: "Nature Walk", desc: "Animals, bees, trees & woodland nature exploration." },
      { route: "games", path: "/games", icon: "car", tone: "sky-tone", title: "Game Zone", desc: "Talking Tom Q&A, Rainbow Piano songs, Memory Pairs & Toy Rally." },
      { route: "dashboard", path: "/dashboard", icon: "star", tone: "sage-tone", title: "My Scrapbook", desc: "Stars jar, badges, streak & realm progress." },
      { route: "admin", path: "/admin", icon: "compass", tone: "rose-tone", title: "Parents & Teachers", desc: "Protected login, CSRF, rate limiting & content curation." },
    ];

    const tePreview = state.storytime.find((s) => s.language === "te") || state.storytime[0];
    const sampleBooks = state.stories.slice(0, 3);
    const sampleQuestions = ["gk", "maths", "science", "nature"]
      .map((mod) => state.questions.find((q) => q.module === mod && q.age_level === state.profile.age_level) || state.questions.find((q) => q.module === mod))
      .filter(Boolean);

    $view.innerHTML = `
      ${headingHtml("All Interfaces & Samples Together", "CHUL BULL — Complete Unified Sample Link", "Every interface, sample story, quiz, melodious song, funny comedy dialogue, and Talking Tom two-way buddy combined cleanly in one place.")}

      <!-- Combined Master Link & Quick Interface Switcher -->
      <section class="storybook-card paper-tone corner-ornaments" style="margin-bottom:1.75rem;">
        ${cornersHtml()}
        <div style="text-align:center; margin-bottom:0.9rem;">
          <span class="book-ribbon">Combined Sample Link: ${esc(baseUrl)}/all</span>
          <p style="margin:0.35rem 0 0.65rem; font-size:0.95rem; color:var(--ink-muted);">
            <strong>${state.stories.length}</strong> Books • <strong>${state.storytime.length}</strong> Story Time Tales • <strong>${state.questions.length}</strong> Questions • <strong>${state.reactionClips.length}</strong> Comedy Dialogues • <strong>5</strong> Languages
          </p>
          <button type="button" class="btn-storybook small gold" id="rev-copy-link" data-url="${esc(baseUrl)}/all">📋 Copy Combined Sample Link</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem;">
          ${pages
            .map(
              (p) => `
            <a href="${esc(p.path)}" class="btn-storybook small" data-route="${esc(p.route)}">${esc(p.title)}</a>`
            )
            .join("")}
        </div>
      </section>

      <!-- Live Combined Section 1: Talking Tom Two-Way Q&A + All Comedy Dialogues + Story Time -->
      <section class="grid-2" style="align-items:start;">
        ${talkingTomCardHtml("rev-tom")}

        <div style="display:grid; gap:1.25rem;">
          <article class="storybook-card lavender-tone corner-ornaments">
            ${cornersHtml()}
            <span class="section-kicker">Story Time Preview</span>
            <h2 style="font-size:1.45rem;">🎭 ${esc(tePreview ? tePreview.title : "Story Time")}</h2>
            <p style="font-size:0.92rem; color:var(--ink-muted);">Sample Telugu comedy story lines with interleaved comedy voice clips &amp; melodious songs:</p>
            <div class="storytime-lines" style="margin:0.75rem 0;">
              ${(tePreview?.lines || [])
                .slice(0, 4)
                .map(
                  (ln) => `
                <div class="storytime-line" style="cursor:default;">${esc(ln.text)}</div>`
                )
                .join("")}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <a href="/storytime" class="btn-storybook primary small" data-route="storytime">▶️ Open Full Story Time</a>
              <button type="button" class="btn-storybook gold small" id="rev-play-twinkle">🎵 Play Twinkle Song</button>
            </div>
          </article>

          <article class="storybook-card rose-tone corner-ornaments">
            ${cornersHtml()}
            <span class="section-kicker">All ${state.reactionClips.length} Funny Dialogues</span>
            <h3 style="font-size:1.25rem; margin-bottom:0.5rem;">🎤 Comedy Soundboard</h3>
            <div style="display:grid; gap:0.45rem;">
              ${state.reactionClips
                .map(
                  (clip) => `
                <div class="sample-link-card">
                  <div>
                    <strong style="display:block; font-size:0.95rem;">${esc(clip.label)}</strong>
                    <span style="font-size:0.82rem; color:var(--ink-muted);">${esc(clip.caption)}</span>
                  </div>
                  <button type="button" class="btn-storybook small gold rev-sound-clip" data-audio-url="${esc(clip.audio_url)}" data-label="${esc(clip.label)}">▶️ Play</button>
                </div>`
                )
                .join("")}
            </div>
          </article>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Live Combined Section 2: Featured Storybooks -->
      <section>
        ${headingHtml("Story World Preview", "Illustrated Storybooks", "Open any storybook for warm paper reading, illustrations, Telugu comedy mode & quizzes.")}
        <div class="grid-3">
          ${sampleBooks.map(bookCardHtml).join("")}
        </div>
      </section>

      ${dividerHtml()}

      <!-- Live Combined Section 3: Sample GK, Maths, Science & Nature Cards -->
      <section>
        ${headingHtml("Learning Realms Preview", "GK, Maths, Science & Nature Samples", "Each learning world adapts to Little Explorers (5–6), Curious Learners (7–8), and Young Champions (9–10).")}
        <div class="grid-2">
          ${sampleQuestions
            .map(
              (q) => `
            <article class="storybook-card ${MODULE_META[q.module].tone} corner-ornaments">
              ${cornersHtml()}
              <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.5rem;">
                <div class="mascot-avatar-sm">${Art.iconBadge(q.illustration)}</div>
                <div>
                  <span class="book-ribbon" style="margin:0;">${esc(MODULE_META[q.module].title)}</span>
                </div>
              </div>
              <p style="font-weight:800;">${esc(q.prompt)}</p>
              <a href="/${esc(q.module)}" class="btn-storybook small" data-route="${esc(q.module)}">Try ${esc(MODULE_META[q.module].title)} →</a>
            </article>`
            )
            .join("")}
        </div>
      </section>

      ${dividerHtml()}

      <!-- Full Page Directory Cards -->
      <section>
        ${headingHtml("All Pages Directory", "Every Route in CHUL BULL", "Direct links to every section of the website.")}
        <div class="grid-2">
          ${pages
            .map(
              (p) => `
            <article class="storybook-card ${p.tone} corner-ornaments" style="display:flex; flex-direction:column; justify-content:space-between;">
              ${cornersHtml()}
              <div>
                <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:0.65rem;">
                  <div class="mascot-avatar-sm">${Art.iconBadge(p.icon)}</div>
                  <div>
                    <span class="book-ribbon" style="margin:0 0 0.25rem;">${esc(baseUrl + p.path)}</span>
                    <h3 style="font-size:1.2rem; margin:0;">${esc(p.title)}</h3>
                  </div>
                </div>
                <p style="font-size:0.94rem; color:var(--ink-muted);">${esc(p.desc)}</p>
              </div>
              <div>
                <a href="${esc(p.path)}" class="btn-storybook small primary" data-route="${esc(p.route)}">Open Page →</a>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>
    `;

    wireTalkingTomWidget("rev-tom");

    document.getElementById("rev-copy-link")?.addEventListener("click", async (e) => {
      const url = e.currentTarget.dataset.url;
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link Copied!", `${url} is ready to share.`, "star");
      } catch (_) {
        showToast("Combined Sample Link", url, "star");
      }
    });

    document.querySelectorAll(".rev-sound-clip").forEach((btn) => {
      btn.addEventListener("click", () => {
        Support.playTalkingTom({
          clipUrl: btn.dataset.audioUrl,
          soundEnabled: state.profile.sound_enabled,
        });
      });
    });

    document.getElementById("rev-play-twinkle")?.addEventListener("click", () => {
      Support.playMelodiousSong({ songId: "twinkle", soundEnabled: state.profile.sound_enabled });
    });

    document.querySelectorAll(".open-story-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const story = state.stories.find((s) => String(s.id) === btn.dataset.storyId);
        if (story) {
          state.activeStory = story;
          state.storyPageIdx = 0;
          state.storyQuizStep = 0;
          state.storyQuizDone = false;
          navigate("stories", true, story.slug);
        }
      });
    });
  }

  function renderCurrentPage() {
    switch (state.page) {
      case "storytime":
        renderStoryTime();
        break;
      case "stories":
        renderStories();
        break;
      case "gk":
      case "maths":
      case "science":
      case "nature":
        renderModule(state.page);
        break;
      case "games":
        renderGames();
        break;
      case "dashboard":
        renderDashboard();
        break;
      case "admin":
        renderAdmin();
        break;
      case "review":
        renderReviewHub();
        break;
      default:
        renderHome();
        break;
    }
  }

  async function init() {
    document.getElementById("brand-logo-slot").innerHTML = Art.logoMascot();
    document.getElementById("footer-logo-slot").innerHTML = Art.logoMascot();
    const toyBackdrop = document.getElementById("toybox-backdrop");
    if (toyBackdrop) toyBackdrop.innerHTML = Art.toysBackdrop();

    document.body.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-route]");
      if (link) {
        e.preventDefault();
        navigate(link.dataset.route, true, "");
      }
    });

    document.getElementById("nav-toggle").addEventListener("click", () => {
      const nav = document.getElementById("main-nav");
      const open = nav.classList.toggle("open");
      document.getElementById("nav-toggle").setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.querySelectorAll(".age-pill").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.moduleBrowseLevel = null;
        await savePreferences({ age_level: btn.dataset.ageLevel });
        initMemoryDeck();
        renderCurrentPage();
      });
    });

    document.getElementById("lang-selector").addEventListener("change", async (e) => {
      await savePreferences({ language: e.target.value });
      renderCurrentPage();
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", async () => {
      const nextTheme = state.profile.theme_mode === "night" ? "day" : "night";
      await savePreferences({ theme_mode: nextTheme });
      Support.playSound("page", state.profile.sound_enabled);
      if (state.page === "home") renderHome();
    });

    document.getElementById("btn-sound-toggle").addEventListener("click", async () => {
      const nextSound = !state.profile.sound_enabled;
      await savePreferences({ sound_enabled: nextSound });
      if (!nextSound) Support.stopSpeaking();
    });

    document.getElementById("btn-text-toggle").addEventListener("click", async () => {
      await savePreferences({ large_text: !state.profile.large_text });
    });

    document.getElementById("btn-motion-toggle").addEventListener("click", async () => {
      await savePreferences({ calm_motion: !state.profile.calm_motion });
    });

    window.addEventListener("keydown", (e) => {
      if (state.page === "stories" && state.activeStory) {
        if (e.key === "ArrowRight") {
          document.getElementById("btn-next-page")?.click();
        } else if (e.key === "ArrowLeft") {
          document.getElementById("btn-prev-page")?.click();
        }
      }
    });

    window.addEventListener("popstate", (e) => {
      const route = (e.state && e.state.route) || "home";
      const slug = (e.state && e.state.storySlug) || "";
      navigate(route, false, slug);
    });

    try {
      const boot = await api("/api/bootstrap");
      state.profile = boot.profile;
      state.stories = boot.stories;
      state.storytime = boot.storytime || [];
      state.reactionClips = boot.reaction_clips || [];
      state.questions = boot.questions;
      state.dailyChallenges = boot.daily_challenges;
      state.progress = boot.progress;
    } catch (err) {
      $view.innerHTML = `<div class="storybook-card">Could not load storybook data: ${esc(err.message)}</div>`;
      return;
    }

    applyShellPreferences();
    renderCurrentPage();

    // Persistent Floating Talking Tom Cat across the entire student interface
    const launcherArt = document.getElementById("floating-tom-launcher-art");
    const launcherBtn = document.getElementById("floating-tom-launcher");
    const drawer = document.getElementById("floating-tom-drawer");
    const mount = document.getElementById("floating-tom-mount");
    const closeBtn = document.getElementById("floating-tom-close");

    if (launcherArt) launcherArt.innerHTML = Art.talkingTomSvg("happy", false);
    const toggleFloatingTom = (forceOpen = null) => {
      if (!drawer || !launcherBtn || !mount) return;
      const open = forceOpen === null ? drawer.classList.contains("hidden") : forceOpen;
      drawer.classList.toggle("hidden", !open);
      launcherBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        mount.innerHTML = talkingTomCardHtml("dock-tom", true);
        wireTalkingTomWidget("dock-tom", true);
      }
    };
    launcherBtn?.addEventListener("click", () => toggleFloatingTom());
    closeBtn?.addEventListener("click", () => toggleFloatingTom(false));
    document.getElementById("header-tom-btn")?.addEventListener("click", () => {
      toggleFloatingTom(true);
      document.getElementById("dock-tom-input")?.focus();
    });
  }

  init();
})();
