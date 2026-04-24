import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, Activity, LogOut } from 'lucide-react';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Shield className="text-accent" />
        <span>FraudGuard</span>
      </div>
      
      <div className="nav-links">
        {user.is_admin && (
          <Link 
            to="/dashboard" 
            className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </Link>
        )}
        <Link 
          to="/simulate" 
          className={`nav-item ${location.pathname === '/simulate' ? 'active' : ''}`}
        >
          <Activity size={20} /> Simulate
        </Link>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Logged in as <b>{user.username}</b>
        </div>
        <button onClick={handleLogout} className="btn btn-danger" style={{ width: '100%' }}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </nav>
  );
}
