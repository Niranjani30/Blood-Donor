import React from "react";
import ReceiverCard from "../components/Receivercard";

function Receivers() {
  const receivers = [
    { name: "Karthik", bloodGroup: "O+", hospital: "Apollo Chennai", contact: "9876501234" },
    { name: "Divya", bloodGroup: "AB-", hospital: "KMCH Coimbatore", contact: "9876505678" },
  ];

  return (
    <div>
      <h2>Blood Requests</h2>
      {receivers.map((r, i) => (
        <ReceiverCard key={i} {...r} />
      ))}
    </div>
  );
}

export default Receivers;
