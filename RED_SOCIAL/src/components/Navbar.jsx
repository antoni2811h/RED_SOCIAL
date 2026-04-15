import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="navbar-container">
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-left-align w3-large navbar">
          <button
            className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large w3-hover-white w3-large w3-theme-d2"
            onClick={toggleMobileMenu}
          >
            <i className="fa fa-bars"></i>
          </button>

          <Link to="/" className="w3-bar-item w3-button w3-padding-large w3-theme-d4">
            <i className="fa fa-home w3-margin-right"></i>
            RedSocial
          </Link>

          <Link to="/" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
            <i className="fa fa-globe"></i>
          </Link>

          <Link to="/profile" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
            <i className="fa fa-user"></i>
          </Link>

          <Link to="/messages" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
            <i className="fa fa-envelope"></i>
          </Link>

          <Link to="/groups" className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white">
            <i className="fa fa-users"></i>
          </Link>

          <div className="w3-dropdown-hover w3-hide-small">
            <button className="w3-button w3-padding-large">
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">3</span>
            </button>
            <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: '300px' }}>
              <a href="#" className="w3-bar-item w3-button">Una nueva solicitud de amistad</a>
              <a href="#" className="w3-bar-item w3-button">John Doe publicó en tu muro</a>
              <a href="#" className="w3-bar-item w3-button">Jane le gusta tu publicación</a>
            </div>
          </div>

          <Link to="/settings" className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white">
            <i className="fa fa-cog"></i>
          </Link>

          <Link to="/profile" className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white">
            <img
              src="https://www.w3schools.com/w3images/avatar2.png"
              className="w3-circle"
              style={{ height: '23px', width: '23px' }}
              alt="Avatar"
            />
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="navDemo"
        className={`w3-bar-block w3-theme-d2 w3-large ${mobileMenuOpen ? 'w3-show' : 'w3-hide-medium w3-hide-large'}`}
      >
        <Link to="/" className="w3-bar-item w3-button w3-padding-large">Inicio</Link>
        <Link to="/profile" className="w3-bar-item w3-button w3-padding-large">Perfil</Link>
        <Link to="/messages" className="w3-bar-item w3-button w3-padding-large">Mensajes</Link>
        <Link to="/groups" className="w3-bar-item w3-button w3-padding-large">Grupos</Link>
        <Link to="/settings" className="w3-bar-item w3-button w3-padding-large">Configuración</Link>
      </div>
    </div>
  );
}