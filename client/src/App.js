import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserLogin from './components/UserLogin';
import AdminLogin from './components/AdminLogin';
import Register from './components/Register';
import Home from './pages/Home'; // Import Home component
import AdminHome from './pages/AdminHome';

function App() {
  const [loginType, setLoginType] = useState('user');

  return (
    <Routes>
      <Route path="/" element={
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
            <button
              style={{
                padding: '10px 24px',
                borderRadius: 8,
                border: loginType === 'user' ? '2px solid #1976d2' : '1px solid #ccc',
                background: loginType === 'user' ? '#1976d2' : '#fff',
                color: loginType === 'user' ? '#fff' : '#1976d2',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: 16
              }}
              onClick={() => setLoginType('user')}
            >
              User Login
            </button>
            <button
              style={{
                padding: '10px 24px',
                borderRadius: 8,
                border: loginType === 'admin' ? '2px solid #1976d2' : '1px solid #ccc',
                background: loginType === 'admin' ? '#1976d2' : '#fff',
                color: loginType === 'admin' ? '#fff' : '#1976d2',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: 16
              }}
              onClick={() => setLoginType('admin')}
            >
              Admin Login
            </button>
          </div>

          {/* Login/Register UI */}
          {loginType === 'user' ? (
            <UserLogin onSwitchToRegister={() => window.location.href = '/register'} />
          ) : (
            <AdminLogin onSwitchToRegister={() => window.location.href = '/register'} />
          )}
        </div>
      } />

      <Route path="/register" element={<Register onSwitchToLogin={() => window.location.href = '/'} />} />
      <Route path="/home" element={<Home />} /> {/* Fixed: Use Home component */}
      <Route
        path="/admin-home"
        element={
          localStorage.getItem('role') === 'admin'
            ? <AdminHome />
            : <div>Access denied. Admins only.</div>
        }
      />
    </Routes>
  );
}

export default App;
