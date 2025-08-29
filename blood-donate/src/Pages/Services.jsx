import React from "react";
import "./Services.css";

function Services() {
  return (
    <div className="services-container">
      <h1 className="services-title">Our Services</h1>
      <p className="services-intro">
        We are committed to saving lives by connecting donors and receivers. 
        Here are the services we provide for the community.
      </p>

      <div className="services-grid">
        <div className="service-card">
          <h2>🩸 Blood Donation Camps</h2>
          <p>We organize regular blood donation camps in different cities to make blood easily available.</p>
        </div>

        <div className="service-card">
          <h2>👥 Donor & Receiver Matching</h2>
          <p>Our system instantly matches donors and receivers based on blood group and location.</p>
        </div>

        <div className="service-card">
          <h2>📢 Emergency Alerts</h2>
          <p>Receivers can send alerts during emergencies to quickly find available donors nearby.</p>
        </div>

        <div className="service-card">
          <h2>🏥 Hospital Support</h2>
          <p>We collaborate with hospitals to maintain a constant supply of blood for patients in need.</p>
        </div>

        <div className="service-card">
          <h2>📱 24/7 Online Support</h2>
          <p>Our platform and support team are available 24/7 for any urgent queries or assistance.</p>
        </div>

        <div className="service-card">
          <h2>🎓 Awareness Programs</h2>
          <p>We conduct awareness sessions in schools and colleges to promote voluntary blood donation.</p>
        </div>

        {/* ✅ New Service 1 */}
        <div className="service-card">
          <h2>🚑 Free Health Check-ups</h2>
          <p>We provide free health check-ups for donors during blood donation camps to ensure their well-being.</p>
        </div>

        {/* ✅ New Service 2 */}
        <div className="service-card">
          <h2>🌍 Online Donor Directory</h2>
          <p>A digital directory that helps receivers quickly find donors available in their locality.</p>
        </div>
      </div>
    </div>
  );
}

export default Services;
