from fastapi import APIRouter, Depends

from app.schemas.assignment_schema import AssignmentCreate
from app.services.assignment_service import (
    assign_employee,
    get_all_assignments,
    get_project_assignments,
    get_employee_assignments,
    remove_assignment,
)
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.post("/")
async def create_assignment(
    assignment: AssignmentCreate,
    current_user: dict = Depends(get_current_user),
):
    return await assign_employee(assignment)


@router.get("/")
async def get_assignments(current_user: dict = Depends(get_current_user)):
    return await get_all_assignments()


@router.get("/project/{project_id}")
async def get_assignments_by_project(
    project_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_project_assignments(project_id)


@router.get("/employee/{employee_id}")
async def get_assignments_by_employee(
    employee_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await get_employee_assignments(employee_id)


@router.delete("/{assignment_id}")
async def delete_assignment(
    assignment_id: str,
    current_user: dict = Depends(get_current_user),
):
    return await remove_assignment(assignment_id)