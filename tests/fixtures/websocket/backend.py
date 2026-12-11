import asyncio
from websockets.asyncio.server import serve


async def echo(socket):
    async for message in socket:
        await socket.send(message)


async def main():
    async with serve(echo, "127.0.0.1", 9013):
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())
