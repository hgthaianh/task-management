import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_DETAILS = os.getenv("MONGO_DETAILS", "mongodb://localhost:27017")

client = AsyncIOMotorClient(MONGO_DETAILS)
database = client.task_management
task_collection = database.get_collection("tasks")

# Helper to format task from Mongo to Dict
def task_helper(task) -> dict:
    return {
        "id": str(task["_id"]),
        "title": task["title"],
        "description": task["description"],
        "status": task["status"],
        "parent_id": task.get("parent_id"),
        "subtasks": [task_helper(sub) for sub in task.get("subtasks", [])] if "subtasks" in task else []
    }
