import "./HomeStruggle.css";

function HomeStruggle() {
  const struggles = [
    {
      title: "Anxiety",
      description: "Constant worry, restlessness, and overthinking daily life.",
      icon: "https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-anxiety-psychology-flaticons-flat-flat-icons.png",
    },
    {
      title: "Depression",
      description: "Persistent sadness, low energy, and disinterest in usual activities.",
      icon: "https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-depression-psychology-flaticons-flat-flat-icons.png",
    },
    {
      title: "Isolation",
      description: "Feeling alone or disconnected, even around others.",
      icon: "https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-mental-health-quarantine-flaticons-flat-flat-icons-3.png",
    },
    {
      title: "Burnout",
      description: "Mental and emotional exhaustion from ongoing stress.",
      icon: "https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-burnout-mental-health-flaticons-lineal-color-flat-icons-2.png",
    },
    {
      title: "Low Self-Worth",
      description: "Struggles with confidence, value, or self-image.",
      icon: "https://img.icons8.com/color/48/person-in-a-mirror.png",
    },
    {
      title: "Mood Swings",
      description: "Unpredictable emotional highs and lows impacting daily life.",
      icon: "https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-mood-swings-working-stress-flaticons-flat-flat-icons-2.png",
    },
  ];

  return (
    <section className="struggle-section py-5">
      <div className="container text-center mb-5">
        <h2 className="section-heading">Common Struggles</h2>
        <p className="section-description">Here’s what many users are going through</p>
      </div>

      <div className="container">
        <div className="row">
          {struggles.map((struggle, i) => (
            <div key={i} className="col-12 col-md-6 col-lg-4 mb-4">
              <div className="card struggle-card h-100">
                <div className="card-body d-flex align-items-start">
                  <img
                    src={struggle.icon}
                    alt={struggle.title}
                    className="struggle-icon me-3"
                  />
                  <div>
                    <h5 className="card-title">{struggle.title}</h5>
                    <p className="card-text text-muted">{struggle.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeStruggle;
