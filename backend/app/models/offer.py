from sqlalchemy import String, Enum, Numeric, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from app.core.database import Base
import enum
from decimal import Decimal
from datetime import datetime

class PayoutType(str, enum.Enum):
    CPA = "CPA"
    FIXED = "FIXED"
    CPA_FIXED = "CPA_FIXED"


class Offer(Base):
    __tablename__ = "offers"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    title: Mapped[str] = mapped_column(String(255), index=True, nullable=False)
    description: Mapped[str | None] = mapped_column(String(1000), nullable=True)

    base_payout_type: Mapped[PayoutType] = mapped_column(Enum(PayoutType), nullable=False)
    base_cpa_amount: Mapped[Decimal | None] = mapped_column(Numeric(10, 2), nullable=True)
    base_fixed_amount: Mapped[Decimal | None] = mapped_column(Numeric(10, 2), nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    