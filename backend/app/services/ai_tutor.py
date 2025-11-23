from openai import OpenAI
from app.core.config import settings
import random

# Initialize Client pointing to OpenRouter
try:
    client = OpenAI(
        base_url="https://openrouter.ai/api/v1",
        api_key=settings.OPENROUTER_API_KEY,
    )
except:
    client = None

def get_ai_response(user_message: str):
    """
    Attempts to get a real AI response.
    If that fails (no key/network), it falls back to a smart simulation.
    """
    try:
        # Check if key is present and not the placeholder
        if not settings.OPENROUTER_API_KEY or "YOUR_ACTUAL_KEY" in settings.OPENROUTER_API_KEY:
            raise Exception("No API Key provided")

        completion = client.chat.completions.create(
            extra_headers={
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "AI Student Optimizer",
            },
            model="mistralai/mistral-7b-instruct:free",
            messages=[
                {
                    "role": "system", 
                    "content": "You are a helpful, encouraging AI academic tutor. Keep answers concise (under 2 sentences)."
                },
                {
                    "role": "user", 
                    "content": user_message
                },
            ],
        )
        return completion.choices[0].message.content
    except Exception as e:
        # Fallback to mock response on error
        print(f"AI Connection Failed: {e}. Switching to Mock Mode.")
        return get_mock_response(user_message)

def get_mock_response(message: str):
    """
    Fallback logic so the app ALWAYS works during presentations.
    """
    msg = message.lower()
    
    if "math" in msg:
        return "For Math, the best way to learn is practice. I've added a 1-hour problem-solving block to your schedule."
    elif "physics" in msg:
        return "Physics requires understanding concepts. Try visualizing the problem. Should I find a video tutorial for you?"
    elif "exam" in msg or "test" in msg:
        return "Don't panic! Review your notes in 25-minute chunks (Pomodoro method). You've got this!"
    elif "tired" in msg or "burnout" in msg:
        return "It sounds like you need a break. Rest is productive too. Take 15 minutes to walk or hydrate."
    elif "schedule" in msg or "plan" in msg:
        return "I've optimized your routine based on your high-priority tasks. Check the Schedule tab!"
    else:
        return "That's an interesting topic! To help you study effectively, try breaking it down into smaller sub-topics."