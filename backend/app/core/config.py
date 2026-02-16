from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "Adcash Offer Platform"
    
    ORIGINS: List[str] = [
        "http://localhost:5173", 
        "http://localhost:8000"
    ]

    USER: str = "offers"
    PASSWORD: str = "offers"
    HOST: str = "db"
    PORT: str = "3306"
    DB: str = "offers"

    @property
    def SQLALCHEMY_DATABASE_URI(self) -> str:
        return f"mysql+pymysql://{self.USER}:{self.PASSWORD}@{self.HOST}:{self.PORT}/{self.DB}"

    class Config:
        env_file = ".env"

settings = Settings()
