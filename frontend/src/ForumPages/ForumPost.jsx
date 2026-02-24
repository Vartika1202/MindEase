import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { deleteDiscussion, updateComment } from "../utils/api";
import "./ForumPost.css";

function ForumPost() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");

  const fetchDiscussion = async () => {
    try {
      const res = await fetch(
        `http://localhost:8000/forum/discussions/${id}`
      );

      if (!res.ok) {
        setPost(null);
        return;
      }

      const data = await res.json();
      setPost(data);
    } catch (err) {
      console.error("Discussion fetch error:", err);
      setPost(null);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await fetch(
        `http://localhost:8000/forum/comments/${id}`
      );

      if (!res.ok) {
        setComments([]);
        return;
      }

      const data = await res.json();
      setComments(data);
    } catch (err) {
      console.error("Comments fetch error:", err);
      setComments([]);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchDiscussion();
      await fetchComments();
      setLoading(false);
    };

    loadData();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this discussion?")) return;

    try {
      await deleteDiscussion(post.id);
      navigate("/forum");
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const startEditing = (comment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditContent("");
  };

  const saveEdit = async (commentId) => {
    try {
      await updateComment(commentId, editContent);
      await fetchComments();
      cancelEditing();
    } catch (err) {
      console.error("Edit failed", err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Discussion not found.</p>;

  return (
    <div className="forum-post container my-5 p-4 bg-white rounded shadow-sm">
      <button
        className="btn btn-outline-primary mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h2>{post.title}</h2>

      <p className="text-muted">
        by {post.user?.username || `User #${post.user_id}`}
      </p>

      {user?.id === post.user_id && (
        <div className="mb-3">
          <Link
            to={`/forum/edit/${post.id}`}
            className="btn btn-outline-secondary me-2"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="btn btn-outline-danger"
          >
            Delete
          </button>
        </div>
      )}

      <div className="mt-4">
        {typeof post.content === "string"
          ? post.content.split("\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))
          : <p>No content available.</p>}
      </div>

      <hr />

      <h5>Comments</h5>

      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} className="border p-2 mb-2 rounded">
            <strong>
              {comment.user?.username || `User #${comment.user_id}`}
            </strong>

            {editingId === comment.id ? (
              <>
                <textarea
                  className="form-control mt-2"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <button
                  onClick={() => saveEdit(comment.id)}
                  className="btn btn-success btn-sm mt-2"
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  className="btn btn-secondary btn-sm mt-2 ms-2"
                >
                  Cancel
                </button>
              </>
            ) : (
              <p className="mt-2">{comment.content}</p>
            )}

            {user?.id === comment.user_id &&
              editingId !== comment.id && (
                <button
                  onClick={() => startEditing(comment)}
                  className="btn btn-outline-primary btn-sm mt-2"
                >
                  Edit
                </button>
              )}
          </div>
        ))
      )}
    </div>
  );
}

export default ForumPost;