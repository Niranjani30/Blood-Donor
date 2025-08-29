import React from "react";

function ReceiverCard({ name, bloodGroup, hospital, contact }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Needs: {bloodGroup}</p>
      <p>Hospital: {hospital}</p>
      <button onClick={() => alert(`Contact: ${contact}`)}>Contact</button>
    </div>
  );
}

export default ReceiverCard;
