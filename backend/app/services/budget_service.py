from bson import ObjectId

from app.database import budget_collection, project_collection
from app.models.budget import budget_serializer


async def create_budget(budget):
    project = await project_collection.find_one(
        {"_id": ObjectId(budget.project_id)}
    )

    if not project:
        return {"error": "Project not found"}

    existing_budget = await budget_collection.find_one(
        {"project_id": budget.project_id}
    )

    if existing_budget:
        return {"error": "Budget already exists for this project"}

    new_budget = {
        "project_id": budget.project_id,
        "initial_budget": budget.initial_budget,
        "spent_budget": budget.spent_budget
    }

    result = await budget_collection.insert_one(new_budget)

    created_budget = await budget_collection.find_one(
        {"_id": result.inserted_id}
    )

    return budget_serializer(created_budget)


async def get_all_budgets():
    budgets = []

    async for budget in budget_collection.find():
        budgets.append(budget_serializer(budget))

    return budgets


async def get_budget_by_project(project_id: str):
    budget = await budget_collection.find_one(
        {"project_id": project_id}
    )

    if not budget:
        return {"error": "Budget not found"}

    return budget_serializer(budget)


async def update_budget(budget_id: str, budget):
    update_data = {}

    if budget.initial_budget is not None:
        update_data["initial_budget"] = budget.initial_budget

    if budget.spent_budget is not None:
        update_data["spent_budget"] = budget.spent_budget

    if not update_data:
        return {"error": "No data provided to update"}

    result = await budget_collection.update_one(
        {"_id": ObjectId(budget_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return {"error": "Budget not found"}

    updated_budget = await budget_collection.find_one(
        {"_id": ObjectId(budget_id)}
    )

    return budget_serializer(updated_budget)


async def delete_budget(budget_id: str):
    result = await budget_collection.delete_one(
        {"_id": ObjectId(budget_id)}
    )

    if result.deleted_count == 0:
        return {"error": "Budget not found"}

    return {"message": "Budget deleted successfully"}