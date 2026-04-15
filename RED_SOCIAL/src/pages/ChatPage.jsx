import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Chat from '../components/Chat';
import '../App.css';

export default function ChatPage() {
  return (
    <>
      <Navbar />
      <div className="banner-page">
        <h1>MENSAJES</h1>
      </div>
      <Chat />
      <Footer />
    </>
  );
}
