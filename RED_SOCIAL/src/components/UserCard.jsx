
import PropTypes from 'prop-types';

const AVATAR_SIZE = 106;

function UserCard({ 
  avatar, 
  name = 'Usuario', 
  profession = 'Sin especificar', 
  location = 'Sin especificar', 
  birthDate = '-', 
  followers = 0, 
  following = 0, 
  onEditProfile 
}) {
  const handleEditClick = () => {
    if (typeof onEditProfile === 'function') {
      onEditProfile();
    }
  };

  return (
    <div className="w3-card w3-round w3-white" role="region" aria-label="Tarjeta de perfil de usuario">
      <div className="w3-container">
        <h4 className="w3-center">{name}</h4>
        <p className="w3-center">
          <img 
            src={avatar || '/default-avatar.png'} 
            className="w3-circle" 
            style={{ height: `${AVATAR_SIZE}px`, width: `${AVATAR_SIZE}px` }} 
            alt={`Avatar de ${name}`}
            role="img"
            aria-label={`Foto de perfil de ${name}`}
          />
        </p>
        <hr aria-hidden="true" />
        
        <dl>
          <dt className="w3-margin-top">
            <i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme" aria-hidden="true"></i>
            <span className="sr-only">Profesión:</span>
          </dt>
          <dd>{profession}</dd>
          
          <dt className="w3-margin-top">
            <i className="fa fa-home fa-fw w3-margin-right w3-text-theme" aria-hidden="true"></i>
            <span className="sr-only">Ubicación:</span>
          </dt>
          <dd>{location}</dd>
          
          <dt className="w3-margin-top">
            <i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme" aria-hidden="true"></i>
            <span className="sr-only">Fecha de nacimiento:</span>
          </dt>
          <dd>{birthDate}</dd>
          
          <dt className="w3-margin-top">
            <i className="fa fa-users fa-fw w3-margin-right w3-text-theme" aria-hidden="true"></i>
            <span className="sr-only">Seguidores:</span>
          </dt>
          <dd>{followers}k seguidores · {following} siguiendo</dd>
        </dl>
        
        <button 
          className="w3-button w3-block w3-theme-d2 w3-margin-bottom" 
          onClick={handleEditClick}
          aria-label="Editar mi perfil"
          type="button"
        >
          <i className="fa fa-pencil" aria-hidden="true"></i> Editar perfil
        </button>
      </div>
    </div>
  );
}

UserCard.propTypes = {
  avatar: PropTypes.string,
  name: PropTypes.string,
  profession: PropTypes.string,
  location: PropTypes.string,
  birthDate: PropTypes.string,
  followers: PropTypes.number,
  following: PropTypes.number,
  onEditProfile: PropTypes.func.isRequired,
};

export default UserCard;
