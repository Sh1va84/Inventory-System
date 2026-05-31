from fastapi.middleware.cors import CORSMiddleware

from src.config.settings import get_settings


def configure_cors(app):
    settings = get_settings()
    origins = [origin.strip() for origin in settings.frontend_url.split(",")]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
