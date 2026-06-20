import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ChevronLeft, Plus, Minus, ShoppingCart } from 'lucide-react';

export default function ShopView() {
  const { shopName } = useParams();
  const navigate = useNavigate();
  const { products, cart, updateCart, placeOrder } = useContext(AppContext);
  
  const decodedShopName = decodeURIComponent(shopName);
  const shopCart = cart[decodedShopName] || {};

  const totalItems = Object.values(shopCart).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.keys(shopCart).reduce((sum, productId) => {
    const product = products.find(p => p.id.toString() === productId);
    return sum + (product ? product.price * shopCart[productId] : 0);
  }, 0);

  const handlePlaceOrder = () => {
    if (totalItems === 0) return;
    
    const orderItems = Object.keys(shopCart).map(productId => {
      const product = products.find(p => p.id.toString() === productId);
      return {
        ...product,
        quantity: shopCart[productId]
      };
    });

    placeOrder(decodedShopName, totalAmount, orderItems);
    navigate('/orders');
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          <ChevronLeft size={24} color="var(--black)" />
        </button>
        <h2 style={styles.title}>{decodedShopName}</h2>
      </div>

      <div style={styles.productsGrid}>
        {products.map(product => {
          const qty = shopCart[product.id] || 0;
          return (
            <div key={product.id} style={styles.productCard} className="card">
              <img src={product.image} alt={product.name} style={styles.productImage} />
              <div style={styles.productInfo}>
                <h4 style={styles.productName}>{product.name}</h4>
                <p style={styles.productPrice}>₹{product.price}</p>
              </div>
              
              {qty === 0 ? (
                <button 
                  style={styles.addBtn}
                  onClick={() => updateCart(decodedShopName, product.id, 1)}
                >
                  Add to Cart
                </button>
              ) : (
                <div style={styles.qtyControl}>
                  <button style={styles.qtyBtn} onClick={() => updateCart(decodedShopName, product.id, -1)}>
                    <Minus size={16} />
                  </button>
                  <span style={styles.qtyText}>{qty}</span>
                  <button style={styles.qtyBtn} onClick={() => updateCart(decodedShopName, product.id, 1)}>
                    <Plus size={16} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {totalItems > 0 && (
        <div style={styles.bottomBar} className="animate-fade-in">
          <div style={styles.cartSummary}>
            <span style={styles.summaryItems}>{totalItems} Items</span>
            <span style={styles.summaryTotal}>₹{totalAmount}</span>
          </div>
          <button style={styles.placeOrderBtn} onClick={handlePlaceOrder}>
            Place Order
            <ShoppingCart size={18} style={{ marginLeft: '8px' }} />
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '16px',
    paddingBottom: '80px', // Extra padding for cart bar
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
  },
  backBtn: {
    background: 'none',
    padding: '8px',
    marginRight: '8px',
    marginLeft: '-8px',
  },
  title: {
    fontSize: '1.2rem',
    margin: 0,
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
    marginBottom: '12px',
  },
  productName: {
    fontSize: '0.85rem',
    fontWeight: '500',
    marginBottom: '4px',
    lineHeight: '1.2',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  productPrice: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--primary-blue)',
    margin: 0,
  },
  addBtn: {
    backgroundColor: '#EFF6FF',
    color: 'var(--primary-blue)',
    padding: '8px',
    borderRadius: '6px',
    fontWeight: '600',
    fontSize: '0.85rem',
    width: '100%',
  },
  qtyControl: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EFF6FF',
    borderRadius: '6px',
    padding: '4px',
  },
  qtyBtn: {
    background: 'var(--white)',
    border: '1px solid var(--border-color)',
    borderRadius: '4px',
    width: '28px',
    height: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary-blue)',
  },
  qtyText: {
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  bottomBar: {
    position: 'absolute',
    bottom: '70px', // Above main nav
    left: 0,
    right: 0,
    width: '100%',
    backgroundColor: 'var(--white)',
    padding: '12px 16px',
    borderTop: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 -4px 12px rgba(0,0,0,0.05)',
    zIndex: 20,
  },
  cartSummary: {
    display: 'flex',
    flexDirection: 'column',
  },
  summaryItems: {
    fontSize: '0.8rem',
    color: 'var(--text-gray)',
  },
  summaryTotal: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--black)',
  },
  placeOrderBtn: {
    backgroundColor: 'var(--accent-yellow)',
    color: 'var(--black)',
    padding: '10px 20px',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
  }
};
