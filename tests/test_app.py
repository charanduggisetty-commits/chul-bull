"""Automated end-to-end tests for CHUL BULL routes, security, scoring, and SQLite."""

import os
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path

# Configure isolated test DB and explicit test admin password before importing app/db
_TEMP_DIR = tempfile.TemporaryDirectory()
os.environ["CHULBULL_DB_PATH"] = str(Path(_TEMP_DIR.name) / "test_chulbull.db")
os.environ["CHULBULL_SECRET_KEY"] = "test-secret-key-for-unit-suite-only-32bytes"
os.environ["CHULBULL_ADMIN_PASSWORD"] = "test-parent-pass-987"

from app import app  # noqa: E402
import db  # noqa: E402


class ChulBullTestCase(unittest.TestCase):
    def setUp(self) -> None:
        db.init_db()
        self.client = app.test_client()
        # Reset login attempts and progress between tests
        with db.get_connection() as conn:
            conn.execute("DELETE FROM login_attempts")
            conn.commit()
        db.reset_progress()

    def _login_admin(self) -> str:
        res = self.client.post(
            "/api/admin/login",
            json={"password": os.environ["CHULBULL_ADMIN_PASSWORD"]},
            environ_base={"REMOTE_ADDR": "10.0.0.1"},
        )
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertTrue(data["authenticated"])
        return data["csrf_token"]

    def test_all_pages_render_woodland_shell_and_security_headers(self) -> None:
        routes = [
            "/",
            "/storytime",
            "/stories",
            "/stories/pip-and-the-lost-acorn",
            "/gk",
            "/maths",
            "/science",
            "/nature",
            "/games",
            "/dashboard",
            "/admin",
            "/review",
            "/all",
            "/links",
        ]
        for route in routes:
            with self.subTest(route=route):
                res = self.client.get(route)
                self.assertEqual(res.status_code, 200)
                html = res.get_data(as_text=True)
                self.assertIn("CHUL BULL", html)
                self.assertIn("floating-tom-dock", html)
                self.assertIn("toybox-backdrop", html)
                self.assertIn("woodland-hills-edge", html)
                self.assertIn("celestial-sun", html)
                self.assertIn("celestial-moon", html)
                self.assertIn("Content-Security-Policy", res.headers)
                self.assertEqual(res.headers.get("X-Content-Type-Options"), "nosniff")
                self.assertEqual(res.headers.get("X-Frame-Options"), "DENY")

    def test_bootstrap_and_storytime_api(self) -> None:
        boot = self.client.get("/api/bootstrap").get_json()
        self.assertGreaterEqual(len(boot["stories"]), 6)
        self.assertGreaterEqual(len(boot["storytime"]), 9)
        self.assertGreaterEqual(len(boot["questions"]), 44)
        prompts = " ".join(q["prompt"] for q in boot["questions"])
        self.assertIn("Five Little Ducks", prompts)
        self.assertIn("Rain, Rain, Go Away", prompts)

        st = self.client.get("/api/storytime").get_json()["storytime"]
        rhymes = [x for x in st if x["kind"] == "rhyme"]
        stories = [x for x in st if x["kind"] == "story"]
        telugu_comedy = [x for x in st if x["kind"] == "telugu_comedy"]
        self.assertGreaterEqual(len(rhymes), 4)
        self.assertGreaterEqual(len(stories), 2)
        self.assertGreaterEqual(len(telugu_comedy), 3)
        for item in st:
            self.assertGreater(len(item["lines"]), 3)

        clips = boot["reaction_clips"]
        self.assertEqual(len(clips), 6)
        clip_ids = {clip["id"] for clip in clips}
        self.assertIn("sunnithamaina_bhasha", clip_ids)
        self.assertIn("dont_mess_fire", clip_ids)
        for clip in clips:
            with self.client.get(clip["audio_url"]) as audio_res:
                self.assertEqual(audio_res.status_code, 200)
                self.assertGreater(len(audio_res.data), 1000)

        pip_story = next(s for s in boot["stories"] if s["slug"] == "pip-and-the-lost-acorn")
        self.assertIsNotNone(pip_story["te_localization"])

    def test_preferences_languages_and_day_night_theme(self) -> None:
        res = self.client.post(
            "/api/preferences",
            json={
                "nickname": "Willow",
                "age_level": "champions",
                "language": "te",
                "theme_mode": "night",
                "sound_enabled": False,
                "calm_motion": True,
                "large_text": True,
            },
        )
        self.assertEqual(res.status_code, 200)
        profile = res.get_json()["profile"]
        self.assertEqual(profile["nickname"], "Willow")
        self.assertEqual(profile["age_level"], "champions")
        self.assertEqual(profile["language"], "te")
        self.assertEqual(profile["theme_mode"], "night")
        self.assertFalse(profile["sound_enabled"])
        self.assertTrue(profile["calm_motion"])
        self.assertTrue(profile["large_text"])

        for lang_code in ("en", "te", "hi", "ta", "kn"):
            lang_res = self.client.post("/api/preferences", json={"language": lang_code})
            self.assertEqual(lang_res.status_code, 200)
            self.assertEqual(lang_res.get_json()["profile"]["language"], lang_code)

        bad = self.client.post("/api/preferences", json={"theme_mode": "neon"})
        self.assertEqual(bad.status_code, 400)
        unsafe_nick = self.client.post("/api/preferences", json={"nickname": "https://bad.site"})
        self.assertEqual(unsafe_nick.status_code, 400)

    def test_score_deduplication_and_streak_accuracy(self) -> None:
        # First completion awards 10 stars and unlocks story_explorer
        first = self.client.post(
            "/api/progress/complete",
            json={
                "activity_type": "story",
                "activity_key": "pip-and-the-lost-acorn",
                "title": "Pip and the Golden Acorn",
                "module": "stories",
                "age_level": "explorers",
                "stars_earned": 10,
            },
        ).get_json()
        self.assertEqual(first["stars_just_earned"], 10)
        self.assertFalse(first["already_completed"])
        self.assertEqual(first["profile"]["stars"], 25)

        # Repeating same story key does not double-count stars
        second = self.client.post(
            "/api/progress/complete",
            json={
                "activity_type": "story",
                "activity_key": "pip-and-the-lost-acorn",
                "title": "Pip and the Golden Acorn",
                "module": "stories",
                "age_level": "explorers",
                "stars_earned": 10,
            },
        ).get_json()
        self.assertEqual(second["stars_just_earned"], 0)
        self.assertTrue(second["already_completed"])
        self.assertEqual(second["profile"]["stars"], 25)

        # Streak increments only if last_daily_date was yesterday
        yesterday = (date.today() - timedelta(days=1)).isoformat()
        with db.get_connection() as conn:
            conn.execute(
                "UPDATE explorer_profile SET last_daily_date = ?, streak_days = 3 WHERE id = 1",
                (yesterday,),
            )
            conn.commit()
        daily = self.client.post(
            "/api/progress/complete",
            json={
                "activity_type": "daily_challenge",
                "activity_key": "daily-explorers",
                "title": "Pip's Morning Riddle",
                "module": "daily",
                "age_level": "explorers",
                "stars_earned": 10,
            },
        ).get_json()
        self.assertEqual(daily["profile"]["streak_days"], 4)

    def test_admin_auth_csrf_rate_limit_and_validation(self) -> None:
        # Unauthenticated admin requests are rejected
        self.assertEqual(self.client.get("/api/admin/stories").status_code, 401)
        self.assertEqual(self.client.post("/api/admin/stories", json={"title": "Test"}).status_code, 401)
        self.assertEqual(self.client.post("/api/progress/reset").status_code, 401)

        # Rate-limit triggers after 5 failed attempts from same IP
        for _ in range(4):
            bad = self.client.post(
                "/api/admin/login",
                json={"password": "wrong"},
                environ_base={"REMOTE_ADDR": "10.0.0.99"},
            )
            self.assertEqual(bad.status_code, 401)
        locked = self.client.post(
            "/api/admin/login",
            json={"password": "wrong"},
            environ_base={"REMOTE_ADDR": "10.0.0.99"},
        )
        self.assertEqual(locked.status_code, 429)
        self.assertIn("Retry-After", locked.headers)

        # Valid login + CSRF enforcement
        csrf = self._login_admin()
        no_csrf = self.client.post("/api/admin/stories", json={"title": "No CSRF"})
        self.assertEqual(no_csrf.status_code, 403)

        # Invalid / unsafe payload returns 400 (never 500)
        bad_q = self.client.post(
            "/api/admin/questions",
            headers={"X-CSRF-Token": csrf},
            json={"module": "gk", "age_level": "explorers", "prompt": "Valid?", "options": ["A", "B"], "correct_index": "bad"},
        )
        self.assertEqual(bad_q.status_code, 400)

        unsafe_story = self.client.post(
            "/api/admin/stories",
            headers={"X-CSRF-Token": csrf},
            json={
                "title": "Unsafe Link",
                "moral": "Be safe.",
                "story_text": "Visit https://example.com right now!",
            },
        )
        self.assertEqual(unsafe_story.status_code, 400)

        # Valid story & question create + delete
        story_res = self.client.post(
            "/api/admin/stories",
            headers={"X-CSRF-Token": csrf},
            json={
                "title": "The Velvet Acorn",
                "subtitle": "Test tale",
                "age_level": "learners",
                "cover_theme": "sage",
                "moral": "Share with joy.",
                "story_text": "Once upon a cozy autumn day in the woods...",
            },
        )
        self.assertEqual(story_res.status_code, 201)
        story_id = story_res.get_json()["story"]["id"]

        q_res = self.client.post(
            "/api/admin/questions",
            headers={"X-CSRF-Token": csrf},
            json={
                "module": "nature",
                "age_level": "learners",
                "prompt": "Which insect makes honey?",
                "options": ["Honeybee", "Beetle", "Moth"],
                "correct_index": 0,
                "fun_fact": "Honeybees pollinate woodland flowers!",
            },
        )
        self.assertEqual(q_res.status_code, 201)
        q_id = q_res.get_json()["question"]["id"]

        self.assertEqual(
            self.client.delete(f"/api/admin/stories/{story_id}", headers={"X-CSRF-Token": csrf}).status_code,
            200,
        )
        self.assertEqual(
            self.client.delete(f"/api/admin/questions/{q_id}", headers={"X-CSRF-Token": csrf}).status_code,
            200,
        )

    def test_talking_tom_qa_and_safety(self) -> None:
        # Arithmetic question + Tom asks friendly follow-up question
        math_res = self.client.post("/api/tom/ask", json={"question": "What is 8 + 7?"})
        self.assertEqual(math_res.status_code, 200)
        math_data = math_res.get_json()
        self.assertIn("15", math_data["reply"])
        self.assertTrue(math_data["tom_question"])
        self.assertGreaterEqual(len(math_data["followups"]), 3)

        # Fire dialogue triggers the new dont_mess_fire reaction clip
        fire_res = self.client.post("/api/tom/ask", json={"question": "Don't mess with the fire!"})
        self.assertEqual(fire_res.status_code, 200)
        self.assertEqual(fire_res.get_json()["clip_id"], "dont_mess_fire")

        # Kid answers Tom's friendly animal question
        animal_res = self.client.post("/api/tom/ask", json={"question": "My favourite animal is a Bear!"})
        self.assertEqual(animal_res.status_code, 200)
        self.assertIn("bear", animal_res.get_json()["reply"].lower())
        self.assertIn("?", animal_res.get_json()["tom_question"])

        # Curriculum science question
        sci_res = self.client.post("/api/tom/ask", json={"question": "Why does rain fall?"})
        self.assertEqual(sci_res.status_code, 200)
        self.assertIn("Clouds", sci_res.get_json()["reply"])

        # Joke triggers comedy clip
        joke_res = self.client.post("/api/tom/ask", json={"question": "Tell me a joke!"})
        self.assertEqual(joke_res.status_code, 200)
        self.assertEqual(joke_res.get_json()["clip_id"], "inkoka_saari_anu")

        # Polite / sunnithamaina bhasha triggers clip
        polite_res = self.client.post("/api/tom/ask", json={"question": "Thank you Tom!"})
        self.assertEqual(polite_res.status_code, 200)
        self.assertEqual(polite_res.get_json()["clip_id"], "sunnithamaina_bhasha")

        # Telugu greeting
        te_res = self.client.post("/api/tom/ask", json={"question": "Hello Tom", "language": "te"})
        self.assertEqual(te_res.status_code, 200)
        self.assertIn("నమస్కారం", te_res.get_json()["reply"])

        # Rejects empty & unsafe external URLs
        self.assertEqual(self.client.post("/api/tom/ask", json={"question": "   "}).status_code, 400)
        self.assertEqual(self.client.post("/api/tom/ask", json={"question": "open https://evil.com"}).status_code, 400)


if __name__ == "__main__":
    unittest.main()
