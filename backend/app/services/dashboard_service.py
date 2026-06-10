from app.database import (
    project_collection,
    task_collection,
    assignment_collection,
    budget_collection
)


async def get_dashboard_summary():

    total_projects = await project_collection.count_documents({})

    active_projects = await project_collection.count_documents(
        {
            "status": {
                "$in": [
                    "not_started",
                    "in_progress",
                    "at_risk"
                ]
            }
        }
    )

    completed_projects = await project_collection.count_documents(
        {
            "status": "completed"
        }
    )

    total_tasks = await task_collection.count_documents({})

    completed_tasks = await task_collection.count_documents(
        {
            "status": "completed"
        }
    )

    pending_tasks = await task_collection.count_documents(
        {
            "status": {
                "$ne": "completed"
            }
        }
    )

    total_initial_budget = 0
    total_spent_budget = 0

    async for budget in budget_collection.find():

        total_initial_budget += budget["initial_budget"]

        total_spent_budget += budget["spent_budget"]

    total_remaining_budget = (
        total_initial_budget -
        total_spent_budget
    )

    employee_allocations = {}

    async for assignment in assignment_collection.find():

        employee_id = assignment["employee_id"]

        employee_allocations[employee_id] = (
            employee_allocations.get(employee_id, 0)
            +
            assignment["allocation_percentage"]
        )

    over_allocated_employees = []

    for employee_id, total_allocation in employee_allocations.items():

        if total_allocation > 100:

            over_allocated_employees.append(
                {
                    "employee_id": employee_id,
                    "allocation_percentage": total_allocation
                }
            )

    return {

        "total_projects": total_projects,

        "active_projects": active_projects,

        "completed_projects": completed_projects,

        "total_tasks": total_tasks,

        "completed_tasks": completed_tasks,

        "pending_tasks": pending_tasks,

        "total_initial_budget": total_initial_budget,

        "total_spent_budget": total_spent_budget,

        "total_remaining_budget": total_remaining_budget,

        "over_allocated_employees": over_allocated_employees

    }