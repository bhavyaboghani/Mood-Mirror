import asyncio
from logging.config import fileConfig
from sqlalchemy.ext.asyncio import create_async_engine
from alembic import context

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

from app.core.database import Base
from app.models import Session, Progress, AnalysisHistory  # noqa — import all models
target_metadata = Base.metadata

def get_url():
    from app.config import get_settings
    return get_settings().DATABASE_URL

async def run_migrations_online():
    connectable = create_async_engine(get_url())
    async with connectable.connect() as connection:
        await connection.run_sync(
            lambda conn: context.configure(
                connection=conn,
                target_metadata=target_metadata,
                compare_type=True,
            )
        )
        async with connection.begin():
            await connection.run_sync(lambda conn: context.run_migrations())

asyncio.run(run_migrations_online())
