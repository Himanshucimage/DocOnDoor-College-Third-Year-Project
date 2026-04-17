import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Logout = () => {
  const navigation = useNavigate();
  
   const handelLogout =()=>{
    try{
        localStorage.removeItem("authToken")
        navigation("/")
        toast.success("Logout successfully")
        

    }catch{
       toast.error("Error occure during logut")
       setTimeout(() => {
        alert("Try again after some time")
       }, 2000);

    }
   }
   

  
  return (
    <div className='w-full h-screen bg-gradient-to-br from-blue-900 to-blue-950 flex'>
      <Sidebar />

      <div className='flex flex-1 justify-center items-center'>
        <button className='
          border-4 border-red-500
          rounded-2xl
          px-12 py-4
          mx-7
          text-amber-300
          bg-white
          shadow-lg
          hover:bg-red-500 hover:text-white hover:border-white
          transition duration-300 ease-in-out
        '
        onClick={handelLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Logout
