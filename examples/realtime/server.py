"""Loopback demo, one process, no accounts or persistence."""
import asyncio
import itertools
import json
from datetime import datetime

import uvicorn
from fastapi import FastAPI, Request, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

app = FastAPI()
origins = ["http://localhost:8765", "http://127.0.0.1:8765"]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["GET"],
                   allow_headers=["Last-Event-ID"])
clients = {}
guests = itertools.count(1)


@app.get("/events")
async def events(request: Request):
    previous = request.headers.get("last-event-id", "")
    start = int(previous) if previous.isascii() and previous.isdigit() and len(previous) < 16 else 0

    async def stream():
        for number in itertools.count(start + 1):
            if await request.is_disconnected():
                break
            payload = json.dumps({"online": len(clients), "clock": datetime.now().strftime("%H:%M:%S")})
            yield f"retry: 1500\nid: {number}\nevent: snapshot\ndata: {payload}\n\n"
            await asyncio.sleep(1)

    return StreamingResponse(stream(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


async def deliver(ws, lock, text):
    try:
        async with lock:
            await asyncio.wait_for(ws.send_text(text), timeout=3)
    except (WebSocketDisconnect, RuntimeError, OSError, asyncio.TimeoutError):
        clients.pop(ws, None)
        try:
            await ws.close(code=1011)
        except (RuntimeError, OSError, WebSocketDisconnect):
            pass


@app.websocket("/chat")
async def chat(ws: WebSocket):
    if ws.headers.get("origin") not in origins:
        await ws.close(code=1008)
        return
    await ws.accept()
    name = f"Guest {next(guests)}"
    clients[ws] = asyncio.Lock()
    try:
        await deliver(ws, clients[ws], "Connected as " + name)
        while ws in clients:
            event = await ws.receive()
            if event["type"] == "websocket.disconnect":
                break
            if event.get("text") is None:
                await ws.close(code=1003)
                break
            text = event["text"].strip()
            if text == "/drop":
                await ws.close(code=1012)
                break
            if not text:
                continue
            if len(text) > 500:
                await ws.close(code=1009)
                break
            line = name + " · " + " ".join(text.splitlines())
            await asyncio.gather(*(deliver(peer, lock, line)
                                   for peer, lock in list(clients.items())))
    except (WebSocketDisconnect, OSError):
        pass
    finally:
        clients.pop(ws, None)


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8791, ws_max_size=4096)
