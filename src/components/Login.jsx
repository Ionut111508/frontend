import React, { useState } from 'react';

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      localStorage.setItem('roles', JSON.stringify(data.roles));

      alert('Login Successful');
      setIsLoggedIn(true);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🚀 Interplanetary Login</h2>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'radial-gradient(circle at top, #0f0c29, #302b63, #24243e)',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 0 20px rgba(0, 255, 234, 0.6)',
    textAlign: 'center',
    width: '320px',
    color: 'white',
  },
  title: {
    marginBottom: '25px',
    fontSize: '1.8rem',
    color: '#00ffea',
    textShadow: '0 0 15px #00ffea',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    outline: 'none',
    fontSize: '1rem',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    boxShadow: '0 0 10px rgba(0,255,234,0.4)',
    transition: '0.3s',
  },
  button: {
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(90deg, #ff4c4c, #ff6ec7)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '1rem',
    cursor: 'pointer',
    boxShadow: '0 0 15px rgba(255,110,199,0.6)',
    transition: '0.3s',
  },
};

// Hover effects for input and button
styles.input[':focus'] = {
  boxShadow: '0 0 15px #00ffea',
  background: 'rgba(255,255,255,0.15)',
};
styles.button[':hover'] = {
  transform: 'scale(1.05)',
  boxShadow: '0 0 25px rgba(255,110,199,0.8)',
};

export default Login;
