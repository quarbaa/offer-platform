from fastapi import APIRouter, Depends, status
from typing import List
from app.schemas.offer import OfferCreate, OfferUpdate, OfferResponse, CustomPayoutUpsert
from app.api import dependecy
from app.repositories.offer_repo import OfferRepository
from app.repositories.payout_repo import PayoutRepository
from app.repositories.influencer_repo import InfluencerRepository
from app.core.error import InfluencerNotFoundError, OfferNotFoundError, CustomPayoutNotFoundError

router = APIRouter()

@router.get("/", response_model=List[OfferResponse])
def list_offers(
    skip: int = 0,
    limit: int = 100,
    query: str = "",
    repo: OfferRepository = Depends(dependecy.get_offer_repo)
):
    if query:
        offers = repo.search(query)
    else:
        offers = repo.list()
        
    return offers[skip:skip+limit]

@router.get("/{offer_id}", response_model=OfferResponse)
def get_offer(
    offer_id: int,
    repo: OfferRepository = Depends(dependecy.get_offer_repo)
):
    offer = repo.get(offer_id)
    if not offer:
        raise OfferNotFoundError()
    return offer

@router.post("/", response_model=OfferResponse, status_code=status.HTTP_201_CREATED)
def create_offer(
    offer_request: OfferCreate,
    repo: OfferRepository = Depends(dependecy.get_offer_repo)
):
    return repo.create(offer_request)

@router.put("/{offer_id}", response_model=OfferResponse)
def update_offer(
    offer_id: int,
    offer_request: OfferUpdate,
    repo: OfferRepository = Depends(dependecy.get_offer_repo)
):
    return repo.update(offer_id, offer_request)

@router.delete("/{offer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_offer(
    offer_id: int,
    repo: OfferRepository = Depends(dependecy.get_offer_repo)
):
    success = repo.delete(offer_id)
    if not success:
        raise OfferNotFoundError()
    return

@router.put("/{offer_id}/custom-payouts/{influencer_id}")
def upsert_custom_payout(
    offer_id: int,
    influencer_id: int,
    payout_request: CustomPayoutUpsert,
    payout_repo: PayoutRepository = Depends(dependecy.get_payout_repo),
    offer_repo: OfferRepository = Depends(dependecy.get_offer_repo),
    influencer_repo: InfluencerRepository = Depends(dependecy.get_influencer_repo)
):
    if not offer_repo.get(offer_id):
        raise OfferNotFoundError()
    
    if not influencer_repo.get(influencer_id):
        raise InfluencerNotFoundError()
    
    custom_payout = payout_repo.upsert_custom_payout(offer_id, influencer_id, payout_request)
    return {"message": "Custom payout updated", "id": custom_payout.id}

@router.delete("/{offer_id}/custom-payouts/{influencer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_custom_payout(
    offer_id: int,
    influencer_id: int,
    payout_repo: PayoutRepository = Depends(dependecy.get_payout_repo)
):
    success = payout_repo.delete_custom_payout(offer_id, influencer_id)
    if not success:
        raise CustomPayoutNotFoundError()
    return

