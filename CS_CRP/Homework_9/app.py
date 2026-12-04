"""Homework 9 — Flask portal for the CS CRP projects."""
import os
from pathlib import Path

from flask import Flask, redirect, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
HOME_DIR = BASE_DIR / "home"
GAME_DIR = BASE_DIR / "game"
PORTFOLIO_DIR = BASE_DIR / "portfolio"
API_DIR = BASE_DIR / "api"

app = Flask(__name__)


@app.get("/")
def home():
    return send_from_directory(HOME_DIR, "index.html")


@app.get("/home/<path:filename>")
def home_assets(filename):
    return send_from_directory(HOME_DIR, filename)


@app.get("/game")
def game_redirect():
    return redirect("/game/")


@app.get("/game/")
def game():
    return send_from_directory(GAME_DIR, "index.html")


@app.get("/game/<path:filename>")
def game_assets(filename):
    return send_from_directory(GAME_DIR, filename)


@app.get("/portfolio")
def portfolio_redirect():
    return redirect("/portfolio/")


@app.get("/portfolio/")
def portfolio():
    return send_from_directory(PORTFOLIO_DIR, "index.html")


@app.get("/portfolio/<path:filename>")
def portfolio_assets(filename):
    return send_from_directory(PORTFOLIO_DIR, filename)


@app.get("/api")
def reading_vault_redirect():
    return redirect("/api/")


@app.get("/api/")
def reading_vault():
    return send_from_directory(API_DIR, "index.html")


@app.get("/api/<path:filename>")
def api_assets(filename):
    return send_from_directory(API_DIR, filename)


@app.errorhandler(404)
def not_found(_error):
    return (
        "<h1>Page not found</h1><p>The requested Homework 9 page does not exist.</p>"
        '<p><a href="/">Return to the project hub</a></p>',
        404,
    )


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
