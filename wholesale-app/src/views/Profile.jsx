import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { LogOut, HelpCircle, PlusCircle, TrendingUp, Image as ImageIcon } from 'lucide-react';

export default function Profile() {
  const { user, logout, addProduct, orders } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('portfolio');
  
  // Add Product State
  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductImage, setNewProductImage] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNewProductImage(url);
    }
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice || !newProductImage) return;
    
    addProduct({
      name: newProductName,
      price: parseFloat(newProductPrice),
      image: newProductImage
    });

    setNewProductName('');
    setNewProductPrice('');
    setNewProductImage('');
    setActiveTab('portfolio');
    alert("Product published successfully!");
  };

  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.profileHeader} className="card">
        <img src={user.avatar} alt="Avatar" style={styles.avatar} />
        <div>
          <h2 style={styles.username}>{user.username}</h2>
          <p style={styles.role}>Wholesaler</p>
        </div>
      </div>

      <div style={styles.tabs}>
        <button 
          style={{...styles.tabBtn, borderBottomColor: activeTab === 'portfolio' ? 'var(--primary-blue)' : 'transparent', color: activeTab === 'portfolio' ? 'var(--primary-blue)' : 'var(--text-gray)'}}
          onClick={() => setActiveTab('portfolio')}
        >
          <TrendingUp size={18} style={{ marginRight: '6px' }} /> Portfolio
        </button>
        <button 
          style={{...styles.tabBtn, borderBottomColor: activeTab === 'add' ? 'var(--primary-blue)' : 'transparent', color: activeTab === 'add' ? 'var(--primary-blue)' : 'var(--text-gray)'}}
          onClick={() => setActiveTab('add')}
        >
          <PlusCircle size={18} style={{ marginRight: '6px' }} /> Add Product
        </button>
        <button 
          style={{...styles.tabBtn, borderBottomColor: activeTab === 'help' ? 'var(--primary-blue)' : 'transparent', color: activeTab === 'help' ? 'var(--primary-blue)' : 'var(--text-gray)'}}
          onClick={() => setActiveTab('help')}
        >
          <HelpCircle size={18} style={{ marginRight: '6px' }} /> Help
        </button>
      </div>

      <div style={styles.tabContent}>
        {activeTab === 'portfolio' && (
          <div className="animate-fade-in card">
            <h3 style={styles.sectionTitle}>Order Analytics</h3>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Total Orders</span>
              <span style={styles.statValue}>{orders.length}</span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Total Spent</span>
              <span style={styles.statValue}>₹{totalSpent}</span>
            </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="animate-fade-in card">
            <h3 style={styles.sectionTitle}>Add Custom Product</h3>
            <form onSubmit={handlePublish} style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Product Image</label>
                <label style={styles.imageUploadBtn}>
                  <ImageIcon size={20} style={{ marginRight: '8px' }} />
                  {newProductImage ? 'Change Image' : 'Upload Image'}
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
                </label>
                {newProductImage && (
                  <img src={newProductImage} alt="Preview" style={styles.imagePreview} />
                )}
              </div>
              
              <div style={styles.inputGroup}>
                <label style={styles.label}>Product Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={newProductName} 
                  onChange={e => setNewProductName(e.target.value)} 
                  required 
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Price (₹)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={newProductPrice} 
                  onChange={e => setNewProductPrice(e.target.value)} 
                  required 
                  min="1"
                />
              </div>

              <button type="submit" className="btn-accent" style={{ marginTop: '10px' }}>
                Publish Product
              </button>
            </form>
          </div>
        )}

        {activeTab === 'help' && (
          <div className="animate-fade-in card">
            <h3 style={styles.sectionTitle}>How to use the app</h3>
            <ul style={styles.helpList}>
              <li><strong>Home:</strong> Search and select a wholesale shop in Bilaspur.</li>
              <li><strong>Shop View:</strong> Add products to your cart and place an order.</li>
              <li><strong>Products:</strong> View all available products globally.</li>
              <li><strong>Orders:</strong> Track your previous orders.</li>
              <li><strong>Add Product:</strong> Add your own custom items to the global product list using images from your gallery.</li>
            </ul>
          </div>
        )}
      </div>

      <div style={{ padding: '0 16px', marginTop: '30px' }}>
        <button className="btn-danger" onClick={logout} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LogOut size={20} style={{ marginRight: '8px' }} />
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '16px 0',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    margin: '0 16px 20px',
  },
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#EFF6FF',
    marginRight: '16px',
    padding: '4px',
    border: '2px solid var(--primary-blue)',
  },
  username: {
    fontSize: '1.3rem',
    margin: 0,
  },
  role: {
    fontSize: '0.9rem',
    color: 'var(--text-gray)',
    margin: 0,
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--border-color)',
    padding: '0 16px',
  },
  tabBtn: {
    flex: 1,
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '12px 0',
    fontSize: '0.9rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  tabContent: {
    padding: '20px 16px',
  },
  sectionTitle: {
    fontSize: '1.1rem',
    marginBottom: '16px',
  },
  statBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: 'var(--bg-color)',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  statLabel: {
    fontSize: '0.95rem',
    color: 'var(--text-gray)',
  },
  statValue: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: 'var(--primary-blue)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  imageUploadBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px',
    border: '1px dashed var(--primary-blue)',
    borderRadius: '8px',
    color: 'var(--primary-blue)',
    cursor: 'pointer',
    backgroundColor: '#EFF6FF',
  },
  imagePreview: {
    width: '100%',
    height: '150px',
    objectFit: 'contain',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    marginTop: '8px',
  },
  helpList: {
    paddingLeft: '20px',
    lineHeight: '1.8',
    color: 'var(--black)',
    fontSize: '0.95rem',
  }
};
