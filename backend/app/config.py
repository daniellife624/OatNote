import os


class Settings:
    def __init__(self) -> None:
        # 逗號分隔，例如 "https://example.com,https://www.example.com"
        raw = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
        self.allowed_origins: list[str] = [o.strip() for o in raw.split(",") if o.strip()]


settings = Settings()
