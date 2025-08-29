import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h2>About Our Blood Donor App</h2>
      <p>
        Our Blood Donor App is designed to connect donors and patients in need of
        blood quickly and effectively. Every drop of blood you donate can save
        someone's life. Through this platform, we aim to create an accessible
        network where donors can register and patients can easily find suitable
        matches.
      </p>

      <h3>Our Mission</h3>
      <p>
        To build a strong community of blood donors who are ready to help in
        emergencies and reduce the shortage of blood in hospitals.
      </p>

      <h3>Our Vision</h3>
      <p>
        A future where no life is lost due to unavailability of blood. We strive
        to make blood donation easier, faster, and more reliable by leveraging
        technology and human compassion.
      </p>

      <h3>Why Donate Blood?</h3>
      <ul>
        <li>One donation can save up to 3 lives.</li>
        <li>Helps maintain adequate blood supply in hospitals.</li>
        <li>Improves donor’s own health and reduces risks of certain diseases.</li>
        <li>Acts as a noble way of giving back to society.</li>
      </ul>
    </div>
  );
}

export default About;
