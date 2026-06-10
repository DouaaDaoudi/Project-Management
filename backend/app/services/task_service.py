from bson import ObjectId

from app.database import task_collection, project_collection, user_collection
from app.models.task import task_serializer


async def create_task(task):
    project = await project_collection.find_one(
        {"_id": ObjectId(task.project_id)}
    )

    if not project:
        return {"error": "Project not found"}

    if task.assigned_employee_id:
        employee = await user_collection.find_one(
            {
                "_id": ObjectId(task.assigned_employee_id),
                "role": "employee"
            }
        )

        if not employee:
            return {"error": "Assigned employee not found"}

    new_task = {
        "project_id": task.project_id,
        "title": task.title,
        "description": task.description,
        "assigned_employee_id": task.assigned_employee_id,
        "status": task.status,
        "deadline": task.deadline
    }

    result = await task_collection.insert_one(new_task)

    created_task = await task_collection.find_one(
        {"_id": result.inserted_id}
    )

    return task_serializer(created_task)


async def get_all_tasks():
    tasks = []

    async for task in task_collection.find():
        tasks.append(task_serializer(task))

    return tasks


async def get_project_tasks(project_id: str):
    tasks = []

    async for task in task_collection.find(
        {"project_id": project_id}
    ):
        tasks.append(task_serializer(task))

    return tasks


async def get_employee_tasks(employee_id: str):
    tasks = []

    async for task in task_collection.find(
        {"assigned_employee_id": employee_id}
    ):
        tasks.append(task_serializer(task))

    return tasks


async def update_task(task_id: str, task):
    update_data = {}

    if task.title is not None:
        update_data["title"] = task.title

    if task.description is not None:
        update_data["description"] = task.description

    if task.assigned_employee_id is not None:
        employee = await user_collection.find_one(
            {
                "_id": ObjectId(task.assigned_employee_id),
                "role": "employee"
            }
        )

        if not employee:
            return {"error": "Assigned employee not found"}

        update_data["assigned_employee_id"] = task.assigned_employee_id

    if task.status is not None:
        update_data["status"] = task.status

    if task.deadline is not None:
        update_data["deadline"] = task.deadline

    if not update_data:
        return {"error": "No data provided to update"}

    result = await task_collection.update_one(
        {"_id": ObjectId(task_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return {"error": "Task not found"}

    updated_task = await task_collection.find_one(
        {"_id": ObjectId(task_id)}
    )

    return task_serializer(updated_task)


async def delete_task(task_id: str):
    result = await task_collection.delete_one(
        {"_id": ObjectId(task_id)}
    )

    if result.deleted_count == 0:
        return {"error": "Task not found"}

    return {"message": "Task deleted successfully"}