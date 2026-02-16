import type { Payout } from './payout';

export interface CustomPayout extends Payout {
  id: number;
  offer_id: number;
  influencer_id: number;
}
