import Sidebar from "../Components/Sidebar/Sidebar";
import AppointmentsFilterBar from "../Components/AppointmentsFilterBar/AppointmentsFilterBar";
import { useEffect, useState } from "react";
import axios, { getAdapter } from "axios";

const getStatusClass = (status) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-800";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    case "Accepted":
      return "bg-blue-800 text-white";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function Appointment() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    const getdata = async () => {
      try {
        const responce = await axios.get(
          `${import.meta.env.VITE_BACKEND_ENDPOINT}/adapontment`,
        );
        console.log(responce.data);
        setdata(responce.data.data);
      } catch (err) {
        console.log(err);
      }
    };
    getdata();
  }, []);
  return (
    <>
      <div className="w-full h-full">
        <div className="flex  ">
          <Sidebar />
          <div className="w-full h-screen">
            <div className="m-auto flex justify-center items-center h-[20%] mt-2 text-3xl">
              {/* <AppointmentsFilterBar /> */}
              <h1>All APPOINTMENTS ARE PRESENT HERE:-</h1>
            </div>
            <div className="w-[90%] m-auto  h-[70%] overflow-y-scroll border-black border-1 mt-8 rounded-[7px]">
              <div className="overflow-x-auto mt-6 rounded-lg shadow bg-white">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 text-left text-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Booking ID
                      </th>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Patient Name
                      </th>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Doctor
                      </th>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Date & Time
                      </th>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Status
                      </th>
                      <th className="px-6 py-3 text-sm font-semibold">City</th>
                      <th className="px-6 py-3 text-sm font-semibold">
                        Service
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {data.map((appointment) => (
                      <tr key={appointment._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          {appointment._id.slice(-6)}
                        </td>
                        <td className="px-6 py-4">{appointment.name}</td>
                        <td className="px-6 py-4">{appointment.doctor}</td>
                        <td className="px-6 py-4">
                          {new Date(appointment.createdAt).toLocaleDateString()}{" "}
                          <br />
                          {new Date(appointment.createdAt).toLocaleTimeString()}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-medium px-3 py-1 rounded-full inline-block 
                              ${getStatusClass(appointment.iscompleted)}`}
                          >
                            {appointment.iscompleted}
                          </span>
                        </td>
                        <td className="px-6 py-4">{appointment.city}</td>{" "}
                        {/* Change if you want dynamic payment data */}
                        <td className="px-6 py-4">
                          <td className="px-6 py-4">{appointment.service}</td>{" "}
                          {/* Change if you want dynamic payment data */}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
