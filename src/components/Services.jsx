export default function Services() {
  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <h2 className="section-title">Our Complete Range of Services</h2>
        <p className="section-subtitle">At Deep Enterprises – Stationery and Online Services, we offer a complete range of digital, financial, and stationery solutions — all under one roof. Our mission is to make essential government and online services simple, fast, and reliable for everyone.</p>
        
        <div className="service-category-grid">
          
          <div className="service-card">
            <i className="fa-solid fa-globe category-icon"></i>
            <h3>1. Online Services</h3>
            <p>We help you with all major government and online application processes efficiently and securely.</p>
            <ul className="service-list">
              <li><i className="fa-solid fa-check-circle"></i> PAN Card Application & Correction</li>
              <li><i className="fa-solid fa-check-circle"></i> Ration Card Application & Update</li>
              <li><i className="fa-solid fa-check-circle"></i> Voter ID & Aadhaar Services</li>
              <li><i className="fa-solid fa-check-circle"></i> Driving Licence & Passport Support</li>
              <li><i className="fa-solid fa-check-circle"></i> Income, Caste & Residence Certificate Application</li>
            </ul>
          </div>

          <div className="service-card">
            <i className="fa-solid fa-money-check-dollar category-icon"></i>
            <h3>2. AEPS & Banking Services</h3>
            <p>Experience easy and secure financial transactions through our AEPS (Aadhaar Enabled Payment System) and other digital banking options.</p>
            <ul className="service-list">
              <li><i className="fa-solid fa-check-circle"></i> Cash Withdrawal & Deposit via AEPS</li>
              <li><i className="fa-solid fa-check-circle"></i> Money Transfer (Domestic & Bank to Bank)</li>
              <li><i className="fa-solid fa-check-circle"></i> Mini Statement & Balance Enquiry</li>
              <li><i className="fa-solid fa-check-circle"></i> Mobile Recharge & DTH Recharge</li>
              <li><i className="fa-solid fa-check-circle"></i> Electricity, Gas & Water Bill Payments</li>
            </ul>
          </div>

          <div className="service-card">
            <i className="fa-solid fa-pen-ruler category-icon"></i>
            <h3>3. Stationery & Office Supplies</h3>
            <p>We provide a wide collection of stationery items for schools, offices, and personal use, alongside essential document services.</p>
            <ul className="service-list">
              <li><i className="fa-solid fa-check-circle"></i> Notebooks, Registers, Pens, Pencils, and Files</li>
              <li><i className="fa-solid fa-check-circle"></i> Printing & Photocopy Services</li>
              <li><i className="fa-solid fa-check-circle"></i> Lamination & Binding</li>
              <li><i className="fa-solid fa-check-circle"></i> Form Fill-Up & Online Exam Registration</li>
              <li><i className="fa-solid fa-check-circle"></i> Resume & Document Typing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}