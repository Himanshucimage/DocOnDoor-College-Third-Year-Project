import React, { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ResendVerification = () => {
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch('${import.meta.env.VITE_BACKEND_ENDPOINT}/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(result.msg || "Verification email sent successfully.");
      } else {
        toast.error(result.msg || "Failed to send verification email.");
      }

    } catch (error) {
      console.error("Error sending verification email:", error);
      toast.error("Something went wrong. Try again.");
    }

    setIsSending(false);
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 p-6 bg-black/10 text-white rounded-[20px] border border-white/80 backdrop-blur-[20px] shadow-lg">
      <h2 className="text-2xl font-semibold text-center mb-4">Resend Verification Email</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <label className="text-sm">Enter your registered email address:</label>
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
          {isSending ? 'Sending...' : 'Send Verification Email'}
        </button>
      </form>
    </div>
  );
};

export default ResendVerification;
