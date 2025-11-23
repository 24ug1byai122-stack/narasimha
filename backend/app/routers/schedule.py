from fastapi import APIRouter
from app.core.database import get_database
from app.services.scheduler_engine import optimize_schedule

router = APIRouter()

@router.get("/generate")
async def generate_routine():
    db = await get_database()
    # Fetch ALL tasks
    tasks = await db["tasks"].find().to_list(100)
    
    if not tasks:
        return []

    routine = optimize_schedule(tasks)
    return routine