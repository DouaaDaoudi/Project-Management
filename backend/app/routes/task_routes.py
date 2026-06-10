from fastapi import APIRouter, Depends

from app.schemas.task_schema import TaskCreate, TaskUpdate
from app.services.task_service import (
    create_task,
    get_all_tasks,
    get_project_tasks,
    get_employee_tasks,
    update_task,
    delete_task,
)
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.post("/")
async def add_task(task: TaskCreate, current_user: dict = Depends(get_current_user)):
    return await create_task(task)


@router.get("/")
async def get_tasks(current_user: dict = Depends(get_current_user)):
    return await get_all_tasks()


@router.get("/project/{project_id}")
async def get_tasks_by_project(
    project_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_project_tasks(project_id)


@router.get("/employee/{employee_id}")
async def get_tasks_by_employee(
    employee_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_employee_tasks(employee_id)


@router.put("/{task_id}")
async def edit_task(
    task_id: str,
    task: TaskUpdate,
    current_user: dict = Depends(get_current_user),
):
    return await update_task(task_id, task)


@router.delete("/{task_id}")
async def remove_task(task_id: str, current_user: dict = Depends(get_current_user)):
    return await delete_task(task_id)