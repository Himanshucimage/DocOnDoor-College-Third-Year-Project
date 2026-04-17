import React from 'react';
import { useNavigate } from 'react-router-dom';

const VerificationFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-red-50 text-red-800 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full text-center border border-red-300">
        <h1 className="text-3xl font-bold mb-4">Verification Failed</h1>
        <p className="mb-4">
          Oops! Email verification failed. This may be due to a network issue or expired link.
        </p>
        <p className="mb-6">
          Please wait for a moment and try again, or tell us about the issue on our <span className="font-medium underline cursor-pointer text-blue-600" onClick={() => navigate('/contact-us')}>Contact Us</span> page.
        </p>

        <button
          onClick={() => navigate('/')}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default VerificationFailed;
