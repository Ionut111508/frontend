import React from 'react';
import PlanetList from './PlanetList';
import LandPlotList from './LandPlotList';
import AdminPanel from "./AdminPanel";

function Dashboard({ setIsLoggedIn }) {

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("ADMIN");

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🌌 Interplanetary Explorer</h1>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </header>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🪐 Available Planets</h2>
        <p style={styles.sectionSubtitle}>Explore planets and discover their characteristics!</p>
        <PlanetList />
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🌌 Land Plots for Sale</h2>
        <p style={styles.sectionSubtitle}>Choose your land plots and add them to your interplanetary cart!</p>
        <LandPlotList />
      </section>

      {isAdmin && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>🛠 Admin Controls</h2>
          <p style={styles.sectionSubtitle}>Manage planets and land plots</p>
          <AdminPanel />
        </section>
      )}

    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    background: 'linear-gradient(180deg, #0b0c1b, #1a1c2f)',
    minHeight: '100vh',
    color: '#0ff'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  logoutBtn: {
    padding: '8px 16px',
    backgroundColor: '#0ff',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  section: {
    marginBottom: '50px'
  },
  sectionTitle: {
    fontSize: '1.8rem',
    marginBottom: '5px',
    borderBottom: '2px solid #0ff',
    display: 'inline-block',
    paddingBottom: '5px'
  },
  sectionSubtitle: {
    fontSize: '1rem',
    color: '#88f',
    marginBottom: '20px'
  }
};

export default Dashboard;
