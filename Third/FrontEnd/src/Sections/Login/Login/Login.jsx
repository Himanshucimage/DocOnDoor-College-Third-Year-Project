import react from "react"
import Mobile from "../Mobile";
import Login1 from "./Login1";
import BackupNav from "../../Nav/BackupNav"
import { NavLink } from "react-router-dom";
import '../../Signup/Signup'
import img from './back.png'
import Glogin from "./Google/Glogin";
import { GoogleOAuthProvider } from '@react-oauth/google';


const Login = ()=>{
    return(
<>
<div className='bg-gradient-to-b from-[#0f001a] to-[#450f82]  '
style={{backgroundImage: `url(${img})`,backgroundSize: 'cover', backgroundRepeat: 'no-repeat', height:'140vh'}}
>
    <div>
   <NavLink className=" left-2 relative top-[10px] login-button bg-blue-600 text-white hover:bg-blue-300 transition " to='/home'>Go back To home</NavLink>
    </div>
    <div className="flex justify-around items-center gap-3.5 relative top-[20vh] mobile-stack ">

     <div className=""> 
    <div className="">
                        {/* <Mobile /> */}
                        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>

                        <Glogin/>
                        </GoogleOAuthProvider>
                    </div>
                    </div>
      <Login1/>
    </div>
    </div>

      
          </>
    )
}

export default Login;