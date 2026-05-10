import os
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, field_validator
from typing import Annotated
from pydantic import Field

from backend.chat import stream_response
from backend.generate_report import generate_report
from backend.send_email import send_report

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("ALLOWED_ORIGIN", "*")],
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


class ChatRequest(BaseModel):
    session_id: str
    history: list[dict]
    message: Annotated[str, Field(min_length=1)]

    @field_validator("message")
    @classmethod
    def message_not_blank(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("message cannot be blank")
        return v


class CompleteRequest(BaseModel):
    session_id: str
    history: list[dict]


@app.post("/chat")
async def chat(req: ChatRequest):
    return StreamingResponse(
        stream_response(req.history, req.message),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@app.post("/complete")
async def complete(req: CompleteRequest):
    report = await generate_report(req.history)
    send_report(report)
    return {"status": "report_sent"}
