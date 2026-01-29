from fastapi import APIRouter, Body, HTTPException, status
from fastapi.encoders import jsonable_encoder
from typing import List
from bson import ObjectId

from .database import task_collection, task_helper
from .models import TaskCreate, TaskResponse, TaskUpdate, TaskStatus

router = APIRouter()

@router.post("/", response_description="Add new task", response_model=TaskResponse)
async def create_task(task: TaskCreate = Body(...)):
    task_data = jsonable_encoder(task)
    new_task = await task_collection.insert_one(task_data)
    created_task = await task_collection.find_one({"_id": new_task.inserted_id})
    return task_helper(created_task)

@router.get("/", response_description="List all tasks", response_model=List[TaskResponse])
async def get_tasks():
    tasks_cursor = task_collection.find()
    all_tasks = []
    async for task in tasks_cursor:
        all_tasks.append(task_helper(task))
    
    # Build tree structure
    task_map = {task["id"]: task for task in all_tasks}
    roots = []
    
    for task in all_tasks:
        task["subtasks"] = [] # Initialize subtasks list
    
    for task in all_tasks:
        pid = task.get("parent_id")
        if pid and pid in task_map:
            task_map[pid]["subtasks"].append(task)
        elif not pid:
            roots.append(task)
            
    return roots

@router.patch("/{id}", response_description="Update a task", response_model=TaskResponse)
async def update_task(id: str, req: TaskUpdate = Body(...)):
    req_data = {k: v for k, v in req.dict().items() if v is not None}
    
    if len(req_data) >= 1:
        update_result = await task_collection.update_one(
            {"_id": ObjectId(id)}, {"$set": req_data}
        )
        if update_result.modified_count == 1:
            updated_task = await task_collection.find_one({"_id": ObjectId(id)})
            return task_helper(updated_task)
    
    existing_task = await task_collection.find_one({"_id": ObjectId(id)})
    if existing_task:
        return task_helper(existing_task)
        
    raise HTTPException(status_code=404, detail=f"Task {id} not found")

@router.delete("/{id}", response_description="Delete a task")
async def delete_task(id: str):
    delete_result = await task_collection.delete_one({"_id": ObjectId(id)})
    
    if delete_result.deleted_count == 1:
        # Optional: Delete subtasks recursively? 
        # For now, let's keep it simple or orphaned. 
        # Better: Delete all tasks where parent_id == id (one level or recursive)
        # To be safe/simple for now: just delete the one.
        return {"message": "Task deleted successfully"}
        
    raise HTTPException(status_code=404, detail=f"Task {id} not found")
