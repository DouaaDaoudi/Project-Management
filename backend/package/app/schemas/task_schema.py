from typing import Optional
from pydantic import BaseModel


class TaskCreate(BaseModel):
    project_id: str
    title: str
    description: Optional[str] = None
    assigned_employee_id: Optional[str] = None
    status: str = "pending"
    deadline: Optional[str] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    assigned_employee_id: Optional[str] = None
    status: Optional[str] = None
    deadline: Optional[str] = None