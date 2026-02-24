import '../styles/Footer.css'; 

function Footer() {
  return (
    <footer className="footer-section text-center text-white pt-5">
      <div className="therapy-card container py-4 px-3 px-md-5 rounded shadow-lg">
        <div className="row align-items-center">
          <div className="col-md-6 mb-3 mb-md-0 text-center text-md-start">
            <img
              src="https://i.pinimg.com/736x/71/95/c6/7195c6422a3a3638bb2739c2ff49ba86.jpg"
              alt="Illustration"
              className="therapy-img"
            />
          </div>
          <div className="col-md-6 text-md-start">
            <h2 className="therapy-title mb-2">Need long-term therapy?</h2>
            <p className="therapy-text mb-3">
              We're here to talk, resolve and help you heal.
            </p>
            <a href="#book" className="btn btn-outline-light">
              → Book an Appointment
            </a>
          </div>
        </div>
      </div>

      <div className="footer-links py-3 mt-5">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-white-50 small">
          <div className="footer-text mb-2 mb-md-0">
            <span className="me-2">Contact Us</span> |
            <span className="mx-2">Terms & Conditions</span> |
            <span className="mx-2">Privacy Policy</span> |
            <span className="mx-2">Cancellation and Refund Policy</span> |
            <span className="ms-2">FAQ</span>
          </div>
          <div className="d-flex align-items-center">
  <span>Follow us on</span>

  <a
    href="https://linkedin.com"
    target="_blank"
    rel="noopener noreferrer"
    className="ms-2"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/174/174857.png" // LinkedIn icon
      alt="LinkedIn"
      width="22"
      height="22"
    />
  </a>

  <a
    href="https://github.com"
    target="_blank"
    rel="noopener noreferrer"
    className="ms-2"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/733/733553.png" // GitHub icon
      alt="GitHub"
      width="22"
      height="22"
    />
  </a>
</div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
