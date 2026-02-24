
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchDiscussionsByTag } from "../utils/api";


const ITEMS_PER_PAGE = 12;

const ForumByTag = () => {
  const { tag } = useParams();
  const navigate = useNavigate();
  const [discussions, setDiscussions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loadDiscussions = async () => {
      try {
        const data = await fetchDiscussionsByTag(tag);
        setDiscussions(data);
        setCurrentPage(1); // reset to page 1 if tag changes
      } catch (err) {
        console.error("Failed to fetch discussions by tag:", err);
      }
    };
    loadDiscussions();
  }, [tag]);

  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = discussions.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(discussions.length / ITEMS_PER_PAGE);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Discussions tagged with <span className="text-primary">"{tag}"</span></h2>

      {paginated.length === 0 ? (
        <p>No discussions yet for this tag.</p>
      ) : (
        <div className="row">
          {paginated.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>
                  <h6 className="card-subtitle text-muted mb-2">by {item.user?.username || "Anonymous"}</h6>
                  <p className="card-text mt-2">
                    {item.content.length > 100 ? item.content.slice(0, 100) + "..." : item.content}
                  </p>
                  <div className="mt-auto d-flex justify-content-between align-items-end">
                    <span className="badge bg-secondary">{item.tag}</span>
                    <Link to={`/forum/post/${item.id}`} className="btn btn-outline-primary btn-sm">View</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="d-flex justify-content-end mt-4 gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            &larr; Previous
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next &rarr;
          </button>
        </div>
      )}
    </div>
  );
};

export default ForumByTag;
