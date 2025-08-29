import React, { useState } from "react";
import "./AddDonar.css";
import donateBg from "../assets/donar-bg.jpg"; // Make sure image is in src/assets/

function AddDonar({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    location: "",
    contact: "",
    lastDonateDate: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd) onAdd(form);
    setForm({ name: "", bloodGroup: "", location: "", contact: "", lastDonateDate: "", notes: "" });
    alert(`✅ Donor Registered: ${form.name} (${form.bloodGroup})`);
  };

  return (
    <div
      className="donar-page"
      style={{
        backgroundImage: `url(${donateBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        paddingTop: "100px",
      }}
    >
      <div className="donar-content">
        <h2>Become a Life Saver</h2>
        <p>Your blood can save lives. Register now to become a donor and help those in need.</p>
        <form className="donar-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input type="text" name="bloodGroup" placeholder="Blood Group" value={form.bloodGroup} onChange={handleChange} required />
          <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          <input type="text" name="contact" placeholder="Contact Number" value={form.contact} onChange={handleChange} required />
          <input type="date" name="lastDonateDate" value={form.lastDonateDate} onChange={handleChange} />
          <textarea name="notes" placeholder="Any notes or health info" value={form.notes} onChange={handleChange}></textarea>
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default AddDonar;
