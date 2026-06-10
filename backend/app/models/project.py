def project_serializer(project) -> dict:
    return {
        "id": str(project["_id"]),
        "name": project["name"],
        "description": project.get("description"),
        "status": project["status"],
        "manager_id": project["manager_id"],
        "start_date": project.get("start_date"),
        "deadline": project.get("deadline")
    }