from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import requests

router = APIRouter(prefix="/bot", tags=["Bot"])

OLLAMA_URL = "http://localhost:11434/api/generate"

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
def chat_with_bot(data: ChatRequest):
    try:
        res = requests.post(
            OLLAMA_URL,
            json={
                "model": "health-bot",
                "prompt": data.message,
                "stream": False,
            },
        )

        if res.status_code != 200:
            raise HTTPException(status_code=500, detail="Ollama error")

        result = res.json()
        return {"response": result.get("response", "No reply")}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))