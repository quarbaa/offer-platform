from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List, Optional
from app.models.influencer import Influencer
from app.schemas.influencer import InfluencerCreate

class InfluencerRepository:
    def __init__(self, db: Session):
        self.db = db

    def get(self, influencer_id: int) -> Optional[Influencer]:
        result = self.db.execute(select(Influencer).where(Influencer.id == influencer_id))
        return result.scalars().one_or_none()

    def list(self) -> List[Influencer]:
        return self.db.execute(select(Influencer)).scalars().all()

    def create(self, influencer: InfluencerCreate) -> Influencer:
        new_influencer = Influencer(name=influencer.name)
        self.db.add(new_influencer)
        self.db.commit()
        self.db.refresh(new_influencer)
        return new_influencer




