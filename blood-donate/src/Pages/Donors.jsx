import React from "react";
import { Link } from "react-router-dom";

function Donors({ donors }) {
  return (
    <div className="list-container">
      <h2>Donors List</h2>
      {donors.length === 0 ? (
        <p>No donors added yet.</p>
      ) : (
        <ul>
          {donors.map((donor, index) => (
            <li key={index}>
              <strong>{donor.name}</strong> - {donor.bloodGroup} <br />
              Location: {donor.location} <br />
              Contact: {donor.contact}
            </li>
          ))}
        </ul>
      )}
      <Link to="/add-donor">➕ Add New Donor</Link>
    </div>
  );
}

export default Donors;
