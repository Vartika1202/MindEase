import { useParams } from "react-router-dom";
import "./ResourceList.css";

const resourceData = {
  articles: [
    { title: "How to Manage Anxiety", desc: "Tips from experts", img: "https://via.placeholder.com/300x200" },
    { title: "Mindfulness Guide", desc: "Easy steps to practice", img: "https://via.placeholder.com/300x200" },
  ],
  videos: [
    { title: "Guided Meditation", desc: "5-minute daily reset", img: "https://via.placeholder.com/300x200" },
    { title: "Talk on Mental Health", desc: "TEDx speaker insights", img: "https://via.placeholder.com/300x200" },
  ],
  // Add more for exercises, infographics, etc.
};

function ResourceList() {
  const { type } = useParams();
  const resources = resourceData[type] || [];

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-capitalize">{type} Resources</h2>
      <div className="row">
        {resources.map((item, idx) => (
          <div className="col-md-4 mb-4" key={idx}>
            <div className="resource-card h-100">
              <img src={item.img} className="resource-image" alt={item.title} />
              <div className="resource-content">
                <p className="resource-text">{item.desc}</p>
                <h5 className="resource-title">{item.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResourceList;
