import { Link } from 'react-router-dom';
import "../styles/NavBar.css";
// import logo from "../assets/images/logo.png"; 

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-light custom-navbar shadow-sm">
      <div className="container-fluid px-5">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center logo-wrap">
          <img src={"https://i.pinimg.com/736x/d1/c9/71/d1c9719e6f342e6d1e71d43645335228.jpg"} alt="Logo" className="navbar-logo me-2" />
        </Link>

        {/* Toggle for mobile view */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link to="/" className="nav-link custom-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/Chat" className="nav-link custom-link">Chat</Link>
            </li>
            <li className="nav-item">
              <Link to="/forum" className="nav-link custom-link">Forum</Link>
            </li>
            <li className="nav-item">
              <Link to="/resource" className="nav-link custom-link">Resources</Link>
            </li>
            <li className="nav-item">
              <Link to="/profile" className="nav-link custom-link">Profile</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link custom-link">Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


