import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ResourcePage.css";

const blocks = [
  {
    id: 1,
    color: "#E8FFEF",
    title: "Articles",
    img: "https://i.pinimg.com/736x/3d/99/4c/3d994c080bb1e3c9855fbb74768ff675.jpg",
  },
  {
    id: 2,
    color: "#8BADD0",
    title: "Videos",
    img: "https://i.pinimg.com/736x/c5/9f/56/c59f56499f988f16dcd71df4c3b9982e.jpg",
  },
  {
    id: 3,
    color: "#E2A6CC",
    title: "Exercises",
    img: "https://i.pinimg.com/736x/43/8b/6c/438b6c59e28d6d7d146125058fb6a5df.jpg",
  },
  {
    id: 4,
    color: "#FEF1BC",
    title: "Infographics",
    img: "https://i.pinimg.com/736x/53/10/97/5310971c7f2d3370c539cab31ad54eaf.jpg",
  },
];

function ResourcePage() {
  const [hoverColor, setHoverColor] = useState(null);

  return (
    <div className="resource-page">
      <div className="container py-5">
        <h1 className="mb-3 text-center resource-heading">Explore Mental Wellness Resources</h1>
        <p className="text-center mb-5 resource-description">
          Dive into our curated content to boost your mental clarity, resilience, and happiness.
        </p>

        {/* Resource Blocks */}
        <div
          className="block-row mb-5 py-4 rounded"
          style={{ backgroundColor: hoverColor || "#f9f9fc" }}
        >
          <div className="row justify-content-center">
            {blocks.map((block) => (
              <div
                key={block.id}
                className="col-md-3 px-3 block-container"
                onMouseEnter={() => setHoverColor(block.color)}
                onMouseLeave={() => setHoverColor(null)}
              >
                <div className="resource-block" style={{ backgroundColor: block.color }}>
                  <img src={block.img} alt={block.title} className="block-image" />
                  <div className="block-footer">
                    <h5 className="mb-2">{block.title}</h5>
                    <button className="btn btn-outline-dark btn-sm" onClick={() => window.location.href = `/resources/${block.title.toLowerCase()}`}>View All</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourcePage;
