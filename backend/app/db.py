import time
from collections.abc import Generator

from fastapi import Request
from sqlalchemy import create_engine, event, exc
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import get_settings

# The hosted database can be far from the server, so every trip to it is slow (about 0.17s was measured).
# The two things below cut the trips for a simple read from four to one.

# 1. Only test a pooled connection if it has been idle this long. Neon drops connections after 5 idle minutes.
PING_AFTER_IDLE_SECONDS = 60


class Base(DeclarativeBase):
    pass


def _ping_if_idle(engine):
    """Like SQLAlchemy's pool_pre_ping, but skips the test for a connection that was used moments ago."""

    @event.listens_for(engine, "checkin")
    def remember(dbapi_connection, record):
        record.info["last_used"] = time.monotonic()

    @event.listens_for(engine, "checkout")
    def test(dbapi_connection, record, proxy):
        last_used = record.info.get("last_used")
        if last_used is None or time.monotonic() - last_used < PING_AFTER_IDLE_SECONDS:
            return
        try:
            engine.dialect.do_ping(dbapi_connection)
        except engine.dialect.dbapi.Error as e:
            # Drops every older connection too, then retries with a new one.
            raise exc.InvalidatePoolError() from e


def make_engine(url: str):
    kwargs = {}
    if url.startswith("sqlite"):
        kwargs = {"connect_args": {"check_same_thread": False}}
    new_engine = create_engine(url, **kwargs)
    _ping_if_idle(new_engine)
    return new_engine


engine = make_engine(get_settings().database_url)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)

# 2. Requests that only read don't need a transaction, which costs a trip to open and another to close.
ReadSessionLocal = sessionmaker(
    bind=engine.execution_options(isolation_level="AUTOCOMMIT"), autoflush=False, expire_on_commit=False
)


def get_db(request: Request) -> Generator[Session, None, None]:
    """GET requests get a read session. Never write in a GET handler: it would save without a transaction."""
    db = ReadSessionLocal() if request.method == "GET" else SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_read_db() -> Generator[Session, None, None]:
    """For requests that aren't GET but only read, such as logging in."""
    with ReadSessionLocal() as db:
        yield db
