import { useState } from 'react';
import GroupCard from './GroupCard';

export default function Groups() {
  const [myGroups] = useState([
    {
      id: 1,
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      name: 'Diseñadores UI/UX',
      description: 'Comunidad de diseñadores',
      members: '1.2k',
      newPosts: 15,
      actionLabel: 'Ver grupo',
    },
    {
      id: 2,
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      name: 'Desarrollo Web',
      description: 'Discusiones sobre desarrollo web',
      members: '3.4k',
      newPosts: 8,
      actionLabel: 'Ver grupo',
    },
    {
      id: 3,
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      name: 'Fotografía Creativa',
      description: 'Compartir y comentar fotografías',
      members: '856',
      newPosts: 3,
      actionLabel: 'Ver grupo',
    },
  ]);

  const [suggestedGroups] = useState([
    {
      id: 1,
      avatar: 'https://www.w3schools.com/w3images/forest.jpg',
      name: 'Viajeros del mundo',
      description: 'Comparte tus viajes',
      members: '5.1k',
      newPosts: 0,
      actionLabel: 'Unirse',
    },
    {
      id: 2,
      avatar: 'https://www.w3schools.com/w3images/lights.jpg',
      name: 'Tecnología y gadgets',
      description: 'Últimas noticias de tecnología',
      members: '8.2k',
      newPosts: 0,
      actionLabel: 'Unirse',
    },
    {
      id: 3,
      avatar: 'https://www.w3schools.com/w3images/nature.jpg',
      name: 'Cocina fácil',
      description: 'Recetas y consejos culinarios',
      members: '2.7k',
      newPosts: 0,
      actionLabel: 'Unirse',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const handleGroupAction = (groupId, action) => {
    console.log(`Acción en grupo ${groupId}: ${action}`);
  };

  const handleSearch = () => {
    console.log('Buscando grupos:', searchQuery);
  };

  return (
    <div className="w3-container w3-content" style={{ maxWidth: '1200px', marginTop: '80px' }}>
      <div className="w3-row-padding">
        {/* Mis Grupos */}
        <div className="w3-col m6">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding-16 w3-theme-d2">
              <h3>
                <i className="fa fa-group"></i> Mis grupos
              </h3>
            </div>
            <ul className="w3-ul">
              {myGroups.map((group) => (
                <GroupCard
                  key={group.id}
                  {...group}
                  onAction={() => handleGroupAction(group.id, group.actionLabel)}
                />
              ))}
            </ul>
            <div className="w3-container w3-padding-16">
              <button className="w3-button w3-block w3-theme-l1">
                <i className="fa fa-plus"></i> Crear nuevo grupo
              </button>
            </div>
          </div>
        </div>

        {/* Grupos Sugeridos */}
        <div className="w3-col m6">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding-16 w3-theme-d1">
              <h3>
                <i className="fa fa-star"></i> Grupos sugeridos
              </h3>
            </div>
            <ul className="w3-ul">
              {suggestedGroups.map((group) => (
                <GroupCard
                  key={group.id}
                  {...group}
                  onAction={() => handleGroupAction(group.id, group.actionLabel)}
                />
              ))}
            </ul>
          </div>
          <br />

          {/* Buscar Grupos */}
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding-16">
              <h4>Buscar grupos</h4>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                placeholder="Nombre del grupo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="w3-button w3-theme-d2 w3-margin-top w3-round" onClick={handleSearch}>
                <i className="fa fa-search"></i> Buscar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
