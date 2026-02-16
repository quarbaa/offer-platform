from fastapi import APIRouter, Depends, status
from typing import List
from app.schemas.influencer import InfluencerCreate, InfluencerResponse
from app.schemas.offer import OfferInfluencerResponse, CustomPayoutResponse
from app.api import dependecy
from app.repositories.influencer_repo import InfluencerRepository
from app.repositories.offer_repo import OfferRepository
from app.repositories.payout_repo import PayoutRepository
from app.services.payout_service import PayoutService
from app.core.error import InfluencerNotFoundError

router = APIRouter()

@router.post("/", response_model=InfluencerResponse, status_code=status.HTTP_201_CREATED)
def create_influencer(
    influencer_in: InfluencerCreate,
    repo: InfluencerRepository = Depends(dependecy.get_influencer_repo)
):
    return repo.create(influencer_in)

@router.get("/", response_model=List[InfluencerResponse])
def list_influencers(
    repo: InfluencerRepository = Depends(dependecy.get_influencer_repo)
):
    return repo.list()

@router.get("/{influencer_id}/offers", response_model=List[OfferInfluencerResponse])
def get_offers_for_influencer(
    influencer_id: int,
    query: str = "",
    influencer_repo: InfluencerRepository = Depends(dependecy.get_influencer_repo),
    offer_repo: OfferRepository = Depends(dependecy.get_offer_repo),
    payout_service: PayoutService = Depends(dependecy.get_payout_service)
):
    influencer = influencer_repo.get(influencer_id)
    if not influencer:
        raise InfluencerNotFoundError()

    if query:
        offers = offer_repo.search(query)
    else:
        offers = offer_repo.list()

    payouts = payout_service.get_payout(offers, influencer_id)
    return payouts


@router.get("/{influencer_id}/custom-payouts", response_model=List[CustomPayoutResponse])
def get_influencer_custom_payouts(
    influencer_id: int,
    influencer_repo: InfluencerRepository = Depends(dependecy.get_influencer_repo),
    payout_repo: PayoutRepository = Depends(dependecy.get_payout_repo)
):
    influencer = influencer_repo.get(influencer_id)
    if not influencer:
        raise InfluencerNotFoundError()
    
    return payout_repo.get_influencer_custom_payouts(influencer_id)
