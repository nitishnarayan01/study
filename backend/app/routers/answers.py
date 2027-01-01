from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select

from app.deps import DB, CurrentUser
from app.models import PrivateAnswer, Topic
from app.schemas import PrivateAnswerOut, PrivateAnswersIn

router = APIRouter(prefix="/api/answers", tags=["answers"])


@router.get("/me", response_model=list[PrivateAnswerOut])
def my_answers(db: DB, user: CurrentUser):
    """The current user's own interview answers. Nobody else, not even an admin, can read them through the API."""
    return list(db.scalars(select(PrivateAnswer).where(PrivateAnswer.user_id == user.id)))


@router.put("/me", response_model=list[PrivateAnswerOut])
def save_answers(body: PrivateAnswersIn, db: DB, user: CurrentUser):
    """Add or replace the current user's answers. Topics that are not in the request keep their answer."""
    ids = {a.topic_id for a in body.answers}
    known = set(db.scalars(select(Topic.id).where(Topic.id.in_(ids))))
    if ids - known:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, f"Unknown topics: {', '.join(sorted(ids - known))}")
    for a in body.answers:
        db.merge(PrivateAnswer(user_id=user.id, topic_id=a.topic_id, answer=a.answer, points=a.points))
    db.commit()
    return my_answers(db, user)
