import React, { useState } from 'react';
import './Signup';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Sign1 = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    age:"",
    city:"",
  });

  const [loading, setLoading] = useState(false); // 🔄 loading state

  const handleInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/newuser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

     let result;
try {
  result = await response.json();
} catch {
  result = null;
}

      if (response.ok) {
        toast.success("Sign Successful!");
        toast.warning("Mail Has Send to you email address check inbox")
        console.log(result + "i am result");
        setUser({ name: "", email: "", password: "",age:"",city:""});
      } else {
        toast.error("Registration failed");
        console.error(result);
      }
    } catch (error) {
      console.error("Error while registering:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className='w-[37%] flex items-center justify-center h-[70vh] bg-white rounded-xl 
      log-sing-back bg-white/10 text-white p-5 border border-white/80 
      backdrop-blur-[20px] rounded-bl-[90px] w-[600px]'>
      
      <form className='w-[70%] flex flex-col items-center justify-center' onSubmit={handleSubmit}>
        <label>ENTER YOUR Full Name</label>
        <input type="text" placeholder='Enter your Name' name="name" className='text-w w-full'
          value={user.name} onChange={handleInput} />

        <label>ENTER YOUR EMAIL</label>
        <input type="email" placeholder='Enter your email' name="email" className='text-w w-full'
          value={user.email} onChange={handleInput} />

        <label>Enter Your Age</label>
        <input type="age" placeholder='Enter your Age' name="age" className='block w-full'
          value={user.age} onChange={handleInput}  required minLength={1}/>
        <label>Enter Your city</label>
        <input type="city" placeholder='Enter your City' name="city" className='block w-full'
          value={user.city} onChange={handleInput}  required minLength={2}/>
        <label>Enter Your password</label>
        <input type="password" placeholder='Enter your Password ' name="password" className='block w-full'
          value={user.password} onChange={handleInput}  required minLength={4}/>

        <div className='w-full mt-4'>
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
                Signing up...
              </span>
            ) : "Sign Up"}
          </button>
        </div>

        <div className='p-3.5'>
          <p><a href="/login">Already have an Account?</a></p>
        </div>
      </form>

     
    </div>
  );
};

export default Sign1;
