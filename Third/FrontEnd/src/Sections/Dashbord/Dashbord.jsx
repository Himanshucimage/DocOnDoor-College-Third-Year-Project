
import Dash1 from './Dash1'
import Dash2 from './Dash2'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux';
import Loder from './Loder';


const Dashbord = () => {
  const user1 = useSelector((state) => state.user);
    console.log(user1)
       // ✅ Check if the user is logged in properly
       if (!user1 || !user1.email || user1.email.trim() === "") {
        return (
            <div className="flex items-center justify-evenly flex-col h-screen text-gray-600 text-lg">
                
              <NavLink to='/login' className="login-button hover:bg-blue-300 transition" >Jump To Login Page</NavLink>
           
              <h1>DocONDoor "Please Login"</h1>
              <Loder/>
            </div>
        );
    }
  return (
    <div>
           <NavLink className=" left-2 relative top-[10px] login-button bg-blue-600 text-white hover:bg-blue-300 transition " to='/home'>Go back To home</NavLink>
        
        <Dash1/>
        <Dash2/>
    
    </div>
  )
}

export default Dashbord