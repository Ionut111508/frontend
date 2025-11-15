import React, { useEffect, useState } from 'react';

function PlanetList() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      setError("No token found. Please log in first.");
      setLoading(false);
      return;
    }

    const fetchPlanets = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/planets', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setPlanets(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPlanets();
  }, [token]);

  if (loading) return <div style={styles.loading}>Loading planets...</div>;
  if (error) return <div style={styles.error}>Error: {error}</div>;
  if (!planets.length) return <div style={styles.noData}>No planets found</div>;

  return (
    <div style={styles.grid}>
      {planets.map(planet => (
        <div key={planet.id} style={styles.card}>
          <h3>{planet.name}</h3>
          <p>{planet.description}</p>
          <p>Distance: {planet.distanceFromEarth} million km</p>
          <p>Atmosphere: {planet.hasAtmosphere ? 'Yes' : 'No'}</p>
          <p>Land Plots: {planet.landPlots.length}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px'
  },
  card: {
    background: 'linear-gradient(135deg, #0d0d0d, #111)',
    color: '#0ff',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,255,255,0.3)'
  },
  loading: { textAlign: 'center', color: '#0ff', fontStyle: 'italic' },
  error: { textAlign: 'center', color: 'red' },
  noData: { textAlign: 'center', color: '#888', fontStyle: 'italic' }
};

export default PlanetList;
