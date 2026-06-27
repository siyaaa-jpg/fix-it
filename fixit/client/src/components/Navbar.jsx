import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Wrench, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { initials } from '../utils/format.js';

export default function Navbar() {
  const { isAuthenticated, isProvider, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const close = () => setOpen(false);
  const handleLogout = () => {
    logout();
    close();
    navigate('/');
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark"><Wrench size={19} /></span>
          Fix<span className="accent">It</span>
        </Link>

        <button className="nav-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={close}>Home</NavLink>
          <NavLink to="/services" className="nav-link" onClick={close}>Browse Services</NavLink>
          {isAuthenticated && (
            <NavLink to="/bookings" className="nav-link" onClick={close}>My Bookings</NavLink>
          )}
          {isProvider && (
            <NavLink to="/dashboard" className="nav-link" onClick={close}>Dashboard</NavLink>
          )}

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-link" onClick={close}>Log in</NavLink>
              <Link to="/signup" className="btn btn-primary btn-sm" onClick={close}>Get started</Link>
            </>
          ) : (
            <div className="row" style={{ gap: 8 }}>
              <Link to={isProvider ? '/dashboard' : '/bookings'} className="avatar-pill" onClick={close}>
                <span className="avatar">{initials(user?.name) || 'U'}</span>
                {user?.name?.split(' ')[0]}
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout} title="Log out">
                <LogOut size={16} />
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
