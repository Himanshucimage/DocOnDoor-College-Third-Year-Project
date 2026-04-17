import React from "react";
import "./LandingPage.css";
import img from '../../Images/doctor-home-visit.jpg'
import { NavLink } from "react-router-dom";
const LandingPage = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1 className="hero-title">Healthcare at Your Doorstep</h1>
        <p className="hero-subtitle">Book home check-ups with ease and get quality medical attention at your convenience.</p>
       <div className="buttons "><NavLink className="cta-button" to='/booking'>Book a Check-Up</NavLink>
       {/* <NavLink className="cta-button1" to='/emergency'>Emergency</NavLink> */}
       </div> 
      </div>
      <div className="hero-image">
        <img src={img} alt="Doctor visiting patient" />
      </div>
    </div>
  );
};

export default LandingPage;