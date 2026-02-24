import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { fetchDiscussionById, updateDiscussion } from "../utils/api";

const ForumEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tag: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDiscussion = async () => {
      try {
        const data = await fetchDiscussionById(id);
        if (data.user.id !== user.id) {
          alert("Not authorized to edit this post.");
          return navigate("/forum");
        }

        setFormData({
          title: data.title,
          content: data.content,
          tag: data.tag || "",
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        navigate("/forum");
      }
    };
    loadDiscussion();
  }, [id, user.id, navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateDiscussion(id, formData, token);
      navigate(`/forum/post/${id}`);
    } catch (err) {
      alert("Update failed.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container py-5">
      <h3>Edit Discussion</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          className="form-control mb-3"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="content"
          className="form-control mb-3"
          placeholder="Content"
          rows="6"
          value={formData.content}
          onChange={handleChange}
          required
        />
        <select
          name="tag"
          className="form-select mb-3"
          value={formData.tag}
          onChange={handleChange}
        >
          <option value="">Select a tag</option>
          <option value="Anxiety">Anxiety</option>
          <option value="Depression">Depression</option>
          <option value="Burnout">Burnout</option>
          <option value="Isolation">Isolation</option>
          <option value="Low Self-Worth">Low Self-Worth</option>
          <option value="Healthy Coping">Healthy Coping</option>
          <option value="Mood Swings">Mood Swings</option>
          <option value="Mindfulness">Mindfulness</option>
        </select>
        <button className="btn btn-primary" type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default ForumEdit;
