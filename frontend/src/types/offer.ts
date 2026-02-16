import { PayoutType } from './payout';
import type { Payout } from './payout';

export interface Offer {
  id: number;
  title: string;
  description?: string;
  base_payout_type: PayoutType;
  base_cpa_amount?: number;
  base_fixed_amount?: number;
  created_at: string;
}

export interface OfferView {
  id: number;
  title: string;
  description?: string;
  payout: Payout;
  payout_source: 'BASE' | 'CUSTOM';
}
