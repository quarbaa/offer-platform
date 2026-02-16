from sqlalchemy.orm import Session
from fastapi import Depends
from app.core.database import get_db
from app.repositories.offer_repo import OfferRepository
from app.repositories.influencer_repo import InfluencerRepository
from app.repositories.payout_repo import PayoutRepository
from app.services.payout_service import PayoutService

def get_offer_repo(db: Session = Depends(get_db)) -> OfferRepository:
    return OfferRepository(db)

def get_influencer_repo(db: Session = Depends(get_db)) -> InfluencerRepository:
    return InfluencerRepository(db)

def get_payout_repo(db: Session = Depends(get_db)) -> PayoutRepository:
    return PayoutRepository(db)

def get_payout_service(payout_repo: PayoutRepository = Depends(get_payout_repo)) -> PayoutService:
    return PayoutService(payout_repo)
