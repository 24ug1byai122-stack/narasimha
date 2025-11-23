from fastapi import APIRouter, Body, HTTPException
from typing import List
from bson import ObjectId
from app.core.database import get_database
from app.models.task import TaskModel

router = APIRouter()

@router.post("/", response_model=TaskModel)
async def create_task(task: TaskModel = Body(...)):
    db = await get_database()
    task_dict = task.dict(exclude=["id"])
    
    priority = task_dict.get("priority", "Low")
    task_dict["xp_reward"] = 50 if priority == "High" else 30 if priority == "Medium" else 10
    
    # No user_id assignment needed anymore

    new_task = await db["tasks"].insert_one(task_dict)
    created_task = await db["tasks"].find_one({"_id": new_task.inserted_id})
    return created_task

@router.get("/", response_model=List[TaskModel])
async def list_tasks():
    db = await get_database()
    # Fetch ALL tasks
    tasks = await db["tasks"].find().to_list(100)
    return tasks

@router.put("/{id}/toggle", response_model=TaskModel)
async def toggle_task_complete(id: str):
    db = await get_database()
    
    task = await db["tasks"].find_one({"_id": ObjectId(id)})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    new_status = not task.get("completed", False)
    await db["tasks"].update_one({"_id": ObjectId(id)}, {"$set": {"completed": new_status}})
    return await db["tasks"].find_one({"_id": ObjectId(id)})

@router.delete("/{id}")
async def delete_task(id: str):
    db = await get_database()
    result = await db["tasks"].delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 1:
        return {"message": "Deleted"}
    raise HTTPException(status_code=404, detail="Task not found")