from fastapi import HTTPException        
        
class ServiceError(HTTPException):
    def __init__(self, message: str, status_code: int = 404, payload: dict = None):
        super().__init__(status_code=status_code, detail=message)
        self.message = message
        self.payload = payload
                
class OfferNotFoundError(ServiceError):
    def __init__(self, message: str = "Offer not found", payload: dict = None):
        super().__init__(message, status_code=404, payload=payload)

class InfluencerNotFoundError(ServiceError):
    def __init__(self, message: str = "Influencer not found", payload: dict = None):
        super().__init__(message, status_code=404, payload=payload)

class CustomPayoutNotFoundError(ServiceError):
    def __init__(self, message: str = "Custom payout not found", payload: dict = None):
        super().__init__(message, status_code=404, payload=payload)