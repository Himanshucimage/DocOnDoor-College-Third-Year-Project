import React from 'react'
import Loder from '../../Components/Loder'
import Sign1 from './Sign1'
import { NavLink } from 'react-router-dom'
import img from './back.png'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Glogin from './Google/Gsignup'


const Signup = () => {
  return (
    <>
   <div className='bg-gradient-to-b from-[#0f001a] to-[#450f82]'
style={{backgroundImage: `url(${img})`,backgroundSize: 'cover', backgroundRepeat: 'no-repeat', height:'140vh'}}

    
    >
    <div>
   <NavLink className="ml-6.5 mt-3.5 relative top-[57px] login-button bg-blue-600 text-white hover:bg-blue-300 transition" to='/home'>Go back To home</NavLink>
    </div>
    <div className="flex justify-around items-center gap-3.5 relative top-[20vh] mobile-stack  ">
     {/* <div className=' hidden sm:block'> <Loder/> </div> */}
     <Glogin/>
      <Sign1/>
    </div>
    </div>
    </>
  )
}

export default Signup
