from fastapi import APIRouter
from app.core.database import get_database

router = APIRouter()

@router.get("/")
async def get_analytics():
    db = await get_database()
    
    # Global counts
    total_tasks = await db["tasks"].count_documents({})
    completed_tasks = await db["tasks"].count_documents({"completed": True})
    
    # Calculate Global XP
    pipeline = [
        {"$match": {"completed": True}},
        {"$group": {"_id": None, "totalXp": {"$sum": "$xp_reward"}}}
    ]
    cursor = db["tasks"].aggregate(pipeline)
    result = await cursor.to_list(length=1)
    
    total_xp = result[0]["totalXp"] if result else 0
    
    graph_data = [
        {"name": "Mon", "xp": 0}, {"name": "Tue", "xp": 0}, 
        {"name": "Wed", "xp": 0}, {"name": "Thu", "xp": 0}, 
        {"name": "Fri", "xp": total_xp}, 
        {"name": "Sat", "xp": 0}, {"name": "Sun", "xp": 0}
    ]

    return {
        "total_xp": total_xp,
        "completed_tasks": completed_tasks,
        "total_tasks": total_tasks,
        "graph_data": graph_data
    }