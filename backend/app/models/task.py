from pydantic import BaseModel, Field, BeforeValidator
from typing import Optional, Annotated

PyObjectId = Annotated[str, BeforeValidator(str)]

class TaskModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    deadline: str
    priority: str       # High, Medium, Low
    estimated_time: int
    completed: bool = False
    xp_reward: int = 10 # Default XP value

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "title": "Math Final",
                "deadline": "2025-11-25",
                "priority": "High",
                "estimated_time": 120,
                "xp_reward": 50
            }
        }

class ChatRequest(BaseModel):
    message: str