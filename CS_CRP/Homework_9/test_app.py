"""Basic route tests for the Homework 9 Flask application."""
import unittest

from app import app


class HomeworkNineRoutesTest(unittest.TestCase):
    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def test_home_page(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Project Archive", response.data)

    def test_game_page_and_assets(self):
        response = self.client.get("/game/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"NEURAL ECHO", response.data)
        self.assertEqual(self.client.get("/game/style.css").status_code, 200)
        self.assertEqual(self.client.get("/game/script.js").status_code, 200)

    def test_portfolio_page_and_assets(self):
        response = self.client.get("/portfolio/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.client.get("/portfolio/css/tokens.css").status_code, 200)
        self.assertEqual(self.client.get("/portfolio/js/data.js").status_code, 200)

    def test_reading_vault_page_and_assets(self):
        response = self.client.get("/api/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"THE READING VAULT", response.data)
        self.assertEqual(self.client.get("/api/app.js").status_code, 200)

    def test_short_routes_redirect_to_slash_routes(self):
        self.assertEqual(self.client.get("/game").status_code, 302)
        self.assertEqual(self.client.get("/portfolio").status_code, 302)
        self.assertEqual(self.client.get("/api").status_code, 302)


if __name__ == "__main__":
    unittest.main()
