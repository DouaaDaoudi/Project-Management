from fastapi import APIRouter, Depends

from app.schemas.user_schema import UserCreate, UserUpdate
from app.services.user_service import (
    get_all_users,
    get_user_by_id,
    create_user,
    update_user,
    delete_user,
)
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.get("/")
async def get_users(current_user: dict = Depends(get_current_user)):
    return await get_all_users()


@router.get("/{user_id}")
async def get_user(user_id: str, current_user: dict = Depends(get_current_user)):
    return await get_user_by_id(user_id)


@router.post("/")
async def add_user(user: UserCreate, current_user: dict = Depends(get_current_user)):
    return await create_user(user)


@router.put("/{user_id}")
async def edit_user(
    user_id: str,
    user: UserUpdate,
    current_user: dict = Depends(get_current_user),
):
    return await update_user(user_id, user)


@router.delete("/{user_id}")
async def remove_user(user_id: str, current_user: dict = Depends(get_current_user)):
    return await delete_user(user_id)