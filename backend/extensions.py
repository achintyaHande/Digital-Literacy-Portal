from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

# Shared extension instances initialized in app.py via create_app()
db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()
cors = CORS()
