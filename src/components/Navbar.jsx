import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Tennis Grand Slams
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link
              to="/"
              className={`nav-link ${
                location.pathname === "/" ? "active" : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/australian-open"
              className={`nav-link ${
                location.pathname === "/australian-open" ? "active" : ""
              }`}
            >
              Australian Open
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/french-open"
              className={`nav-link ${
                location.pathname === "/french-open" ? "active" : ""
              }`}
            >
              French Open
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/wimbledon"
              className={`nav-link ${
                location.pathname === "/wimbledon" ? "active" : ""
              }`}
            >
              Wimbledon
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/us-open"
              className={`nav-link ${
                location.pathname === "/us-open" ? "active" : ""
              }`}
            >
              US Open
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
