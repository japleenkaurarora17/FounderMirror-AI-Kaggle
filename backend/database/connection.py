import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Database folder creation if it doesn't exist
DATABASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(DATABASE_DIR, "..", "foundermirror.db")
DATABASE_URL = f"sqlite:///{DB_PATH}"

# Create engine
# connect_args={"check_same_thread": False} is required for SQLite in FastAPI multi-thread context
engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get db session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
