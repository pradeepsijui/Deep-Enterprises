'use client'; // This is a client component
import { useState } from 'react';

export default function Contact() {
  // State to manage the form inputs
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    service: '',
    message: '',
  });

  // State to manage form submission status
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setStatus('Sending...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Message sent successfully!');
        // Clear the form
        setFormData({
          name: '',
          mobile: '',
          email: '',
          service: '',
          message: '',
        });
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('An error occurred. Please try again.');
    }
  };


  return (
    <section id="contact" className="contact-section section-padding bg-light-gray">
      <div className="container contact-grid">
        
        <div className="contact-form-container">
          <h2 className="section-title left-align">Send Us a Message</h2>
          <p>Have an inquiry about a service or need stationery stock? Fill out the form and we'll get back to you quickly.</p>

          {/* We use the 'handleSubmit' function and remove the 'action' and 'method' attributes.
            We also link inputs to our 'formData' state with 'value' and 'onChange'.
          */}
          <form onSubmit={handleSubmit} className="modern-form">
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number *</label>
              <input 
                type="tel" 
                id="mobile" 
                name="mobile" 
                required 
                placeholder="Enter 10-digit mobile number"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email (Optional)</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Inquiry *</label>
              <select 
                id="service" 
                name="service" 
                required
                value={formData.service}
                onChange={handleChange}
              >
                <option value="" disabled>Select a Service Type</option>
                <option value="online-services">Online Services (PAN, Ration, etc.)</option>
                <option value="aeps-banking">AEPS & Banking Services</option>
                <option value="stationery">Stationery & Office Supplies</option>
                <option value="other">Other Support Service</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                required 
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            
            {/* Display the status message */}
            {status && <p style={{ marginBottom: '15px', fontWeight: '600' }}>{status}</p>}

            <button type="submit" className="btn primary-btn large-btn">Send Message</button>
          </form>
        </div>

        <div className="contact-details">
          <h2 className="section-title left-align">Our Location & Details</h2>
          <div className="detail-item">
            <i className="fa-solid fa-map-marker-alt"></i>
            <h4>Office Address</h4>
            <p>Your trusted partner for Online & Stationery Services in **Jharkhand**.</p>
            <p style={{paddingLeft: '40px', fontWeight: '600'}}>[Insert Your Full Shop Address Here]</p>
          </div>
          <div className="detail-item">
            <i className="fa-solid fa-phone"></i>
            <h4>Call Us</h4>
            <p>[Your Phone Number]</p>
          </div>
          <div className="detail-item">
            <i className="fa-solid fa-envelope"></i>
            <h4>Email Us</h4>
            <p>[Your Email Address]</p>
          </div>

          <div className="map-placeholder">
            {/* Note: `allowfullscreen` becomes `allowFullScreen` in React */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.681466119242!2d85.74173783426168!3d22.840014876348775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f59b48a42604ff%3A0x1a2ced79ee3f490c!2sDeep%20Enterprises!5e1!3m2!1sen!2sin!4v1759762539067!5m2!1sen!2sin" 
              width="400" 
              height="300"  
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}