# backend/app/core/config.py
from pydantic_settings import BaseSettings
from functools import lru_cache
import os
from pathlib import Path

# Get the backend directory path
BASE_DIR = Path(__file__).resolve().parent.parent.parent

class Settings(BaseSettings):
    anthropic_api_key: str
    environment: str = "development"
    
    class Config:
        env_file = str(BASE_DIR / ".env")
        env_file_encoding = 'utf-8'
        case_sensitive = False

@lru_cache()
def get_settings():
    return Settings()