import React from 'react';
import axios from 'axios';

import  { useState } from 'react'; // Import useState hook
import { toast } from 'react-toastify';


const BookingCard = ({ fetchedData, triggerRefresh  }) => {
    const [showPopup, setShowPopup] = useState(false); // Define state for popup visibility

    if (!fetchedData) return null; // Guard clause: return nothing if data is undefined
    
    const   handleConfirmCompletion = async () => {
       try {
        // Step 1: Mark appointment as completed
        const response = await axios.put(`${import.meta.env.VITE_BACKEND_ENDPOINT}/mark-complete`, {
            phoneNo: fetchedData.phoneNo
        });

        console.log('Marked as completed:', response.data);

        // Step 2: Call backend to generate bill
        const billResponse = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/generatebill`, {
            phoneNo: fetchedData.phoneNo
        });

        if (billResponse.status === 200) {
            toast.success("Bill generated and appointment completed!");
        } else {
            toast.warn("Marked as complete, but bill generation failed.");
        }

        triggerRefresh();
        window.location.reload();
    } catch (error) {
        console.error('Error:', error);
        toast.error("Something went wrong!");
    }
    };


    const handleNoConfirm = () => {
        toast.success("Thank you. We'll follow up.");
        setShowPopup(false);
      };



     const handelAccept = async (_id, status) => {
  try {
    await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/conformAppointment`, {
      message: status,
      _id
    });

    toast.success("Appointment status updated");
    triggerRefresh();

   
  } catch (error) {
    console.error(error);
    toast.error("Failed to update appointment");
  }
};

    return (
        <>


            <div className="flex justify-center items-center p-8 bg-gray-100">
                <div className="w-full max-w-4xl flex flex-row bg-white shadow-lg rounded-lg p-6 mobile-stack   ">
                    {/* Doctor Image */}
                    <div className="flex-1 flex justify-center items-center pr-6">
                        <img
                            src="https://icons.veryicon.com/png/o/healthcate-medical/medical-icon/male-doctor.png"
                            alt="Doctor"
                            className="w-40 h-40 rounded-full"
                        />
                    </div>

                    {/* Doctor Details */}
                    <div className="flex-2 pl-6">
                        <div className="text-lg font-bold text-gray-800">
                            <h1>{fetchedData.doctor}</h1>
                            {/* <p className="text-sm text-gray-500">Dermatologist | 14 Years Experience</p> */}
                        </div>

                        {/* User Information */}
                        <div className="mt-4 text-gray-700">
                            <p><strong>Name:</strong> {fetchedData.name || "N/A"}</p>
                            <p><strong>Email:</strong> {fetchedData.authemail || "N/A"}</p>
                            <p><strong>Phone:</strong> {fetchedData.phoneNo || "N/A"}</p>
                            <p><strong>City:</strong> {fetchedData.city || "N/A"}</p>
                            <p><strong>Landmark:</strong> {fetchedData.landmark || "N/A"}</p>
                            <p><strong>Address:</strong> {fetchedData.address || "N/A"}</p>
                            <p><strong>Pincode:</strong> {fetchedData.pincode || "N/A"}</p>
                            
                        </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex-1 mt-6 flex flex-col items-start justify-center">
                        <h2 className="text-xl font-semibold text-gray-800">Service: {fetchedData.service || "N/A"}</h2>
                        <p className="text-lg text-gray-600">
                            <strong>Booking Date:</strong> {new Date(fetchedData.createdAt).toLocaleDateString() || "N/A"}
                        </p>
                        {/* {fetchedData.iscompleted ? <div>Completed Sucessfuly</div> : <div> <p className="mt-6 px-6 py-2 text-lg rounded-lg">
                            is doctor reach at Yourdoorstep
                            <span className='flex gap-2.5'>
                                <button className='my-btn' style={{ backgroundColor: 'green' }} onClick={handleConfirmCompletion}>yes</button>
                                <button className='my-btn' style={{ backgroundColor: 'red' }}  onClick={() => setShowPopup(true)} >No</button>
                              <p>{fetchedData.iscompleted}</p>  
                            </span>
                        </p></div>} */}
                      <div> <p>{fetchedData.iscompleted}</p> </div>
                       {fetchedData.iscompleted==="Cancelled"||fetchedData.iscompleted==="Completed"?"": <button
                        onClick={() => handelAccept(fetchedData._id, "Cancelled")}
                        className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                      >Cancel appointment</button>}
                        <div>

                        </div>

                    </div>
                </div>
            </div>
          
    </>

        
    );
};

export default BookingCard;
