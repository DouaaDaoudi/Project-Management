from app.database import user_collection
from app.models.user import user_serializer
from app.utils.security import hash_password, verify_password, create_access_token


async def register_user(user):

    existing_user = await user_collection.find_one({"email": user.email})

    if existing_user:
        return {"error": "Email already exists"}

    new_user = {
        "full_name": user.full_name,
        "email": user.email,
        "password": hash_password(user.password),
        "role": user.role
    }

    result = await user_collection.insert_one(new_user)

    created_user = await user_collection.find_one(
        {"_id": result.inserted_id}
    )

    return user_serializer(created_user)


async def login_user(user):

    existing_user = await user_collection.find_one(
        {"email": user.email}
    )

    if not existing_user:
        return {"error": "Invalid email or password"}

    if not verify_password(
            user.password,
            existing_user["password"]):

        return {"error": "Invalid email or password"}

    token = create_access_token(
        {
            "id": str(existing_user["_id"]),
            "role": existing_user["role"]
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }