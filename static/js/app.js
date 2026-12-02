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
      sound_enabled: true,
      calm_motion: false,
      large_text: false,
      stars: 15,
      streak_days: 1,
      last_daily_date: "",
    },
    stories: [],
    questions: [],
    dailyChallenges: {},
    progress: {
      badges: [],
      recent_logs: [],
      module_stats: {},
      daily_completed: false,
    },
    // View-local state
    activeStory: null,
    storyPageIdx: 0,
    storyQuizStep: 0,
    storyQuizDone: false,
    showAllAgesStories: false,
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
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Request failed (${res.status})`);
    }
    return res.json();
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
      // Keep responsive client state even if offline.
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
        showToast(`New Badge: ${badge.title}!`, `+${summary.stars_just_earned} Golden Stars`, badge.icon);
      } else {
        Support.playSound("star", state.profile.sound_enabled);
        showToast(`+${summary.stars_just_earned} Golden Stars!`, "Pip added stars to your jar!", "star");
      }
      return summary;
    } catch (_) {
      state.profile.stars += payload.stars_earned || 5;
      applyShellPreferences();
      Support.playSound("star", state.profile.sound_enabled);
      showToast(`+${payload.stars_earned || 5} Golden Stars!`, "Great job, little explorer!", "star");
      return null;
    }
  }

  function applyShellPreferences() {
    const { language, age_level, sound_enabled, calm_motion, large_text, stars } = state.profile;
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

    const soundBtn = document.getElementById("btn-sound-toggle");
    soundBtn.setAttribute("aria-pressed", sound_enabled ? "true" : "false");
    document.getElementById("sound-label").textContent = sound_enabled ? "Sound On" : "Muted";

    document.getElementById("btn-text-toggle").setAttribute("aria-pressed", large_text ? "true" : "false");
    document.getElementById("btn-motion-toggle").setAttribute("aria-pressed", calm_motion ? "true" : "false");

    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.route === state.page);
    });
  }

  function navigate(route, push = true, storySlug = "") {
    Support.stopSpeaking();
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
    return `
      <article class="book-cover-card theme-${esc(story.cover_theme)}">
        <div>
          <span class="book-ribbon">${esc(ageInfo.badge)} • ${story.reading_minutes} min</span>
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
     1. HOME PAGE (All 13 Classic Elements)
     ======================================================================== */
  function renderHome() {
    const lang = state.profile.language;
    const level = state.profile.age_level;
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
                  ? `<div style="background:var(--white); border:1.5px dashed var(--gold); border-radius:12px; padding:0.75rem; font-size:0.92rem; margin-bottom:1rem;">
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
            <div class="welcome-actions">
              <a href="/stories" class="btn-storybook primary" data-route="stories">📖 ${esc(Support.t(lang, "btn_read_story"))}</a>
              <a href="#daily-challenge-card" class="btn-storybook gold">🌟 ${esc(Support.t(lang, "btn_daily_quest"))}</a>
              <a href="/games" class="btn-storybook sky" data-route="games">🎲 Brain Games</a>
            </div>
          </div>
          <div class="picture-frame">
            ${Art.welcomeScene()}
          </div>
        </div>
      </section>

      ${dividerHtml()}

      <!-- Daily Learning Challenge & Daily Rewards -->
      <section class="grid-2" id="daily-challenge-card" aria-label="Daily Challenge and Rewards">
        <div class="storybook-card gold-tone corner-ornaments">
          ${cornersHtml()}
          <span class="section-kicker">${esc(Support.t(lang, "daily_kicker"))} • ${esc(ageInfo.label)}</span>
          <h2 style="font-size:1.5rem; margin-top:0.25rem;">${esc(daily.title)}</h2>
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
            <div style="background:var(--cream); border:2px solid var(--gold); border-radius:16px; padding:1rem; text-align:center;">
              <div style="font-size:2rem;">⭐</div>
              <strong style="font-size:1.5rem; font-family:var(--font-display);">${state.profile.stars}</strong>
              <div style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">Golden Stars</div>
            </div>
            <div style="background:var(--sage-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem; text-align:center;">
              <div style="font-size:2rem;">🏅</div>
              <strong style="font-size:1.5rem; font-family:var(--font-display);">${earnedBadges.length} / ${(state.progress.badges || []).length || 8}</strong>
              <div style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">Badges Earned • ${state.profile.streak_days}d Streak</div>
            </div>
          </div>
          <div class="mascot-bubble">
            <div class="mascot-avatar-sm">${Art.mascotFace("happy")}</div>
            <div>
              <strong>Pip says:</strong>
              <p style="margin:0; font-size:0.95rem;">"Every story you read and puzzle you try adds sparkles to our woodland library!"</p>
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
        ${headingHtml("Illustrated Story World", "Featured Storybooks", "Tap any book cover to step inside warm paper pages, illustrations, read-aloud narration, and moral cards.")}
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
        ${headingHtml("Curious Learning Realms", "Explore Every Corner", "Tailored automatically to your selected age path—and open to explore freely anytime.")}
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
            <h2 style="font-size:1.75rem;">Woodland Brain Games</h2>
            <p>Sharpen your memory with illustrated card-flip pairs, spot charming forest patterns, and solve gentle riddles with Clover and Pip.</p>
            <a href="/games" class="btn-storybook primary" data-route="games">🧩 Play Brain Games</a>
          </div>
          <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;">
            <div class="storybook-card" style="padding:1rem 1.25rem; text-align:center; min-width:140px;">
              ${Art.iconBadge("cards")}
              <strong style="display:block; margin-top:0.35rem;">Memory Pairs</strong>
            </div>
            <div class="storybook-card" style="padding:1rem 1.25rem; text-align:center; min-width:140px;">
              ${Art.iconBadge("compass")}
              <strong style="display:block; margin-top:0.35rem;">Pattern Trail</strong>
            </div>
          </div>
        </div>
      </section>
    `;

    // Wire Home interactive events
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
          fb.innerHTML = `<div class="feedback-banner success">🌟 Bravo! ${esc(daily.explanation)}</div>`;
          if (!state.progress.daily_completed) {
            await recordReward({
              activity_type: "daily_challenge",
              activity_key: `daily-${level}`,
              title: daily.title,
              module: "daily",
              stars_earned: daily.reward_stars,
            });
          } else {
            Support.playSound("star", state.profile.sound_enabled);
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

    let rightSheetHtml = "";
    let leftIllustration = "";

    if (!onEndingSpread) {
      const page = story.pages[state.storyPageIdx];
      leftIllustration = Art.storyScene(page.scene);
      rightSheetHtml = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span class="book-ribbon">Page ${state.storyPageIdx + 1} of ${totalPages}</span>
            <button type="button" class="btn-storybook small gold" id="btn-read-page">🔊 Read Page Aloud</button>
          </div>
          <h2 style="font-size:1.55rem; margin-top:0.75rem;">${esc(page.heading)}</h2>
          <p class="story-text">${esc(page.text)}</p>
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
            "${esc(story.moral)}"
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
                  🎉 Hooray! You finished <strong>${esc(story.title)}</strong> and earned Golden Stars!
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
          <h1 style="font-family:var(--font-deco); font-size:1.65rem; margin:0;">${esc(story.title)}</h1>
          <span style="font-size:0.9rem; font-weight:700; color:var(--gold);">${esc(AGE_META[story.age_level].label)} • ${esc(story.subtitle)}</span>
        </div>
        <button type="button" class="btn-storybook small" id="btn-stop-speech">🔇 Stop Voice</button>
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

    document.getElementById("btn-read-page")?.addEventListener("click", () => {
      const page = story.pages[state.storyPageIdx];
      Support.speakText(`${page.heading}. ${page.text}`, state.profile.language);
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

    const acornWorkshopHtml =
      moduleKey === "maths"
        ? `
      ${dividerHtml()}
      <section class="storybook-card paper-tone corner-ornaments" aria-label="Interactive Acorn Counting Workshop">
        ${cornersHtml()}
        <span class="section-kicker">Hands-On Activity</span>
        <h2 style="font-size:1.55rem;">Pip's Acorn Counting Table</h2>
        <p>Tap + or − on each basket to practice adding acorns together visually!</p>
        <div class="grid-3" style="align-items:center; text-align:center;">
          <div style="background:var(--sage-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem;">
            <strong>Basket A</strong>
            <div style="font-size:1.45rem; min-height:2.5rem; margin:0.5rem 0;">${"🌰".repeat(state.acornCountA) || "—"}</div>
            <div style="display:flex; justify-content:center; gap:0.5rem;">
              <button type="button" class="btn-storybook small" id="acorn-a-minus">−</button>
              <strong style="font-size:1.25rem; min-width:2rem;">${state.acornCountA}</strong>
              <button type="button" class="btn-storybook small" id="acorn-a-plus">+</button>
            </div>
          </div>
          <div style="background:var(--rose-soft); border:2px solid var(--brown); border-radius:16px; padding:1rem;">
            <strong>Basket B</strong>
            <div style="font-size:1.45rem; min-height:2.5rem; margin:0.5rem 0;">${"🌰".repeat(state.acornCountB) || "—"}</div>
            <div style="display:flex; justify-content:center; gap:0.5rem;">
              <button type="button" class="btn-storybook small" id="acorn-b-minus">−</button>
              <strong style="font-size:1.25rem; min-width:2rem;">${state.acornCountB}</strong>
              <button type="button" class="btn-storybook small" id="acorn-b-plus">+</button>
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
                  <div class="picture-frame" style="padding:1.5rem; background:var(--white);">
                    <div style="max-width:120px; margin:0 auto;">${Art.iconBadge(q.illustration)}</div>
                    <div style="margin-top:0.5rem; font-weight:800; color:var(--gold);">Question ${idx + 1} of ${activePool.length}</div>
                  </div>
                  <div class="mascot-bubble" style="margin-top:1rem; text-align:left;" id="module-mascot-box">
                    <div class="mascot-avatar-sm">${Art.mascotFace("curious")}</div>
                    <div style="font-size:0.93rem;"><strong>Pip says:</strong> "Take your time and tap your favourite answer!"</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                    <span class="book-ribbon">⭐ Reward: ${q.stars_reward} Stars</span>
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
          fb.innerHTML = `<div class="feedback-banner success">🌟 Correct! ${esc(q.fun_fact)}</div>`;
          await recordReward({
            activity_type: "quiz",
            activity_key: `${moduleKey}-${q.id}`,
            title: `${meta.title}: ${q.prompt.slice(0, 48)}`,
            module: moduleKey,
            age_level: q.age_level,
            stars_earned: q.stars_reward,
          });
        } else {
          btn.classList.add("try-again");
          Support.playSound("encourage", state.profile.sound_enabled);
          const msg = Support.randomEncourage(state.profile.language);
          mascot.innerHTML = `<div class="mascot-avatar-sm">${Art.mascotFace("encourage")}</div><div style="font-size:0.93rem;"><strong>Pip smiles:</strong> "${esc(msg)}"</div>`;
          fb.innerHTML = `<div class="feedback-banner encourage">💛 ${esc(msg)} Try another choice!</div>`;
        }
      });
    });

    // Maths acorn workshop buttons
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
     4. BRAIN GAMES (Woodland Memory Pairs + Pattern Trail)
     ======================================================================== */
  function initMemoryDeck() {
    const level = state.profile.age_level;
    const pairCount = level === "explorers" ? 3 : level === "learners" ? 6 : 8;
    const pool = [
      { key: "bear", label: "Pip Bear" },
      { key: "owl", label: "Hootie Owl" },
      { key: "leaf", label: "Sage Leaf" },
      { key: "acorns", label: "Golden Acorn" },
      { key: "bee", label: "Honeybee" },
      { key: "butterfly", label: "Butterfly" },
      { key: "compass", label: "Compass" },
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

    $view.innerHTML = `
      ${headingHtml("Woodland Brain Games", "Memory Pairs & Pattern Trail", "Flip illustrated storybook cards to match woodland pairs and train your focus.")}

      <section class="storybook-card paper-tone corner-ornaments" aria-label="Woodland Memory Game">
        ${cornersHtml()}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.25rem;">
          <div>
            <span class="book-ribbon">${esc(AGE_META[level].label)} Deck (${state.memory.cards.length / 2} Pairs)</span>
            <strong style="margin-left:0.5rem;">Moves: ${state.memory.moves}</strong>
          </div>
          <button type="button" class="btn-storybook small gold" id="btn-reset-memory">🔄 Shuffle New Game</button>
        </div>

        <div class="memory-grid ${colsClass}">
          ${state.memory.cards
            .map((card, i) => {
              const showFront = card.flipped || card.matched;
              return `
              <button type="button" class="memory-tile ${card.flipped ? "flipped" : ""} ${card.matched ? "matched" : ""}" data-card-idx="${i}" ${card.matched ? "disabled" : ""} aria-label="${showFront ? esc(card.label) : "Hidden woodland card"}">
                ${
                  showFront
                    ? `<div style="text-align:center;">${Art.iconBadge(card.key)}<div style="font-size:0.75rem; font-weight:800;">${esc(card.label)}</div></div>`
                    : `<div style="text-align:center; color:var(--gold); font-family:var(--font-deco); font-size:1.4rem;">✦<div style="font-size:0.72rem; color:var(--brown);">CHUL BULL</div></div>`
                }
              </button>`;
            })
            .join("")}
        </div>

        <div id="memory-status" style="margin-top:1.15rem; text-align:center;">
          ${
            state.memory.completed
              ? `<div class="feedback-banner success">🎉 Wonderful memory! You matched every woodland pair in ${state.memory.moves} moves!</div>`
              : `<span style="color:var(--ink-muted); font-weight:700;">Tap any two cards to discover matching woodland friends!</span>`
          }
        </div>
      </section>
    `;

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
     5. MY ADVENTURE SCRAPBOOK (Classic Progress Dashboard)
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
            ${["stories", "gk", "maths", "science", "nature", "games"]
              .map((key) => {
                const s = stats[key] || { count: 0, stars: 0 };
                return `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0.85rem; border:1.5px solid var(--gold); border-radius:12px; background:var(--cream);">
                  <strong style="text-transform:capitalize;">${esc(key)}</strong>
                  <span>${s.count} completed • ⭐ ${s.stars}</span>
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
                    <div style="padding:0.6rem 0.85rem; border:1.5px dashed var(--gold); border-radius:12px; background:var(--white); display:flex; justify-content:space-between; gap:0.5rem;">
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
     6. PARENT & TEACHER ADMIN LIBRARY MANAGER
     ======================================================================== */
  function renderAdmin() {
    $view.innerHTML = `
      ${headingHtml("Parent & Teacher Library Desk", "Curate Stories & Questions", "Add custom tales, create classroom quiz cards, and review the CHUL BULL learning catalog—all in the same classic storybook space.")}

      <section class="grid-2">
        <!-- Add Storybook Form -->
        <form id="admin-story-form" class="storybook-card paper-tone corner-ornaments">
          ${cornersHtml()}
          <h2 style="font-size:1.45rem; margin-bottom:0.85rem;">📖 Add New Storybook</h2>
          <div class="form-grid">
            <div>
              <label class="field-label" for="story-title">Story Title</label>
              <input id="story-title" class="storybook-input" required placeholder="e.g., Barnaby's Rainy Day Tea" />
            </div>
            <div>
              <label class="field-label" for="story-subtitle">Short Subtitle</label>
              <input id="story-subtitle" class="storybook-input" placeholder="A warm story about curiosity" />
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
              <input id="story-moral" class="storybook-input" required placeholder="Kindness makes every rainy day bright." />
            </div>
            <div>
              <label class="field-label" for="story-text">Opening Page Text</label>
              <textarea id="story-text" class="storybook-textarea" required placeholder="Write the opening scene of the storybook..."></textarea>
            </div>
            <button type="submit" class="btn-storybook primary">✨ Publish Storybook</button>
          </div>
        </form>

        <!-- Add Quiz Question Form -->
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
              <input id="q-prompt" class="storybook-input" required placeholder="e.g., Which tree grows from an acorn?" />
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label" for="q-opt-0">Option A (Correct)</label>
                <input id="q-opt-0" class="storybook-input" required placeholder="Oak tree" />
              </div>
              <div>
                <label class="field-label" for="q-opt-1">Option B</label>
                <input id="q-opt-1" class="storybook-input" required placeholder="Coconut palm" />
              </div>
            </div>
            <div>
              <label class="field-label" for="q-opt-2">Option C</label>
              <input id="q-opt-2" class="storybook-input" required placeholder="Cactus" />
            </div>
            <div>
              <label class="field-label" for="q-fact">Encouraging Fun Fact</label>
              <input id="q-fact" class="storybook-input" required placeholder="Mighty oak trees begin as tiny acorns!" />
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
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.65rem 0.9rem; border:1.5px dashed var(--gold); border-radius:12px; background:var(--white);">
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

    document.getElementById("admin-story-form").addEventListener("submit", async (e) => {
      e.preventDefault();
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
    });

    document.getElementById("admin-question-form").addEventListener("submit", async (e) => {
      e.preventDefault();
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

  function renderCurrentPage() {
    switch (state.page) {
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
      default:
        renderHome();
        break;
    }
  }

  async function init() {
    document.getElementById("brand-logo-slot").innerHTML = Art.logoMascot();
    document.getElementById("footer-logo-slot").innerHTML = Art.logoMascot();

    // Global navigation delegation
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

    document.getElementById("btn-sound-toggle").addEventListener("click", async () => {
      await savePreferences({ sound_enabled: !state.profile.sound_enabled });
    });

    document.getElementById("btn-text-toggle").addEventListener("click", async () => {
      await savePreferences({ large_text: !state.profile.large_text });
    });

    document.getElementById("btn-motion-toggle").addEventListener("click", async () => {
      await savePreferences({ calm_motion: !state.profile.calm_motion });
    });

    // Keyboard shortcuts for storybook reading (ArrowLeft / ArrowRight)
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
      state.questions = boot.questions;
      state.dailyChallenges = boot.daily_challenges;
      state.progress = boot.progress;
    } catch (err) {
      $view.innerHTML = `<div class="storybook-card">Could not load storybook data: ${esc(err.message)}</div>`;
      return;
    }

    applyShellPreferences();
    renderCurrentPage();
  }

  init();
})();
