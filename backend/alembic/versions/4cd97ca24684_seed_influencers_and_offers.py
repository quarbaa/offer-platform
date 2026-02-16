"""seed influencers and offers

Revision ID: 4cd97ca24684
Revises: 
Create Date: 2026-02-16 23:05:28.837468

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from decimal import Decimal

# revision identifiers, used by Alembic.
revision: str = '4cd97ca24684'
down_revision: Union[str, Sequence[str], None] = 'c60845842175'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

SEED_INFLUENCERS = [
    {"name": "Atakan"},
    {"name": "Ahmet"},
    {"name": "Mehmet"},
]

SEED_OFFERS = [
    {
        "title": "Best Offer - CPA",
        "description": "Description 1",
        "base_payout_type": "CPA",
        "base_cpa_amount": Decimal("0.50"),
        "base_fixed_amount": None,
    },
    {
        "title": "Good Offer - Fixed",
        "description": "Description 2",
        "base_payout_type": "FIXED",
        "base_cpa_amount": None,
        "base_fixed_amount": Decimal("30.00"),
    },
    {
        "title": "General Offer - Hybrid",
        "description": "Description 3",
        "base_payout_type": "CPA_FIXED",
        "base_cpa_amount": Decimal("0.10"),
        "base_fixed_amount": Decimal("15.00"),
    },
]

def upgrade() -> None:
    influencers = sa.table(
        "influencers",
        sa.column("name", sa.String(255)),
    )

    offers = sa.table(
        "offers",
        sa.column("title", sa.String(255)),
        sa.column("description", sa.String(1000)),
        sa.column("base_payout_type", sa.String(20)),
        sa.column("base_cpa_amount", sa.Numeric(10, 2)),
        sa.column("base_fixed_amount", sa.Numeric(10, 2)),
    )

    op.bulk_insert(influencers, SEED_INFLUENCERS)
    op.bulk_insert(offers, SEED_OFFERS)


def downgrade() -> None:
    influencer_names = [x["name"] for x in SEED_INFLUENCERS]
    offer_titles = [x["title"] for x in SEED_OFFERS]

    influencers = sa.table(
        "influencers",
        sa.column("name", sa.String(255)),
    )

    offers = sa.table(
        "offers",
        sa.column("title", sa.String(255)),
    )

    op.execute(offers.delete().where(offers.c.title.in_(offer_titles)))
    op.execute(influencers.delete().where(influencers.c.name.in_(influencer_names)))