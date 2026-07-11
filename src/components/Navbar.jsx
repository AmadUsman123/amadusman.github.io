import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const navClass = ({ isActive }) =>
    isActive ? "nav-link active-link" : "nav-link";

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        RAFTAR+
      </Link>

      <nav className="nav-links">
        <NavLink to="/" className={navClass}>
          Home
        </NavLink>

        <NavLink to="/documentaries" className={navClass}>
          Documentaries
        </NavLink>

        <NavLink to="/categories" className={navClass}>
          Categories
        </NavLink>

        <NavLink to="/membership" className={navClass}>
          Membership
        </NavLink>

        <NavLink to="/about" className={navClass}>
          About
        </NavLink>

        <NavLink to="/contact" className={navClass}>
          Contact
        </NavLink>
      </nav>

      <Link to="/login" className="login-button">
        Login
      </Link>
    </header>
  );
}

export default Navbar;