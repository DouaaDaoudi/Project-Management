def assignment_serializer(assignment) -> dict:
    return {
        "id": str(assignment["_id"]),
        "project_id": assignment["project_id"],
        "employee_id": assignment["employee_id"],
        "allocation_percentage": assignment.get("allocation_percentage", 100)
    }