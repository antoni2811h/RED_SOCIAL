import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Profile from '../components/Profile';
import '../App.css';

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>MI PERFIL</h1>
      </div>
      <Profile />
      <Footer />
    </>
  );
}
