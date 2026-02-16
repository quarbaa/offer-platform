import React from 'react';

interface Props {
  query: string;
  onSearch: (query: string) => void;
}

export const OfferSearch: React.FC<Props> = ({ query, onSearch }) => {
  return (
    <div>
      <input 
        type="text" 
        placeholder="Search offers by title" 
        value={query}
        onChange={e => onSearch(e.target.value)}
        style={{ width: '300px', padding: '10px' }}
      />
    </div>
  );
};
