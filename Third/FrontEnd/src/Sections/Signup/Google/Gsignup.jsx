import { GoogleOAuthProvider,GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import {login} from '../../../Feature/userslice'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Glogin =  ()=>{

    const dispatch = useDispatch();
    const navigate = useNavigate(); 

 const handelSuccess = async (CR)=>{
        console.log("login to googel",CR)
        try {
            const res = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/gsignup`,{
                token: CR.credential, 
            })
            console.log("Server Response:", res.data);
            // Optionally save the JWT to localStorage or Redux
            // localStorage.setItem('token', res.data.token);
             
            // const { token, user } = res.data;
            // dispatch(login({ email: user.email, token }));

            toast.success("Sucess signup ");
           toast.success("Go To login page for login ");

        } catch (error) {
            console.error("Error sending token to backend:", error);
        }


 }
const handelError =()=>{
    console.log("Error occurer")
}

const clint_id=import.meta.env.VITE_GOOGLE_CLIENT_ID;
console.log(clint_id)
return(
    <>

    <GoogleOAuthProvider clientId='941466248661-bubcqp1rgou0p5jvt16ftltqdl9hgevi.apps.googleusercontent.com'>
        <GoogleLogin onSuccess={handelSuccess} onError={handelError}/>
    </GoogleOAuthProvider>

    </>
)
}

export default Glogin;