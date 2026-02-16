import React from "react";
import { OfferManagement } from "../components/OfferManagement";
import { InfluencerManagement } from "../components/InfluencerManagement";

interface AdminPageProps {
  onNavigateToOffers: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigateToOffers }) => {  
    return (
        <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <button 
                  onClick={onNavigateToOffers}
                  style={{
                    padding: '8px 16px',
                    marginRight: '20px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  ← Back to Offers
                </button>
                <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
            </div>
            <OfferManagement /> 
            <InfluencerManagement />
        </div>
    );
};
