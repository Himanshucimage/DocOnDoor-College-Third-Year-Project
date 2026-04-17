import { useState } from 'react'
import Button from "./Components/Button/Button"
import Login from './Section/Login/Login'
import DoctorDashboard from './Section/Dashbord/DoctorDashboard'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProtectedRoute from "./utility/ProtectedRoute"



function App() {
  const [count, setCount] = useState(0)
  const router = createBrowserRouter([
      { path: "/", element: <Login /> },
  { path: "/login", element:
    
    <Login /> },
  { path: "/dashbord", element:
    <ProtectedRoute>
      <DoctorDashboard />
      </ProtectedRoute>
 
     },
  ])

  return (
    <>
    {/* <Button/> */}
    {/* <Login/> */}
    {/* <DoctorDashboard/> */}
       <RouterProvider router={router} />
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

    </>
  )
}

export default App
