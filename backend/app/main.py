from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import router as TaskRouter

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(TaskRouter, tags=["Task"], prefix="/tasks")

@app.get("/", tags=["Root"])
async def read_root():
    return {"message": "Task Management API"}
