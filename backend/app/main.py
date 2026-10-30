from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.debate import PRESETS, run_debate

app = FastAPI(title="VERDICT Adversarial Debate Engine", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class DebateRequest(BaseModel):
    idea: str = Field(..., min_length=5, max_length=2000)


@app.get("/api/health")
def health() -> dict:
    return {"service": "verdict-python-fastapi", "status": "ok"}


@app.get("/api/presets")
def presets() -> list[dict]:
    return PRESETS


@app.post("/api/debate")
def debate(req: DebateRequest) -> dict:
    try:
        return run_debate(req.idea).to_dict()
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
