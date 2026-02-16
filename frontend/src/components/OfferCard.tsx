import React from 'react';
import type { OfferView } from '../types/offer';
import { PayoutType } from '../types/payout';

interface Props {
  offer: OfferView;
}

export const OfferCard: React.FC<Props> = ({ offer }) => {
  const renderPayout = () => {
    if (!offer.payout) return <span>N/A</span>;
    
    const { type, cpa_amount, fixed_amount } = offer.payout;
    switch (type) {
      case PayoutType.CPA:
        return <span>CPA: ${cpa_amount}</span>;
      case PayoutType.FIXED:
        return <span>Fixed: ${fixed_amount}</span>;
      case PayoutType.CPA_FIXED:
        return <span>CPA: ${cpa_amount} + Fixed: ${fixed_amount}</span>;
      default:
        return <span>Unknown</span>;
    }
  };

  return (
    <div style={{ 
      border: '1px solid grey', 
      padding: '15px', 
      margin: '10px 0',
      borderRadius: '10px',
      backgroundColor: 'white'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3>{offer.title}</h3>
        {offer.payout_source === 'CUSTOM' && (
          <span style={{ 
            backgroundColor: 'blue', 
            color: 'white', 
            padding: '20px 10px', 
            borderRadius: '10px', 
            fontSize: '12px' 
          }}>
            Custom Payout
          </span>
        )}
      </div>
      <p>{offer.description}</p>
      <div style={{ fontWeight: 'bold', marginTop: '10px' }}>
        Payout: {renderPayout()}
      </div>
    </div>
  );
};
