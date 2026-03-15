import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, User as UserIcon, LogOut, Shield } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-card">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <BookOpen className="logo-icon" size={28} />
          <span className="gradient-text">GATE DS & AI</span>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/syllabus" className="nav-link">Syllabus</Link>
        <Link to="/tests" className="nav-link">Daily Tests</Link>
      </div>
      <div className="navbar-actions">
        {user ? (
          <>
            {user.is_admin && (
              <Link to="/admin" className="nav-link admin-link flex items-center gap-2">
                <Shield size={18}/> Admin
              </Link>
            )}
            <Link to="/dashboard" className="nav-link flex items-center gap-2">
              <UserIcon size={18}/> Dashboard
            </Link>
            <button onClick={handleLogout} className="btn btn-secondary flex items-center gap-2" style={{padding: '0.4rem 0.8rem'}}>
              <LogOut size={16}/> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
