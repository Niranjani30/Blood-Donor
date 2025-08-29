import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="home-title">Welcome to Blood Donor App</h1>
        <p className="home-subtitle">
          Be a hero – donate blood and save lives ❤️
        </p>
        <button className="donate-btn">Donate Now</button>
      </div>
    </div>
  );
}

export default Home;
