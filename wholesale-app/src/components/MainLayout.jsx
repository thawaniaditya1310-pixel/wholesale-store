import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Home, Package, ShoppingBag, User } from 'lucide-react';

export default function MainLayout({ children }) {
  const { orders } = useContext(AppContext);
  const location = useLocation();

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/products', icon: Package, label: 'Products' },
    { path: '/orders', icon: ShoppingBag, label: 'Orders' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1 style={styles.appName}>Wholesale App</h1>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.orderBadge}>
            <ShoppingBag size={14} style={{ marginRight: '4px' }} />
            <span>Orders: {orders.length}</span>
          </div>
        </div>
      </header>

      <main className="app-content">
        {children}
      </main>

      <nav style={styles.bottomNav}>
        {navItems.map(item => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <NavLink 
              key={item.path} 
              to={item.path} 
              style={{
                ...styles.navItem,
                color: isActive ? 'var(--primary-blue)' : 'var(--text-gray)'
              }}
            >
              <Icon size={24} style={{ marginBottom: '4px', color: isActive ? 'var(--primary-blue)' : 'var(--text-gray)' }} />
              <span style={styles.navLabel}>{item.label}</span>
              {isActive && <div style={styles.activeIndicator} />}
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}

const styles = {
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60px',
    backgroundColor: 'var(--white)',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 16px',
    zIndex: 10,
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
  },
  appName: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: 'var(--primary-blue)',
    margin: 0,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  orderBadge: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--accent-yellow)',
    color: 'var(--black)',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70px',
    backgroundColor: 'var(--white)',
    borderTop: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 10,
    boxShadow: '0 -2px 10px rgba(0,0,0,0.03)',
  },
  navItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
    position: 'relative',
    transition: 'color 0.2s',
  },
  navLabel: {
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: '30px',
    height: '3px',
    backgroundColor: 'var(--primary-blue)',
    borderBottomLeftRadius: '3px',
    borderBottomRightRadius: '3px',
  }
};
