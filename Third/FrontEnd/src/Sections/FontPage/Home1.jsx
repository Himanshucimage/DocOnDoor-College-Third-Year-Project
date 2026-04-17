import React from 'react'
import img from '../../Images/Vaccine.png'
import './Home1.css'
import Navbar from '../../Components/Navbar'
import BackupNav from '../Nav/BackupNav'
import doc from '../../Images/Doctor.png'
import apoi from '../../Images/Calendar.png'
import rep from '../../Images/Report.png'
import { NavLink } from 'react-router-dom'
const Home1 = () => {
  return (
    <>
    
    <BackupNav/>
   <div className='home1-h1'> <h1 className='text-blue-300 sm:text-[18px] '>Health is not valued until sickness comes</h1></div>
    <div  className='flex justify-center items-center home-1-img'>
      <img src={img} alt="" />
    </div>
    <section className="flex flex-col items-center justify-center text-center py-16 bg-blue-50 ">
    <h1 className="text-4xl font-bold text-blue-900 gradient-text1">Book Home Check-Ups Easily</h1>
    <p className="text-lg text-gray-700 mt-4">Get professional medical check-ups at your doorstep with DocOnDoor.</p>
    <NavLink className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg " to='/booking'>Book Appointment</NavLink>
  </section>


  {/* <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-16 text-center">
  <div>
    <img src={doc} alt="Doctor Consultation" className="w-16 mx-auto"/>
    <h3 className="text-xl font-semibold mt-4">Expert Doctors</h3>
    <p className="text-gray-600">Certified doctors available for home check-ups.</p>
  </div>
  <div>
    <img src={apoi} alt="Easy Booking" className="w-16 mx-auto"/>
    <h3 className="text-xl font-semibold mt-4">Easy Appointments</h3>
    <p className="text-gray-600">Book home visits at your convenience.</p>
  </div>
  <div>
    <img src={rep} alt="Medical Reports" className="w-16 mx-auto"/>
    <h3 className="text-xl font-semibold mt-4">Instant Reports</h3>
    <p className="text-gray-600">Get your health reports quickly.</p>
  </div>
</section> */}


  </>

  )
}

export default Home1
