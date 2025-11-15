import React from 'react';

function NavBar({ setIsLoggedIn }) {
  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🌌 Interplanetary Explorer</div>
      <div>
        <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    background: 'linear-gradient(90deg, #0f2027, #203a43, #2c5364)',
    color: 'white',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
  },
  logo: { fontSize: '1.5rem', fontWeight: 'bold' },
  logoutButton: {
    padding: '8px 15px',
    background: '#ff4c4c',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    color: 'white',
    transition: '0.3s',
  }
};

export default NavBar;
