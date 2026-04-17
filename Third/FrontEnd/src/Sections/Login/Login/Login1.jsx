import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from "../../../Feature/userslice"
import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login1 = () => {
  const [data, setdata] = useState({
    email: '',
    password: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false); 

  const handleInput = (e) => {
    const { name, value } = e.target;
    setdata({ ...data, [name]: value });
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();


  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); 
    console.log(data);
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/getuser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("Login Successful!");
        console.log(result);
        localStorage.setItem('token', result.token); // **Save JWT token in localStorage**
        // localStorage.setItem('email', data.email);
         const userData = result.user; // Replace result.user with your actual user data key
        dispatch(login(userData));
          console.log(userData + "hello")

          setTimeout(() => {
            navigate('/home');
          }, 2000); // **Redirect to home after login**
      } else if(response .status ===404){
        toast.warn("Verify You email 'Click the verify email button below'")
        setLoading(false); 
      }
      else{
          setErrorMessage(result.message || 'Login failed'); 
        console.error(result);
                setLoading(false); 

      }
    } catch (err) {
      console.error('Error while logging in:', err);
      alert('Something went wrong!');
              setLoading(false); 

    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white/10 text-white rounded-[20px] border border-white/80 backdrop-blur-[20px] shadow-lg ">
      <form
        onSubmit={handelSubmit}
        className="flex flex-col space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>

        <div>
          <label className="block text-sm mb-1">Enter your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={data.email}
            onChange={handleInput}
            className="w-full p-2 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Enter your Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={data.password}
            onChange={handleInput}
            className="w-full p-2 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button 
            type="submit"
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
            disabled={loading}
          >
            {loading ? (
              <span className="flex justify-center items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none"
                     viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                          strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                Login in...
              </span>
            ) : "Login in"}
          </button>

        <p className="text-center text-sm">
          Don't have an account?{' '}
          <a href="/signup" className="text-red-600 underline">
            Sign up
          </a>
        </p>
        <p className="text-center text-sm">
          Verifiy Your email?{' '}
          <a href="/resend-verification" className="text-red-600 underline">
            VerifyEmail
          </a>
        </p>
      </form>
     
    </div>
  );
};

export default Login1;