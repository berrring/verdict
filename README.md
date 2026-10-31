# VERDICT — Adversarial Debate Engine

Stress-test any startup idea, product pitch, or architecture decision in a **3-agent debate room** (*Skeptic*, *Pragmatist*, *Engineer*) with a 5-axis risk radar and a 7-day validation checklist.

**Live Demo:** https://berrring.github.io/verdict/

## Backend (`backend/`) — Python 3.12 + FastAPI + Pydantic
- `GET /api/health`
- `GET /api/presets`
- `POST /api/debate` — deterministic 3-agent stress-test with 5-axis risk breakdown

```bash
cd backend
python -m unittest discover -s tests
pip install -r requirements.txt && uvicorn app.main:app --port 8083
```
