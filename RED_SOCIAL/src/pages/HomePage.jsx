import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../components/Home';
import '../App.css';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>FEED PRINCIPAL</h1>
      </div>
      <Home />
      <Footer />
    </>
  );
}
