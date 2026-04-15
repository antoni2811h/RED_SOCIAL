import { useNavigate } from 'react-router-dom';
// ✅ Importación directa
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/NotFound.css';
import '../App.css';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>404 - PÁGINA NO ENCONTRADA</h1>
      </div>
      <div className="not-found-container">
        <div className="w3-container w3-content" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <div className="w3-card-4 w3-round-xlarge w3-white w3-padding-32">
            <h2>Lo sentimos</h2>
            <p className="w3-opacity w3-xlarge">La página que buscas no existe.</p>
            <div style={{ marginTop: '30px' }}>
              <button 
                className="w3-button w3-theme-d2 w3-round w3-padding-large w3-margin"
                onClick={() => navigate('/')}
              >
                <i className="fa fa-home"></i> Ir al inicio
              </button>
              <button 
                className="w3-button w3-theme-l2 w3-round w3-padding-large"
                onClick={() => navigate(-1)}
              >
                <i className="fa fa-arrow-left"></i> Volver atrás
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}