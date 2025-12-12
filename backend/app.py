from flask import Flask
from config import Config
from db import db
from flask_jwt_extended import JWTManager
from models import User, Task
from routes.auth_routes import auth_bp
from routes.task_routes import task_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    JWTManager(app)
    app.register_blueprint(auth_bp)
    app.register_blueprint(task_bp)

    @app.route("/")
    def index():
        return "FocusFlow API funcionando"

    with app.app_context():
        db.create_all()

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)