import "./HomeChat.css";
import "../styles/global.css";

function HomeChat() {
  return (
    <section className="chat-section container my-5">
      <div className="row align-items-center">
        {/* Left: Image with pop effect */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="https://i.pinimg.com/736x/59/17/58/591758611123f479da1b3c6ab7b29a71.jpg"
            alt="Chat Illustration"
            className="chat-image img-fluid"
          />
        </div>

        {/* Right: Textual Content */}
        <div className="col-md-6">
          <p className="chat-subheading text-primary">Real Conversations</p>
          <h2 className="chat-heading mb-3">Talk with Trusted Listeners</h2>
          <p className="chat-description">
            Share your thoughts, emotions, and struggles in a safe, AI-guided space. Get supportive, judgment-free responses from our intelligent system—anytime, anywhere.
          </p>
              <button className="btn fancy-hover-btn rounded-pill px-4 py-2">
                Start Chat
              </button>
        </div>
      </div>
    </section>
  );
}

export default HomeChat;
