import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import './Doc1.css'
import { toast } from 'react-toastify';
const Doc1 = () => {

  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  const handelmove = () => {
    console.log("user data in servies", user)
    if (!user || !user.email) {
      toast.error("Please login to book an appointment"); // You can use a modal or redirect instead of alert
    } else {
      // Navigate to the booking page with the selected service
      setTimeout(() => {
        toast.success("Moving you to Apointment page")
        navigate("/booking"); // Passing service data to the next page
      }, 500);
    }
  }

  return (
    <div className='doc1-div1'>
    <div className='doc1-div2'>
      <div className='doc1-img'><img src="https://icons.veryicon.com/png/o/healthcate-medical/medical-icon/male-doctor.png" alt="" srcset="" /></div>
      <div className='doc1-name'><div className='doc1-name1'><h1>Dr.Rakesh sah</h1><p>Dermotoligist |  14years exp</p></div> <div className='doc1-name2'> <p className='doc-1-svglogo'> <img src="https://www.askapollo.com/assets/images/dr-location.svg" alt="" srcset="" />prev Work for AIMS</p>
      <p className='doc-1-svglogo'> <img src="https://www.askapollo.com/assets/images/language.svg" alt="" srcset="" />English,हिन्दी </p> <p className='doc-1-svglogo'> <img src="https://www.askapollo.com/assets/images/qualification.svg" alt="" srcset="" />MBBS</p></div></div>
      <div className='doc1-book'><div className='doc1-book1'> <h2>MON- SAT</h2> <p>(11:00 AM-06:00 PM)</p></div> <button onClick={()=>{handelmove()}}  className='my-btn'>Book now</button></div>
    </div>
    </div>
  )
}

export default Doc1
