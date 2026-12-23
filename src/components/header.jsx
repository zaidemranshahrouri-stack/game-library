import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "./header.css";

function Header() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <h2 className="logo">Game Library</h2>

      <nav className="navigation">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        {!loading && (
          user ? (
            <>
              <span>Welcome, {user.username}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )
        )}
      </nav>
    </header>
  );
}

export default Header;