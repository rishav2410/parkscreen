from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from pathlib import Path

PROJECT_ROOT = next(
    (parent for parent in Path(__file__).resolve().parents if (parent / ".env").exists()),
    Path(__file__).resolve().parents[2],
)
ENV_PATH = PROJECT_ROOT / ".env"

class Settings(BaseSettings):
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    DATABASE_URL: str

    model_config = ConfigDict(extra='ignore', env_file=str(ENV_PATH))

settings = Settings()
