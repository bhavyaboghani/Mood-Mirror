"""initial schema

Revision ID: 001
Revises:
Create Date: 2024-01-01 00:00:00.000000
"""
from alembic import op
import sqlalchemy as sa

revision = '001'
down_revision = None
branch_labels = None
depends_on = None

def upgrade():
    op.create_table('sessions',
        sa.Column('id',          sa.String(),   primary_key=True),
        sa.Column('created_at',  sa.DateTime(), nullable=False, server_default=sa.func.now()),
        sa.Column('last_active', sa.DateTime(), nullable=False, server_default=sa.func.now()),
        sa.Column('metadata',    sa.JSON(),     nullable=True,  server_default='{}'),
    )
    op.create_table('progress',
        sa.Column('id',           sa.String(),   primary_key=True),
        sa.Column('session_id',   sa.String(),   sa.ForeignKey('sessions.id', ondelete='CASCADE'), nullable=False),
        sa.Column('chapter_id',   sa.String(50), nullable=False),
        sa.Column('completed',    sa.Boolean(),  nullable=False, server_default='false'),
        sa.Column('score',        sa.Integer(),  nullable=False, server_default='0'),
        sa.Column('stars',        sa.Integer(),  nullable=False, server_default='0'),
        sa.Column('completed_at', sa.DateTime(), nullable=True),
        sa.UniqueConstraint('session_id', 'chapter_id'),
    )
    op.create_table('analysis_history',
        sa.Column('id',                sa.String(),  primary_key=True),
        sa.Column('session_id',        sa.String(),  sa.ForeignKey('sessions.id', ondelete='CASCADE'), nullable=False),
        sa.Column('input_text',        sa.Text(),    nullable=False),
        sa.Column('compound',          sa.Float(),   nullable=False),
        sa.Column('overall_sentiment', sa.String(20),nullable=False),
        sa.Column('vader_scores',      sa.JSON(),    nullable=True),
        sa.Column('textblob_scores',   sa.JSON(),    nullable=True),
        sa.Column('word_scores',       sa.JSON(),    nullable=True),
        sa.Column('created_at',        sa.DateTime(),nullable=False, server_default=sa.func.now()),
    )

def downgrade():
    op.drop_table('analysis_history')
    op.drop_table('progress')
    op.drop_table('sessions')
