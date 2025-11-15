import React, { useEffect, useState } from 'react';

function LandPlotList() {
  const [plots, setPlots] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      setError("No token found. Please log in first.");
      setLoading(false);
      return;
    }

    const fetchPlots = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/landplots', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setPlots(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPlots();
  }, [token]);

  const addToCart = (plot) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === plot.id);
      if (existing) {
        return prev.map(item =>
          item.id === plot.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...plot, quantity: 1 }];
      }
    });
  };

  const increaseQty = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decreaseQty = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item));
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (loading) return <div style={styles.loading}>Loading land plots...</div>;
  if (error) return <div style={styles.error}>Error: {error}</div>;
  if (!plots.length) return <div style={styles.noData}>No land plots found</div>;

  return (
    <div>
      <div style={styles.grid}>
        {plots.map(plot => (
          <div key={plot.id} style={styles.card}>
            <h3>{plot.terrainType}</h3>
            <p>Planet: {plot.planetName || "N/A"}</p>
            <p>Price: ${plot.price.toLocaleString()}</p>
            <p>Temperature: {plot.temperature ?? "N/A"}</p>
            <button style={styles.button} onClick={() => addToCart(plot)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div style={styles.cart}>
        <h2>🛒 Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div>
            {cart.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <span>{item.terrainType} ({item.planetName || "N/A"})</span>
                <div>
                  <button style={styles.qtyBtn} onClick={() => decreaseQty(item.id)}>-</button>
                  <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                  <button style={styles.qtyBtn} onClick={() => increaseQty(item.id)}>+</button>
                </div>
                <span>Subtotal: ${item.price * item.quantity}</span>
                <button style={styles.removeBtn} onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <h3>Total: ${totalCost.toLocaleString()}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' },
  card: {
    background: 'linear-gradient(135deg, #0d0d0d, #111)',
    color: '#0ff',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,255,255,0.3)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  button: {
    padding: '8px 12px',
    marginTop: '10px',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#0ff',
    color: '#000',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  cart: {
    backgroundColor: '#111',
    padding: '20px',
    borderRadius: '10px',
    color: '#0ff',
    marginTop: '20px'
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  qtyBtn: {
    padding: '2px 8px',
    margin: '0 2px',
    backgroundColor: '#0ff',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  removeBtn: {
    padding: '4px 8px',
    marginLeft: '10px',
    backgroundColor: 'red',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  loading: { textAlign: 'center', color: '#0ff', fontStyle: 'italic' },
  error: { textAlign: 'center', color: 'red' },
  noData: { textAlign: 'center', color: '#888', fontStyle: 'italic' }
};

export default LandPlotList;
