import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', { email, password });
    navigate('/');
  };

  return (
    <div className="form-container">
      <div className="w3-container w3-content" style={{ maxWidth: '500px', marginTop: '100px' }}>
        <div className="w3-card-4 w3-round-xlarge w3-white">
          <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
            <h2 className="w3-center">Iniciar sesión</h2>
          </div>

          <form className="w3-container w3-padding-24" onSubmit={handleSubmit}>
            <div className="w3-section">
              <label><i className="fa fa-envelope"></i> Correo electrónico</label>
              <input
                className="w3-input w3-border w3-round"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="w3-section">
              <label><i className="fa fa-lock"></i> Contraseña</label>
              <input
                className="w3-input w3-border w3-round"
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="w3-section">
              <button className="w3-button w3-theme-d2 w3-round w3-block w3-section" type="submit">
                <i className="fa fa-sign-in"></i> Acceder
              </button>
            </div>

            <p className="w3-center">
              <Link to="/forgot-password">¿Olvidaste tu contraseña?</Link>
            </p>
            <p className="w3-center">
              ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}