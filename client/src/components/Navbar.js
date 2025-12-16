import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="gradient-navbar shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          HackMate
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-gray-600 transition-smooth">Overview</Link>
              <Link to="/profile" className="hover:text-gray-600 transition-smooth">Profile</Link>
              <Link to="/my-teams" className="hover:text-gray-600 transition-smooth">My Teams</Link>
              <Link to="/find-teams" className="hover:text-gray-600 transition-smooth">Find Teams</Link>
              <Link to="/search-users" className="hover:text-gray-600 transition-smooth">Search Users</Link>
              <Link to="/hackathons" className="hover:text-gray-600 transition-smooth">Hackathons</Link>
              
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-gray-600 transition-smooth">Login</Link>
              <Link to="/register" className="btn btn-secondary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
