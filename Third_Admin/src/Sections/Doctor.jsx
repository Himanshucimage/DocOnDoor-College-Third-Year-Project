import Sidebar from "../Components/Sidebar/Sidebar";

import { useState,useEffect } from "react";

import axios from "axios";

export default function Doctor() {
    const doctors = [
        {
            id: "#D001",
            name: "Dr. Mehta",
            specialty: "Cardiologist",
            location: "Delhi",
            status: "Active",
            rating: "4.7 ★",
        },
        {
            id: "#D002",
            name: "Dr. Kapoor",
            specialty: "Dermatologist",
            location: "Mumbai",
            status: "Inactive",
            rating: "4.3 ★",
        },
        {
            id: "#D003",
            name: "Dr. Jain",
            specialty: "General Physician",
            location: "Bangalore",
            status: "Active",
            rating: "4.8 ★",
        },
        {
            id: "#D003",
            name: "Dr. Jain",
            specialty: "General Physician",
            location: "Bangalore",
            status: "Active",
            rating: "4.8 ★",
        },
        {
            id: "#D003",
            name: "Dr. Jain",
            specialty: "General Physician",
            location: "Bangalore",
            status: "Active",
            rating: "4.8 ★",
        },
        {
            id: "#D003",
            name: "Dr. Jain",
            specialty: "General Physician",
            location: "Bangalore",
            status: "Active",
            rating: "4.8 ★",
        },
    ];

    const getStatusClass = (status) => {
        switch (status) {
            case "Active":
                return "bg-green-100 text-green-700";
            case "Inactive":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };
      

     const [data, setdata] = useState([]);
     const [count,setcount]=useState({})
    
        useEffect(() => {
            const getdata = async () => {
                try {
                    const responce = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/alldoctor`)
                    console.log(responce.data)
                    setdata(responce.data.data)
    
                } catch (err) {
                    console.log(err)
                }
    
            }
            getdata();
    
        }, [])

useEffect(()=>{
const countOfDoctor =async ()=>{
    try{
     const res = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/countOfDoctors`)
     console.log(res.data)
     setcount(res.data)
    }catch(error){
        console.error(error)
        console.log(`Error occure ${error}`)

    }
  
}
  countOfDoctor();
},[])
    return (
        <div className="w-full h-full ">
            <div className="flex ">
                <Sidebar />
                <div className="w-full h-screen ">
                    {/* Top Summary Cards */}
                    <div className="flex w-[90%] rounded-[8px] justify-around items-center px-9 py-4 bg-gray-200 mt-4 m-auto">
                        <div className="flex gap-3.5 items-center">
                            <img style={{ maxWidth: "50px", borderRadius: "12px" }} src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" alt="" />
                            <div>
                                <h3>Total Doctors</h3>
                                <p>{count.totalDoctor}</p>
                            </div>
                        </div>
                        <div className="flex gap-3.5 items-center">
                            <img style={{ maxWidth: "50px", borderRadius: "12px" }} src="https://i.pinimg.com/474x/88/7d/da/887ddac21c68f1e0ebb75c1e018ce4f5.jpg" alt="" />
                            <div>
                                <h3 className="text-green-600 font-bold">Active Doctors</h3>
                                <p className="text-green-600 font-bold">{count.activeDoctor}</p>
                            </div>
                        </div>
                        <div className="flex gap-3.5 items-center">
                            <img style={{ maxWidth: "50px", borderRadius: "12px" }} src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" alt="" />
                            <div>
                                <h3 className="text-red-600 font-bold">Inactive Doctors</h3>
                                <p className="text-red-600 font-bold">{count.totalDoctor-count.activeDoctor}</p>
                            </div>
                        </div>
                    </div>

                    {/* Doctors Table */}
                    <div className="w-[90%] m-auto h-[70%] overflow-y-scroll border-black border-1 mt-8 rounded-[7px]">
                        <div className="overflow-x-auto mt-6 rounded-lg shadow bg-white">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50 text-left text-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-sm font-semibold">Doctor ID</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Name</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Specialty</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Location</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Status</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Rating</th>
                                        <th className="px-6 py-3 text-sm font-semibold">Phone NO</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {data.map((doc) => (
                                        <tr key={doc._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">{doc._id.slice(-6)}</td>
                                            <td className="px-6 py-4">{doc.Name}</td>
                                            <td className="px-6 py-4">{doc.Department}</td>
                                            <td className="px-6 py-4">{doc.City}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-medium px-3 py-1 rounded-full inline-block `}>
                                                    {doc.isActive ? "Active" : "Inactive"}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{doc.Gender}</td>
                                            <td className="px-6 py-4">
                                                <td className="px-6 py-4">{doc.Phoneno}</td>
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
    );
}
