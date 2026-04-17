import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

const Emergency = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    symptoms: "",
    urgency: "High",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent form from reloading the page
    try{
      const responce = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/emergency`,
        formData
      )
      alert("responce has been send")
    }
    catch(error){
      alert("error")
     console.log("Error submitting emergency request:", error);

    }

    // Reset form
    setFormData({
      name: "",
      phone: "",
      location: "",
      symptoms: "",
      urgency: "High",
      message: "",
    });

    alert("Emergency request sent successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
      <NavLink to='/home' className='bg-blue-400 rounded-2xl p-3.5 text-white'>Go to Home </NavLink>
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Emergency Request Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm text-gray-700">Full Name</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-sm text-gray-700">Phone Number</label>
          <input
            type="text"
            name="phone"
            id="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Location */}
        <div className="flex flex-col">
          <label htmlFor="location" className="text-sm text-gray-700">Location (Address)</label>
          <input
            type="text"
            name="location"
            id="location"
            placeholder="Enter your address"
            value={formData.location}
            onChange={handleChange}
            required
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Symptoms */}
        <div className="flex flex-col">
          <label htmlFor="symptoms" className="text-sm text-gray-700">Symptoms</label>
          <textarea
            name="symptoms"
            id="symptoms"
            placeholder="Describe the symptoms"
            rows="4"
            value={formData.symptoms}
            onChange={handleChange}
            required
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Urgency Level */}
        <div className="flex flex-col">
          <label htmlFor="urgency" className="text-sm text-gray-700">Urgency Level</label>
          <select
            name="urgency"
            id="urgency"
            value={formData.urgency}
            onChange={handleChange}
            required
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Additional Message */}
        <div className="flex flex-col">
          <label htmlFor="message" className="text-sm text-gray-700">Additional Message</label>
          <textarea
            name="message"
            id="message"
            placeholder="Any additional details?"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit Emergency Request
        </button>
      </form>
    </div>
  );
};

export default Emergency;
