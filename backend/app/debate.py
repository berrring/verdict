from __future__ import annotations

from dataclasses import dataclass, asdict
from typing import List

PRESETS = [
    {
        "label": "AI Tutor",
        "text": "Subscription AI tutor app that builds personalized exam prep paths for university students with B2C freemium pricing.",
    },
    {
        "label": "Local Market",
        "text": "Hyper-local marketplace connecting indie hardware makers with robotics students for weekend rental kits.",
    },
    {
        "label": "Dev CLI",
        "text": "Open-source CLI tool that audits GitHub repos for slow CI steps and auto-generates optimized caching PRs for teams.",
    },
    {
        "label": "VR Social",
        "text": "Multiplayer WebVR rooftop cinema where friends watch YouTube together with spatial audio and custom avatars.",
    },
]


@dataclass
class DebateRound:
    role: str
    title: str
    body: str


@dataclass
class VerdictResponse:
    score: int
    label: str
    axes: dict
    rounds: List[DebateRound]
    experiments: List[str]

    def to_dict(self) -> dict:
        return asdict(self)


def _has_any(text: str, *words: str) -> bool:
    return any(w in text for w in words)


def run_debate(idea: str) -> VerdictResponse:
    clean = (idea or "").strip()
    if not clean:
        raise ValueError("idea text must not be empty")
    t = clean.lower()

    competition = 76 if _has_any(t, "ai", "tutor", "marketplace", "social", "chat", "app") else 48
    distribution = (
        74 if _has_any(t, "b2c", "students", "consumer", "social", "friends")
        else 46 if _has_any(t, "cli", "teams", "b2b", "dev")
        else 62
    )
    complexity = 78 if _has_any(t, "vr", "multiplayer", "hardware", "spatial", "video", "marketplace") else (44 if _has_any(t, "cli", "audit") else 58)
    monetization = (
        42 if _has_any(t, "subscription", "b2b", "teams", "pricing", "saas")
        else 72 if _has_any(t, "open-source", "free", "friends", "youtube")
        else 55
    )
    timing = 38 if _has_any(t, "ai", "ci", "github", "spatial", "automation") else 54

    avg_risk = (competition + distribution + complexity + monetization + timing) / 5.0
    bonus = 8 if _has_any(t, "niche", "cli", "audit", "teams") else 0
    score = int(round(max(18, min(92, 100 - avg_risk + bonus))))

    if score >= 62:
        label = "GO · VALIDATE FAST"
    elif score >= 44:
        label = "PIVOT · NARROW SCOPE"
    else:
        label = "KILL · HIGH RISK"

    rounds = [
        DebateRound("skeptic", "SKEPTIC · ROUND 1", f"Market crowding is {competition}/100. Prove why users switch from existing free tools."),
        DebateRound("pragmatist", "PRAGMATIST · ROUND 1", f"Distribution risk is {distribution}/100. Name one beachhead community with 50 reachable buyers."),
        DebateRound("engineer", "ENGINEER · ROUND 1", f"Build complexity is {complexity}/100. Cut scope to one flow proving value in under 60 seconds."),
        DebateRound("skeptic", "SKEPTIC · REBUTTAL", f"Monetization friction ({monetization}/100) kills retention unless the pain repeats weekly."),
        DebateRound("pragmatist", "PRAGMATIST · REBUTTAL", "Validate willingness to pay with 5 concierge pilots before building billing."),
        DebateRound("engineer", "ENGINEER · VERDICT", f"Verdict score {score}/100 ({label}). Ship a thin prototype with a hard 7-day kill metric."),
    ]

    return VerdictResponse(
        score=score,
        label=label,
        axes={
            "competition": competition,
            "distribution": distribution,
            "complexity": complexity,
            "monetization": monetization,
            "timing": timing,
        },
        rounds=rounds,
        experiments=[
            "Interview 8 target users who felt this pain in the past 30 days.",
            "Publish a 1-section landing page with a concrete promise and waitlist CTA.",
            "Deliver the core result manually for 3 users to test real repeat usage.",
            "Set kill criteria: fewer than 2 of 10 committing means pivot immediately.",
        ],
    )
