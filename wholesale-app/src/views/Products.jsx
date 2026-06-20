import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function Products() {
  const { products } = useContext(AppContext);

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.title}>All Products</h2>
        <p style={styles.subtitle}>Products available for wholesale</p>
      </div>

      <div style={styles.productsGrid}>
        {products.map(product => (
          <div key={product.id} style={styles.productCard} className="card">
            <img src={product.image} alt={product.name} style={styles.productImage} />
            <div style={styles.productInfo}>
              <h4 style={styles.productName}>{product.name}</h4>
              <p style={styles.productPrice}>₹{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '16px',
  },
  header: {
    marginBottom: '20px',
  },
  title: {
    fontSize: '1.4rem',
    marginBottom: '4px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-gray)',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
  },
  productCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '12px',
    margin: 0,
  },
  productImage: {
    width: '100%',
    height: '120px',
    objectFit: 'contain',
    marginBottom: '12px',
    borderRadius: '8px',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: '0.85rem',
    fontWeight: '500',
    marginBottom: '4px',
    lineHeight: '1.2',
  },
  productPrice: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--black)',
    margin: 0,
  }
};
