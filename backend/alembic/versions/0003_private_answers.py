"""Add private_answers: each person's own interview answers, visible only to them

Revision ID: 0003
Revises: 0002
Create Date: 2027-01-02
"""
import sqlalchemy as sa
from alembic import op

revision = "0003"
down_revision = "0002"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "private_answers",
        sa.Column("user_id", sa.Integer, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("topic_id", sa.String(40), sa.ForeignKey("topics.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("answer", sa.Text, nullable=False),
        sa.Column("points", sa.JSON, nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("private_answers")
