import { useState } from 'react';
import UserCard from './UserCard';
import Post from './Post';

export default function Profile() {
  const [posts] = useState([
    {
      id: 1,
      author: 'Juan Pérez',
      avatar: 'https://www.w3schools.com/w3images/avatar3.png',
      timestamp: 'Hace 2 horas',
      content: '¡Nuevo diseño de interfaz terminado! 🎨 ¿Qué opinan?',
      image: 'https://www.w3schools.com/w3images/nature.jpg',
      likes: 45,
      comments: 12,
    },
    {
      id: 2,
      author: 'Juan Pérez',
      avatar: 'https://www.w3schools.com/w3images/avatar3.png',
      timestamp: 'Ayer',
      content: 'Feliz de anunciar que me uniré al equipo de diseño de W3Schools como colaborador. 🚀',
      likes: 128,
      comments: 32,
    },
  ]);

  const [photos] = useState([
    'https://www.w3schools.com/w3images/lights.jpg',
    'https://www.w3schools.com/w3images/nature.jpg',
    'https://www.w3schools.com/w3images/mountains.jpg',
  ]);

  const handleEditProfile = () => {
    console.log('Editar perfil');
  };

  return (
    <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
      <div className="w3-row">
        {/* Columna izquierda: Perfil e info */}
        <div className="w3-col m3">
          <UserCard
            avatar="https://www.w3schools.com/w3images/avatar3.png"
            name="Juan Pérez"
            profession="Diseñador UI"
            location="Londres, Reino Unido"
            birthDate="1 de abril, 1988"
            followers="1.2"
            following="345"
            onEditProfile={handleEditProfile}
          />
          <br />

          {/* Fotos destacadas */}
          <div className="w3-card w3-round w3-white">
            <div className="w3-container">
              <p>
                <i className="fa fa-camera"></i> Fotos
              </p>
              <div className="w3-row-padding">
                {photos.map((photo, index) => (
                  <div key={index} className="w3-third">
                    <img src={photo} style={{ width: '100%' }} className="w3-margin-bottom" alt={`Foto ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Columna central: Publicaciones */}
        <div className="w3-col m7">
          {/* Portada */}
          <div className="w3-card w3-round w3-white w3-margin-bottom">
            <img
              src="https://www.w3schools.com/w3images/forest.jpg"
              alt="Portada"
              style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }}
            />
            <div className="w3-container w3-padding">
              <h3>
                Juan Pérez{' '}
                <span className="w3-opacity w3-medium">@juanperez</span>
              </h3>
              <p>Diseñador UI/UX. Amante del café y la fotografía. #w3css</p>
            </div>
          </div>

          {/* Publicar estado */}
          <div className="w3-card w3-round w3-white w3-margin-bottom">
            <div className="w3-container w3-padding">
              <h6 className="w3-opacity">¿Qué estás pensando?</h6>
              <p contentEditable="true" className="w3-border w3-padding">
                Comparte algo...
              </p>
              <button type="button" className="w3-button w3-theme">
                <i className="fa fa-pencil"></i> Publicar
              </button>
            </div>
          </div>

          {/* Publicaciones */}
          {posts.map((post) => (
            <Post key={post.id} {...post} />
          ))}
        </div>

        {/* Columna derecha: Eventos */}
        <div className="w3-col m2">
          <div className="w3-card w3-round w3-white w3-center w3-padding-16">
            <p>
              <i className="fa fa-calendar"></i> Próximos eventos
            </p>
            <p>
              <strong>Reunión de diseño</strong>
              <br />
              Viernes 15:00
            </p>
            <button className="w3-button w3-block w3-theme-l4">Info</button>
          </div>
          <br />
          <div className="w3-card w3-round w3-white w3-padding-16 w3-center">
            <p>ADS</p>
          </div>
        </div>
      </div>
    </div>
  );
}
