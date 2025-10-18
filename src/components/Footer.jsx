export default function Footer() {
  return (
    <footer>
      <div className="container footer-content">
        <div className="footer-info">
          <a href="#home" className="logo">Deep Enterprises<span className="logo-tag">.</span></a>
          <p>Your trusted partner for Online & Stationery Services in Jharkhand.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Key Services</h4>
          <ul>
            <li>PAN Card Support</li>
            <li>AEPS Cash Withdrawal</li>
            <li>Money Transfer</li>
            <li>Printing & Photocopy</li>
            <li>Bill Payments</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2024 Deep Enterprises. All Rights Reserved. | Designed with Trust in Jharkhand.</p>
        </div>
      </div>
    </footer>
  );
}