from fastapi import APIRouter, Depends

from app.schemas.project_schema import ProjectCreate, ProjectUpdate
from app.services.project_service import (
    create_project,
    get_all_projects,
    get_project_by_id,
    get_project_details,
    update_project,
    delete_project,
)
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.post("/")
async def add_project(
    project: ProjectCreate,
    current_user: dict = Depends(get_current_user),
):
    return await create_project(project, current_user)


@router.get("/")
async def get_projects(current_user: dict = Depends(get_current_user)):
    return await get_all_projects(current_user)


@router.get("/{project_id}")
async def get_project(project_id: str, current_user: dict = Depends(get_current_user)):
    return await get_project_by_id(project_id)


@router.get("/{project_id}/details")
async def get_full_project(
    project_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_project_details(project_id)


@router.put("/{project_id}")
async def edit_project(
    project_id: str,
    project: ProjectUpdate,
    current_user: dict = Depends(get_current_user),
):
    return await update_project(project_id, project)


@router.delete("/{project_id}")
async def remove_project(
    project_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await delete_project(project_id)