from dotenv import load_dotenv
import os

# Cargar variables desde el archivo .env
load_dotenv()

class Config:
    # URL de conexión a PostgreSQL (Railway)
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")

    # Desactiva el sistema antiguo de seguimiento para evitar warnings
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    JWT_ACCESS_TOKEN_EXPIRES = 3600

    # Llaves para seguridad y JWT (por ahora solo SECRET_KEY)
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-jwt-secret")
