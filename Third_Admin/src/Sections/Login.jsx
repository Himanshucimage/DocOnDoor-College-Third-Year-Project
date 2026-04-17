import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [theme, setTheme] = useState("black"); // "white" or "black"
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "white" ? "black" : "white"));
    };
    const [userdata, setuserdata] = useState({
        email: "",
        password: ""
    });
    const handelinput = (e) => {
        const { name, value } = e.target;
        setuserdata((prev) => ({
            ...prev,
            [name]: value
        }));
    }
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/admin`, {
                email: userdata.email,
                password: userdata.password


            })
            const { token } = response.data;

            // Save token to localStorage (or cookies) if needed
            localStorage.setItem('authToken', token);

            setSuccess(true);
            setError('');
            navigate('/dashbord'); // Redirect to admin dashboard

        } catch (error) {
            setError(error.response?.data?.message || 'Login failed');
            setSuccess(false);
        }


    }
    return (
        <div
            className={`min-h-screen flex items-center justify-center bg-gray-900 transition-colors duration-500 ${theme === "white" ? "bg-gray-900" : "bg-gray-900"
                }`}
        >
            <div
                className={`w-80 p-8 rounded-xl shadow-lg transition-colors duration-500
          ${theme === "white"
                        ? "bg-white text-gray-900 shadow-gray-300"
                        : "bg-gray-800 text-gray-100 shadow-black"
                    }`}
            >
                <h2 className="text-2xl font-bold mb-6 text-center tracking-wide">
                    Admin Login DocOnDoor
                </h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-5">
                        <label
                            htmlFor="username"
                            className={`block mb-1 font-semibold ${theme === "white" ? "text-gray-700" : "text-gray-300"
                                }`}
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            name="email"
                            placeholder="Enter your username"
                            onChange={handelinput}
                            value={userdata.email}
                            required
                            className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                ${theme === "white"
                                    ? "border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400"
                                    : "border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400"
                                }`}
                        />
                    </div>
                    <div className="mb-6">
                        <label
                            htmlFor="password"
                            className={`block mb-1 font-semibold ${theme === "white" ? "text-gray-700" : "text-gray-300"
                                }`}
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={userdata.password}
                            onChange={handelinput}
                            required
                            className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                ${theme === "white"
                                    ? "border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400"
                                    : "border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400"
                                }`}
                        />
                    </div>
                    <div className="w-full flex text-center ">                       <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-2 rounded-lg" >Login</button>

                    </div>

                </form>

                <button
                    onClick={toggleTheme}
                    className="mt-6 w-full text-center text-blue-500 hover:underline font-medium"
                    aria-label="Toggle theme"
                >
                    Switch to {theme === "white" ? "Dark" : "Light"} Theme
                </button>
            </div>
        </div>
    );

}
export default Login;
