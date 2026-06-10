from contextlib import asynccontextmanager
from importlib import import_module
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import client


logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_: FastAPI):
	# Keep startup lightweight and ensure Mongo connection closes on shutdown.
	yield
	client.close()


app = FastAPI(
	title="Project Management API",
	version="1.0.0",
	lifespan=lifespan,
)

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


def include_router_safe(module_path: str, prefix: str, tag: str) -> None:
	try:
		module = import_module(module_path)
		app.include_router(module.router, prefix=prefix, tags=[tag])
	except Exception as exc:  # pragma: no cover
		logger.warning("Skipped router %s: %s", module_path, exc)


include_router_safe("app.routes.auth_routes", "/auth", "Auth")
include_router_safe("app.routes.user_routes", "/users", "Users")
include_router_safe("app.routes.project_routes", "/projects", "Projects")
include_router_safe("app.routes.task_routes", "/tasks", "Tasks")
include_router_safe("app.routes.assignment_routes", "/assignments", "Assignments")
include_router_safe("app.routes.budget_routes", "/budgets", "Budgets")
include_router_safe("app.routes.dashboard_routes", "/dashboard", "Dashboard")


@app.get("/")
async def root():
	return {
		"message": "Project Management API is running",
		"docs": "/docs",
	}
