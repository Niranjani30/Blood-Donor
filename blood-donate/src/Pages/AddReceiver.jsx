import React, { useState } from "react";

function AddReceiver() {
  const [form, setForm] = useState({ name: "", bloodGroup: "", hospital: "", contact: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Receiver Registered: ${form.name} needs ${form.bloodGroup}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Request Blood</h2>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />
      <input name="hospital" placeholder="Hospital" onChange={handleChange} />
      <input name="contact" placeholder="Contact" onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}

export default AddReceiver;
