'use client'; // This is a client component
import { useEffect } from 'react';

export default function Header() {
  
  // This hook runs the smooth-scroll script from your original file
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetElement = document.querySelector(this.getAttribute('href'));
          if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
          }
      });
    });
  }, []); // Empty array means this runs once on mount

  return (
    <header>
      <div className="container nav-content">
        <a href="#home" className="logo">Deep Enterprises<span className="logo-tag">.</span></a>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about-us">About Us</a>
          <a href="#why-choose-us">Why Choose Us</a>
        </nav>
        <a href="#contact" className="cta-button btn primary-btn">Contact Us</a>
      </div>
    </header>
  );
}