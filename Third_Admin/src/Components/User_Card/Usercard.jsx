import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [popupUser, setPopupUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/all`)
      .then((res) => setUsers(res.data))
      .catch((err) => console.error('Error fetching users:', err));
  }, []);

  const handleDelete = async (email) => {
    const confirmed = window.confirm(`Are you sure you want to delete user: ${email}?`);
    if (confirmed) {
      try {
        await axios.delete(`${import.meta.env.VITE_BACKEND_ENDPOINT}/delete/${email}`);
        setUsers(users.filter((user) => user.email !== email));
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleView = async (email) => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/bookings/${email}`);
      setBookings(res.data);
      setPopupUser(email);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const closePopup = () => {
    setPopupUser(null);
    setBookings([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-8 relative">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">🌟 All Registered Users 🌟</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.email}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-t-4 border-blue-500"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 text-blue-600 font-bold rounded-full h-12 w-12 flex items-center justify-center text-xl">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700">{user.name || 'Unnamed'}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>

            <div className="mt-4 space-y-1">
              <p className="text-sm text-gray-600">📍 Location: <span className="font-medium">{user.city || 'Not provided'}</span></p>
              <p className="text-sm text-gray-600">🎂 Age: <span className="font-medium">{user.age || 'N/A'}</span></p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => handleView(user.email)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                View
              </button>
              <button
                onClick={() => handleDelete(user.email)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <p className="text-center text-gray-600 mt-10 text-lg">No users found.</p>
      )}

      {/* Popup */}
      {popupUser && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] md:w-[70%] max-h-[80vh] overflow-y-auto relative shadow-2xl">
            <button onClick={closePopup} className="absolute top-2 right-4 text-xl text-red-600 font-bold hover:text-red-800">×</button>
            <h3 className="text-2xl font-semibold mb-4 text-blue-700">📋 Booking History for {popupUser}</h3>
            {bookings.length === 0 ? (
              <p className="text-gray-600">No bookings found.</p>
            ) : (
              <ul className="space-y-4">
                {bookings.map((booking) => (
                  <li key={booking._id} className="bg-gray-100 rounded-lg p-4 shadow-sm">
                    <p><strong>🩺 Service:</strong> {booking.service}</p>
                    <p><strong>🏥 Doctor:</strong> {booking.doctor}</p>
                    <p><strong>📍 City:</strong> {booking.city}</p>
                    <p><strong>📅 Date:</strong> {new Date(booking.createdAt).toLocaleDateString()}</p>
                    <p><strong>⌚ Time:</strong> {new Date(booking.createdAt).toLocaleTimeString('en-US', {
  hour: 'numeric',
  minute: 'numeric',
  hour12: true
})}</p>
                    <p><strong>📞 Phone:</strong> {booking.phoneNo}</p>
                    <p><strong>📌 Address:</strong> {booking.address}, {booking.landmark}, {booking.pincode}</p>
                    <p><strong>✅ Status:</strong> {booking.iscompleted}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllUsers;
