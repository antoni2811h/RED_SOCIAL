// ✅ Correcto
import Login from '../components/Login';
import '../App.css';

export default function LoginPage() {
  return (
    <>
      <div className="banner-page">
        <h1>INICIAR SESIÓN</h1>
      </div>
      <Login />
    </>
  );
}