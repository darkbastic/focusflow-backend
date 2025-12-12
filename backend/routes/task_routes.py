from flask import Blueprint, request
from controllers.task_controller import (
    create_task,
    get_tasks,
    update_task,
    delete_task
)
from flask_jwt_extended import jwt_required

task_bp = Blueprint("tasks", __name__, url_prefix="/tasks")

@task_bp.post("/")
@jwt_required()
def create():
    data = request.get_json()
    return create_task(data)

@task_bp.get("/")
@jwt_required()
def list_tasks():
    return get_tasks()

@task_bp.put("/<int:task_id>")
@jwt_required()
def update(task_id):
    data = request.get_json()
    return update_task(task_id, data)

@task_bp.delete("/<int:task_id>")
@jwt_required()
def delete(task_id):
    return delete_task(task_id)