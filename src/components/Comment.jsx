function Comment({ comment, onLike }) {
  const { id, name, text, likes, liked } = comment;

  return (
    <li className="comment">
      <div className="avatar">{name.charAt(0).toUpperCase()}</div>
      <div className="bubble">
        <strong>{name}</strong>
        <p>{text}</p>
        <button className={liked ? "like-btn liked" : "like-btn"} onClick={() => onLike(id)}>
          ♥ {likes}
        </button>
      </div>
    </li>
  );
}

export default Comment;
