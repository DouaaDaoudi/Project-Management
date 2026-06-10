from fastapi import APIRouter, Depends

from app.schemas.budget_schema import BudgetCreate, BudgetUpdate
from app.services.budget_service import (
    create_budget,
    get_all_budgets,
    get_budget_by_project,
    update_budget,
    delete_budget,
)
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.post("/")
async def add_budget(
    budget: BudgetCreate,
    current_user: dict = Depends(get_current_user),
):
    return await create_budget(budget)


@router.get("/")
async def get_budgets(current_user: dict = Depends(get_current_user)):
    return await get_all_budgets()


@router.get("/project/{project_id}")
async def get_project_budget(
    project_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_budget_by_project(project_id)


@router.put("/{budget_id}")
async def edit_budget(
    budget_id: str,
    budget: BudgetUpdate,
    current_user: dict = Depends(get_current_user),
):
    return await update_budget(budget_id, budget)


@router.delete("/{budget_id}")
async def remove_budget(
    budget_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await delete_budget(budget_id)