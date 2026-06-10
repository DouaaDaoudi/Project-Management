from fastapi import APIRouter, Depends

from app.services.dashboard_service import get_dashboard_summary
from app.utils.auth_dependencies import get_current_user

router = APIRouter()


@router.get("/summary")
async def dashboard_summary(current_user: dict = Depends(get_current_user)):
    return await get_dashboard_summary()