from flask import jsonify
from models import Task
from db import db
from flask_jwt_extended import get_jwt_identity

def create_task(data):
    user_id = user_id = int(get_jwt_identity())
    title = data.get("title")
    description = data.get("description")

    if not title:
        return jsonify({"error":"El titulo es requerido."}), 400
    
    try:
        task = Task(title=title,description=description,user_id=user_id)
        db.session.add(task)
        db.session.commit()
        return jsonify({"message":"Tarea creada", "id":task.id}), 201
    except Exception as e:
        return jsonify({"error":"Error al agregar tarea."}), 400
    
def get_tasks():
    user_id = user_id = int(get_jwt_identity())
    tasks = Task.query.filter_by(user_id=user_id).all()

    result = []
    for task in tasks:
        result.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "completed": task.completed,
            "created_at": task.created_at.isoformat()
        })

    return jsonify(result), 200

def update_task(task_id, data):
    user_id = user_id = int(get_jwt_identity())
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()

    if not task:
        return jsonify({"error":"Tarea no encontrada."}), 404

    if "title" in data:
        task.title = data["title"]

    if "completed" in data:
        task.completed = data["completed"]
    
    db.session.commit()
    return jsonify({"message":"Tarea modificada con exito."}), 200

def delete_task(task_id):
    user_id = user_id = int(get_jwt_identity())
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()

    if not task:
        return jsonify({"error":"Tarea no encontrada."}), 404
    
    db.session.delete(task)
    db.session.commit()

    return jsonify({"message":"Tarea eliminada"}), 200