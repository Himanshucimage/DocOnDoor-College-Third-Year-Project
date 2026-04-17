import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const AppointmentsFilterBar = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [status, setStatus] = useState("All Statuses");
  const [doctor, setDoctor] = useState("All Doctors");
  const [area, setArea] = useState("All Areas");

  return (
    <div className="flex w-[95%]  gap-4 bg-white p-4 shadow rounded-lg items-center justify-center">
      {/* Date Range Picker */}
      <div className="flex items-center gap-2">
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          dateFormat="dd/MM/yyyy"
          className="border border-gray-300 rounded px-3 py-2"
        />
        <span className="font-medium">to</span>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          dateFormat="dd/MM/yyyy"
          className="border border-gray-300 rounded px-3 py-2"
        />
      </div>

      {/* Status Filter */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border border-gray-300 rounded px-4 py-2"
      >
        <option>All Statuses</option>
        <option>Pending</option>
        <option>Confirmed</option>
        <option>Cancelled</option>
        <option>Completed</option>
      </select>

      {/* Doctor Filter */}
      <select
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
        className="border border-gray-300 rounded px-4 py-2"
      >
        <option>All Doctors</option>
        <option>Dr. Mehta</option>
        <option>Dr. Kapoor</option>
        <option>Dr. Jain</option>
      </select>

      {/* Area Filter */}
      <select
        value={area}
        onChange={(e) => setArea(e.target.value)}
        className="border border-gray-300 rounded px-4 py-2"
      >
        <option>All Areas</option>
        <option>Delhi</option>
        <option>Mumbai</option>
        <option>Bangalore</option>
      </select>
       <div className="flex items-center border text-black hover:text-white border-gray-300 rounded-xl px-4 py-2 bg-white hover:bg-green-500 transition-colors duration-300 ease-in-out">
      <button>
        Search
       
      </button>
      </div>
    </div>
  );
};

export default AppointmentsFilterBar;
