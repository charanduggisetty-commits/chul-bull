"""Database helpers for CHUL BULL using SQLite with serverless-safe fallback."""

from __future__ import annotations

import json
import os
import sqlite3
import tempfile
import threading
import time
from contextlib import contextmanager
from datetime import date, timedelta
from pathlib import Path
from typing import Any, Iterator

from seed_data import (
    BADGE_CATALOG,
    REACTION_CLIPS,
    SEED_QUESTIONS,
    SEED_STORIES,
    SEED_STORYTIME,
    STORY_TELUGU_LOCALIZATIONS,
)

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_PATH = BASE_DIR / "schema.sql"
AUDIO_STORYTIME_DIR = BASE_DIR / "static" / "audio" / "storytime"

_DB_LOCK = threading.Lock()
_INIT_DONE_FOR: set[str] = set()

VALID_AGE_LEVELS = ("explorers", "learners", "champions")
VALID_LANGUAGES = ("en", "te", "hi", "ta", "kn")
VALID_THEMES = ("day", "night")
VALID_MODULES = ("gk", "maths", "science", "nature")
VALID_COVER_THEMES = ("sage", "sky", "rose", "gold")
VALID_COVER_ICONS = ("bear", "owl", "book", "boat", "leaf", "compass", "bridge", "star")

LOGIN_MAX_ATTEMPTS = 5
LOGIN_WINDOW_SECONDS = 15 * 60


def resolve_db_path() -> Path:
    """Resolve a writable SQLite file path for local or serverless execution."""
    env_path = os.environ.get("CHULBULL_DB_PATH")
    if env_path:
        path = Path(env_path)
        path.parent.mkdir(parents=True, exist_ok=True)
        return path

    if os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"):
        tmp_dir = Path(tempfile.gettempdir())
        tmp_dir.mkdir(parents=True, exist_ok=True)
        return tmp_dir / "chulbull.db"

    local_dir = BASE_DIR / "data"
    try:
        local_dir.mkdir(parents=True, exist_ok=True)
        return local_dir / "chulbull.db"
    except OSError:
        tmp_dir = Path(tempfile.gettempdir())
        tmp_dir.mkdir(parents=True, exist_ok=True)
        return tmp_dir / "chulbull.db"


@contextmanager
def get_connection() -> Iterator[sqlite3.Connection]:
    """Yield a SQLite connection and guarantee it is closed on exit."""
    db_path = resolve_db_path()
    conn = sqlite3.connect(str(db_path), timeout=15.0)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def _parse_int(value: Any, field_name: str, default: int, min_val: int, max_val: int) -> int:
    if value is None or value == "":
        return default
    if isinstance(value, bool):
        raise ValueError(f"'{field_name}' must be a whole number.")
    try:
        parsed = int(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"'{field_name}' must be a whole number.") from exc
    if parsed < min_val or parsed > max_val:
        raise ValueError(f"'{field_name}' must be between {min_val} and {max_val}.")
    return parsed


def _clean_text(value: Any, max_len: int) -> str:
    text = str(value or "").replace("\x00", "").strip()
    return text[:max_len]


def _assert_child_safe_text(text: str, field_name: str) -> str:
    lowered = text.lower()
    unsafe_markers = ("http://", "https://", "www.", "javascript:", "<script", "<iframe", "onerror=", "onload=")
    if any(marker in lowered for marker in unsafe_markers):
        raise ValueError(f"'{field_name}' cannot contain external links or script markup for child safety.")
    return text


def init_db() -> None:
    """Initialize tables, run safe column migrations, and populate seed content once."""
    db_key = str(resolve_db_path())
    if db_key in _INIT_DONE_FOR:
        return

    with _DB_LOCK:
        if db_key in _INIT_DONE_FOR:
            return
        schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
        with get_connection() as conn:
            conn.executescript(schema_sql)

            # Safe migration for existing databases lacking theme_mode
            cols = {
                row["name"]
                for row in conn.execute("PRAGMA table_info(explorer_profile)").fetchall()
            }
            if "theme_mode" not in cols:
                conn.execute(
                    "ALTER TABLE explorer_profile ADD COLUMN theme_mode TEXT NOT NULL DEFAULT 'day'"
                )

            story_count = conn.execute("SELECT COUNT(*) FROM stories").fetchone()[0]
            if story_count == 0:
                for story in SEED_STORIES:
                    conn.execute(
                        """
                        INSERT INTO stories (
                            slug, title, subtitle, age_level, cover_theme, cover_icon,
                            moral, reading_minutes, featured, pages_json, quiz_json
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            story["slug"],
                            story["title"],
                            story["subtitle"],
                            story["age_level"],
                            story["cover_theme"],
                            story["cover_icon"],
                            story["moral"],
                            story["reading_minutes"],
                            story["featured"],
                            json.dumps(story["pages"]),
                            json.dumps(story["quiz"]),
                        ),
                    )

            for q in SEED_QUESTIONS:
                exists_q = conn.execute(
                    "SELECT 1 FROM questions WHERE module = ? AND age_level = ? AND prompt = ?",
                    (q["module"], q["age_level"], q["prompt"]),
                ).fetchone()
                if not exists_q:
                    conn.execute(
                        """
                        INSERT INTO questions (
                            module, age_level, prompt, illustration, options_json,
                            correct_index, fun_fact, stars_reward
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            q["module"],
                            q["age_level"],
                            q["prompt"],
                            q["illustration"],
                            json.dumps(q["options"]),
                            q["correct_index"],
                            q["fun_fact"],
                            q["stars_reward"],
                        ),
                    )

            profile_exists = conn.execute(
                "SELECT COUNT(*) FROM explorer_profile WHERE id = 1"
            ).fetchone()[0]
            if profile_exists == 0:
                conn.execute(
                    """
                    INSERT INTO explorer_profile (
                        id, nickname, age_level, language, theme_mode, sound_enabled,
                        calm_motion, large_text, stars, streak_days, last_daily_date
                    ) VALUES (1, 'Little Explorer', 'explorers', 'en', 'day', 1, 0, 0, 15, 1, '')
                    """
                )

            badge_exists = conn.execute(
                "SELECT COUNT(*) FROM earned_badges WHERE badge_key = 'first_spark'"
            ).fetchone()[0]
            if badge_exists == 0:
                first_badge = BADGE_CATALOG[0]
                conn.execute(
                    """
                    INSERT INTO earned_badges (badge_key, title, description, icon)
                    VALUES (?, ?, ?, ?)
                    """,
                    (
                        first_badge["badge_key"],
                        first_badge["title"],
                        first_badge["description"],
                        first_badge["icon"],
                    ),
                )
            conn.commit()
        _INIT_DONE_FOR.add(db_key)


def _serialize_story(row: sqlite3.Row) -> dict[str, Any]:
    slug = row["slug"]
    return {
        "id": row["id"],
        "slug": slug,
        "title": row["title"],
        "subtitle": row["subtitle"],
        "age_level": row["age_level"],
        "cover_theme": row["cover_theme"],
        "cover_icon": row["cover_icon"],
        "moral": row["moral"],
        "reading_minutes": row["reading_minutes"],
        "featured": bool(row["featured"]),
        "pages": json.loads(row["pages_json"]),
        "quiz": json.loads(row["quiz_json"]),
        "te_localization": STORY_TELUGU_LOCALIZATIONS.get(slug),
        "created_at": row["created_at"],
    }


def _serialize_question(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "module": row["module"],
        "age_level": row["age_level"],
        "prompt": row["prompt"],
        "illustration": row["illustration"],
        "options": json.loads(row["options_json"]),
        "correct_index": row["correct_index"],
        "fun_fact": row["fun_fact"],
        "stars_reward": row["stars_reward"],
        "created_at": row["created_at"],
    }


def list_storytime() -> list[dict[str, Any]]:
    """Return original Story Time rhymes & short stories with optional recorded audio URL."""
    items: list[dict[str, Any]] = []
    for entry in SEED_STORYTIME:
        recorded_url = ""
        for ext in ("mp3", "wav", "ogg", "m4a"):
            candidate = AUDIO_STORYTIME_DIR / f"{entry['slug']}.{ext}"
            if candidate.is_file():
                recorded_url = f"/static/audio/storytime/{entry['slug']}.{ext}"
                break
        items.append({**entry, "recorded_audio_url": recorded_url})
    return items


def get_profile() -> dict[str, Any]:
    init_db()
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM explorer_profile WHERE id = 1").fetchone()
        return {
            "nickname": row["nickname"],
            "age_level": row["age_level"],
            "language": row["language"],
            "theme_mode": row["theme_mode"] if "theme_mode" in row.keys() else "day",
            "sound_enabled": bool(row["sound_enabled"]),
            "calm_motion": bool(row["calm_motion"]),
            "large_text": bool(row["large_text"]),
            "stars": row["stars"],
            "streak_days": row["streak_days"],
            "last_daily_date": row["last_daily_date"] or "",
        }


def update_profile(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Invalid preferences payload.")
    init_db()
    current = get_profile()

    if "nickname" in payload:
        nickname = _assert_child_safe_text(_clean_text(payload.get("nickname"), 32), "nickname")
        if not nickname:
            raise ValueError("Nickname cannot be empty.")
    else:
        nickname = current["nickname"]

    age_level = payload.get("age_level", current["age_level"])
    if age_level not in VALID_AGE_LEVELS:
        raise ValueError("Invalid age level.")

    language = payload.get("language", current["language"])
    if language not in VALID_LANGUAGES:
        raise ValueError("Invalid language.")

    theme_mode = payload.get("theme_mode", current["theme_mode"])
    if theme_mode not in VALID_THEMES:
        raise ValueError("Invalid theme mode.")

    sound_enabled = 1 if bool(payload.get("sound_enabled", current["sound_enabled"])) else 0
    calm_motion = 1 if bool(payload.get("calm_motion", current["calm_motion"])) else 0
    large_text = 1 if bool(payload.get("large_text", current["large_text"])) else 0

    with get_connection() as conn:
        conn.execute(
            """
            UPDATE explorer_profile
            SET nickname = ?, age_level = ?, language = ?, theme_mode = ?, sound_enabled = ?,
                calm_motion = ?, large_text = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = 1
            """,
            (nickname, age_level, language, theme_mode, sound_enabled, calm_motion, large_text),
        )
        conn.commit()
    return get_profile()


def list_stories(age_level: str | None = None) -> list[dict[str, Any]]:
    init_db()
    with get_connection() as conn:
        if age_level in VALID_AGE_LEVELS:
            rows = conn.execute(
                "SELECT * FROM stories WHERE age_level = ? ORDER BY id ASC",
                (age_level,),
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM stories ORDER BY id ASC").fetchall()
        return [_serialize_story(r) for r in rows]


def get_story_by_id_or_slug(identifier: str) -> dict[str, Any] | None:
    init_db()
    clean_id = _clean_text(identifier, 120)
    if not clean_id:
        return None
    with get_connection() as conn:
        if clean_id.isdigit():
            row = conn.execute("SELECT * FROM stories WHERE id = ?", (int(clean_id),)).fetchone()
        else:
            row = conn.execute("SELECT * FROM stories WHERE slug = ?", (clean_id,)).fetchone()
        return _serialize_story(row) if row else None


def list_questions(module: str | None = None, age_level: str | None = None) -> list[dict[str, Any]]:
    init_db()
    clauses = []
    params: list[Any] = []
    if module in VALID_MODULES:
        clauses.append("module = ?")
        params.append(module)
    if age_level in VALID_AGE_LEVELS:
        clauses.append("age_level = ?")
        params.append(age_level)
    where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    with get_connection() as conn:
        rows = conn.execute(
            f"SELECT * FROM questions {where_sql} ORDER BY id ASC",
            tuple(params),
        ).fetchall()
        return [_serialize_question(r) for r in rows]


def get_progress_summary() -> dict[str, Any]:
    init_db()
    profile = get_profile()
    with get_connection() as conn:
        logs = conn.execute(
            "SELECT * FROM progress_log ORDER BY id DESC LIMIT 30"
        ).fetchall()
        completed_rows = conn.execute(
            "SELECT DISTINCT activity_key FROM progress_log"
        ).fetchall()
        badges = conn.execute(
            "SELECT * FROM earned_badges ORDER BY earned_at ASC"
        ).fetchall()
        counts_rows = conn.execute(
            "SELECT module, COUNT(*) as cnt, COALESCE(SUM(stars_earned), 0) as stars FROM progress_log GROUP BY module"
        ).fetchall()

    module_stats = {row["module"]: {"count": row["cnt"], "stars": row["stars"]} for row in counts_rows}
    earned_keys = {b["badge_key"] for b in badges}
    catalog_with_status = [
        {**badge, "earned": badge["badge_key"] in earned_keys}
        for badge in BADGE_CATALOG
    ]

    return {
        "profile": profile,
        "today": date.today().isoformat(),
        "daily_completed": profile["last_daily_date"] == date.today().isoformat(),
        "completed_keys": [r["activity_key"] for r in completed_rows],
        "recent_logs": [dict(r) for r in logs],
        "badges": catalog_with_status,
        "earned_badge_count": len(earned_keys),
        "module_stats": module_stats,
    }


def record_activity(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Invalid activity payload.")
    init_db()

    activity_type = _clean_text(payload.get("activity_type", "quiz"), 40) or "quiz"
    activity_key = _clean_text(payload.get("activity_key", "general"), 80) or "general"
    title = _clean_text(payload.get("title", "Learning Adventure"), 120) or "Learning Adventure"
    module = _clean_text(payload.get("module", "gk"), 30) or "gk"
    if module not in (*VALID_MODULES, "stories", "storytime", "games", "daily"):
        raise ValueError("Invalid module name.")

    age_level = payload.get("age_level", "explorers")
    if age_level not in VALID_AGE_LEVELS:
        raise ValueError("Invalid age level.")

    requested_stars = _parse_int(payload.get("stars_earned", 5), "stars_earned", 5, 0, 25)

    badge_map = {
        "stories": "story_explorer",
        "storytime": "storytime_listener",
        "gk": "gk_owl",
        "maths": "maths_wizard",
        "science": "science_spark",
        "nature": "nature_friend",
        "games": "memory_master",
        "daily": "daily_star",
    }
    newly_unlocked: list[dict[str, Any]] = []
    today_date = date.today()
    today_str = today_date.isoformat()
    yesterday_str = (today_date - timedelta(days=1)).isoformat()
    already_completed = False
    awarded_stars = requested_stars

    with get_connection() as conn:
        if module == "daily":
            row = conn.execute(
                "SELECT last_daily_date, streak_days FROM explorer_profile WHERE id = 1"
            ).fetchone()
            last_daily = row["last_daily_date"] or ""
            if last_daily == today_str:
                already_completed = True
                awarded_stars = 0
            else:
                if last_daily == yesterday_str:
                    new_streak = (row["streak_days"] or 0) + 1
                else:
                    new_streak = 1
                conn.execute(
                    """
                    INSERT INTO progress_log (activity_type, activity_key, title, module, age_level, stars_earned)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (activity_type, f"{activity_key}-{today_str}", title, module, age_level, awarded_stars),
                )
                conn.execute(
                    """
                    UPDATE explorer_profile
                    SET stars = stars + ?, last_daily_date = ?, streak_days = ?, updated_at = CURRENT_TIMESTAMP
                    WHERE id = 1
                    """,
                    (awarded_stars, today_str, new_streak),
                )
        else:
            # Prevent duplicate star farming on the exact same question/story/storytime entry.
            dedupe_key = f"{activity_key}-{today_str}" if module == "games" else activity_key
            existing_done = conn.execute(
                "SELECT 1 FROM progress_log WHERE activity_key = ?",
                (dedupe_key,),
            ).fetchone()
            if existing_done:
                already_completed = True
                awarded_stars = 0
            else:
                conn.execute(
                    """
                    INSERT INTO progress_log (activity_type, activity_key, title, module, age_level, stars_earned)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (activity_type, dedupe_key, title, module, age_level, awarded_stars),
                )
                conn.execute(
                    """
                    UPDATE explorer_profile
                    SET stars = stars + ?, updated_at = CURRENT_TIMESTAMP
                    WHERE id = 1
                    """,
                    (awarded_stars,),
                )

        badge_key = badge_map.get(module)
        if badge_key:
            exists = conn.execute(
                "SELECT 1 FROM earned_badges WHERE badge_key = ?", (badge_key,)
            ).fetchone()
            if not exists:
                meta = next((b for b in BADGE_CATALOG if b["badge_key"] == badge_key), None)
                if meta:
                    conn.execute(
                        """
                        INSERT INTO earned_badges (badge_key, title, description, icon)
                        VALUES (?, ?, ?, ?)
                        """,
                        (meta["badge_key"], meta["title"], meta["description"], meta["icon"]),
                    )
                    newly_unlocked.append(meta)
        conn.commit()

    summary = get_progress_summary()
    summary["newly_unlocked"] = newly_unlocked
    summary["stars_just_earned"] = awarded_stars
    summary["already_completed"] = already_completed
    return summary


def create_story(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Invalid story payload.")
    init_db()

    title = _assert_child_safe_text(_clean_text(payload.get("title"), 100), "title")
    if len(title) < 2:
        raise ValueError("Story title must be at least 2 characters.")
    subtitle = _assert_child_safe_text(
        _clean_text(payload.get("subtitle"), 160) or "A newly added CHUL BULL adventure",
        "subtitle",
    )

    age_level = payload.get("age_level", "explorers")
    if age_level not in VALID_AGE_LEVELS:
        raise ValueError("Invalid age level.")

    cover_theme = payload.get("cover_theme", "sage")
    if cover_theme not in VALID_COVER_THEMES:
        raise ValueError("Invalid cover theme.")

    cover_icon = payload.get("cover_icon", "bear")
    if cover_icon not in VALID_COVER_ICONS:
        cover_icon = "bear"

    moral = _assert_child_safe_text(_clean_text(payload.get("moral"), 220), "moral")
    if len(moral) < 3:
        raise ValueError("Moral lesson must be at least 3 characters.")

    reading_minutes = _parse_int(payload.get("reading_minutes", 3), "reading_minutes", 3, 1, 15)

    raw_slug = "-".join(title.lower().split())
    slug = "".join(ch for ch in raw_slug if ch.isalnum() or ch == "-") or "custom-story"

    pages = payload.get("pages")
    if not isinstance(pages, list) or len(pages) == 0:
        story_text = _assert_child_safe_text(_clean_text(payload.get("story_text"), 2500), "story_text")
        if len(story_text) < 10:
            raise ValueError("Story text must be at least 10 characters.")
        pages = [
            {
                "scene": "meadow",
                "heading": title,
                "text": story_text,
            }
        ]

    quiz = payload.get("quiz")
    if not isinstance(quiz, list) or len(quiz) == 0:
        quiz = [
            {
                "prompt": f"What was the special lesson of '{title}'?",
                "options": [moral, "Never ask questions", "Always rush ahead"],
                "correct_index": 0,
                "explanation": f"Remember: {moral}",
            }
        ]

    with get_connection() as conn:
        existing = conn.execute("SELECT COUNT(*) FROM stories WHERE slug LIKE ?", (f"{slug}%",)).fetchone()[0]
        if existing:
            slug = f"{slug}-{existing + 1}"
        cursor = conn.execute(
            """
            INSERT INTO stories (
                slug, title, subtitle, age_level, cover_theme, cover_icon,
                moral, reading_minutes, featured, pages_json, quiz_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
            """,
            (
                slug,
                title,
                subtitle,
                age_level,
                cover_theme,
                cover_icon,
                moral,
                reading_minutes,
                json.dumps(pages),
                json.dumps(quiz),
            ),
        )
        conn.commit()
        new_id = cursor.lastrowid
    return get_story_by_id_or_slug(str(new_id))  # type: ignore[return-value]


def delete_story(story_id: int) -> bool:
    init_db()
    with get_connection() as conn:
        cur = conn.execute("DELETE FROM stories WHERE id = ?", (story_id,))
        conn.commit()
        return cur.rowcount > 0


def create_question(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Invalid question payload.")
    init_db()

    module = payload.get("module", "gk")
    if module not in VALID_MODULES:
        raise ValueError("Invalid learning module.")

    age_level = payload.get("age_level", "explorers")
    if age_level not in VALID_AGE_LEVELS:
        raise ValueError("Invalid age level.")

    prompt = _assert_child_safe_text(_clean_text(payload.get("prompt"), 260), "prompt")
    if len(prompt) < 4:
        raise ValueError("Question prompt must be at least 4 characters.")

    raw_options = payload.get("options", [])
    if not isinstance(raw_options, list):
        raise ValueError("Options must be a list.")
    options = [
        _assert_child_safe_text(_clean_text(opt, 120), "option")
        for opt in raw_options[:4]
        if _clean_text(opt, 120)
    ]
    if len(options) < 2:
        raise ValueError("At least two non-empty answer options are required.")

    correct_index = _parse_int(
        payload.get("correct_index", 0), "correct_index", 0, 0, len(options) - 1
    )
    fun_fact = _assert_child_safe_text(
        _clean_text(payload.get("fun_fact"), 280) or "Great curiosity helps our minds grow!",
        "fun_fact",
    )
    illustration = _clean_text(payload.get("illustration", "star"), 40) or "star"
    stars_reward = _parse_int(payload.get("stars_reward", 5), "stars_reward", 5, 1, 20)

    with get_connection() as conn:
        cur = conn.execute(
            """
            INSERT INTO questions (
                module, age_level, prompt, illustration, options_json,
                correct_index, fun_fact, stars_reward
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                module,
                age_level,
                prompt,
                illustration,
                json.dumps(options),
                correct_index,
                fun_fact,
                stars_reward,
            ),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM questions WHERE id = ?", (cur.lastrowid,)).fetchone()
    return _serialize_question(row)


def delete_question(question_id: int) -> bool:
    init_db()
    with get_connection() as conn:
        cur = conn.execute("DELETE FROM questions WHERE id = ?", (question_id,))
        conn.commit()
        return cur.rowcount > 0


def reset_progress() -> dict[str, Any]:
    init_db()
    with get_connection() as conn:
        conn.execute("DELETE FROM progress_log")
        conn.execute("DELETE FROM earned_badges WHERE badge_key != 'first_spark'")
        conn.execute(
            """
            UPDATE explorer_profile
            SET stars = 15, streak_days = 1, last_daily_date = '', updated_at = CURRENT_TIMESTAMP
            WHERE id = 1
            """
        )
        conn.commit()
    return get_progress_summary()


# --- Server-Side Login Rate Limiting ---


def check_login_rate_limit(ip_address: str) -> tuple[bool, int]:
    """Return (allowed, retry_after_seconds) for login attempts from an IP."""
    init_db()
    now = int(time.time())
    with get_connection() as conn:
        row = conn.execute(
            "SELECT failed_count, window_start, locked_until FROM login_attempts WHERE ip_address = ?",
            (ip_address,),
        ).fetchone()
        if not row:
            return True, 0
        if row["locked_until"] and row["locked_until"] > now:
            return False, row["locked_until"] - now
        if now - row["window_start"] > LOGIN_WINDOW_SECONDS:
            conn.execute("DELETE FROM login_attempts WHERE ip_address = ?", (ip_address,))
            conn.commit()
            return True, 0
        return True, 0


def record_login_failure(ip_address: str) -> tuple[int, int]:
    """Record a failed login attempt and return (remaining_attempts, retry_after_seconds)."""
    init_db()
    now = int(time.time())
    with get_connection() as conn:
        row = conn.execute(
            "SELECT failed_count, window_start FROM login_attempts WHERE ip_address = ?",
            (ip_address,),
        ).fetchone()
        if not row or (now - row["window_start"] > LOGIN_WINDOW_SECONDS):
            failed_count = 1
            window_start = now
        else:
            failed_count = row["failed_count"] + 1
            window_start = row["window_start"]

        locked_until = (now + LOGIN_WINDOW_SECONDS) if failed_count >= LOGIN_MAX_ATTEMPTS else 0
        conn.execute(
            """
            INSERT INTO login_attempts (ip_address, failed_count, window_start, locked_until)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(ip_address) DO UPDATE SET
                failed_count = excluded.failed_count,
                window_start = excluded.window_start,
                locked_until = excluded.locked_until
            """,
            (ip_address, failed_count, window_start, locked_until),
        )
        conn.commit()
    remaining = max(0, LOGIN_MAX_ATTEMPTS - failed_count)
    retry_after = LOGIN_WINDOW_SECONDS if locked_until else 0
    return remaining, retry_after


def clear_login_failures(ip_address: str) -> None:
    init_db()
    with get_connection() as conn:
        conn.execute("DELETE FROM login_attempts WHERE ip_address = ?", (ip_address,))
        conn.commit()
