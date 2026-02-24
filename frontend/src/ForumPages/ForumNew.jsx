import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDiscussion } from "../utils/api";

const TAGS = [
  "Anxiety", "Depression", "Isolation", "Burnout", 
  "Low Self-Worth", "Mood Swings", "Healthy Coping", "Mindfulness"
];

const ForumNew = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", tag: "" });
  const [isPreview, setIsPreview] = useState(false);
  const [discussion, setDiscussion] = useState(null);
  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const newDiscussion = await createDiscussion(form, token);
      setDiscussion(newDiscussion);
      setIsPreview(true);
    } catch (err) {
      console.error("Failed to create discussion:", err);
      alert("Please log in first or check your input.");
    }
  };

  const handleSaveChanges = async () => {
    try {
      const token = localStorage.getItem("token");
      const updated = await createDiscussion(form, token); // Placeholder — needs PATCH endpoint in future
      setDiscussion(updated);
      setEditing(false);
    } catch (err) {
      console.error("Failed to save changes:", err);
    }
  };

  if (isPreview && discussion && !editing) {
    return (
      <div className="container my-5">
        <h2 className="mb-4">{discussion.title}</h2>
        <span className="badge bg-secondary mb-2">{discussion.tag}</span>
        <p className="mb-4">{discussion.content}</p>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn btn-outline-secondary" onClick={() => navigate("/forum")}>Back to Forum</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">{editing ? "Edit Your Discussion" : "Start a New Discussion"}</h2>
      <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            name="title"
            type="text"
            className="form-control"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea
            name="content"
            rows="6"
            className="form-control"
            value={form.content}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Select Tag</label>
          <select
            name="tag"
            className="form-select"
            value={form.tag}
            onChange={handleChange}
            required
          >
            <option value="">Choose a tag...</option>
            {TAGS.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          {editing ? "Save Changes" : "Submit Discussion"}
        </button>
      </form>
    </div>
  );
};

export default ForumNew;
