-- CHUL BULL Storybook Learning Universe Database Schema
-- Compatible with SQLite (local & Vercel /tmp) and easily adaptable to PostgreSQL

CREATE TABLE IF NOT EXISTS stories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    age_level TEXT NOT NULL CHECK (age_level IN ('explorers', 'learners', 'champions')),
    cover_theme TEXT NOT NULL DEFAULT 'sage',
    cover_icon TEXT NOT NULL DEFAULT 'bear',
    moral TEXT NOT NULL,
    reading_minutes INTEGER NOT NULL DEFAULT 3,
    featured INTEGER NOT NULL DEFAULT 1,
    pages_json TEXT NOT NULL,
    quiz_json TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    module TEXT NOT NULL CHECK (module IN ('gk', 'maths', 'science', 'nature')),
    age_level TEXT NOT NULL CHECK (age_level IN ('explorers', 'learners', 'champions')),
    prompt TEXT NOT NULL,
    illustration TEXT NOT NULL DEFAULT 'star',
    options_json TEXT NOT NULL,
    correct_index INTEGER NOT NULL,
    fun_fact TEXT NOT NULL,
    stars_reward INTEGER NOT NULL DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS explorer_profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    nickname TEXT NOT NULL DEFAULT 'Little Explorer',
    age_level TEXT NOT NULL DEFAULT 'explorers',
    language TEXT NOT NULL DEFAULT 'en',
    theme_mode TEXT NOT NULL DEFAULT 'day',
    sound_enabled INTEGER NOT NULL DEFAULT 1,
    calm_motion INTEGER NOT NULL DEFAULT 0,
    large_text INTEGER NOT NULL DEFAULT 0,
    stars INTEGER NOT NULL DEFAULT 15,
    streak_days INTEGER NOT NULL DEFAULT 1,
    last_daily_date TEXT DEFAULT '',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS progress_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    activity_type TEXT NOT NULL,
    activity_key TEXT NOT NULL,
    title TEXT NOT NULL,
    module TEXT NOT NULL,
    age_level TEXT NOT NULL,
    stars_earned INTEGER NOT NULL DEFAULT 0,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS earned_badges (
    badge_key TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS login_attempts (
    ip_address TEXT PRIMARY KEY,
    failed_count INTEGER NOT NULL DEFAULT 0,
    window_start INTEGER NOT NULL DEFAULT 0,
    locked_until INTEGER NOT NULL DEFAULT 0
);
