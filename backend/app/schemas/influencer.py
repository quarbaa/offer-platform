from datetime import datetime
from pydantic import BaseModel


class Influencer(BaseModel):
    name: str

class InfluencerCreate(Influencer):
    pass

class InfluencerResponse(Influencer):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


