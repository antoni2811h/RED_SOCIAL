// ✅ Importación directa
import Register from '../components/Register';
import '../App.css';

export default function RegisterPage() {
  return (
    <>
      <div className="banner-page">
        <h1>CREAR CUENTA</h1>
      </div>
      <Register />
    </>
  );
}