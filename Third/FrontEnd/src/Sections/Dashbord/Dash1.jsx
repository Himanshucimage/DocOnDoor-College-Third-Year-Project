// Dash1.js
import React from 'react';
import { useSelector } from 'react-redux';

const Dash1 = () => {
    const user = useSelector((state) => state.user); // Get from Redux

    return (
        <div className="w-full py-10 px-4">
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-20 border-2 border-gray-300 rounded-xl shadow-md p-6">
                <div>
                    <img
                        src='https://media.lordicon.com/upload/pages/2024_06/p4KlyAk-H1EhPHW8m2RWS.svg'
                        alt="Profile"
                        className="w-32 h-32 object-cover rounded-2xl border border-gray-400"
                    />
                </div>
                <div className="text-center sm:text-left">
                    <h1 className="text-2xl font-bold text-gray-800">{user?.name || 'User Name11'}</h1>
                    <p className="text-gray-600">{user?.email || 'User Email'}</p>
                </div>
            </div>
        </div>
    );
};

export default Dash1;
