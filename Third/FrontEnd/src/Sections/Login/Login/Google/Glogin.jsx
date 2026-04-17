import axios from "axios";
import {login} from '../../../../Feature/userslice'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";
const Glogin =()=>{

    const dispatch = useDispatch();
    const navigate = useNavigate()
    const handleSuccess = async (CR)=>{
        try {
            const res = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/glogin`,{
            token: CR.credential,
            })
            const {token,user} = res.data;
            dispatch(login({email:user.email,token}))
            localStorage.setItem("token",token)
            toast.success("Login sucessfuly");
            setTimeout(()=>{
                navigate("/home")
            },1500)
        } catch (error) {
            
            console.error("Error to login", error);
        }
    }

    const handleError=()=>{
        console.log("error in login")
    }
    return(
        <>
<GoogleLogin onSuccess={handleSuccess} onError={handleError} />


        </>
    )
}

export default Glogin;