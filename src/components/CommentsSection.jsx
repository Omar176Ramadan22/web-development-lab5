import { useState } from "react";
import Comment from "./Comment.jsx";

const initialComments = [
  { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5, liked: false },
  { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2, liked: false },
  { id: 3, name: "Ali", text: "Can we do a lab on useState next week?", likes: 7, liked: false },
];

function CommentsSection() {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState("");

  function postComment(e) {
    e.preventDefault();
    if (text.trim() === "") {
      return;
    }

    const newComment = { id: Date.now(), name: "You", text: text.trim(), likes: 0, liked: false };
    setComments([...comments, newComment]);
    setText("");
  }

  function toggleLike(id) {
    setComments(
      comments.map((comment) =>
        comment.id === id
          ? {
              ...comment,
              liked: !comment.liked,
              likes: comment.liked ? comment.likes - 1 : comment.likes + 1,
            }
          : comment
      )
    );
  }

  return (
    <section className="card">
      <h2 className="comments-title">Comments ({comments.length})</h2>

      <form className="comment-form" onSubmit={postComment}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="primary-btn">
          Post
        </button>
      </form>

      <ul className="comment-list">
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} onLike={toggleLike} />
        ))}
      </ul>
    </section>
  );
}

export default CommentsSection;
