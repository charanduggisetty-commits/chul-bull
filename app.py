"""CHUL BULL — Classic Storybook Learning Universe (Flask + SQLite)."""

from __future__ import annotations

from datetime import timedelta
from functools import wraps
import hmac
import os
from pathlib import Path
import secrets
import tempfile
import time
from flask import Flask, Response, jsonify, render_template, request, session
from werkzeug.security import check_password_hash

import db
from seed_data import DAILY_CHALLENGES, REACTION_CLIPS
import tom_buddy

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["JSON_SORT_KEYS"] = False
app.config["MAX_CONTENT_LENGTH"] = 256 * 1024  # 256 KB max request size
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = bool(os.environ.get("VERCEL") or os.environ.get("HTTPS_ONLY"))
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(hours=4)


def _resolve_secret_key() -> str:
    env_key = os.environ.get("CHULBULL_SECRET_KEY", "").strip()
    if env_key:
        return env_key

    key_dir = db.resolve_db_path().parent
    key_file = key_dir / ".chulbull_secret_key"
    try:
        if key_file.is_file():
            stored = key_file.read_text(encoding="utf-8").strip()
            if len(stored) >= 32:
                return stored
        generated = secrets.token_hex(32)
        key_file.write_text(generated, encoding="utf-8")
        return generated
    except OSError:
        tmp_key = Path(tempfile.gettempdir()) / ".chulbull_secret_key"
        if tmp_key.is_file():
            return tmp_key.read_text(encoding="utf-8").strip()
        generated = secrets.token_hex(32)
        tmp_key.write_text(generated, encoding="utf-8")
        return generated


app.secret_key = _resolve_secret_key()


def _is_production() -> bool:
    return bool(os.environ.get("VERCEL") or os.environ.get("CHULBULL_ENV") == "production")


def _admin_password_configured() -> bool:
    return bool(
        os.environ.get("CHULBULL_ADMIN_PASSWORD_HASH", "").strip()
        or os.environ.get("CHULBULL_ADMIN_PASSWORD", "").strip()
        or not _is_production()
    )


def _verify_admin_password(candidate: str) -> bool:
    if not candidate:
        return False
    pw_hash = os.environ.get("CHULBULL_ADMIN_PASSWORD_HASH", "").strip()
    if pw_hash:
        return check_password_hash(pw_hash, candidate)
    env_pw = os.environ.get("CHULBULL_ADMIN_PASSWORD", "").strip()
    if env_pw:
        return hmac.compare_digest(candidate, env_pw)
    if not _is_production():
        return hmac.compare_digest(candidate, "chulbull-parent")
    return False


def _client_ip() -> str:
    forwarded = request.headers.get("X-Forwarded-For", "").split(",")[0].strip()
    return (forwarded or request.remote_addr or "unknown")[:64]


def _get_or_create_csrf() -> str:
    token = session.get("csrf_token")
    if not token:
        token = secrets.token_urlsafe(32)
        session["csrf_token"] = token
    return token


def _verify_csrf() -> bool:
    expected = session.get("csrf_token", "")
    provided = request.headers.get("X-CSRF-Token", "")
    return bool(expected and provided and hmac.compare_digest(expected, provided))


ADMIN_IDLE_SECONDS = 3600


def _admin_session_active() -> bool:
    if not session.get("is_admin"):
        return False
    now = int(time.time())
    last_seen = int(session.get("admin_last_seen") or 0)
    if last_seen and (now - last_seen) > ADMIN_IDLE_SECONDS:
        session.clear()
        return False
    session["admin_last_seen"] = now
    return True


def require_admin(fn):
    """Enforce server-side parent/teacher authentication, idle timeout, and CSRF validation."""

    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not _admin_session_active():
            return jsonify({"error": "Parent or teacher sign-in required."}), 401
        if request.method in ("POST", "PUT", "PATCH", "DELETE") and not _verify_csrf():
            return jsonify({"error": "Invalid or missing security token. Please reload and try again."}), 403
        return fn(*args, **kwargs)

    return wrapper


@app.before_request
def ensure_database_initialized() -> None:
    """Guarantee SQLite schema and seed data exist before handling dynamic requests."""
    if request.endpoint in ("static", "favicon"):
        return
    db.init_db()


@app.after_request
def apply_security_headers(response: Response) -> Response:
    """Attach secure HTTP headers to every response."""
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self'; "
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com; "
        "img-src 'self' data:; "
        "media-src 'self'; "
        "connect-src 'self'; "
        "object-src 'none'; "
        "base-uri 'self'; "
        "frame-ancestors 'none'"
    )
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), camera=(), microphone=(self), payment=(), usb=()"
    response.headers["Cross-Origin-Opener-Policy"] = "same-origin"
    if request.path.startswith("/api/admin") or request.path == "/api/progress/reset":
        response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/favicon.ico")
def favicon():
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        '<circle cx="32" cy="32" r="30" fill="#F8F1E5" stroke="#B47B42" stroke-width="4"/>'
        '<circle cx="20" cy="21" r="6" fill="#B47B42"/><circle cx="44" cy="21" r="6" fill="#B47B42"/>'
        '<circle cx="32" cy="34" r="16" fill="#B47B42"/>'
        '<ellipse cx="32" cy="39" rx="7" ry="5" fill="#F8F1E5"/>'
        '<circle cx="26" cy="31" r="2.2" fill="#4A382D"/><circle cx="38" cy="31" r="2.2" fill="#4A382D"/>'
        '</svg>'
    )
    return Response(svg, mimetype="image/svg+xml")


# --- Page Routes (every page shares the classic storybook shell) ---


@app.route("/")
def page_home():
    return render_template("index.html", initial_page="home", story_slug="")


@app.route("/storytime")
def page_storytime():
    return render_template("index.html", initial_page="storytime", story_slug="")


@app.route("/stories")
def page_stories():
    return render_template("index.html", initial_page="stories", story_slug="")


@app.route("/stories/<slug_or_id>")
def page_story_detail(slug_or_id: str):
    return render_template("index.html", initial_page="stories", story_slug=slug_or_id)


@app.route("/gk")
def page_gk():
    return render_template("index.html", initial_page="gk", story_slug="")


@app.route("/maths")
def page_maths():
    return render_template("index.html", initial_page="maths", story_slug="")


@app.route("/science")
def page_science():
    return render_template("index.html", initial_page="science", story_slug="")


@app.route("/nature")
def page_nature():
    return render_template("index.html", initial_page="nature", story_slug="")


@app.route("/games")
def page_games():
    return render_template("index.html", initial_page="games", story_slug="")


@app.route("/dashboard")
def page_dashboard():
    return render_template("index.html", initial_page="dashboard", story_slug="")


@app.route("/admin")
def page_admin():
    return render_template("index.html", initial_page="admin", story_slug="")


@app.route("/review")
@app.route("/all")
@app.route("/links")
def page_review():
    return render_template("index.html", initial_page="review", story_slug="")


# --- Public & Learner REST API Routes ---


@app.get("/api/health")
def api_health():
    return jsonify(
        {
            "status": "ok",
            "brand": "CHUL BULL",
            "tagline": "Little Minds, Big Dreams!",
        }
    )


@app.get("/api/bootstrap")
def api_bootstrap():
    level = request.args.get("level")
    profile = db.get_profile()
    active_level = level if level in db.VALID_AGE_LEVELS else profile["age_level"]
    return jsonify(
        {
            "profile": profile,
            "active_level": active_level,
            "stories": db.list_stories(),
            "storytime": db.list_storytime(),
            "reaction_clips": REACTION_CLIPS,
            "questions": db.list_questions(),
            "daily_challenges": DAILY_CHALLENGES,
            "progress": db.get_progress_summary(),
        }
    )


@app.get("/api/storytime")
def api_storytime():
    return jsonify({"storytime": db.list_storytime(), "reaction_clips": REACTION_CLIPS})


@app.get("/api/stories")
def api_stories():
    level = request.args.get("level")
    return jsonify({"stories": db.list_stories(level)})


@app.get("/api/stories/<identifier>")
def api_story_detail(identifier: str):
    story = db.get_story_by_id_or_slug(identifier)
    if not story:
        return jsonify({"error": "Story not found"}), 404
    return jsonify({"story": story})


@app.get("/api/questions")
def api_questions():
    module = request.args.get("module")
    level = request.args.get("level")
    return jsonify({"questions": db.list_questions(module=module, age_level=level)})


@app.get("/api/preferences")
def api_get_preferences():
    return jsonify({"profile": db.get_profile()})


@app.post("/api/preferences")
def api_update_preferences():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400
    try:
        updated = db.update_profile(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify({"profile": updated})


@app.get("/api/progress")
def api_get_progress():
    return jsonify(db.get_progress_summary())


@app.post("/api/progress/complete")
def api_complete_activity():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400
    try:
        summary = db.record_activity(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify(summary)


@app.post("/api/tom/ask")
def api_tom_ask():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400
    question = str(payload.get("question", ""))
    language = str(payload.get("language", "en"))
    try:
        result = tom_buddy.answer_child_question(question, language=language)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify(result)


# --- Parent & Teacher Authentication & Protected Admin Endpoints ---


@app.get("/api/admin/session")
def api_admin_session():
    is_admin = _admin_session_active()
    csrf_token = _get_or_create_csrf() if is_admin else ""
    return jsonify(
        {
            "authenticated": is_admin,
            "csrf_token": csrf_token,
            "password_configured": _admin_password_configured(),
            "is_production": _is_production(),
        }
    )


@app.post("/api/admin/login")
def api_admin_login():
    ip = _client_ip()
    allowed, retry_after = db.check_login_rate_limit(ip)
    if not allowed:
        resp = jsonify(
            {
                "error": f"Too many sign-in attempts. Please wait {max(1, retry_after // 60)} minute(s) before trying again.",
                "retry_after": retry_after,
            }
        )
        resp.status_code = 429
        resp.headers["Retry-After"] = str(retry_after)
        return resp

    if not _admin_password_configured():
        return (
            jsonify(
                {
                    "error": "Admin login is disabled until CHULBULL_ADMIN_PASSWORD is configured on the server."
                }
            ),
            503,
        )

    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400

    password = str(payload.get("password", ""))
    if not _verify_admin_password(password):
        remaining, lock_secs = db.record_login_failure(ip)
        if lock_secs:
            resp = jsonify(
                {
                    "error": "Too many failed attempts. Sign-in is temporarily paused for 15 minutes.",
                    "retry_after": lock_secs,
                }
            )
            resp.status_code = 429
            resp.headers["Retry-After"] = str(lock_secs)
            return resp
        return jsonify({"error": f"Incorrect passcode. {remaining} attempt(s) remaining."}), 401

    db.clear_login_failures(ip)
    session.clear()
    session.permanent = True
    session["is_admin"] = True
    session["admin_last_seen"] = int(time.time())
    csrf_token = secrets.token_urlsafe(32)
    session["csrf_token"] = csrf_token
    return jsonify({"authenticated": True, "csrf_token": csrf_token})


@app.post("/api/admin/logout")
def api_admin_logout():
    if session.get("is_admin") and not _verify_csrf():
        return jsonify({"error": "Invalid security token."}), 403
    session.clear()
    return jsonify({"authenticated": False})


@app.post("/api/progress/reset")
@require_admin
def api_reset_progress():
    summary = db.reset_progress()
    return jsonify(summary)


@app.get("/api/admin/stories")
@require_admin
def api_admin_list_stories():
    return jsonify({"stories": db.list_stories()})


@app.post("/api/admin/stories")
@require_admin
def api_admin_create_story():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400
    try:
        story = db.create_story(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify({"story": story}), 201


@app.delete("/api/admin/stories/<int:story_id>")
@require_admin
def api_admin_delete_story(story_id: int):
    deleted = db.delete_story(story_id)
    if not deleted:
        return jsonify({"error": "Story not found"}), 404
    return jsonify({"deleted": True, "id": story_id})


@app.get("/api/admin/questions")
@require_admin
def api_admin_list_questions():
    return jsonify({"questions": db.list_questions()})


@app.post("/api/admin/questions")
@require_admin
def api_admin_create_question():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Invalid JSON body."}), 400
    try:
        question = db.create_question(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify({"question": question}), 201


@app.delete("/api/admin/questions/<int:question_id>")
@require_admin
def api_admin_delete_question(question_id: int):
    deleted = db.delete_question(question_id)
    if not deleted:
        return jsonify({"error": "Question not found"}), 404
    return jsonify({"deleted": True, "id": question_id})


if __name__ == "__main__":
    db.init_db()
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False)
