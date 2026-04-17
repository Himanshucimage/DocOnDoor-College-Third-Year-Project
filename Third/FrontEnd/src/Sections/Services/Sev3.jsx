import React from "react";
import { FaUserMd, FaStethoscope, FaHeartbeat } from "react-icons/fa";
import "./Sev3.css"

// Custom Card Component
const Card = ({ icon, title, description }) => {
  return (
    <div className="shadow-lg rounded-2xl p-6 bg-white text-center transition-transform transform hover:scale-105 hover:shadow-2xl ">
      <div className="text-6xl mx-auto mb-4">{icon}</div>
      <h2 className="text-2xl font-semibold text-gray-700">{title}</h2>
      <p className="text-gray-600 mt-2">{description}</p>
    </div>
  );
};

const sev3 = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 md:px-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="sev3h1">Meet Our Doctors</h1>
        <p className="sev3hp">
          At <strong>DocOnDoor</strong>, we bring experienced and compassionate doctors right to your doorstep.
          Our team is dedicated to providing quality healthcare with trust and excellence.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <Card icon={<FaUserMd className="text-blue-500" />} title="Expertise" description="Highly qualified doctors with years of experience." />
        <Card icon={<FaStethoscope className="text-green-500" />} title="Compassion" description="Ensuring a comfortable and caring experience." />
        <Card icon={<FaHeartbeat className="text-red-500" />} title="Trust" description="Providing reliable and trusted medical care." />
      </div>
    </div>
  );
};

export default sev3;
