import React, { useEffect, useState } from 'react';
import client from '../api/client';
import type { Offer } from '../types/offer';
import type { Influencer } from '../types/influencer';
import type { CustomPayout } from '../types/customPayout';
import { PayoutType } from '../types/payout';

interface Props {
    influencer: Influencer;
    onClose: () => void;
}

export const CustomPayoutModal: React.FC<Props> = ({ influencer, onClose }) => {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [customPayouts, setCustomPayouts] = useState<CustomPayout[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
    const [payoutType, setPayoutType] = useState<PayoutType>(PayoutType.CPA);
    const [cpaAmount, setCpaAmount] = useState<string>('');
    const [fixedAmount, setFixedAmount] = useState<string>('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        getOffers();
        getCustomPayouts();
    }, []);

    const getOffers = () => {
        setLoading(true);
        client.get<Offer[]>('/offers/')
            .then(response => setOffers(response.data))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    };

    const getCustomPayouts = () => {
        client.get<CustomPayout[]>(`/influencers/${influencer.id}/custom-payouts`)
            .then(response => setCustomPayouts(response.data))
            .catch(error => console.error('Failed to fetch custom payouts', error));
    };

    const handleOfferSelect = (offer: Offer) => {
        setSelectedOffer(offer);
        
        const customPayout = customPayouts.find(x => x.offer_id === offer.id);
        
        if (customPayout) {
            setPayoutType(customPayout.type);
            setCpaAmount(customPayout.cpa_amount?.toString() || '');
            setFixedAmount(customPayout.fixed_amount?.toString() || '');
        } else {
            setPayoutType(offer.base_payout_type);
            setCpaAmount(offer.base_cpa_amount?.toString() || '');
            setFixedAmount(offer.base_fixed_amount?.toString() || '');
        }
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        if (!selectedOffer) return;

        const payload = {
            type: payoutType,
            cpa_amount: cpaAmount ? parseFloat(cpaAmount) : undefined,
            fixed_amount: fixedAmount ? parseFloat(fixedAmount) : undefined
        };

        setSaving(true);
        try {
            await client.put(
                `/offers/${selectedOffer.id}/custom-payouts/${influencer.id}`,
                payload
            );
            alert('Saved successfully');
            getCustomPayouts();
            setSelectedOffer(null);
            setCpaAmount('');
            setFixedAmount('');
        } catch (error) {
            console.error('Failed to save custom payout', error);
            alert('Failed to save custom payout');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (offerId: number) => {
        if (!confirm('Are you sure?')) return;

        try {
            await client.delete(`/offers/${offerId}/custom-payouts/${influencer.id}`);
            alert('Deleted successfully');
            getCustomPayouts();
        } catch (error) {
            console.error('Failed to delete custom payout', error);
            alert('Failed to delete custom payout');
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '10px',
                padding: '25px',
                maxWidth: '800px',
                width: '90%',
                overflow: 'auto',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2>Custom Payouts for {influencer.name}</h2>
                    <button
                        onClick={onClose}
                        style={{
                            backgroundColor: 'red',
                            color: 'white'
                        }}
                    >
                        ✕ Close
                    </button>
                </div>

                {loading && <p>Loading offers...</p>}

                {!selectedOffer ? (
                    <div>
                        <h3>Select an Offer</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {offers.map(offer => {
                                const customPayout = customPayouts.find(x => x.offer_id === offer.id);
                                const hasCustomPayout = !!customPayout;
                                
                                return (
                                    <div
                                        key={offer.id}
                                        style={{
                                            border: hasCustomPayout ? '2px solid green' : '1px solid #ddd',
                                            padding: '10px',
                                            borderRadius: '5px',
                                            display: 'flex',
                                            backgroundColor: hasCustomPayout ? '#f0fff6' : '#f9f9f9'
                                        }}
                                    >
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <strong>{offer.title}</strong>
                                                {hasCustomPayout && (
                                                    <span style={{
                                                        backgroundColor: 'green',
                                                        color: 'white'
                                                    }}>
                                                        CUSTOM
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ fontSize: '15px', color: 'grey', marginTop: '5px' }}>
                                                {hasCustomPayout ? (
                                                    <>
                                                        Custom: {customPayout.type}
                                                        {customPayout.cpa_amount && ` | CPA: $${customPayout.cpa_amount}`}
                                                        {customPayout.fixed_amount && ` | Fixed: $${customPayout.fixed_amount}`}
                                                    </>
                                                ) : (
                                                    <>
                                                        Base: {offer.base_payout_type}
                                                        {offer.base_cpa_amount && ` | CPA: $${offer.base_cpa_amount}`}
                                                        {offer.base_fixed_amount && ` | Fixed: $${offer.base_fixed_amount}`}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button
                                                onClick={() => handleOfferSelect(offer)}
                                                style={{
                                                    backgroundColor: hasCustomPayout ? 'yellow' : 'blue',
                                                    color: hasCustomPayout ? 'black' : 'white'
                                                }}
                                            >
                                                {hasCustomPayout ? 'Edit Custom' : 'Set Custom'}
                                            </button>
                                            {hasCustomPayout && (
                                                <button
                                                    onClick={() => handleDelete(offer.id)}
                                                    style={{
                                                        backgroundColor: 'red',
                                                        color: 'white'
                                                    }}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div>
                        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <button
                                onClick={() => setSelectedOffer(null)}
                                style={{
                                    backgroundColor: 'grey',
                                    color: 'white'
                                }}
                            >
                                ← Back to Offers
                            </button>
                            <h3 style={{ margin: 0 }}>Set Custom Payout for: {selectedOffer.title}</h3>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
                            <div>
                                <label htmlFor="payoutType" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                                    Payout Type
                                </label>
                                <select
                                    id="payoutType"
                                    value={payoutType}
                                    onChange={e => setPayoutType(e.target.value as PayoutType)}
                                    style={{ padding: '8px', width: '100%' }}
                                >
                                    {Object.values(PayoutType).map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>

                            {(payoutType === PayoutType.CPA || payoutType === PayoutType.CPA_FIXED) && (
                                <div>
                                    <label htmlFor="cpaAmount" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                                        CPA Amount ($)
                                    </label>
                                    <input
                                        id="cpaAmount"
                                        type="number"
                                        placeholder="CPA Amount"
                                        value={cpaAmount}
                                        onChange={e => setCpaAmount(e.target.value)}
                                        step="0.01"
                                        required
                                        style={{ padding: '10px', width: '100%' }}
                                    />
                                </div>
                            )}

                            {(payoutType === PayoutType.FIXED || payoutType === PayoutType.CPA_FIXED) && (
                                <div>
                                    <label htmlFor="fixedAmount" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                                        Fixed Amount ($)
                                    </label>
                                    <input
                                        id="fixedAmount"
                                        type="number"
                                        placeholder="Fixed Amount"
                                        value={fixedAmount}
                                        onChange={e => setFixedAmount(e.target.value)}
                                        step="0.01"
                                        required
                                        style={{ padding: '10px', width: '100%' }}
                                    />
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={saving}
                                style={{
                                    padding: '15px',
                                    backgroundColor: saving ? 'grey' : 'green',
                                    color: 'white',
                                    cursor: saving ? 'not-allowed' : 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                {saving ? 'Saving...' : 'Save Custom Payout'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};
