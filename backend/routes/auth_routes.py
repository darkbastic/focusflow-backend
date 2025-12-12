from flask import Blueprint, request
from controllers.auth_controller import register_user, login_user

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")

@auth_bp.post("/register")
def register():
    data = request.get_json()
    return register_user(data or {})

@auth_bp.post("/login")
def login():
    data = request.get_json()
    return login_user(data or {})