from flask import Flask
from config import Config
from db import db
from flask_jwt_extended import JWTManager
from models import User, Task
from routes.auth_routes import auth_bp
from routes.task_routes import task_bp
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    CORS(
        app,
        resources={r"/*": {"origins": "*"}},
        supports_credentials=True
    )
    jwt= JWTManager(app)
    app.register_blueprint(auth_bp)
    app.register_blueprint(task_bp)

    @jwt.unauthorized_loader
    def unauthorized_callback(reason):
        return {"error": "Token requerido"}, 401
    
    @jwt.invalid_token_loader
    def invalid_token_callback(reason):
        return {"error": "Token inválido"}, 401
    
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return {"error": "Token expirado"}, 401

    @app.route("/")
    def index():
        return "FocusFlow API funcionando"

    with app.app_context():
        db.create_all()

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)