import { Link } from 'react-router-dom';
import "./HomeResource.css";
import "../styles/global.css";

function HomeResource() {
  return (
    <section className="resource-section py-5">
      <div className="container text-center">
        {/* Section Heading */}
        <h2 className="resource-heading mb-3">Explore Helpful Resources</h2>
        <p className="resource-description mb-5">
          Dive into articles, guides, and tools that support your mental well-being and emotional growth.
        </p>

        {/* Resource Cards */}
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="resource-card">
              <img
                src="https://i.pinimg.com/736x/64/54/86/6454865e13281b6f0c4aaf2567fbf95a.jpg"
                alt="Resource 1"
                className="resource-image"
              />
              <div className="resource-content">
                <p className="resource-text">Learn how to center your thoughts and reduce stress.</p>
                <h5 className="resource-title">Mindfulness Basics</h5>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="resource-card">
              <img
                src="https://i.pinimg.com/736x/57/d2/3f/57d23f6586317793bfe01f7b8f8e6b47.jpg"
                alt="Resource 2"
                className="resource-image"
              />
              <div className="resource-content">
                <p className="resource-text">Discover techniques to manage emotional challenges.</p>
                <h5 className="resource-title">Healthy Coping</h5>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="resource-card">
              <img
                src="https://i.pinimg.com/736x/72/61/e8/7261e837a456d2ea439f68fe24267cde.jpg"
                alt="Resource 3"
                className="resource-image"
              />
              <div className="resource-content">
                <p className="resource-text">Read real experiences from people like you.</p>
                <h5 className="resource-title">Community Stories</h5>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-4">
          <Link to="/resource" className="btn fancy-hover-btn rounded-pill px-4 py-2">
            Browse All Resources
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeResource;
