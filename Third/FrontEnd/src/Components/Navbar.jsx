import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Import hamburger icons
import './control.css'
import { NavLink } from "react-router-dom";
import Home from "../Sections/HowItWork/Work";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // State for menu toggle

  return (
    <nav className="sticky w-full top-0 z-50 flex justify-between items-center p-4 bg-[#fff] text-black text-[17px] font-normal h-[14vh] ">
      {/* Left Section - Hamburger Menu & Logo */}
      <div className="flex items-center">
        {/* Hamburger Icon (visible on mobile) */}
        <button 
          className="md:hidden p-2 focus:outline-none" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <div className="flex items-center ml-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            width="30px"
            viewBox="0 0 63.287 63.287"
            className="mr-2"
          >
            <path
              style={{ fill: "#000" }}
              d="M60.993,20.124c0-4.404-3.583-7.987-7.987-7.987s-7.987,3.583-7.987,7.987c0,4.065,3.054,7.423,6.987,7.918v20.74
            c0,6.896-5.61,12.505-12.506,12.505h-8.43c-6.896,0-12.506-5.61-12.506-12.505V36.945h3.572c4.458,0,7.064-4.508,7.739-7.587
            c0.104-0.625,2.575-15.366,2.941-20.494c0.139-1.929-0.544-3.806-1.92-5.284c-1.503-1.614-3.628-2.54-5.83-2.54h-1.422
            C23.599,0.463,23.126,0,22.537,0H20.52c-0.619,0-1.125,0.506-1.125,1.125v1.829c0,0.619,0.506,1.125,1.125,1.125h2.016
            c0.589,0,1.062-0.462,1.108-1.04h1.422c1.648,0,3.24,0.694,4.366,1.903c0.994,1.067,1.487,2.409,1.39,3.778
            c-0.36,5.033-2.895,20.153-2.91,20.256c-0.507,2.307-2.522,5.967-5.776,5.967h-9.145c-3.254,0-5.27-3.66-5.767-5.918
            C7.2,28.874,4.666,13.755,4.305,8.721c-0.098-1.369,0.396-2.71,1.39-3.778C6.821,3.734,8.413,3.04,10.061,3.04h1.402
            c0.046,0.577,0.519,1.04,1.108,1.04h2.016c0.619,0,1.125-0.506,1.125-1.125V1.125C15.714,0.506,15.207,0,14.588,0h-2.016
            c-0.589,0-1.062,0.463-1.108,1.04h-1.402c-2.202,0-4.326,0.926-5.83,2.541c-1.376,1.478-2.058,3.354-1.92,5.283
            c0.366,5.127,2.837,19.869,2.951,20.542c0.665,3.03,3.271,7.539,7.729,7.539h3.572v11.836c0,7.999,6.507,14.505,14.506,14.505h8.43
            c7.999,0,14.506-6.507,14.506-14.505v-20.74C57.939,27.547,60.993,24.189,60.993,20.124z"
            />
          </svg>
          <h1 className="text-lg font-bold">DocOnDoor</h1>
        </div>
      </div>

    
      <ul className={`md:flex space-x-6 hidden`}>
        <li className="hover:underline cursor-pointer"><NavLink to="/"  className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>Home</NavLink></li>
        <li className="hover:underline cursor-pointer"><NavLink to="/Work"  className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>How It Works</NavLink></li>
        <li className="hover:underline cursor-pointer"><NavLink to="/services"  className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>Services</NavLink></li>
        <li className="hover:underline cursor-pointer">Book Appointment</li>
        <li className="hover:underline cursor-pointer">Doctors</li>
        <li className="hover:underline cursor-pointer">Testimonials</li>
        <li className="hover:underline cursor-pointer">Contact Us</li>
      </ul>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-16   left-0 w-full bg-white shadow-md flex flex-col items-start p-4 space-y-2 md:hidden">
          <li className="hover:underline cursor-pointer w-full text-left"><NavLink to="/" onClick={() => setIsOpen(false)} className="hover:underline block">Home</NavLink></li>
          <li className="hover:underline cursor-pointer w-full text-left"><NavLink to="/work" onClick={() => setIsOpen(false)}  className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>How It Works</NavLink></li>
          <li className="hover:underline cursor-pointer w-full text-left"><NavLink to="/Services1"  className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>Services</NavLink></li>
          <li className="hover:underline cursor-pointer w-full text-left">Book Appointment</li>
          <li className="hover:underline cursor-pointer w-full text-left">Doctors</li>
          <li className="hover:underline cursor-pointer w-full text-left">Testimonials</li>
          <li className="hover:underline cursor-pointer w-full text-left">Contact Us</li>
        </ul>
      )}

  
      <div className="control-nav-buttons">

        <button className="bg-white text-blue-500 px-4 py-0 rounded-lg mr-2  ">
          Login
        </button>
        <button className="bg-blue-700 px-4 py-0 rounded-lg text-white">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;