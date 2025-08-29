import React from "react";

function AlertPopup({ message, onClose }) {
  return (
    <div className="alert-popup">
      <p>{message}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}

export default AlertPopup;
