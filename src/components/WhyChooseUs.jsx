export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="choose-us-section section-padding">
      <div className="container">
        <h2 className="section-title">Why Choose Deep Enterprises?</h2>
        <div className="reasons-grid">
          <div className="reason-card">
            <i className="fa-solid fa-circle-check"></i>
            <h4>Trusted and Verified Services</h4>
            <p>Our commitment to accuracy ensures your documents and transactions are handled with the highest level of trust.</p>
          </div>
          <div className="reason-card">
            <i className="fa-solid fa-bolt"></i>
            <h4>Fast & Hassle-Free Process</h4>
            <p>We streamline complex processes to save your time, offering quick and efficient support for all services.</p>
          </div>
          <div className="reason-card">
            <i className="fa-solid fa-money-bill-transfer"></i>
            <h4>Transparent Charges</h4>
            <p>We believe in clear and honest pricing with no hidden fees for any of our services.</p>
          </div>
          <div className="reason-card">
            <i className="fa-solid fa-headset"></i>
            <h4>Customer-Friendly Support</h4>
            <p>Get personalized attention and reliable support from our dedicated local team with a smile.</p>
          </div>
        </div>
        <div className="center-text">
          {/* Note: Inline styles in React use double curly braces {} and camelCase properties.
            style="margin-top: 50px; color: var(--color-primary);"
            becomes:
            style={{ marginTop: '50px', color: 'var(--color-primary)' }}
          */}
          <p className="section-subtitle" style={{ marginTop: '50px', color: 'var(--color-primary)' }}>
            Visit Deep Enterprises today to experience easy, affordable, and dependable service for all your stationery and online needs!
          </p>
        </div>
      </div>
    </section>
  );
}