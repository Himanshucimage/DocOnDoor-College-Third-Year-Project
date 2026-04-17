import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../features/userSlice";
import { toast } from "react-toastify";

const Login = () => {
  const [animate, setAnimate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", Password: "" });
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {

  }, [formData]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_ENDPOINT}/doctorLogin`,
        formData
      );

      // Success: store data
      const { token, email, name } = response.data;
      dispatch(setUser({ token, email, name }));
      localStorage.setItem("DoctorToken", token);
      toast.success("Login successful");
      navigate("/dashbord");
    } catch (err) {
      console.error("Error:", err);

      if (err.response) {
        if (err.response.status === 404) {
          toast.warn(
            "The doctor is not found in DataBase"
          );
          setLoading(false);
        } else if (err.response.status === 401) {
          toast.error("Incorrect password.");
          setLoading(false);
        } else if (err.response.status === 400) {
          toast.error("Verify your email first,Link is send to your email.");
          setLoading(false);
        } else {
          toast.error("Login failed. Please try again.");
          setLoading(false);
        }
      } else {
        toast.error("Network or server error.");
        setLoading(false);
      }
    }
  };

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-800 overflow-hidden">
      <h1 className="text-5xl text-white mb-2">Welcome</h1>
      <p className="text-white font-thin text-3xl mb-8">
        to DocOnDoor Doctor Login ✨
      </p>

      <div className="w-full flex justify-center items-center space-x-8">
        {/* Login form comes from RIGHT */}
        <div
          className={`transition-all duration-700 ${
            animate ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          }`}
        >
          <form
            onSubmit={handleSubmit}
            className="border-3 border-white w-[400px] flex flex-col justify-center items-center text-[23px] bg-white rounded-xl p-10 gap-6 shadow-2xl shadow-blue-200"
          >
            <label htmlFor="Email" className="text-[18px] font-light">
              Enter the email address
            </label>
            <input
              onChange={handleInput}
              name="email"
              type="email"
              id="Email"
              required
              className="border-2 border-gray-500 rounded-[7px] outline-none w-full px-2 py-1"
            />
            <label htmlFor="Password" className="text-[15px] font-light">
              Password
            </label>
            <input
              onChange={handleInput}
              name="Password"
              type="Password"
              id="Password"
              required
              className="border-2 border-gray-500 rounded-[7px] outline-none w-full px-2 py-1"
            />
            <button
              type="submit"
              className="border-2 border-blue-500 px-8 py-2 rounded-2xl bg-blue-600 text-white"
            >
              {loading ? (
                <span className="flex justify-center items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Login in...
                </span>
              ) : (
                "Login in"
              )}
            </button>
          </form>
        </div>

        {/* Image comes from LEFT */}
        <div
          className={`transition-all duration-700 ${
            animate
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          }`}
        >
          <img
            style={{ maxHeight: "80vh", borderRadius: "12px" }}
            src="https://fabrikbrands.com/wp-content/uploads/How-To-Name-A-Healthcare-Company-01-scaled-1155x770.jpg"
            alt="Doctor"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
