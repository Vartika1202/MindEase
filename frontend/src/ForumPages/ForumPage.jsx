import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { fetchDiscussions } from "../utils/api";
import "./ForumPage.css";


const ForumPage = () => {
  const [discussions, setDiscussions] = useState([]);
  const navigate = useNavigate();


  const tags = [
    "Anxiety",
    "Depression",
    "Isolation",
    "Burnout",
    "Low Self-Worth",
    "Mood Swings",
    "Healthy Coping",
    "Mindfulness"
  ];


  useEffect(() => {
    const loadDiscussions = async () => {
      try {
        const data = await fetchDiscussions();
        setDiscussions(data);
      } catch (err) {
        console.error("Failed to fetch discussions:", err);
      }
    };
    loadDiscussions();
  }, []);


  return (
    <div className="forum-page container py-5">
      <div className="text-center mb-5">
        <h2 className="forum-heading">Community Forum</h2>
        <p className="forum-description">
          Join discussions, share your thoughts, and support others in their mental wellness journey.
        </p>
        <Link to="/forum/new" className="btn fancy-hover-btn rounded-pill mt-3">
          Start New Discussion
        </Link>
      </div>


      <div className="row">
        {discussions.length === 0 ? (
          <div className="col text-center">No discussions yet. Be the first to start one!</div>
        ) : (
          discussions.slice(0, 3).map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card forum-card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>
                  <h6 className="card-subtitle text-muted mb-2">by {item.user?.username || "Anonymous"}</h6>
                  <p className="card-text mt-2">
                    {item.content.length > 100 ? item.content.slice(0, 100) + "..." : item.content}
                  </p>
                  <div className="mt-auto d-flex justify-content-between align-items-end">
                    <span className="badge bg-secondary text-white">{item.tag || "General"}</span>
                    <Link to={`/forum/post/${item.id}`} className="btn custom-outline-btn">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>


      {/* 💬 Tag Navigation Section */}
      <div className="tag-section mt-5">
        <h4 className="mb-3">Browse by Tag</h4>
        <div className="d-flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              to={`/forum/tag/${encodeURIComponent(tag)}`}
              className="badge bg-outline-secondary px-3 py-2 border rounded-pill text-dark text-decoration-none"
              style={{ cursor: 'pointer' }}
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};


export default ForumPage;