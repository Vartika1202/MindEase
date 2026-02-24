import './HomeWhy.css';

function HomeWhy() {
const TheWhy = [
  {
    title: "Smart Support",
    description: "Instant help from our AI chat assistant.",
    icon: "https://i.pinimg.com/736x/96/1c/f9/961cf95d80f7bc72b820861b8bbb16ae.jpg",
  },
  {
    title: "Community Space",
    description: "Share and connect in our safe forum.",
    icon: "https://i.pinimg.com/736x/cd/35/0b/cd350b1a8712e3f38193d4464e3844e7.jpg",
  },
  {
    title: "Guided Resources",
    description: "Explore articles, exercises, and tools.",
    icon: "https://i.pinimg.com/736x/4f/f5/5f/4ff55f4b751c7c517e83c22d04aedf24.jpg",
  },
  {
    title: "Total Privacy",
    description: "Encrypted and fully confidential experience.",
    icon: "https://i.pinimg.com/736x/f9/76/70/f97670a1efbe1f60f58fc3d7e0584028.jpg",
  },
];


  return (
  <section className="why-section container text-center my-2 p-5 rounded shadow">
    <h2 className="section-heading">Why Choose Us?</h2>
    <p className="section-description">
      Empowering your mental wellness with the right tools, support, and privacy.
    </p>
    <div className="row features">
      {TheWhy.map((feature, i) => (
        <div key={i} className="col-6 col-md-3 mb-4 feature-item">
          <img src={feature.icon} alt={feature.title} className="feature-icon mb-2" />
          <div className="feature-title fw-bold">{feature.title}</div>
          <div className="feature-description text-muted small">{feature.description}</div>
        </div>
      ))}
    </div>
  </section>
);
}


export default HomeWhy;
