from fastapi import APIRouter
from typing import List
from pydantic import BaseModel

router = APIRouter()

class HabitModel(BaseModel):
    id: int
    name: str
    time: str
    completed: bool = False
    streak: int = 0
    xp_reward: int = 10 # New Field

@router.get("/generate", response_model=List[HabitModel])
async def generate_ai_habits():
    """
    Returns AI Habits with variable XP rewards based on difficulty/importance.
    """
    ai_habits = [
        {
            "id": 101, 
            "name": "Morning Hydration (500ml)", 
            "time": "07:00 AM", 
            "completed": False, 
            "streak": 5,
            "xp_reward": 10 # Easy task
        },
        {
            "id": 102, 
            "name": "15 Min HIIT Workout", 
            "time": "05:30 PM", 
            "completed": False, 
            "streak": 12,
            "xp_reward": 35 # Hard task = More XP
        },
        {
            "id": 103, 
            "name": "No Screen / Reading Time", 
            "time": "10:00 PM", 
            "completed": False, 
            "streak": 3,
            "xp_reward": 25 # Medium task
        },
        {
            "id": 104, 
            "name": "Mid-Day Stretch", 
            "time": "02:00 PM", 
            "completed": False, 
            "streak": 0,
            "xp_reward": 15
        }
    ]
    return ai_habits