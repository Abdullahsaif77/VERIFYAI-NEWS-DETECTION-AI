"""Application configuration loaded from environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # App
    app_name: str = "VerifyAI"
    app_env: str = "development"
    debug: bool = True

    # Database (SQLite for dev, PostgreSQL for production)
    DATABASE_URL: str = "sqlite:///./verifyai.db"

    # CORS
    CORS_ORIGINS: str = "http://localhost:3000"

    # API Keys
    GOOGLE_FACT_CHECK_API_KEY: str = ""
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-3.8-flash"

    # Model
    MODEL_PATH: str = "ml/models"

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
