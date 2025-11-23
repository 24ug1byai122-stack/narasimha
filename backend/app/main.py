from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.database import connect_to_mongo, close_mongo_connection
# Import routers (Ensure 'auth' is NOT here)
from app.routers import tasks, schedule, chat, habits, analytics

# Lifecycle events
@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()

# --- THIS IS THE LINE YOU WERE MISSING ---
app = FastAPI(title="AI Student Optimizer API", lifespan=lifespan)

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(tasks.router, prefix="/api/tasks", tags=["Tasks"])
app.include_router(schedule.router, prefix="/api/schedule", tags=["Schedule"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(habits.router, prefix="/api/habits", tags=["Habits"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])

@app.get("/")
def read_root():
    return {"message": "Backend is connected to MongoDB & OpenRouter!"}