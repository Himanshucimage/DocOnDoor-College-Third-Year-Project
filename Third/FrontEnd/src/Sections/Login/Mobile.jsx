import React from 'react'
import { CheckCircle } from 'lucide-react';
import Color_Text from '../../Components/Color_Text';



const Mobile = () => {
  return (
    <div>
  
       <div className="w-full min-h-screen  flex items-center justify-center p-4">
      <div className="w-[320px] h-[600px] bg-gradient-to-b from-[#2a004f] to-[#5f20b9] rounded-[2rem] flex flex-col items-center justify-between p-6 shadow-2xl text-white relative">
        {/* Phone Notch */}
        <div className="absolute top-[2%] w-30 h-8 bg-black rounded-2xl"></div>

        {/* Image and Details */}
        <div className="mt-16 flex flex-col items-center">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            <img
            src='https://img.freepik.com/free-psd/palm-tree-pot-isolated_23-2151867795.jpg'
              alt="Monstera Deliciosa"
              className="w-28 h-28 rounded-xl object-cover"
            />
          </div>
          <h2 className="text-lg  font-semibold mt-4 ">Monstera Deliciosa</h2>
          <p className="text-sm text-gray-300">House Plant</p>
        </div>

        {/* Checkmark */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center border border-white rounded-full mb-4">
            <CheckCircle size={20} />
          </div>
          <h3 className="font-semibold">Payment Successful</h3>
          <p className="text-sm text-white text-center px-4 mt-1" style={{color:'white'}}>
            We will let you know as soon as Appoinmet Book Sucessfully
          </p>
        </div>

        {/* Replay */}
        <div className="mb-2 flex items-center gap-1 text-sm text-purple-200 cursor-pointer">
         <Color_Text   text='WE CARE'/>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Mobile;
