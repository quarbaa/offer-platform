import React, { useEffect, useState } from 'react';
import client from '../api/client';
import type { Influencer } from '../types/influencer';

interface Props {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export const InfluencerSelect: React.FC<Props> = ({ selectedId, onSelect }) => {
  const [influencers, setInfluencers] = useState<Influencer[]>([]);

  useEffect(() => {
    client.get<Influencer[]>('/influencers/')
      .then(response => setInfluencers(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <label>Select Influencer Viewpoint: </label>
      <select 
        value={selectedId || ''} 
        onChange={e => onSelect(Number(e.target.value))}
      >
        <option value="">Everyone</option>
        {influencers.map(x => (
          <option key={x.id} value={x.id}>
            {x.name} (ID: {x.id})
          </option>
        ))}
      </select>
    </div>
  );
};
