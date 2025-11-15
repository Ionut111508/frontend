import React from 'react';

function Cart({ cart, setCart }) {
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(item.quantity + delta, 1) }
          : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={styles.cartContainer}>
      <h2 style={styles.title}>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p style={styles.empty}>Your cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={styles.item}>
              <div>
                <h4 style={styles.itemName}>{item.terrainType}</h4>
                <p style={styles.info}>Planet: {item.planetName || 'Unknown'}</p>
                <p style={styles.info}>Price: ${item.price.toLocaleString()}</p>
              </div>
              <div style={styles.controls}>
                <button onClick={() => updateQuantity(item.id, -1)} style={styles.qtyBtn}>-</button>
                <span style={styles.quantity}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} style={styles.qtyBtn}>+</button>
                <button onClick={() => removeItem(item.id)} style={styles.removeBtn}>Remove</button>
              </div>
            </div>
          ))}
          <h3 style={styles.total}>Total: ${total.toLocaleString()}</h3>
        </>
      )}
    </div>
  );
}

const styles = {
  cartContainer: { padding: '20px', borderRadius: '12px', background: 'linear-gradient(135deg, #1f1c2c, #928dab)', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' },
  title: { textAlign: 'center', marginBottom: '20px', color: '#ffd700' },
  empty: { textAlign: 'center', fontStyle: 'italic', color: '#ccc' },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #555' },
  itemName: { margin: 0, color: '#fff' },
  info: { margin: '3px 0', fontSize: '0.9rem', color: '#ddd' },
  controls: { display: 'flex', alignItems: 'center', gap: '10px' },
  qtyBtn: { padding: '5px 10px', borderRadius: '5px', border: 'none', background: '#ffc107', color: '#000', cursor: 'pointer', fontWeight: 'bold' },
  quantity: { width: '25px', textAlign: 'center' },
  removeBtn: { padding: '5px 8px', borderRadius: '6px', border: 'none', background: '#ff4c4c', color: '#fff', cursor: 'pointer' },
  total: { textAlign: 'right', marginTop: '15px', color: '#00ffea' }
};

export default Cart;
