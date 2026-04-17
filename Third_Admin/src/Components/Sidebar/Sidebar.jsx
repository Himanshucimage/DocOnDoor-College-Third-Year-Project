import React from 'react';
import { NavLink, useLocation } from "react-router-dom";


const Sidebar = () => {
  return (
    <div className="bg-blue-600 w-[19%] h-screen p-5 flex flex-col justify-between text-white">
      
      {/* Header */}
      <div className="border-2 border-white p-4 rounded-md">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <p className="text-xl">of DocOnDoor</p>
      </div>

      {/* Navigation Items */}
      <div className="flex flex-col gap-2 mt-6">
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRziK54LzskUtCzkwAeZkKztdj78MzHZbZENQ&s" alt="Dashboard Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
         <NavLink to="/dashbord" className="text-lg" style={({ isActive }) => (isActive ? { color: 'red', fontWeight: 'bold' } : {})}  >Dashboard</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://icons.veryicon.com/png/o/miscellaneous/two-color-icon-library/user-286.png" alt="Users Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
         <NavLink to="/user" className="text-lg" style={({ isActive }) => (isActive ? { color: 'red', fontWeight: 'bold' } : {})}  >User</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcXy270WP0Nm5sQXSIxwQHS_2N_YiHxzLPnw&s" alt="Appointments Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
          
          <NavLink to='/Apointment' className="text-lg" style={({isActive }) => (isActive ? { color: 'red', fontWeight: 'bold' } : {})}  >Appointments</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPF1YXTLbNiY8oDizJKPQKLcKVxjSXyHG4DQ&s" alt="Doctors Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
           <NavLink to="/Doctor" className="text-lg " style={({isActive})=>(isActive?{color:'red', fontWeight:'bold'}:{})}>Doctor</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://cdn-icons-png.freepik.com/512/9215/9215046.png" alt="Reports Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
           <NavLink to="/addDoctor" className="text-lg " style={({isActive})=>(isActive?{color:'red', fontWeight:'bold'}:{})}>Add Doctor</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://cdn-icons-png.freepik.com/512/9215/9215046.png" alt="Reports Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
           <NavLink to="/verify" className="text-lg " style={({isActive})=>(isActive?{color:'red', fontWeight:'bold'}:{})}>verify Doctor</NavLink>
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md">
          <section>
            <img src="https://cdn-icons-png.freepik.com/512/9215/9215046.png" alt="Reports Icon" className="w-6 h-6 bg-white rounded-full" />
          </section>
           <NavLink to="/deleteDoctor" className="text-lg " style={({isActive})=>(isActive?{color:'red', fontWeight:'bold'}:{})}>delete Doctor</NavLink>
        </div>
       
       
      </div>

      {/* Logout */}
      <div className={`flex items-center gap-3 cursor-pointer hover:bg-blue-700 p-2 rounded-md `}>
        <section>
          <img src="https://cdn-icons-png.flaticon.com/512/4033/4033019.png" alt="Logout Icon" className="w-6 h-6 bg-white rounded-full" />
        </section>
           <NavLink to="/logout" className="text-lg " style={({isActive})=>(isActive?{background:"blue", fontWeight:'bold'}:{})}>Logout</NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
