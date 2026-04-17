
import { useState, useEffect } from 'react'

import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';


import FontPage from './Sections/FontPage/FontPage';
import Work from './Sections/HowItWork/Work';
import Services1 from './Sections/Services/Main_Services';
import How1 from './Sections/HowItWork/How1';
import  Doc  from './Sections/Doctor/DocIndex';
import Testimonial from './Sections/Testimonial/Testimonial';
import Contact from './Sections/Contact/Contact';
import Login from './Sections/Login/Login/Login';
import Signup from './Sections/Signup/Signup';
import Emergency from './Sections/Emergency/Emergency';
import Dashbord from './Sections/Dashbord/Dashbord';
import { useDispatch } from 'react-redux';
import { login } from './Feature/userslice'; // Redux slice ka login action
// import jwt from 'jsonwebtoken'; // JWT decoding ke liye (agar zaroorat ho)
import { getUserFromToken } from './Redux/authhelp';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Pgateway from './Sections/Payment/Pgateway';
import EmailVerified from './Sections/EmailVerify/EmailVerified';
import ResendVerification from './Sections/ResendVerification/ResendVerification';
import VerificationFailed from './Sections/VerificationFailed/VerificationFailed';


const router = createBrowserRouter([
  {
    path: "/",
    element: <FontPage />
  },
  {
    path: "/home",
    element: <FontPage />
  },

  {
    path: "/work",
    element: <Work />
  },
  {
  
      path: "/services",
      element: <Services1/>
   
    
  },
  {
    path:"/booking",
    element:<How1/>
  },
  {
    path:"/doctor",
    element:<Doc/>
  },
  {
    path:"/testimonial",
    element:<Testimonial/>
  },
  {
    path:"/contact-us",
    element:<Contact/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/signup",
    element:<Signup/>
  },
  {
    path:"/emergency",
    element:<Emergency/>
  },
  {
    path:"/dashbord",
    element:<Dashbord/>
  },
  {
    path:"/Payment",
    element:<Pgateway/>
  },
  {
    path:"/email-verified",
    element:<EmailVerified/>
  },
  {
    path:"/resend-verification",
    element:<ResendVerification/>
  },
  {
    path:"/verification-failed",
    element:<VerificationFailed/>
  },
  



])



function App() {

const dispatch = useDispatch()

useEffect(() => {
  const user = getUserFromToken();
  if (user) {
    dispatch(login(user));
  }
}, []);

  return (
    <>
      {/* <Navbar/>
     <Land/>
     <Ban2/>
     <Ban3/>
     <Ban4/>
     <Ban5/>
     <Ban6/>
    <Footer/> */}
     <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnHover
      draggable
      theme="colored"
    />
      <RouterProvider router={router} />


    </>
  )
}

export default App
