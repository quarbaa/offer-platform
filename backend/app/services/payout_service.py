from typing import List, Optional
from app.models.offer import Offer
from app.schemas.offer import OfferInfluencerResponse
from app.schemas.payout import Payout
from app.repositories.payout_repo import PayoutRepository
from app.api.routers import offers

class PayoutService:
    def __init__(self, payout_repo: PayoutRepository):
        self.payout_repo = payout_repo


    def get_payout(self, offers: List[Offer], influencer_id: int) -> List[OfferInfluencerResponse]:
        custom_payouts = self.payout_repo.get_influencer_custom_payouts(influencer_id)
        custom_map = {cp.offer_id: cp for cp in custom_payouts}

        results = []
        for offer in offers:
            cp = custom_map.get(offer.id)
            if cp:
                payout = Payout(type=cp.payout_type, cpa_amount=cp.cpa_amount, fixed_amount=cp.fixed_amount)
                source = "CUSTOM"
            else:
                payout = Payout(type=offer.base_payout_type, cpa_amount=offer.base_cpa_amount, fixed_amount=offer.base_fixed_amount)
                source = "BASE"
            results.append(OfferInfluencerResponse(
                id = offer.id, 
                title = offer.title, 
                description = offer.description,
                payout = payout, 
                payout_source = source
            ))
        return results