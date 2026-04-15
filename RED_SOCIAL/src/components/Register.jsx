import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    birthDate: '1990-01-01',
    gender: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register:', formData);
    navigate('/');
  };

  return (
    <div className="form-container">
      <div className="w3-container w3-content" style={{ maxWidth: '600px', marginTop: '100px' }}>
        <div className="w3-card-4 w3-round-xlarge w3-white">
          <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-16">
            <h2 className="w3-center">Crear cuenta</h2>
          </div>

          <form className="w3-container w3-padding-24" onSubmit={handleSubmit}>
            <div className="w3-section">
              <label><i className="fa fa-user"></i> Nombre completo</label>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                name="fullName"
                placeholder="Juan Pérez"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="w3-section">
              <label><i className="fa fa-envelope"></i> Correo electrónico</label>
              <input
                className="w3-input w3-border w3-round"
                type="email"
                name="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="w3-section">
              <label><i className="fa fa-lock"></i> Contraseña</label>
              <input
                className="w3-input w3-border w3-round"
                type="password"
                name="password"
                placeholder="********"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="w3-section">
              <label><i className="fa fa-calendar"></i> Fecha de nacimiento</label>
              <input
                className="w3-input w3-border w3-round"
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>

            <div className="w3-section">
              <label><i className="fa fa-venus-mars"></i> Género</label>
              <select
                className="w3-select w3-border w3-round"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                {/* ✅ Eliminado atributo "selected" */}
                <option value="" disabled>Selecciona</option>
                <option value="male">Hombre</option>
                <option value="female">Mujer</option>
                <option value="other">Otro</option>
              </select>
            </div>

            <div className="w3-section">
              <button className="w3-button w3-theme-d2 w3-round w3-block w3-section" type="submit">
                <i className="fa fa-user-plus"></i> Registrarse
              </button>
            </div>

            <p className="w3-center">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}