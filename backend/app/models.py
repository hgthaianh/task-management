from typing import Optional, List, ForwardRef
from pydantic import BaseModel, Field
from enum import Enum

class TaskStatus(str, Enum):
    TODO = "TODO"
    IN_PROGRESS = "IN_PROGRESS"
    DONE = "DONE"

class TaskBase(BaseModel):
    title: str = Field(..., max_length=100)
    description: Optional[str] = None
    status: TaskStatus = TaskStatus.TODO
    parent_id: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[TaskStatus] = None

class TaskResponse(TaskBase):
    id: str
    subtasks: List['TaskResponse'] = []  # Forward reference for recursion

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "id": "603f...",
                "title": "Main Task",
                "description": "Do something",
                "status": "TODO",
                "parent_id": None,
                "subtasks": []
            }
        }

TaskResponse.model_rebuild()
