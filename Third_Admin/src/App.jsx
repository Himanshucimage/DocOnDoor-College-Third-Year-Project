
import Sidebar from './Components/Sidebar/Sidebar'
import './App.css'
import Darshbord from './Sections/Darshbord'
import { Route } from 'react-router-dom'
import User from './Sections/User'
import { Router } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Appointment from './Sections/Appointment'
import Doctor from "./Sections/Doctor"
import Report from './Sections/Report'
import Logout from './Sections/Logout'
import Login from './Sections/Login'
import Verify from './Sections/Verify'
import DeleteDoctor from './Sections/DeleteDoctor'
import ProtectedRoute from './Components/ProtectedRoute'; 
import EmailVerified from './Sections/EmailVerified'
// import { useSelector } from 'react-redux';





import VerificationFailed from"./Sections/VerificationFailed"


function App() {
    // const user = useSelector((state) => state.user);
const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  { path: "/login", element: <Login /> },

  {
    path: "/dashbord",
    element: (
      <ProtectedRoute>
        <Darshbord />
      </ProtectedRoute>
    )
  },
  {
    path: "/user",
    element: (
      <ProtectedRoute>
        <User />
      </ProtectedRoute>
    )
  },
  {
    path: "/Apointment",
    element: (
      <ProtectedRoute>
        <Appointment />
      </ProtectedRoute>
    )
  },
  {
    path: "/Doctor",
    element: (
      <ProtectedRoute>
        <Doctor />
      </ProtectedRoute>
    )
  },
  {
    path: "/addDoctor",
    element: (
      <ProtectedRoute>
        <Report />
      </ProtectedRoute>
    )
  },
  {
    path: "/logout",
    element: (
      <ProtectedRoute>
        <Logout />
      </ProtectedRoute>
    )
  },
  {
    path: "/verify",
    element: (
      <ProtectedRoute>
        <Verify />
      </ProtectedRoute>
    )
  },
  {
    path: "/deleteDoctor",
    element: (
      <ProtectedRoute>
        <DeleteDoctor />
      </ProtectedRoute>
    )
  },
  {
    path: "/verification-failed",
    element: (
      
      
        <VerificationFailed />
     
    )
  },
  {
    path: "/email-verified",
    element: (
  
        <EmailVerified />
     
    )
  }
]);
  

  return (
    <>
 
   <RouterProvider router={router} />
        <ToastContainer position="top-center" autoClose={3000} />

    </>
  )
}

export default App
