from flask import jsonify
from models import User
from db import db
import bcrypt
from flask_jwt_extended import create_access_token

def register_user(data):
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name:
        return jsonify({"error":"Nombre es requerido."}), 400
    
    if not email:
        return jsonify({"error":"Email es requerido."}), 400
    
    if not password:
        return jsonify({"error":"Password es requerido."}), 400

    existing = User.query.filter_by(email=email).first()

    if existing:
        return jsonify({"error":"El usuario ya existe."}), 400
    
    try:
        pass_hash = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")
        user = User(name=name,email=email,password_hash=pass_hash)
        db.session.add(user)
        db.session.commit()
        return jsonify({"message":"Usuario creado con exito."}), 201
    except Exception as e:
        print(f"Error al agregar usuario: {e}")
        return jsonify({"error":"Error al agregar usuario"}), 400
    
def login_user(data):
    email = data.get("email")
    password = data.get("password")

    if not email:
        return jsonify({"error":"Email es requerido."}), 400
    
    if not password:
        return jsonify({"error":"Password es requerida."}), 400
    
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"error":"Usuario no existe."}), 400
    
    if not bcrypt.checkpw(password.encode("utf-8"), user.password_hash.encode("utf-8")):
        return jsonify({"error": "Credenciales inválidas"}), 401
    
    token = create_access_token(identity=str(user.id))
    return jsonify({
        "message": f"Usuario: {user.email}",
        "token": token,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email
        }
    }), 200