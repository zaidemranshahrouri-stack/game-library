import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">Game Library</h2>

      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;