from bson import ObjectId

from app.database import user_collection
from app.models.user import user_serializer
from app.utils.security import hash_password


async def get_all_users():
    users = []

    async for user in user_collection.find():
        users.append(user_serializer(user))

    return users


async def get_user_by_id(user_id: str):
    user = await user_collection.find_one(
        {"_id": ObjectId(user_id)}
    )

    if not user:
        return {"error": "User not found"}

    return user_serializer(user)


async def create_user(user):
    existing_user = await user_collection.find_one(
        {"email": user.email}
    )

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


async def update_user(user_id: str, user):
    update_data = {}

    if user.full_name is not None:
        update_data["full_name"] = user.full_name

    if user.email is not None:
        update_data["email"] = user.email

    if user.role is not None:
        update_data["role"] = user.role

    if not update_data:
        return {"error": "No data provided to update"}

    result = await user_collection.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return {"error": "User not found"}

    updated_user = await user_collection.find_one(
        {"_id": ObjectId(user_id)}
    )

    return user_serializer(updated_user)


async def delete_user(user_id: str):
    result = await user_collection.delete_one(
        {"_id": ObjectId(user_id)}
    )

    if result.deleted_count == 0:
        return {"error": "User not found"}

    return {"message": "User deleted successfully"}