import { useState } from 'react';
import ChatCard from './ChatCard';


export default function Chat() {
  const [chats] = useState([
    {
      id: 1,
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      name: 'Jane Doe',
      lastMessage: 'Hola, ¿cómo estás?',
      time: '10:30',
      isActive: false,
    },
    {
      id: 2,
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      name: 'Angie Jane',
      lastMessage: '¿Viste el nuevo proyecto?',
      time: 'Ayer',
      isActive: false,
    },
    {
      id: 3,
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      name: 'John Doe',
      lastMessage: '¡Claro! Quedó genial.',
      time: 'Ayer',
      isActive: true,
    },
  ]);

  const [messages] = useState([
    {
      id: 1,
      sender: 'Jane Doe',
      message: '¡Hola! ¿Cómo va el diseño?',
      time: '10:28',
      isOwn: false,
    },
    {
      id: 2,
      sender: 'Tú',
      message: 'Muy bien, casi terminado. ¿Te gustó la última versión?',
      time: '10:30',
      isOwn: true,
    },
    {
      id: 3,
      sender: 'Jane Doe',
      message: 'Sí, está genial. Solo unos ajustes en los colores.',
      time: '10:32',
      isOwn: false,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log('Mensaje enviado:', messageInput);
      setMessageInput('');
    }
  };

  const handleChatClick = (chatId) => {
    console.log('Se seleccionó el chat:', chatId);
  };

  return (
    <div className="w3-container w3-content" style={{ maxWidth: '1200px', marginTop: '80px' }}>
      <div className="w3-row">
        {/* Lista de chats */}
        <div className="w3-col m4">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding-16 w3-theme-d2">
              <h4>
                <i className="fa fa-comments"></i> Conversaciones
              </h4>
              <div className="w3-section">
                <input
                  className="w3-input w3-border w3-round"
                  type="text"
                  placeholder="Buscar mensajes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <ul className="w3-ul w3-hoverable">
              {chats.map((chat) => (
                <ChatCard
                  key={chat.id}
                  {...chat}
                  onClick={() => handleChatClick(chat.id)}
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Ventana de chat activa */}
        <div className="w3-col m8">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding-16 w3-theme-d2 w3-round-large">
              <h4>
                <img
                  src="https://www.w3schools.com/w3images/avatar5.png"
                  className="w3-circle"
                  style={{ width: '40px', verticalAlign: 'middle', marginRight: '10px' }}
                  alt="Avatar"
                />
                Jane Doe{' '}
                <span className="w3-opacity w3-medium"> · Activa ahora</span>
              </h4>
            </div>

            <div className="w3-container w3-padding-16" style={{ height: '400px', overflowY: 'scroll' }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`w3-panel ${msg.isOwn ? 'w3-rightbar w3-border-green w3-theme-l4 w3-right' : 'w3-leftbar w3-border-blue w3-theme-l5'} w3-round-large`}
                  style={{ maxWidth: '80%' }}
                >
                  <p>
                    <strong>{msg.sender}</strong> <span className="w3-opacity">{msg.time}</span>
                  </p>
                  <p>{msg.message}</p>
                </div>
              ))}
            </div>

            <div className="w3-container w3-padding-16 w3-border-top">
              <div className="w3-row">
                <div className="w3-col s9">
                  <input
                    className="w3-input w3-border w3-round"
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                </div>
                <div className="w3-col s3">
                  <button className="w3-button w3-theme-d2 w3-round w3-block" onClick={handleSendMessage}>
                    <i className="fa fa-paper-plane"></i> Enviar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
