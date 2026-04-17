import React from 'react'
import Navbar from '../../Components/Navbar'
import Ban2 from './Ban2'
import Ban3 from './Ban3'
import Ban4 from './Ban4'
import Ban5 from './Ban5'
import Ban6 from './Ban6'
import Land from './Landingpage'
import Footer from '../Footer/Footer'
import BackupNav from '../Nav/BackupNav'
import Main3 from '../../Components/Main_Home3'
import Text from '../../Components/Color_Text'
import MoveDash from'../MoveDash/MoveDash'
import { useSelector, useDispatch } from "react-redux";
import { logout, selectUser } from "../../Feature/userslice"






const FontPage = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  return (
    <>
    {/* <Navbar/>  */}
    <BackupNav/>
   {user &&
    <div className='flex md:hidden items-center justify-around'>
     <button
                   onClick={() => dispatch(logout())}
                   className="login-button bg-red-600 text-white hover:bg-red-400 transition "
                     style={{width:'170px'}}
                 >Logout</button>
    <MoveDash/>
   
    </div>}
     <Land/>
     {/* <Ban1/> */}
     <Ban2/>
     <Ban3/>
     <Ban4/>
     <Ban5/>
     <Ban6/>
     <Text text={<>Some of our Satisfied <br /><span className='text-red-400'>Customer</span></>}/>
     <Main3/>
    <Footer/>
    
    </>
  )
}

export default FontPage
