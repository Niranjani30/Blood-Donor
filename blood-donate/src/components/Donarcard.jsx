import React from "react";

function DonarCard({ name, bloodGroup, location, contact }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Blood Group: {bloodGroup}</p>
      <p>Location: {location}</p>
      <button onClick={() => alert(`Contact: ${contact}`)}>Contact</button>
    </div>
  );
}

export default DonarCard;
