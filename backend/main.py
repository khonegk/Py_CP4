import asyncio
import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse

app = FastAPI(title="SSE Progress API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/events/progress")
async def progress_events():
    async def event_stream():
        for percent in range(20, 101, 20):
            yield {
                "event": "progress",
                "data": json.dumps({"progress": percent}),
            }
            await asyncio.sleep(1)

        yield {
            "event": "complete",
            "data": json.dumps({"message": "Задача успешно завершена"}),
        }

    return EventSourceResponse(event_stream())