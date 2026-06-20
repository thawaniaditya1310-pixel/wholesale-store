import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { ChevronDown, ChevronUp, PackageCheck } from 'lucide-react';

export default function Orders() {
  const { orders } = useContext(AppContext);
  const [expandedOrders, setExpandedOrders] = useState({});

  const toggleOrder = (id) => {
    setExpandedOrders(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.title}>Your Orders</h2>
        <p style={styles.subtitle}>Track your past wholesale orders</p>
      </div>

      {orders.length === 0 ? (
        <div style={styles.empty}>
          <PackageCheck size={48} color="var(--border-color)" style={{ marginBottom: '16px' }} />
          <p>No orders placed yet.</p>
        </div>
      ) : (
        <div style={styles.ordersList}>
          {orders.map(order => {
            const isExpanded = expandedOrders[order.id];
            return (
              <div key={order.id} style={styles.orderCard} className="card">
                <div style={styles.orderHeader} onClick={() => toggleOrder(order.id)}>
                  <div>
                    <h3 style={styles.shopName}>{order.shopName}</h3>
                    <p style={styles.orderDate}>
                      {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </div>
                  <div style={styles.orderRight}>
                    <span style={styles.totalAmount}>₹{order.totalAmount}</span>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={styles.orderItems} className="animate-fade-in">
                    <div style={styles.divider} />
                    <p style={styles.itemsLabel}>Items Ordered:</p>
                    {order.items.map((item, idx) => (
                      <div key={idx} style={styles.itemRow}>
                        <img src={item.image} alt={item.name} style={styles.itemImg} />
                        <div style={styles.itemInfo}>
                          <span style={styles.itemName}>{item.name}</span>
                          <span style={styles.itemQty}>Qty: {item.quantity}</span>
                        </div>
                        <span style={styles.itemPrice}>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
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
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    color: 'var(--text-gray)',
    textAlign: 'center',
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  orderCard: {
    padding: '16px',
    margin: 0,
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
  },
  shopName: {
    fontSize: '1.1rem',
    marginBottom: '4px',
  },
  orderDate: {
    fontSize: '0.8rem',
    color: 'var(--text-gray)',
    margin: 0,
  },
  orderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  totalAmount: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--primary-blue)',
  },
  divider: {
    height: '1px',
    backgroundColor: 'var(--border-color)',
    margin: '12px 0',
  },
  orderItems: {
    marginTop: '12px',
  },
  itemsLabel: {
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: '12px',
  },
  itemRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
  },
  itemImg: {
    width: '40px',
    height: '40px',
    objectFit: 'contain',
    borderRadius: '4px',
    border: '1px solid var(--border-color)',
    marginRight: '12px',
  },
  itemInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  itemName: {
    fontSize: '0.85rem',
    fontWeight: '500',
    marginBottom: '2px',
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  itemQty: {
    fontSize: '0.8rem',
    color: 'var(--text-gray)',
  },
  itemPrice: {
    fontSize: '0.9rem',
    fontWeight: '600',
    marginLeft: '12px',
  }
};
