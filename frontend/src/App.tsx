import { useState } from 'react';
import { OffersPage } from './pages/OffersPage';
import { AdminPage } from './pages/AdminPage';
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'offers' | 'admin'>('offers');

  return (
    <div className="App">
      {currentPage === 'offers' ? (
        <OffersPage onNavigateToAdmin={() => setCurrentPage('admin')} />
      ) : (
        <AdminPage onNavigateToOffers={() => setCurrentPage('offers')} />
      )}
    </div>
  )
}

export default App
