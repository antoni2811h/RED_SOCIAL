
export default function Post({ author, avatar, timestamp, content, image, likes, comments }) {
  return (
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      <img src={avatar} alt="Avatar" className="w3-left w3-circle w3-margin-right" style={{ width: '60px' }} />
      <span className="w3-right w3-opacity">{timestamp}</span>
      <h4>{author}</h4>
      <br />
      <hr className="w3-clear" />
      <p>{content}</p>
      {image && <img src={image} style={{ width: '100%' }} className="w3-margin-bottom" alt="Post content" />}
      <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
        <i className="fa fa-thumbs-up"></i> Me gusta ({likes || 0})
      </button>
      <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
        <i className="fa fa-comment"></i> Comentar ({comments || 0})
      </button>
    </div>
  );
}
