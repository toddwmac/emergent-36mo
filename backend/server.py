from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Dict, Any
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ── Seed Data ──────────────────────────────────────────────────────────────

AI_GROWTH_DATA = {
    "series": [
        {
            "id": "llm_mmlu_frontier_accuracy",
            "name": "Frontier LLM accuracy on MMLU / MMLU-Pro",
            "unit": "percent",
            "category": "capability",
            "notes": "Approximate frontier-model performance on MMLU-family benchmarks.",
            "points": [
                {"t": "2022-12-01", "v": 75.0},
                {"t": "2023-12-01", "v": 85.0},
                {"t": "2025-01-01", "v": 90.0}
            ]
        },
        {
            "id": "llm_mmlu_param_efficiency",
            "name": "Params needed for ~60% on MMLU",
            "unit": "billion_parameters",
            "category": "efficiency",
            "notes": "Illustrative parameter efficiency trend (PaLM vs small modern models).",
            "points": [
                {"t": "2022-12-01", "v": 540.0},
                {"t": "2024-06-01", "v": 3.8}
            ]
        },
        {
            "id": "coding_swebench_solve_rate",
            "name": "SWE-bench Verified solved by leading model",
            "unit": "percent",
            "category": "capability",
            "notes": "OpenAI o3 jump on SWE-bench Verified.",
            "points": [
                {"t": "2023-03-01", "v": 4.4},
                {"t": "2024-12-20", "v": 71.7}
            ]
        },
        {
            "id": "llm_inference_price_per_mtoken",
            "name": "Price for GPT-4-equivalent per 1M tokens",
            "unit": "usd_per_million_tokens",
            "category": "economics",
            "notes": "Approximate trend from public API and compiled analyses.",
            "points": [
                {"t": "2022-12-01", "v": 20.0},
                {"t": "2023-12-01", "v": 2.0},
                {"t": "2024-12-01", "v": 0.20},
                {"t": "2025-12-01", "v": 0.40}
            ]
        },
        {
            "id": "llm_token_price_decline_factor",
            "name": "Price per token decline factor vs prior year",
            "unit": "x_decline",
            "category": "economics",
            "notes": "Epoch AI finds 9x-900x/yr declines; mid-range around 10x-50x.",
            "points": [
                {"t": "2023-12-01", "v": 10.0},
                {"t": "2024-12-01", "v": 10.0}
            ]
        },
        {
            "id": "image_gen_latency_single_image",
            "name": "Time to generate a high-quality image",
            "unit": "seconds",
            "category": "latency",
            "notes": "From early diffusion model latencies to optimized 2025 systems.",
            "points": [
                {"t": "2022-12-01", "v": 180.0},
                {"t": "2025-10-01", "v": 5.0}
            ]
        },
        {
            "id": "image_gen_gui_goal_achievement",
            "name": "Image-as-GUI goal achievement (GE-Score / GOAL)",
            "unit": "percent",
            "category": "capability",
            "notes": "GEBench / image-as-GUI style benchmarks for structured tasks.",
            "points": [
                {"t": "2023-12-01", "v": 10.0},
                {"t": "2025-01-31", "v": 23.9}
            ]
        },
        {
            "id": "frontier_mmlu_pro_accuracy",
            "name": "Frontier model accuracy on MMLU-Pro",
            "unit": "percent",
            "category": "capability",
            "notes": "Best models on MMLU-Pro leaderboard in early 2026.",
            "points": [
                {"t": "2023-12-01", "v": 80.0},
                {"t": "2026-01-01", "v": 90.0}
            ]
        }
    ]
}

ADOPTION_DATA = [
    {"name": "ChatGPT", "months_to_100m": 2, "year": 2022, "color": "#00FF94"},
    {"name": "TikTok", "months_to_100m": 9, "year": 2017, "color": "#A855F7"},
    {"name": "Instagram", "months_to_100m": 30, "year": 2010, "color": "#3B82F6"},
    {"name": "Spotify", "months_to_100m": 72, "year": 2008, "color": "#22C55E"},
    {"name": "Netflix", "months_to_100m": 120, "year": 1999, "color": "#EF4444"},
    {"name": "Telephone", "months_to_100m": 900, "year": 1876, "color": "#F59E0B"},
]

HISTORICAL_COMPARISONS = [
    {
        "name": "Printing Press",
        "years_to_mass_adoption": 100,
        "year_invented": 1440,
        "impact": "Democratized knowledge, triggered the Renaissance & Reformation",
        "icon": "Printer"
    },
    {
        "name": "Electricity",
        "years_to_mass_adoption": 46,
        "year_invented": 1882,
        "impact": "Powered the Second Industrial Revolution, transformed daily life",
        "icon": "Zap"
    },
    {
        "name": "The Internet",
        "years_to_mass_adoption": 7,
        "year_invented": 1991,
        "impact": "Connected the world, created the digital economy",
        "icon": "Globe"
    },
    {
        "name": "Smartphones",
        "years_to_mass_adoption": 4,
        "year_invented": 2007,
        "impact": "Put a supercomputer in every pocket, app economy boom",
        "icon": "Smartphone"
    },
    {
        "name": "Generative AI",
        "years_to_mass_adoption": 0.17,
        "year_invented": 2022,
        "impact": "100M users in 2 months. Fastest adoption in human history.",
        "icon": "Brain"
    },
]

USER_ADOPTION_MILESTONES = [
    {"date": "2022-11-30", "event": "ChatGPT launches", "users": "0"},
    {"date": "2023-01-30", "event": "ChatGPT hits 100M users", "users": "100M"},
    {"date": "2023-11-01", "event": "ChatGPT weekly active: 100M", "users": "100M WAU"},
    {"date": "2024-08-01", "event": "ChatGPT weekly active: 200M", "users": "200M WAU"},
    {"date": "2025-03-01", "event": "ChatGPT weekly active: 400M", "users": "400M WAU"},
    {"date": "2025-12-01", "event": "ChatGPT weekly active: 600M (est.)", "users": "600M WAU"},
]


async def seed_data():
    """Seed MongoDB with AI growth data if not already present."""
    count = await db.ai_series.count_documents({})
    if count == 0:
        for series in AI_GROWTH_DATA["series"]:
            await db.ai_series.insert_one({
                "series_id": series["id"],
                "name": series["name"],
                "unit": series["unit"],
                "category": series["category"],
                "notes": series["notes"],
                "points": series["points"],
                "created_at": datetime.now(timezone.utc).isoformat()
            })

    count = await db.adoption.count_documents({})
    if count == 0:
        for item in ADOPTION_DATA:
            await db.adoption.insert_one({**item, "created_at": datetime.now(timezone.utc).isoformat()})

    count = await db.comparisons.count_documents({})
    if count == 0:
        for item in HISTORICAL_COMPARISONS:
            await db.comparisons.insert_one({**item, "created_at": datetime.now(timezone.utc).isoformat()})

    count = await db.user_milestones.count_documents({})
    if count == 0:
        for item in USER_ADOPTION_MILESTONES:
            await db.user_milestones.insert_one({**item, "created_at": datetime.now(timezone.utc).isoformat()})


@app.on_event("startup")
async def startup():
    await seed_data()


# ── Routes ─────────────────────────────────────────────────────────────────

@api_router.get("/")
async def root():
    return {"message": "AI Growth Storytelling API"}


@api_router.get("/ai-data")
async def get_ai_data():
    series = await db.ai_series.find({}, {"_id": 0}).to_list(100)
    return {"series": series}


@api_router.get("/adoption")
async def get_adoption():
    data = await db.adoption.find({}, {"_id": 0}).to_list(100)
    milestones = await db.user_milestones.find({}, {"_id": 0}).to_list(100)
    return {"adoption_speed": data, "user_milestones": milestones}


@api_router.get("/comparisons")
async def get_comparisons():
    data = await db.comparisons.find({}, {"_id": 0}).to_list(100)
    return {"comparisons": data}


@api_router.get("/all-story-data")
async def get_all_story_data():
    series = await db.ai_series.find({}, {"_id": 0}).to_list(100)
    adoption = await db.adoption.find({}, {"_id": 0}).to_list(100)
    milestones = await db.user_milestones.find({}, {"_id": 0}).to_list(100)
    comparisons = await db.comparisons.find({}, {"_id": 0}).to_list(100)
    return {
        "series": series,
        "adoption_speed": adoption,
        "user_milestones": milestones,
        "comparisons": comparisons
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
