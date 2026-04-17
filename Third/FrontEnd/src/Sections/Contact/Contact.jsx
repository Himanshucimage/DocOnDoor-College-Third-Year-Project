import React, { useState } from "react";
import "./ContactUs.css";
import BackupNav from "../Nav/BackupNav";
import axios from "axios";
import { toast } from "react-toastify";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/contact`, formData);
      setStatus("Message sent successfully");
      setFormData({ name: "", email: "", message: "" });
      toast.success("Successfully sent your feedback to Admin");
    } catch (error) {
      setStatus("Failed to send the message");
      console.error(error);
    }
  };

  return (
    <>
      <BackupNav />
      <div className="container">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <div className="info-item">
            <img src="https://img.icons8.com/ios-filled/50/000000/phone.png" alt="Phone" />
            <span>+91 74XXXXXX98</span>
          </div>
          <div className="info-item">
            <img src="https://img.icons8.com/ios-filled/50/000000/email.png" alt="Email" />
            <span>himanshu1991patna@gmail.com</span>
          </div>
          <div className="info-item">
            <img src="https://img.icons8.com/ios-filled/50/000000/address.png" alt="Address" />
            <span>123 Health Street, New Delhi, India</span>
          </div>
        </div>

        <div className="contact-form">
          <h2>Get in Touch</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
              value={formData.name}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              onChange={handleChange}
              value={formData.email}
            />
            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              required
              value={formData.message}
              onChange={handleChange}
            />
            <button type="submit">Send Message</button>
            {status && <p>{status}</p>}
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
