from pydantic import BaseModel, Field


class AssignmentCreate(BaseModel):
    project_id: str
    employee_id: str
    allocation_percentage: int = Field(default=100, ge=1, le=200)