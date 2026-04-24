import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Simulation from './pages/Simulation';
import api from './api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  if (loading) return <div className="app-container"><div className="main-content">Loading...</div></div>;

  return (
    <Router>
      <div className="app-container">
        {user && <Navbar user={user} setUser={setUser} />}
        <main className="main-content">
          <Routes>
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user && user.is_admin ? <Dashboard /> : <Navigate to="/simulate" />} />
            <Route path="/simulate" element={user ? <Simulation /> : <Navigate to="/login" />} />
            <Route path="/" element={<Navigate to={user ? (user.is_admin ? "/dashboard" : "/simulate") : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
