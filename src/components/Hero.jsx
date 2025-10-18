export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Deep Enterprises: Stationery & Trusted Online Services in <span className="highlight">Jharkhand</span>.</h1>
          <p>Welcome to **Deep Enterprises – Stationery and Online Services**, your trusted local hub for all types of digital and document services along with a wide range of stationery items. We combine convenience, accuracy, and trust.</p>
          <div className="hero-ctas">
            <a href="#services" className="btn primary-btn large-btn">View All Services</a>
            <a href="#contact" className="btn secondary-btn large-btn">Find Our Location</a>
          </div>
        </div>
        <div className="hero-image-placeholder">
          <i className="fa-solid fa-house-laptop"></i>
        </div>
      </div>
    </section>
  );
}