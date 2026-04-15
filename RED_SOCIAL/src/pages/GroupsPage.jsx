import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Groups from '../components/Groups';
import '../App.css';

export default function GroupsPage() {
  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>GRUPOS</h1>
      </div>
      <Groups />
      <Footer />
    </>
  );
}
