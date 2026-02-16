from sqlalchemy import ForeignKey, UniqueConstraint, Numeric, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from decimal import Decimal
from app.core.database import Base
from app.models.offer import PayoutType


class OfferCustomPayout(Base):
    __tablename__ = "offer_custom_payouts"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    offer_id: Mapped[int] = mapped_column(ForeignKey("offers.id", ondelete="CASCADE"), nullable=False)
    influencer_id: Mapped[int] = mapped_column(ForeignKey("influencers.id", ondelete="CASCADE"), nullable=False)
    payout_type: Mapped[PayoutType] = mapped_column(Enum(PayoutType), nullable=False)

    cpa_amount: Mapped[Decimal | None] = mapped_column(Numeric(10, 2), nullable=True)
    fixed_amount: Mapped[Decimal | None] = mapped_column(Numeric(10, 2), nullable=True)

    offer: Mapped["Offer"] = relationship("Offer", passive_deletes=True)
    influencer: Mapped["Influencer"] = relationship("Influencer", passive_deletes=True)

    __table_args__ = (UniqueConstraint("offer_id", "influencer_id", name="uq_offer_influencer_custom_payout"),)