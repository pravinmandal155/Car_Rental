import { Link } from "react-router-dom";
import Logo from "../images/logo/logo.png";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
  const [nav, setNav] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const openNav = () => {
    setNav(!nav);
  };

  return (
    <>
      <nav>
        {/* mobile */}
        <div className={`mobile-navbar ${nav ? "open-nav" : ""}`}>
          <div onClick={openNav} className="mobile-navbar__close">
            <i className="fa-solid fa-xmark"></i>
          </div>
          <ul className="mobile-navbar__links">
            <li>
              <Link onClick={openNav} to="/">
                Home
              </Link>
            </li>
            <li>
              <Link onClick={openNav} to="/about">
                About
              </Link>
            </li>
            <li>
              <Link onClick={openNav} to="/models">
                Models
              </Link>
            </li>
            <li>
              <Link onClick={openNav} to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* desktop */}

        <div className="navbar">
          <div className="navbar__img">
            <Link to="/" onClick={() => window.scrollTo(0, 0)}>
              <img src={Logo} alt="logo-img" />
            </Link>
          </div>
          <ul className="navbar__links">
            <li>
              <Link className="home-link" to="/">
                Home
              </Link>
            </li>
            <li>
              {" "}
              <Link className="about-link" to="/about">
                About
              </Link>
            </li>
            <li>
              {" "}
              <Link className="models-link" to="/models">
                Vehicle Models
              </Link>
            </li>
            <li>
              {" "}
              <Link className="contact-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
          <div className="navbar__buttons">
            {isAuthenticated ? (
              <div className="navbar__buttons__user-section">
                <div className="navbar__buttons__user-info">
                  <i className="fa-solid fa-user-circle"></i>
                  <span className="navbar__buttons__user-name">
                    {user?.firstName || 'User'}
                  </span>
                </div>
                <div className="navbar__buttons__user-menu">
                  <button className="navbar__buttons__profile-btn">
                    <i className="fa-solid fa-user"></i>
                    Profile
                  </button>
                  <button className="navbar__buttons__bookings-btn">
                    <i className="fa-solid fa-calendar"></i>
                    My Bookings
                  </button>
                  <button 
                    className="navbar__buttons__sign-out" 
                    onClick={logout}
                  >
                    <i className="fa-solid fa-sign-out-alt"></i>
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="navbar__buttons__auth-section">
                <Link to="/login" className="navbar__buttons__sign-in">
                  <i className="fa-solid fa-sign-in-alt"></i>
                  Sign In
                </Link>
                <Link to="/register" className="navbar__buttons__register">
                  <i className="fa-solid fa-user-plus"></i>
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* mobile */}
          <div className="mobile-hamb" onClick={openNav}>
            <i className="fa-solid fa-bars"></i>
          </div>
        </div>
      </nav>

    </>
  );
}

export default Navbar;
