# Homework 9 — Flask Project Hub & The Reading Vault

Homework 9 combines the earlier CS CRP projects in one Flask application and adds a new API-powered experience.

## Routes

- `/` — project hub with links to all three sections
- `/game` — Homework 6, Neural Echo
- `/portfolio` — Homework 8, Digital Operating System
- `/api` — The Reading Vault, powered by the Open Library Search API

## Run locally

Python 3.12 is suitable for this project.

```bash
py -3.12 -m venv .venv
.venv\\Scripts\\python.exe -m pip install -r requirements.txt
.venv\\Scripts\\python.exe app.py
```

Then open http://127.0.0.1:5000.

## Deployment

The application reads the port from the `PORT` environment variable and binds to `0.0.0.0`, as required by Render. Use:

- Root Directory: `CS_CRP/Homework_9`
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

The original Homework 6 and Homework 8 directories remain unchanged. Their files are copied into `game/` and `portfolio/` for this Flask application.
