from bson import ObjectId

from app.database import project_collection, task_collection, assignment_collection, budget_collection
from app.models.project import project_serializer


async def create_project(project, current_user):
    new_project = {
        "name": project.name,
        "description": project.description,
        "status": project.status,
        "manager_id": str(current_user["_id"]),
        "start_date": project.start_date,
        "deadline": project.deadline
    }

    result = await project_collection.insert_one(new_project)

    created_project = await project_collection.find_one(
        {"_id": result.inserted_id}
    )

    return project_serializer(created_project)


async def get_all_projects(current_user):
    projects = []

    async for project in project_collection.find():
        projects.append(project_serializer(project))

    return projects


async def get_project_by_id(project_id: str):
    project = await project_collection.find_one(
        {"_id": ObjectId(project_id)}
    )

    if not project:
        return {"error": "Project not found"}

    return project_serializer(project)


async def get_project_details(project_id: str):
    project = await project_collection.find_one(
        {"_id": ObjectId(project_id)}
    )

    if not project:
        return {"error": "Project not found"}

    # Get associated tasks
    tasks = []
    async for task in task_collection.find({"project_id": project_id}):
        tasks.append(task)

    # Get associated assignments
    assignments = []
    async for assignment in assignment_collection.find({"project_id": project_id}):
        assignments.append(assignment)

    # Get associated budget
    budget = await budget_collection.find_one({"project_id": project_id})

    project_data = project_serializer(project)
    project_data["tasks_count"] = len(tasks)
    project_data["team_members"] = len(assignments)
    project_data["budget"] = budget if budget else None

    return project_data


async def update_project(project_id: str, project):
    update_data = {}

    if project.name is not None:
        update_data["name"] = project.name

    if project.description is not None:
        update_data["description"] = project.description

    if project.status is not None:
        update_data["status"] = project.status

    if project.start_date is not None:
        update_data["start_date"] = project.start_date

    if project.deadline is not None:
        update_data["deadline"] = project.deadline

    if not update_data:
        return {"error": "No data provided to update"}

    result = await project_collection.update_one(
        {"_id": ObjectId(project_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return {"error": "Project not found"}

    updated_project = await project_collection.find_one(
        {"_id": ObjectId(project_id)}
    )

    return project_serializer(updated_project)


async def delete_project(project_id: str):
    result = await project_collection.delete_one(
        {"_id": ObjectId(project_id)}
    )

    if result.deleted_count == 0:
        return {"error": "Project not found"}

    return {"message": "Project deleted successfully"}