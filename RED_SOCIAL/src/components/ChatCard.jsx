
export default function ChatCard({ avatar, name, lastMessage, time, isActive, onClick }) {
  return (
    <li
      className={`w3-padding-16 ${isActive ? 'w3-theme-l4' : ''}`}
      style={{ cursor: 'pointer' }}
      onClick={onClick}
    >
      <img src={avatar} className="w3-left w3-circle w3-margin-right" style={{ width: '50px' }} alt="Avatar" />
      <span className="w3-large">{name}</span>
      <br />
      <span className="w3-opacity">{lastMessage}</span>
      <span className="w3-right w3-small w3-text-theme">{time}</span>
    </li>
  );
}
