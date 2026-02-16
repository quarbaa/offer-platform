from datetime import datetime
from typing import Optional, Literal
from pydantic import BaseModel, Field
from decimal import Decimal
from app.schemas.payout import Payout
from app.models.offer import PayoutType


class Offer(BaseModel):
    title: str = Field(min_length= 3, max_length=100)
    description: str = Field(min_length= 5 ,max_length=255)

class OfferCreate(Offer):
    base_payout: Payout

class OfferUpdate(Offer):
    base_payout: Optional[Payout] = None

class CustomPayoutUpsert(Payout):
    pass

class CustomPayoutResponse(BaseModel):
    id: int
    offer_id: int
    influencer_id: int
    type: PayoutType = Field(alias='payout_type')
    cpa_amount: Optional[Decimal] = None
    fixed_amount: Optional[Decimal] = None

    class Config:
        from_attributes = True
        populate_by_name = True

class OfferResponse(Offer):
    id: int
    base_payout_type: PayoutType
    base_cpa_amount: Optional[Decimal]
    base_fixed_amount: Optional[Decimal]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class OfferInfluencerResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    payout: Payout
    payout_source: Literal["BASE", "CUSTOM"]

    class Config:
        from_attributes = True
