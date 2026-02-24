import { Link } from 'react-router-dom';
import "./HomeForum.css";
import "../styles/global.css";

function HomeForum() {
  return (
    <section className="forum-section py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Side: Text Content */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="forum-heading mb-3">Join the Conversation</h2>
            <p className="forum-description mb-4">
              Our mental health forum is a safe and supportive place where you can ask questions,
              share experiences, and connect with others who understand.
            </p>
            <div className="text-center text-md-start">
              <Link to="/forum" className="btn fancy-hover-btn rounded-pill px-4 py-2">
                Visit Forum
              </Link>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="col-md-6 text-center">
            <img
              src="https://i.pinimg.com/736x/dd/b3/e9/ddb3e9ff5fb9dcb84a38961102dc6316.jpg"
              alt="Forum Illustration"
              className="img-fluid forum-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeForum;
