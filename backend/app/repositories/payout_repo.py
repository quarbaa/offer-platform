from sqlalchemy.orm import Session
from sqlalchemy import select, and_
from typing import Optional, List
from app.models.custom_payout import OfferCustomPayout
from app.schemas.offer import CustomPayoutUpsert
from app.schemas.payout import Payout

class PayoutRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_custom_payout(self, offer_id: int, influencer_id: int) -> Optional[OfferCustomPayout]:
        stmt = select(OfferCustomPayout).where(
            and_(
                OfferCustomPayout.offer_id == offer_id,
                OfferCustomPayout.influencer_id == influencer_id
            )
        )
        return self.db.execute(stmt).scalars().one_or_none()

    def get_influencer_custom_payouts(self, influencer_id: int) -> List[OfferCustomPayout]:
        stmt = select(OfferCustomPayout).where(OfferCustomPayout.influencer_id == influencer_id)
        return self.db.execute(stmt).scalars().all()

    def upsert_custom_payout(self, offer_id: int, influencer_id: int, payout_request: CustomPayoutUpsert) -> OfferCustomPayout:
        existing_payout = self.get_custom_payout(offer_id, influencer_id)
        
        if existing_payout:
            existing_payout.payout_type = payout_request.type
            existing_payout.cpa_amount = payout_request.cpa_amount
            existing_payout.fixed_amount = payout_request.fixed_amount
            self.db.commit()
            self.db.refresh(existing_payout)
            return existing_payout
        else:
            new_payout = OfferCustomPayout(
                offer_id=offer_id,
                influencer_id=influencer_id,
                payout_type=payout_request.type,
                cpa_amount=payout_request.cpa_amount,
                fixed_amount=payout_request.fixed_amount
            )
            self.db.add(new_payout)
            self.db.commit()
            self.db.refresh(new_payout)
            return new_payout

    def delete_custom_payout(self, offer_id: int, influencer_id: int) -> bool:
        payout = self.get_custom_payout(offer_id, influencer_id)
        if payout:
            self.db.delete(payout)
            self.db.commit()
            return True
        return False
