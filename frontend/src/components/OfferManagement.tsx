import React, { useEffect, useState } from 'react';
import client from '../api/client';
import type { Offer } from '../types/offer';
import { PayoutType } from '../types/payout';

export const OfferManagement: React.FC = () => {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [loading, setLoading] = useState(false);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [payoutType, setPayoutType] = useState<PayoutType>(PayoutType.CPA);
    const [cpaAmount, setCpaAmount] = useState<string>('');
    const [fixedAmount, setFixedAmount] = useState<string>('');

    const getOffers = () => {
        setLoading(true);
        client.get<Offer[]>('/offers/')
            .then(response => setOffers(response.data))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        getOffers();
    }, []);

    const resetForm = () => {
        setEditingId(null);
        setTitle('');
        setDescription('');
        setPayoutType(PayoutType.CPA);
        setCpaAmount('');
        setFixedAmount('');
    };

    const handleEdit = (offer: Offer) => {
        setEditingId(offer.id);
        setTitle(offer.title);
        setDescription(offer.description || '');
        setPayoutType(offer.base_payout_type);
        setCpaAmount(offer.base_cpa_amount?.toString() || '');
        setFixedAmount(offer.base_fixed_amount?.toString() || '');
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        
        const payload = {
            title,
            description,
            base_payout: {
                type: payoutType,
                cpa_amount: cpaAmount ? parseFloat(cpaAmount) : undefined,
                fixed_amount: fixedAmount ? parseFloat(fixedAmount) : undefined
            }
        };

        try {
            if (editingId) {
                await client.put(`/offers/${editingId}`, payload);
            } else {
                await client.post('/offers/', payload);
            }
            getOffers();
            resetForm();
        } catch (error: any) {
            let errorMessage = 'Failed to save offer';

            if (error.response && error.response.data) {
                const errorDetail = error.response.data.detail;
                if (Array.isArray(errorDetail)) {
                    errorMessage = errorDetail.map(x => x.msg).join(",\n");
                }
            }
                
            alert(errorMessage);
            console.error('Failed to save offer', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try {
            await client.delete(`/offers/${id}`);
            setOffers(offers.filter(o => o.id !== id));
        } catch (error) {
            console.error('Failed to delete offer', error);
            alert('Failed to delete offer');
        }
    };

    return (
        <div>
            <h2>Offer Management</h2>
            
            <div style={{ padding: '15px', border: '1px solid grey' }}>
                <h3>{editingId ? 'Edit Offer' : 'Create New Offer'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                    <label htmlFor="title">Title</label>
                    <input 
                        type="text" 
                        placeholder="Title" 
                        value={title} 
                        onChange={e => setTitle(e.target.value)} 
                        required 
                        style={{ padding: '10px' }}
                    />
                    <label htmlFor="description">Description</label>
                    <textarea 
                        placeholder="Description" 
                        value={description} 
                        onChange={e => setDescription(e.target.value)}
                        style={{ padding: '10px' }}
                    />
                    <label htmlFor="payoutType">Payout Type</label>
                    <select 
                        value={payoutType} 
                        onChange={e => setPayoutType(e.target.value as PayoutType)}
                        style={{ padding: '10px' }}>
                        {Object.values(PayoutType).map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>

                    {(payoutType === PayoutType.CPA || payoutType === PayoutType.CPA_FIXED) && (
                        <>
                            <label htmlFor="cpaAmount">CPA Amount</label>
                            <input 
                                type="number" 
                                placeholder="CPA Amount" 
                                value={cpaAmount} 
                                onChange={e => setCpaAmount(e.target.value)}
                                step="0.01"
                                required
                                style={{ padding: '10px' }}
                            />
                        </>
                    )}

                    {(payoutType === PayoutType.FIXED || payoutType === PayoutType.CPA_FIXED) && (
                        <>
                            <label htmlFor="fixedAmount">Fixed Amount</label>
                            <input 
                            type="number" 
                            placeholder="Fixed Amount" 
                            value={fixedAmount} 
                            onChange={e => setFixedAmount(e.target.value)}
                            step="0.01"
                            required
                            style={{ padding: '10px' }}
                           />
                        </>
                    )}

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" style={{ padding: '10px', backgroundColor: editingId ? 'blue' : 'green', color: 'white',  flex: 1 }}>
                            {editingId ? 'Update Offer' : 'Create Offer'}
                        </button>
                        {editingId && (
                            <button type="button" onClick={resetForm} style={{ padding: '10px', backgroundColor: 'grey', color: 'white' }}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div>
                <h3>All Offers</h3>
                {loading && <p>Loading....</p>}
                
                {offers.map(offer => (
                    <div key={offer.id} style={{ 
                        border: '1px solid grey', 
                        padding: '10px', 
                        marginBottom: '10px', 
                        borderRadius: '5px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <strong>{offer.title}</strong>
                            <div>{offer.description}</div>
                            <div style={{ fontSize: '15px', color: 'grey' }}>
                                Base Payout: {offer.base_payout_type} 
                                {offer.base_cpa_amount && ` | CPA: $${offer.base_cpa_amount}`}
                                {offer.base_fixed_amount && ` | Fixed: $${offer.base_fixed_amount}`}
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button 
                                onClick={() => handleEdit(offer)}
                                style={{ backgroundColor: 'yellow', color: 'black', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                            >
                                Edit
                            </button>
                            <button 
                                onClick={() => handleDelete(offer.id)}
                                style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
