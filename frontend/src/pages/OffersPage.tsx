import React, { useEffect, useState } from 'react';
import client from '../api/client';
import type { OfferView } from '../types/offer';
import { InfluencerSelect } from '../components/InfluencerSelect';
import { OfferSearch } from '../components/OfferSearch';
import { OfferCard } from '../components/OfferCard';

interface OffersPageProps {
  onNavigateToAdmin: () => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({ onNavigateToAdmin }) => {
  const [selectedInfluencerId, setSelectedInfluencerId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [offers, setOffers] = useState<OfferView[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timeoutId = setTimeout(() => {
      const url = selectedInfluencerId 
        ? `/influencers/${selectedInfluencerId}/offers` 
        : '/offers/';
      
      client.get<any[]>(url, {
        params: { query: searchQuery }
      })
      .then(response => {
        const offers: OfferView[] = response.data.map((item: any) => {
          if (item.payout) return item as OfferView;
          
          return {
            id: item.id,
            title: item.title,
            description: item.description,
            payout_source: 'BASE',
            payout: {
              type: item.base_payout_type,
              cpa_amount: item.base_cpa_amount,
              fixed_amount: item.base_fixed_amount
            }
          };
        });
        setOffers(offers);
      })
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [selectedInfluencerId, searchQuery]);

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <button 
          onClick={onNavigateToAdmin}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4f46e5',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'background-color 0.2s'
          }}
        >
          Admin Panel
        </button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>Adcash Influencer Offer Portal</h1>
      </div>
      
      
      <div style={{ marginBottom: '25px' }}>
        <InfluencerSelect 
          selectedId={selectedInfluencerId} 
          onSelect={setSelectedInfluencerId} 
        />
      </div>

      <div style={{ marginBottom: '25px' }}>
        <OfferSearch query={searchQuery} onSearch={setSearchQuery} />
      </div>

      <div>
        {loading && <p>Loading offers....</p>}
        {!loading && offers.length === 0 && <p>No offers found</p>}
        
        {offers.map(offer => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>

    </div>
  );
};
