// ✅ Importación directa
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Settings from '../components/Settings';
import '../App.css';

export default function SettingsPage() {
  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>CONFIGURACIÓN</h1>
      </div>
      <Settings />
      <Footer />
    </>
  );
}