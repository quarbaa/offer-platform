from typing import Optional
from pydantic import BaseModel, Field, model_validator
from decimal import Decimal
from app.models.offer import PayoutType

class Payout(BaseModel):
    type: PayoutType
    cpa_amount: Optional[Decimal] = Field(None, ge=0.01, decimal_places=2)
    fixed_amount: Optional[Decimal] = Field(None, ge=0.01, decimal_places=2)

    @model_validator(mode='after')
    def check_payout_amounts(self):
        if self.type == PayoutType.CPA:
            if self.cpa_amount is None:
                raise ValueError('cpa_amount is required for CPA payout')
        elif self.type == PayoutType.FIXED:
            if self.fixed_amount is None:
                raise ValueError('fixed_amount is required for FIXED payout')
        elif self.type == PayoutType.CPA_FIXED:
            if self.cpa_amount is None or self.fixed_amount is None:
                raise ValueError('cpa_amount and fixed_amount are required for CPA_FIXED payout')
        return self
