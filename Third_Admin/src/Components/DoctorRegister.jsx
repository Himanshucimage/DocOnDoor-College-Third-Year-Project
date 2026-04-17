import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUserMd, FaEnvelope, FaCity, FaLock, FaPhone, FaGraduationCap, FaTransgender, FaBriefcase, FaUser } from "react-icons/fa";

export default function DoctorRegister() {
const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const submitHandler = async (data) => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_ENDPOINT}/newDoctor`, data);
        if (res.status === 201) {
      toast.success(res.data.msg || "Doctor registered successfully!");
      reset();
    }
    } catch (err) {
      toast.error(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-blue-600 to-indigo-900 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="backdrop-blur-xl bg-white/10 border border-white/30 p-8 rounded-3xl shadow-xl w-full max-w-3xl text-white"
      >
        <h1 className="text-4xl font-extrabold text-center mb-6 tracking-wide">
          <span className="text-white">Doctor</span> <span className="text-cyan-300">Registration</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField icon={<FaUser />} placeholder="Full Name" {...register("Name", { required: true })} />
          <InputField icon={<FaEnvelope />} type="email" placeholder="Email" {...register("email", { required: true })} />
<InputField
  icon={<FaUserMd />}
  type="number"
  placeholder="Age"
  {...register("age", {
    required: "Age is required",
    valueAsNumber: true, // ✅ ensures value is a number not string
    validate: (value) => value > 27 || "Age must be greater than 27",
  })}
/>
{errors.age && (
  <p className="text-red-300 text-sm mt-1">{errors.age.message}</p>
)}
          <InputField icon={<FaCity />} placeholder="City" {...register("City", { required: true })} />
          <InputField icon={<FaPhone />} placeholder="Phone Number" {...register("Phoneno", { required: true })} />
          <InputField icon={<FaLock />} type="password" placeholder="Password" {...register("Password", { required: true })} />
          <InputField icon={<FaBriefcase />} placeholder="Department" {...register("Department", { required: true })} />
          <InputField icon={<FaGraduationCap />} placeholder="Education" {...register("Education", { required: true })} />
        </div>

        <div className="mt-4">
          <label className="block mb-1 text-sm font-semibold text-cyan-200">Gender</label>
          <select
            {...register("Gender", { required: true })}
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <option value="" className="bg-black text-white">Select Gender</option>
            <option className="text-black" value="Male">Male</option>
            <option className="text-black" value="Female">Female</option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-6 w-full py-3 text-lg font-bold bg-cyan-400 hover:bg-cyan-500 transition rounded-xl shadow-lg"
        >
          Register
        </button>
      </form>
    </div>
  );
}

const InputField = React.forwardRef(({ icon, placeholder, type = "text", ...props }, ref) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300 text-lg">{icon}</span>
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-300"
      {...props}
    />
  </div>
));
