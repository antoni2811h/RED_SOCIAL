import { useState } from 'react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [generalSettings, setGeneralSettings] = useState({
    name: 'Juan Pérez',
    email: 'juan@email.com',
    bio: 'Diseñador UI/UX. Amante del café.',
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'amigos',
    friendRequests: 'amigos-amigos',
    newPassword: '',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    newMessagesNotifications: true,
    birthdayNotifications: false,
    groupNotifications: true,
  });

  const handleGeneralChange = (e) => {
    const { name, value } = e.target;
    setGeneralSettings({
      ...generalSettings,
      [name]: value,
    });
  };

  const handlePrivacyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrivacySettings({
      ...privacySettings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleNotificationsChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings({
      ...notificationSettings,
      [name]: checked,
    });
  };

  const handleSaveGeneral = () => {
    console.log('Guardando configuración general:', generalSettings);
  };

  const handleSavePrivacy = () => {
    console.log('Guardando configuración de privacidad:', privacySettings);
  };

  const handleSaveNotifications = () => {
    console.log('Guardando preferencias de notificaciones:', notificationSettings);
  };

  return (
    <div className="w3-container w3-content" style={{ maxWidth: '1000px', marginTop: '80px' }}>
      <div className="w3-card w3-round w3-white">
        <div className="w3-container w3-padding-16 w3-theme-d2">
          <h2>
            <i className="fa fa-cogs"></i> Configuración de la cuenta
          </h2>
        </div>

        {/* Tabs */}
        <div className="w3-bar w3-theme-l4">
          <button
            className={`w3-bar-item w3-button tablink ${activeTab === 'general' ? 'w3-theme-d1' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            General
          </button>
          <button
            className={`w3-bar-item w3-button tablink ${activeTab === 'privacidad' ? 'w3-theme-d1' : ''}`}
            onClick={() => setActiveTab('privacidad')}
          >
            Privacidad
          </button>
          <button
            className={`w3-bar-item w3-button tablink ${activeTab === 'notificaciones' ? 'w3-theme-d1' : ''}`}
            onClick={() => setActiveTab('notificaciones')}
          >
            Notificaciones
          </button>
        </div>

        {/* Tab: General */}
        {activeTab === 'general' && (
          <div className="w3-container tab w3-padding-24">
            <h4>Información personal</h4>
            <div className="w3-section">
              <label>Nombre</label>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                name="name"
                value={generalSettings.name}
                onChange={handleGeneralChange}
              />
            </div>
            <div className="w3-section">
              <label>Correo electrónico</label>
              <input
                className="w3-input w3-border w3-round"
                type="email"
                name="email"
                value={generalSettings.email}
                onChange={handleGeneralChange}
              />
            </div>
            <div className="w3-section">
              <label>Biografía</label>
              <textarea
                className="w3-input w3-border w3-round"
                rows="3"
                name="bio"
                value={generalSettings.bio}
                onChange={handleGeneralChange}
              ></textarea>
            </div>
            <button className="w3-button w3-theme-d2 w3-round" onClick={handleSaveGeneral}>
              <i className="fa fa-save"></i> Guardar cambios
            </button>
          </div>
        )}

        {/* Tab: Privacidad */}
        {activeTab === 'privacidad' && (
          <div className="w3-container tab w3-padding-24">
            <h4>Privacidad y seguridad</h4>
            <div className="w3-section">
              <label>¿Quién puede ver tu perfil?</label>
              <select
                className="w3-select w3-border w3-round"
                name="profileVisibility"
                value={privacySettings.profileVisibility}
                onChange={handlePrivacyChange}
              >
                <option value="todos">Todos</option>
                <option value="amigos">Solo amigos</option>
                <option value="yo">Solo yo</option>
              </select>
            </div>
            <div className="w3-section">
              <label>¿Quién puede enviarte solicitudes de amistad?</label>
              <select
                className="w3-select w3-border w3-round"
                name="friendRequests"
                value={privacySettings.friendRequests}
                onChange={handlePrivacyChange}
              >
                <option value="todos">Todos</option>
                <option value="amigos-amigos">Amigos de amigos</option>
              </select>
            </div>
            <div className="w3-section">
              <label>Cambiar contraseña</label>
              <input
                className="w3-input w3-border w3-round"
                type="password"
                name="newPassword"
                placeholder="Nueva contraseña"
                value={privacySettings.newPassword}
                onChange={handlePrivacyChange}
              />
            </div>
            <button className="w3-button w3-theme-d2 w3-round" onClick={handleSavePrivacy}>
              <i className="fa fa-lock"></i> Actualizar privacidad
            </button>
          </div>
        )}

        {/* Tab: Notificaciones */}
        {activeTab === 'notificaciones' && (
          <div className="w3-container tab w3-padding-24">
            <h4>Preferencias de notificaciones</h4>
            <div className="w3-section">
              <input
                className="w3-check"
                type="checkbox"
                name="emailNotifications"
                checked={notificationSettings.emailNotifications}
                onChange={handleNotificationsChange}
              />
              <label>Recibir notificaciones por correo</label>
            </div>
            <div className="w3-section">
              <input
                className="w3-check"
                type="checkbox"
                name="newMessagesNotifications"
                checked={notificationSettings.newMessagesNotifications}
                onChange={handleNotificationsChange}
              />
              <label>Notificaciones de nuevos mensajes</label>
            </div>
            <div className="w3-section">
              <input
                className="w3-check"
                type="checkbox"
                name="birthdayNotifications"
                checked={notificationSettings.birthdayNotifications}
                onChange={handleNotificationsChange}
              />
              <label>Notificaciones de cumpleaños</label>
            </div>
            <div className="w3-section">
              <input
                className="w3-check"
                type="checkbox"
                name="groupNotifications"
                checked={notificationSettings.groupNotifications}
                onChange={handleNotificationsChange}
              />
              <label>Notificaciones de grupos</label>
            </div>
            <button className="w3-button w3-theme-d2 w3-round" onClick={handleSaveNotifications}>
              <i className="fa fa-bell"></i> Guardar preferencias
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
