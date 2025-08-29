import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import Donors from "./Pages/Donors";
import Receivers from "./Pages/Receivers";
import AddDonar from "./Pages/AddDonar";
import AddReceiver from "./Pages/AddReceiver";
import Alerts from "./Pages/Alerts";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact"; // Contact page
import Terms from "./Pages/Terms";     // Terms & Conditions page
import Privacy from "./Pages/Privacy"; // Privacy Policy page

import "./App.css";

function App() {
  const [donors, setDonors] = useState([]);
  const [receivers, setReceivers] = useState([]);

  // Add a new donor
  const addDonor = (donor) => {
    setDonors([...donors, donor]);
  };

  // Add a new receiver
  const addReceiver = (receiver) => {
    setReceivers([...receivers, receiver]);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/donors" element={<Donors donors={donors} />} />
            <Route path="/receivers" element={<Receivers receivers={receivers} />} />
            <Route path="/add-donor" element={<AddDonar onAdd={addDonor} />} />
            <Route path="/add-receiver" element={<AddReceiver onAdd={addReceiver} />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} /> {/* ✅ Privacy route */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
