from fastapi import HTTPException


def require_role(current_user: dict, allowed_roles: list):

    if current_user["role"] not in allowed_roles:
        raise HTTPException(
            status_code=403,
            detail="You do not have permission"
        )