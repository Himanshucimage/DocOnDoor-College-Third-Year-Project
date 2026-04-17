import DoctorRegister from "../Components/DoctorRegister";
import Sidebar from "../Components/Sidebar/Sidebar";
import { useState } from "react";
import { toast } from 'react-toastify';

export default function DeleteDoctor() {
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/delDoctor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(result.msg || "Details of doctor delete scussfully.");
      } else {
        toast.error(result.msg || "Failed to delete doctor detail.");
      }

    } catch (error) {
      console.error("Errorto delete doctor detail:", error);
      toast.error("Something went wrong. Try again.");
    }

    setIsSending(false);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md p-6 bg-black/10 text-white rounded-[20px] border border-white/80 backdrop-blur-[20px] shadow-lg">
          <h2 className="text-2xl font-semibold text-center mb-4">Enter Email to Doctor</h2>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <label className="text-sm text-red-500">Enter The email addrees of a doctor you want to delete:</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-2 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="you@example.com"
            />

            <button
              type="submit"
              disabled={isSending}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition"
            >
              {isSending ? 'Sending...' : 'Delete the doctor in Database'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
