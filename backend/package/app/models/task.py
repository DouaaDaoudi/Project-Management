def task_serializer(task) -> dict:
    return {
        "id": str(task["_id"]),
        "project_id": task["project_id"],
        "title": task["title"],
        "description": task.get("description"),
        "assigned_employee_id": task.get("assigned_employee_id"),
        "status": task["status"],
        "deadline": task.get("deadline")
    }