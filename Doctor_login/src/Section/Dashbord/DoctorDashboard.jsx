import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const   DoctorDashboard = () => {
  const navigate = useNavigate()
  const { email, name } = useSelector((state) => state.user);

  const [doctor, setDoctor] = useState({
    name,
    email,
    isActive: true,
  });

  const [fetchdata, setfetchdata] = useState([]);
  const [activeTab, setActiveTab] = useState('Pending');

  const handleToggleActive = async () => {
    const newStatus = !doctor.isActive;
    setDoctor(prev => ({ ...prev, isActive: newStatus }));
    
    toast.success(`Doctor is now ${newStatus ? 'Active' : 'Inactive'}`);

    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/makeActive`, {
        email,
        isActive: newStatus
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async() => {
   
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/makeActive`, {
        email,
        isActive: false

      });
      localStorage.removeItem('authToken');
      toast.success('Logged out successfully');
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };


  // filter by tabs
  const filteredAppointments = fetchdata.filter(a => {
    const status = a.iscompleted;
    if (activeTab === "Pending") return !["Accepted", "Completed", "Cancelled"].includes(status);
    if (activeTab === "Accepted") return status === "Accepted";
    if (activeTab === "Completed") return status === "Completed";
    if (activeTab === "Cancelled") return status === "Cancelled";
    return false;
  });


  const fetchData = async () => {
  try {
    const response = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/findAppointment`, { name });
    setfetchdata(response.data.findDoctor || []);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchData();
}, [email]);

const handelAccept = async (_id, status) => {
  try {
    await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/conformAppointment`, {
      message: status,
      _id
    });

    toast.success("Appointment status updated");

    fetchData(); // 👈 refetch data from backend
  } catch (error) {
    console.error(error);
    toast.error("Failed to update appointment");
  }
};


  


  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-8">
      {/* Section 1: Doctor Info */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-2">Welcome Dr. {name}</h2>
        <p className="text-gray-600 mb-4">{email}</p>
        <button
          onClick={handleToggleActive}
          className={`px-4 py-2 rounded-full text-white ${doctor.isActive ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            }`}
        >
          {doctor.isActive ? 'Active' : 'Inactive'}
        </button>
      </div>

      {/* Section 2: Appointments Navbar + Content */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        {/* Mini Navbar */}
        <div className="flex space-x-4 mb-6">
          {['Pending', 'Accepted', 'Completed', 'Cancelled'].map(status => (
            <button
              key={status}
              onClick={() => setActiveTab(status)}
              className={`px-4 py-2 rounded-full font-medium ${activeTab === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Appointment list */}
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {filteredAppointments.length === 0 ? (
            <p className="text-gray-500">No {activeTab.toLowerCase()} appointments.</p>
          ) : (
            filteredAppointments.map(appt => (
              <div key={appt._id} className="border border-gray-200 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">{appt.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {new Date(appt.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {new Date(appt.createdAt).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: 'numeric',
                        hour12: true
                      })}                    </p>
                  </div>
                  {/* <span
                    className={`px-3 py-1 rounded-full text-sm ${appt.iscompleted === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : appt.iscompleted === 'Accepted'
                          ? 'bg-blue-100 text-blue-700'
                          : !appt.iscompleted || appt.iscompleted === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                  >
                    {appt.iscompleted || 'Pending'}
                  </span> */}

                  {(activeTab === 'Pending' || activeTab === 'Accepted') && (
                    <div className="flex space-x-2">
                      {activeTab === 'Pending' && (
                        <button
                          onClick={() => handelAccept(appt._id, "Accepted")
                          }
                          className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                          Accept Appointment
                        </button>
                      )}
                      <button
                        onClick={() => handelAccept(appt._id, "Cancelled")}
                        className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handelAccept(appt._id, "Completed")}
                        className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
                      >
                        Appointment Completed
                      </button>
                    </div>
                  )}

                </div>

                <div className="text-sm text-gray-700 mt-2">
                  <p><span className="font-semibold">Service:</span> {appt.service}</p>
                  <p><span className="font-semibold">City:</span> {appt.city}</p>
                  <p><span className="font-semibold">Landmark:</span> {appt.landmark}</p>
                  <p><span className="font-semibold">Address:</span> {appt.address}</p>
                  <p><span className="font-semibold">Pincode:</span> {appt.pincode}</p>
                  <p><span className="font-semibold">PhoneNo:</span> {appt.phoneNo}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Section 3: Logout */}
      <div className="bg-white p-6 rounded-2xl shadow-md flex justify-center">
        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default DoctorDashboard;
