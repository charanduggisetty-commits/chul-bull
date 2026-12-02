"""CHUL BULL — Classic Storybook Learning Universe (Flask + SQLite)."""

from __future__ import annotations

import os
from flask import Flask, Response, jsonify, render_template, request

import db
from seed_data import DAILY_CHALLENGES

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["JSON_SORT_KEYS"] = False


@app.before_request
def ensure_database_initialized() -> None:
    """Guarantee SQLite schema and seed data exist before handling dynamic requests."""
    if request.endpoint in ("static", "favicon"):
        return
    db.init_db()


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


# --- REST API Routes ---


@app.get("/api/health")
def api_health():
    return jsonify(
        {
            "status": "ok",
            "brand": "CHUL BULL",
            "tagline": "Little Minds, Big Dreams!",
            "db_path": str(db.resolve_db_path()),
        }
    )


@app.get("/api/bootstrap")
def api_bootstrap():
    level = request.args.get("level")
    profile = db.get_profile()
    active_level = level if level in ("explorers", "learners", "champions") else profile["age_level"]
    return jsonify(
        {
            "profile": profile,
            "active_level": active_level,
            "stories": db.list_stories(),
            "questions": db.list_questions(),
            "daily_challenges": DAILY_CHALLENGES,
            "progress": db.get_progress_summary(),
        }
    )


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
    payload = request.get_json(silent=True) or {}
    updated = db.update_profile(payload)
    return jsonify({"profile": updated})


@app.get("/api/progress")
def api_get_progress():
    return jsonify(db.get_progress_summary())


@app.post("/api/progress/complete")
def api_complete_activity():
    payload = request.get_json(silent=True) or {}
    summary = db.record_activity(payload)
    return jsonify(summary)


@app.post("/api/progress/reset")
def api_reset_progress():
    summary = db.reset_progress()
    return jsonify(summary)


# --- Parent & Teacher Admin Endpoints ---


@app.get("/api/admin/stories")
def api_admin_list_stories():
    return jsonify({"stories": db.list_stories()})


@app.post("/api/admin/stories")
def api_admin_create_story():
    payload = request.get_json(silent=True) or {}
    if not str(payload.get("title", "")).strip():
        return jsonify({"error": "Story title is required."}), 400
    story = db.create_story(payload)
    return jsonify({"story": story}), 201


@app.delete("/api/admin/stories/<int:story_id>")
def api_admin_delete_story(story_id: int):
    deleted = db.delete_story(story_id)
    if not deleted:
        return jsonify({"error": "Story not found"}), 404
    return jsonify({"deleted": True, "id": story_id})


@app.get("/api/admin/questions")
def api_admin_list_questions():
    return jsonify({"questions": db.list_questions()})


@app.post("/api/admin/questions")
def api_admin_create_question():
    payload = request.get_json(silent=True) or {}
    if not str(payload.get("prompt", "")).strip():
        return jsonify({"error": "Question prompt is required."}), 400
    try:
        question = db.create_question(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    return jsonify({"question": question}), 201


@app.delete("/api/admin/questions/<int:question_id>")
def api_admin_delete_question(question_id: int):
    deleted = db.delete_question(question_id)
    if not deleted:
        return jsonify({"error": "Question not found"}), 404
    return jsonify({"deleted": True, "id": question_id})


if __name__ == "__main__":
    db.init_db()
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=True)
