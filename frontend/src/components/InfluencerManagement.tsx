import React, { useEffect, useState } from 'react';
import client from '../api/client';
import type { Influencer } from '../types/influencer';
import { CustomPayoutModal } from './CustomPayoutModal';

export const InfluencerManagement: React.FC = () => {
    const [influencers, setInfluencers] = useState<Influencer[]>([]);
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);

    const getInfluencers = () => {
        setLoading(true);
        client.get<Influencer[]>('/influencers/')
            .then(response => setInfluencers(response.data))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        getInfluencers();
    }, []);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        
        try {
            await client.post('/influencers/', { name });
            getInfluencers();
            setName('');
        } catch (error) {
            alert('Failed to create influencer');
            console.error('Failed to create influencer', error);
        }
    };

    return (
        <div style={{ marginTop: '50px' }}>
            <h2>Influencer Management</h2>
            
            <div>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px'}}>
                    <input 
                        type="text" 
                        placeholder="Influencer Name" 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        required 
                        style={{ padding: '10px', flex: 1 }}
                    />
                    <button 
                        type="submit" 
                        style={{ 
                            padding: '10px 20px', 
                            backgroundColor: 'green', 
                            color: 'white', 
                            border: 'none', 
                            cursor: 'pointer',
                            borderRadius: '5px'
                        }}
                    >
                        Add Influencer
                    </button>
                </form>
            </div>

            <div>
                <h3>All Influencers</h3>
                {loading && <p>Loading...</p>}
                
                {influencers.length === 0 && !loading && (
                    <p style={{ color: 'grey' }}>No influencers yet</p>
                )}
                
                <div style={{ display: 'grid' }}>
                    {influencers.map(influencer => (
                        <div 
                            key={influencer.id} 
                            style={{ 
                                border: '1px solid grey', 
                                padding: '15px', 
                                borderRadius: '5px',
                                backgroundColor: '#f9f9f9',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                            }}
                        >
                            <div>
                                <strong>{influencer.name}</strong>
                                <div style={{ fontSize: '15px', color: 'grey', marginTop: '5px' }}>
                                    ID: {influencer.id}
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedInfluencer(influencer)}
                                style={{
                                    backgroundColor: 'blue',
                                    color: 'white',
                                    border: 'none',
                                    padding: '8px 12px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '12px',
                                    fontWeight: 'bold'
                                }}
                            >
                                Custom Payout
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {selectedInfluencer && (
                <CustomPayoutModal
                    influencer={selectedInfluencer}
                    onClose={() => setSelectedInfluencer(null)}
                />
            )}
        </div>
    );
};
