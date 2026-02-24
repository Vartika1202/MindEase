import { useState } from "react";
import "./HomeFeature.css";

const features = [
  {
    id: 1,
    icon: "https://img.icons8.com/stickers/100/chatbot.png",
    title: "AI Chat Support",
    description: "Instant, 24/7 mental wellness guidance powered by AI.",
    rightImage: "https://i.pinimg.com/736x/e7/1a/dc/e71adc00e7a4a970af9b418b596f86d4.jpg",
  },
  {
    id: 2,
    icon: "https://img.icons8.com/stickers/100/people-working-together.png",
    title: "Peer Forum",
    description: "A safe, anonymous space to share and connect.",
    rightImage: "https://i.pinimg.com/736x/66/f2/30/66f230150cefcce5596e315efadf111f.jpg",
  },
  {
    id: 3,
    icon: "https://img.icons8.com/stickers/100/web-design.png",
    title: "Curated Resources",
    description: "Explore self-help articles, tools, and guided exercises.",
    rightImage: "https://i.pinimg.com/736x/19/fc/f2/19fcf2355c4d094e8b2e761a08e69b7f.jpg",
  },
  {
    id: 4,
    icon: "https://img.icons8.com/stickers/100/user-shield.png",
    title: "Private by Design",
    description: "Your activity stays encrypted and strictly confidential.",
    rightImage: "https://i.pinimg.com/736x/c5/e4/e5/c5e4e59a9adba4b70748befac09064d2.jpg",
  },
];

function HomeFeature() {
  const [hovered, setHovered] = useState(features[0].id);

  const handleMouseEnter = (id) => {
    setHovered(id);
  };

  const activeFeature = features.find((f) => f.id === hovered);

  return (
    <section className="feature-section container my-5">
      <div className="row">
        {/* Left side: heading + feature blocks */}
        <div className="col-md-6 d-flex flex-column">
          <h2 className="mb-4">Our Features</h2>
          {features.map(({ id, icon, title, description }) => (
            <div
              key={id}
              className={`feature-block d-flex align-items-center mb-3 p-3 rounded ${
                hovered === id ? "feature-block-hover" : ""
              }`}
              onMouseEnter={() => handleMouseEnter(id)}
            >
              <div className="feature-icon col-1">
                <img src={icon} alt={`${title} icon`} />
              </div>
              <div className="feature-text col-11 ps-3">
                <h5>{title}</h5>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right side: big image changes based on hovered block */}
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <img
            src={activeFeature.rightImage}
            alt={activeFeature.title}
            className="feature-right-image img-fluid rounded"
          />
        </div>
      </div>
    </section>
  );
}

export default HomeFeature;
