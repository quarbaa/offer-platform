export const PayoutType = {
  CPA: 'CPA',
  FIXED: 'FIXED',
  CPA_FIXED: 'CPA_FIXED',
} as const;

export type PayoutType = typeof PayoutType[keyof typeof PayoutType];

export interface Payout {
  type: PayoutType;
  cpa_amount?: number;
  fixed_amount?: number;
}
