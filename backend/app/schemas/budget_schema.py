from typing import Optional
from pydantic import BaseModel, Field


class BudgetCreate(BaseModel):
    project_id: str
    initial_budget: float = Field(ge=0)
    spent_budget: float = Field(default=0, ge=0)


class BudgetUpdate(BaseModel):
    initial_budget: Optional[float] = Field(default=None, ge=0)
    spent_budget: Optional[float] = Field(default=None, ge=0)