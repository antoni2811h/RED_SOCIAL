import { useState } from 'react';
import Post from './Post';

export default function Home() {
  const [posts] = useState([
    {
      id: 1,
      author: 'John Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      timestamp: '1 min',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      image: null,
      likes: 24,
      comments: 5,
    },
    {
      id: 2,
      author: 'Jane Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      timestamp: '16 min',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      image: null,
      likes: 56,
      comments: 12,
    },
    {
      id: 3,
      author: 'Angie Jane',
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      timestamp: '32 min',
      content: 'Have you seen this?',
      image: 'https://www.w3schools.com/w3images/nature.jpg',
      likes: 89,
      comments: 23,
    },
  ]);

  const [statusInput, setStatusInput] = useState('');

  const handlePostStatus = () => {
    if (statusInput.trim()) {
      console.log('Publicar estado:', statusInput);
      setStatusInput('');
    }
  };

  const handleUpcomingEventsClick = () => {
    console.log('Ver más eventos');
  };

  const handleFriendRequestAction = (action) => {
    console.log('Solicitud de amistad:', action);
  };

  return (
    <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
      <div className="w3-row">
        {/* Columna izquierda: Perfil y Grupos */}
        <div className="w3-col m3">
          {/* Perfil */}
          <div className="w3-card w3-round w3-white">
            <div className="w3-container">
              <h4 className="w3-center">Mi Perfil</h4>
              <p className="w3-center">
                <img
                  src="https://www.w3schools.com/w3images/avatar3.png"
                  className="w3-circle"
                  style={{ height: '106px', width: '106px' }}
                  alt="Avatar"
                />
              </p>
              <hr />
              <p>
                <i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i>
                Diseñador, UI
              </p>
              <p>
                <i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i>
                London, UK
              </p>
              <p>
                <i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i>
                Abril 1, 1988
              </p>
            </div>
          </div>
          <br />

          {/* Intereses */}
          <div className="w3-card w3-round w3-white w3-hide-small">
            <div className="w3-container">
              <p>Interests</p>
              <p>
                <span className="w3-tag w3-small w3-theme-d5">News</span>
                <span className="w3-tag w3-small w3-theme-d4">W3Schools</span>
                <span className="w3-tag w3-small w3-theme-d3">Labels</span>
                <span className="w3-tag w3-small w3-theme-d2">Games</span>
                <span className="w3-tag w3-small w3-theme-d1">Friends</span>
                <span className="w3-tag w3-small w3-theme">Games</span>
                <span className="w3-tag w3-small w3-theme-l1">Friends</span>
                <span className="w3-tag w3-small w3-theme-l2">Food</span>
                <span className="w3-tag w3-small w3-theme-l3">Design</span>
                <span className="w3-tag w3-small w3-theme-l4">Art</span>
                <span className="w3-tag w3-small w3-theme-l5">Photos</span>
              </p>
            </div>
          </div>
        </div>

        {/* Columna central: Feed */}
        <div className="w3-col m7">
          {/* Publicar estado */}
          <div className="w3-row-padding">
            <div className="w3-col m12">
              <div className="w3-card w3-round w3-white">
                <div className="w3-container w3-padding">
                  <h6 className="w3-opacity">¿Qué estás pensando?</h6>
                  <p
                      contentEditable="true"
                      suppressContentEditableWarning={true}
                      className="w3-border w3-padding"
                      onBlur={(e) => setStatusInput(e.currentTarget.textContent)}
                    >
                      Estado: Feeling Blue
                    </p>
                  <button type="button" className="w3-button w3-theme" onClick={handlePostStatus}>
                    <i className="fa fa-pencil"></i> Publicar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Posts */}
          {posts.map((post) => (
            <Post key={post.id} {...post} />
          ))}
        </div>

        {/* Columna derecha: Eventos y Solicitudes */}
        <div className="w3-col m2">
          {/* Próximos eventos */}
          <div className="w3-card w3-round w3-white w3-center">
            <div className="w3-container">
              <p>Upcoming Events:</p>
              <img src="https://www.w3schools.com/w3images/forest.jpg" alt="Forest" style={{ width: '100%' }} />
              <p>
                <strong>Holiday</strong>
              </p>
              <p>Friday 15:00</p>
              <button className="w3-button w3-block w3-theme-l4" onClick={handleUpcomingEventsClick}>
                Info
              </button>
            </div>
          </div>
          <br />

          {/* Solicitud de amistad */}
          <div className="w3-card w3-round w3-white w3-center">
            <div className="w3-container">
              <p>Friend Request</p>
              <img
                src="https://www.w3schools.com/w3images/avatar6.png"
                alt="Avatar"
                style={{ width: '50%' }}
              />
              <br />
              <span>Jane Doe</span>
              <div className="w3-row w3-opacity">
                <div className="w3-half">
                  <button
                    className="w3-button w3-block w3-green w3-section"
                    title="Accept"
                    onClick={() => handleFriendRequestAction('accept')}
                  >
                    <i className="fa fa-check"></i>
                  </button>
                </div>
                <div className="w3-half">
                  <button
                    className="w3-button w3-block w3-red w3-section"
                    title="Decline"
                    onClick={() => handleFriendRequestAction('decline')}
                  >
                    <i className="fa fa-remove"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <br />

          {/* Publicidad */}
          <div className="w3-card w3-round w3-white w3-padding-16 w3-center">
            <p>ADS</p>
          </div>
        </div>
      </div>
    </div>
  );
}
