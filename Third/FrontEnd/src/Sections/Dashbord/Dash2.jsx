import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import BookingCard from './BookingCard';
import Icon from './Icon';

const Dash2 = () => {
  const user1 = useSelector((state) => state.user || {});
  const [fetchedData, setFetchedData] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/data?email=${user1.email}`);
        setFetchedData(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (user1?.email) {
      fetchData();
    }
  }, [user1?.email, refresh]);

  if (fetchedData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full mt-12 gap-4 text-center text-gray-600">
        <Icon />
        <p className="text-lg font-semibold">No booking history found.</p>

        <a
          href="/booking"
          className="relative inline-flex items-center gap-2 px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-400 to-yellow-300 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl"
        >
          Book Your First Appointment
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 9"
            className="h-4 w-6 text-white transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
              clipRule="evenodd"
            ></path>
          </svg>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 mt-8 px-4">
      {fetchedData.map((data, index) => (
        <BookingCard
          key={index}
          fetchedData={data}
          id={data._id}
          triggerRefresh={() => setRefresh((prev) => !prev)}
        />
      ))}
    </div>
  );
};

export default Dash2;
