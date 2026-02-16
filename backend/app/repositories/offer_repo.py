from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List, Optional
from app.models.offer import Offer
from app.schemas.offer import OfferCreate, OfferUpdate
from app.core.error import OfferNotFoundError

class OfferRepository:
    def __init__(self, db: Session):
        self.db = db

    def get(self, offer_id: int) -> Optional[Offer]:
        result = self.db.execute(select(Offer).where(Offer.id == offer_id))
        return result.scalars().one_or_none()

    def create(self, offer_request: OfferCreate) -> Offer:
        db_offer = Offer(
            title=offer_request.title,
            description=offer_request.description,
            base_payout_type=offer_request.base_payout.type,
            base_cpa_amount=offer_request.base_payout.cpa_amount,
            base_fixed_amount=offer_request.base_payout.fixed_amount
        )
        self.db.add(db_offer)
        self.db.commit()
        self.db.refresh(db_offer)
        return db_offer
    

    def list(self, skip: int = 0, limit: int = 100) -> List[Offer]:
        return self.db.execute(select(Offer).offset(skip).limit(limit)).scalars().all()


    def update(self, offer_id: int, offer_request: OfferUpdate) -> Optional[Offer]:
        offer = self.get(offer_id)
        if not offer:
            raise OfferNotFoundError()
        
        offer.title = offer_request.title
        if offer_request.description is not None:
            offer.description = offer_request.description
            
        if offer_request.base_payout:
            offer.base_payout_type = offer_request.base_payout.type
            offer.base_cpa_amount = offer_request.base_payout.cpa_amount
            offer.base_fixed_amount = offer_request.base_payout.fixed_amount
            
        self.db.commit()
        self.db.refresh(offer)
        return offer

    def delete(self, offer_id: int) -> bool:
        offer = self.get(offer_id)
        if offer:
            self.db.delete(offer)
            self.db.commit()
            return True
        return False
    

    def search(self, query: str) -> List[Offer]:
        stmt = select(Offer).where(Offer.title.contains(query))
        return self.db.execute(stmt).scalars().all()


