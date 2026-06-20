import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const avatars = [
  { id: 'man', label: 'Man', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
  { id: 'woman', label: 'Woman', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jocelyn' },
  { id: 'boy', label: 'Boy', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo' },
  { id: 'girl', label: 'Girl', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka' },
  { id: 'kid', label: 'Kid', url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Abby' },
];

export default function Welcome() {
  const { login } = useContext(AppContext);
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0].url);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    login({ username: username.trim(), avatar: selectedAvatar });
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.card} className="card">
        <h2 style={styles.title}>Welcome to Wholesale App</h2>
        <p style={styles.subtitle}>Please setup your profile to continue.</p>
        
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input 
              type="text" 
              className="input-field"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Select Profile Picture</label>
            <div style={styles.avatarGrid}>
              {avatars.map(avatar => (
                <div 
                  key={avatar.id} 
                  style={{
                    ...styles.avatarOption,
                    borderColor: selectedAvatar === avatar.url ? 'var(--primary-blue)' : 'var(--border-color)',
                    backgroundColor: selectedAvatar === avatar.url ? '#EFF6FF' : 'transparent'
                  }}
                  onClick={() => setSelectedAvatar(avatar.url)}
                >
                  <img src={avatar.url} alt={avatar.label} style={styles.avatarImg} />
                  <span style={styles.avatarLabel}>{avatar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '20px' }}>
            Get Started
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '20px',
    backgroundColor: 'var(--bg-color)',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    padding: '30px 20px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '8px',
    fontSize: '1.5rem',
  },
  subtitle: {
    textAlign: 'center',
    color: 'var(--text-gray)',
    marginBottom: '24px',
    fontSize: '0.9rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'var(--black)',
  },
  avatarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  avatarOption: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '10px',
    borderRadius: '8px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  avatarImg: {
    width: '40px',
    height: '40px',
    marginBottom: '5px',
  },
  avatarLabel: {
    fontSize: '0.8rem',
    color: 'var(--black)',
  }
};
