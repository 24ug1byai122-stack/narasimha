from fastapi import APIRouter
from app.models.task import ChatRequest
from app.services.ai_tutor import get_ai_response

router = APIRouter()

@router.post("/")
async def chat_endpoint(request: ChatRequest):
    reply = get_ai_response(request.message)
    return {"reply": reply}