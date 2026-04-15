export default function GroupCard({ avatar, name, members, newPosts, actionLabel, onAction }) {
  return (
    <li className="w3-padding-16">
      <img src={avatar} className="w3-left w3-circle w3-margin-right" style={{ width: '50px' }} alt="Avatar" />
      <span className="w3-large">{name}</span>
      <br />
      <span className="w3-opacity">{members} miembros · {newPosts} publicaciones nuevas</span>
      <button className="w3-button w3-small w3-theme-d2 w3-right w3-round" onClick={onAction}>
        {actionLabel}
      </button>
    </li>
  );
}