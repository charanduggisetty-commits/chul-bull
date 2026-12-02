"""Database helpers for CHUL BULL using SQLite with serverless-safe fallback."""

from __future__ import annotations

import json
import os
import sqlite3
from contextlib import contextmanager
from datetime import date
from pathlib import Path
import tempfile
import threading
from typing import Any, Iterator

from seed_data import BADGE_CATALOG, SEED_QUESTIONS, SEED_STORIES

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_PATH = BASE_DIR / "schema.sql"
_DB_LOCK = threading.Lock()
_INIT_DONE_FOR: set[str] = set()


def resolve_db_path() -> Path:
    """Resolve a writable SQLite file path for local or serverless execution."""
    env_path = os.environ.get("CHULBULL_DB_PATH")
    if env_path:
        path = Path(env_path)
        path.parent.mkdir(parents=True, exist_ok=True)
        return path

    # Vercel serverless environments mount the project directory read-only.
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


def init_db() -> None:
    """Initialize tables and populate seed stories, questions, and profile once."""
    db_key = str(resolve_db_path())
    if db_key in _INIT_DONE_FOR:
        return

    with _DB_LOCK:
        if db_key in _INIT_DONE_FOR:
            return
        schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
        with get_connection() as conn:
            conn.executescript(schema_sql)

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

            question_count = conn.execute("SELECT COUNT(*) FROM questions").fetchone()[0]
            if question_count == 0:
                for q in SEED_QUESTIONS:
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
                        id, nickname, age_level, language, sound_enabled,
                        calm_motion, large_text, stars, streak_days, last_daily_date
                    ) VALUES (1, 'Little Explorer', 'explorers', 'en', 1, 0, 0, 15, 1, '')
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
    return {
        "id": row["id"],
        "slug": row["slug"],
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


def get_profile() -> dict[str, Any]:
    init_db()
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM explorer_profile WHERE id = 1").fetchone()
        return {
            "nickname": row["nickname"],
            "age_level": row["age_level"],
            "language": row["language"],
            "sound_enabled": bool(row["sound_enabled"]),
            "calm_motion": bool(row["calm_motion"]),
            "large_text": bool(row["large_text"]),
            "stars": row["stars"],
            "streak_days": row["streak_days"],
            "last_daily_date": row["last_daily_date"] or "",
        }


def update_profile(payload: dict[str, Any]) -> dict[str, Any]:
    init_db()
    current = get_profile()
    nickname = str(payload.get("nickname", current["nickname"])).strip()[:32] or "Little Explorer"
    age_level = payload.get("age_level", current["age_level"])
    if age_level not in ("explorers", "learners", "champions"):
        age_level = current["age_level"]
    language = payload.get("language", current["language"])
    if language not in ("en", "te", "hi", "ta", "kn"):
        language = current["language"]
    sound_enabled = 1 if payload.get("sound_enabled", current["sound_enabled"]) else 0
    calm_motion = 1 if payload.get("calm_motion", current["calm_motion"]) else 0
    large_text = 1 if payload.get("large_text", current["large_text"]) else 0

    with get_connection() as conn:
        conn.execute(
            """
            UPDATE explorer_profile
            SET nickname = ?, age_level = ?, language = ?, sound_enabled = ?,
                calm_motion = ?, large_text = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = 1
            """,
            (nickname, age_level, language, sound_enabled, calm_motion, large_text),
        )
        conn.commit()
    return get_profile()


def list_stories(age_level: str | None = None) -> list[dict[str, Any]]:
    init_db()
    with get_connection() as conn:
        if age_level in ("explorers", "learners", "champions"):
            rows = conn.execute(
                "SELECT * FROM stories WHERE age_level = ? ORDER BY id ASC",
                (age_level,),
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM stories ORDER BY id ASC").fetchall()
        return [_serialize_story(r) for r in rows]


def get_story_by_id_or_slug(identifier: str) -> dict[str, Any] | None:
    init_db()
    with get_connection() as conn:
        if identifier.isdigit():
            row = conn.execute("SELECT * FROM stories WHERE id = ?", (int(identifier),)).fetchone()
        else:
            row = conn.execute("SELECT * FROM stories WHERE slug = ?", (identifier,)).fetchone()
        return _serialize_story(row) if row else None


def list_questions(module: str | None = None, age_level: str | None = None) -> list[dict[str, Any]]:
    init_db()
    clauses = []
    params: list[Any] = []
    if module in ("gk", "maths", "science", "nature"):
        clauses.append("module = ?")
        params.append(module)
    if age_level in ("explorers", "learners", "champions"):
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
        "recent_logs": [dict(r) for r in logs],
        "badges": catalog_with_status,
        "earned_badge_count": len(earned_keys),
        "module_stats": module_stats,
    }


def record_activity(payload: dict[str, Any]) -> dict[str, Any]:
    init_db()
    activity_type = str(payload.get("activity_type", "quiz"))[:40]
    activity_key = str(payload.get("activity_key", "general"))[:80]
    title = str(payload.get("title", "Learning Adventure"))[:120]
    module = str(payload.get("module", "gk"))[:30]
    age_level = str(payload.get("age_level", "explorers"))
    if age_level not in ("explorers", "learners", "champions"):
        age_level = "explorers"
    stars_earned = max(0, min(50, int(payload.get("stars_earned", 5))))

    badge_map = {
        "stories": "story_explorer",
        "gk": "gk_owl",
        "maths": "maths_wizard",
        "science": "science_spark",
        "nature": "nature_friend",
        "games": "memory_master",
        "daily": "daily_star",
    }
    newly_unlocked: list[dict[str, Any]] = []

    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO progress_log (activity_type, activity_key, title, module, age_level, stars_earned)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (activity_type, activity_key, title, module, age_level, stars_earned),
        )

        today_str = date.today().isoformat()
        if module == "daily":
            row = conn.execute(
                "SELECT last_daily_date, streak_days FROM explorer_profile WHERE id = 1"
            ).fetchone()
            new_streak = row["streak_days"]
            if row["last_daily_date"] != today_str:
                new_streak = (row["streak_days"] or 0) + (1 if row["last_daily_date"] else 0)
                if new_streak < 1:
                    new_streak = 1
            conn.execute(
                """
                UPDATE explorer_profile
                SET stars = stars + ?, last_daily_date = ?, streak_days = ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = 1
                """,
                (stars_earned, today_str, new_streak),
            )
        else:
            conn.execute(
                """
                UPDATE explorer_profile
                SET stars = stars + ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = 1
                """,
                (stars_earned,),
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
    summary["stars_just_earned"] = stars_earned
    return summary


def create_story(payload: dict[str, Any]) -> dict[str, Any]:
    init_db()
    title = str(payload.get("title", "")).strip()
    subtitle = str(payload.get("subtitle", "")).strip() or "A newly added CHUL BULL adventure"
    age_level = payload.get("age_level", "explorers")
    if age_level not in ("explorers", "learners", "champions"):
        age_level = "explorers"
    cover_theme = payload.get("cover_theme", "sage")
    if cover_theme not in ("sage", "sky", "rose", "gold"):
        cover_theme = "sage"
    cover_icon = payload.get("cover_icon", "bear")
    moral = str(payload.get("moral", "")).strip() or "Curiosity and kindness light every path."
    reading_minutes = max(1, min(15, int(payload.get("reading_minutes", 3))))

    raw_slug = "-".join(title.lower().split())
    slug = "".join(ch for ch in raw_slug if ch.isalnum() or ch == "-") or "custom-story"

    pages = payload.get("pages")
    if not isinstance(pages, list) or len(pages) == 0:
        pages = [
            {
                "scene": "meadow",
                "heading": title,
                "text": str(payload.get("story_text", "")).strip()
                or "Once upon a time in Whispering Woods, little friends discovered something magical together.",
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
    init_db()
    module = payload.get("module", "gk")
    if module not in ("gk", "maths", "science", "nature"):
        module = "gk"
    age_level = payload.get("age_level", "explorers")
    if age_level not in ("explorers", "learners", "champions"):
        age_level = "explorers"
    prompt = str(payload.get("prompt", "")).strip()
    options = payload.get("options", [])
    if not isinstance(options, list) or len(options) < 2:
        raise ValueError("At least two answer options are required.")
    options = [str(opt).strip() for opt in options[:4]]
    correct_index = max(0, min(len(options) - 1, int(payload.get("correct_index", 0))))
    fun_fact = str(payload.get("fun_fact", "")).strip() or "Great curiosity helps our minds grow!"
    illustration = str(payload.get("illustration", "star")).strip() or "star"
    stars_reward = max(1, min(20, int(payload.get("stars_reward", 5))))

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
