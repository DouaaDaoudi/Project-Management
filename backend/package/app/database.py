import os

from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()


MONGO_URL = os.getenv(
    "MONGO_URL",
    "mongodb://localhost:27017"
)

DATABASE_NAME = os.getenv(
    "DATABASE_NAME",
    "project_management_db"
)


client = AsyncIOMotorClient(MONGO_URL)

db = client[DATABASE_NAME]


# Collections
user_collection = db["users"]

project_collection = db["projects"]

task_collection = db["tasks"]

assignment_collection = db["assignments"]

budget_collection = db["budgets"]