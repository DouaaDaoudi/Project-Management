from bson import ObjectId

from app.database import assignment_collection, project_collection, user_collection
from app.models.assignment import assignment_serializer


async def assign_employee(assignment):
    project = await project_collection.find_one(
        {"_id": ObjectId(assignment.project_id)}
    )

    if not project:
        return {"error": "Project not found"}

    employee = await user_collection.find_one(
        {
            "_id": ObjectId(assignment.employee_id),
            "role": "employee"
        }
    )

    if not employee:
        return {"error": "Employee not found"}

    existing_assignment = await assignment_collection.find_one(
        {
            "project_id": assignment.project_id,
            "employee_id": assignment.employee_id
        }
    )

    if existing_assignment:
        return {"error": "Employee already assigned to this project"}

    new_assignment = {
        "project_id": assignment.project_id,
        "employee_id": assignment.employee_id,
        "allocation_percentage": assignment.allocation_percentage
    }

    result = await assignment_collection.insert_one(new_assignment)

    created_assignment = await assignment_collection.find_one(
        {"_id": result.inserted_id}
    )

    return assignment_serializer(created_assignment)


async def get_all_assignments():
    assignments = []

    async for assignment in assignment_collection.find():
        assignments.append(assignment_serializer(assignment))

    return assignments


async def get_project_assignments(project_id: str):
    assignments = []

    async for assignment in assignment_collection.find(
        {"project_id": project_id}
    ):
        assignments.append(assignment_serializer(assignment))

    return assignments


async def get_employee_assignments(employee_id: str):
    assignments = []

    async for assignment in assignment_collection.find(
        {"employee_id": employee_id}
    ):
        assignments.append(assignment_serializer(assignment))

    return assignments


async def remove_assignment(assignment_id: str):
    result = await assignment_collection.delete_one(
        {"_id": ObjectId(assignment_id)}
    )

    if result.deleted_count == 0:
        return {"error": "Assignment not found"}

    return {"message": "Assignment removed successfully"}