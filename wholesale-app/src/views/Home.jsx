import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Store, ChevronRight } from 'lucide-react';
import { shops } from '../data';

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredShops = shops.filter(shop => 
    shop.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.title}>Local Stores</h2>
        <p style={styles.subtitle}>Select a store to buy wholesale products</p>
      </div>

      <div style={styles.searchContainer}>
        <Search style={styles.searchIcon} size={20} />
        <input 
          type="text" 
          placeholder="Search shops in Bilaspur..." 
          style={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={styles.list}>
        {filteredShops.map((shop, idx) => (
          <div 
            key={idx} 
            style={styles.shopCard} 
            className="card"
            onClick={() => navigate(`/shop/${encodeURIComponent(shop)}`)}
          >
            <div style={styles.shopIconWrapper}>
              <Store size={20} color="var(--primary-blue)" />
            </div>
            <div style={styles.shopInfo}>
              <h3 style={styles.shopName}>{shop}</h3>
              <p style={styles.shopLocation}>Bilaspur, CG</p>
            </div>
            <ChevronRight size={20} color="var(--text-gray)" />
          </div>
        ))}
        {filteredShops.length === 0 && (
          <div style={styles.empty}>No shops found.</div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '16px',
  },
  header: {
    marginBottom: '16px',
  },
  title: {
    fontSize: '1.4rem',
    marginBottom: '4px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-gray)',
  },
  searchContainer: {
    position: 'relative',
    marginBottom: '20px',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-gray)',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 40px',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  shopCard: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    margin: 0,
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  shopIconWrapper: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: '#EFF6FF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '12px',
  },
  shopInfo: {
    flex: 1,
  },
  shopName: {
    fontSize: '1rem',
    marginBottom: '2px',
  },
  shopLocation: {
    fontSize: '0.8rem',
    color: 'var(--text-gray)',
    margin: 0,
  },
  empty: {
    textAlign: 'center',
    padding: '20px',
    color: 'var(--text-gray)',
  }
};
