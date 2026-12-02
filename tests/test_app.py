"""Automated end-to-end tests for CHUL BULL Flask routes, APIs, and SQLite persistence."""

import os
import tempfile
import unittest
from pathlib import Path

# Isolate test database in a temporary file before importing app/db
_TEMP_DIR = tempfile.TemporaryDirectory()
os.environ["CHULBULL_DB_PATH"] = str(Path(_TEMP_DIR.name) / "test_chulbull.db")

from app import app  # noqa: E402
import db  # noqa: E402


class ChulBullTestCase(unittest.TestCase):
    def setUp(self) -> None:
        db.init_db()
        self.client = app.test_client()

    def test_all_pages_render_classic_shell(self) -> None:
        routes = [
            "/",
            "/stories",
            "/stories/pip-and-the-lost-acorn",
            "/gk",
            "/maths",
            "/science",
            "/nature",
            "/games",
            "/dashboard",
            "/admin",
        ]
        for route in routes:
            with self.subTest(route=route):
                res = self.client.get(route)
                self.assertEqual(res.status_code, 200)
                html = res.get_data(as_text=True)
                self.assertIn("CHUL BULL", html)
                self.assertIn("Little Minds, Big Dreams!", html)
                self.assertIn("storybook.css", html)

    def test_health_and_bootstrap_api(self) -> None:
        health = self.client.get("/api/health").get_json()
        self.assertEqual(health["status"], "ok")
        self.assertEqual(health["brand"], "CHUL BULL")

        boot = self.client.get("/api/bootstrap").get_json()
        self.assertGreaterEqual(len(boot["stories"]), 6)
        self.assertGreaterEqual(len(boot["questions"]), 36)
        self.assertIn("explorers", boot["daily_challenges"])
        self.assertIn("learners", boot["daily_challenges"])
        self.assertIn("champions", boot["daily_challenges"])

    def test_preferences_update(self) -> None:
        res = self.client.post(
            "/api/preferences",
            json={
                "nickname": "Willow",
                "age_level": "champions",
                "language": "hi",
                "sound_enabled": False,
                "calm_motion": True,
                "large_text": True,
            },
        )
        self.assertEqual(res.status_code, 200)
        profile = res.get_json()["profile"]
        self.assertEqual(profile["nickname"], "Willow")
        self.assertEqual(profile["age_level"], "champions")
        self.assertEqual(profile["language"], "hi")
        self.assertFalse(profile["sound_enabled"])
        self.assertTrue(profile["calm_motion"])
        self.assertTrue(profile["large_text"])

        for lang_code in ("en", "te", "hi", "ta", "kn"):
            lang_res = self.client.post("/api/preferences", json={"language": lang_code})
            self.assertEqual(lang_res.status_code, 200)
            self.assertEqual(lang_res.get_json()["profile"]["language"], lang_code)

        home_html = self.client.get("/").get_data(as_text=True)
        for label in ("English", "తెలుగు (Telugu)", "हिन्दी (Hindi)", "தமிழ் (Tamil)", "ಕನ್ನಡ (Kannada)"):
            self.assertIn(label, home_html)

    def test_progress_reward_and_badge_unlock(self) -> None:
        res = self.client.post(
            "/api/progress/complete",
            json={
                "activity_type": "story",
                "activity_key": "pip-and-the-lost-acorn",
                "title": "Pip and the Golden Acorn",
                "module": "stories",
                "age_level": "explorers",
                "stars_earned": 10,
            },
        )
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertGreaterEqual(data["profile"]["stars"], 25)
        unlocked_keys = {b["badge_key"] for b in data["badges"] if b["earned"]}
        self.assertIn("story_explorer", unlocked_keys)

    def test_admin_story_and_question_crud(self) -> None:
        # Create story
        story_res = self.client.post(
            "/api/admin/stories",
            json={
                "title": "The Velvet Acorn",
                "subtitle": "Test tale",
                "age_level": "learners",
                "cover_theme": "sage",
                "moral": "Share with joy.",
                "story_text": "Once upon a cozy autumn day...",
            },
        )
        self.assertEqual(story_res.status_code, 201)
        story_id = story_res.get_json()["story"]["id"]

        # Create question
        q_res = self.client.post(
            "/api/admin/questions",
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

        # Delete both cleanly
        del_story = self.client.delete(f"/api/admin/stories/{story_id}")
        self.assertEqual(del_story.status_code, 200)
        del_q = self.client.delete(f"/api/admin/questions/{q_id}")
        self.assertEqual(del_q.status_code, 200)


if __name__ == "__main__":
    unittest.main()
