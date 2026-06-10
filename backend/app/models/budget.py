def budget_serializer(budget) -> dict:
    return {
        "id": str(budget["_id"]),
        "project_id": budget["project_id"],
        "initial_budget": budget["initial_budget"],
        "spent_budget": budget["spent_budget"],
        "remaining_budget": budget["initial_budget"] - budget["spent_budget"]
    }