import React from "react";
import img from "../../Images/pac.jpg";

const Ban2 = () => {
  return (
    <div className="flex flex-col sm:flex-row  justify-around items-center w-full h-[60vh]   bg-white px-10  ">
      {/* Image Section */}
      <div className=" w-[45%] flex justify-center items-center p-4 rounded-xl">
        <img
          className="max-w-[300px] rounded-2xl shadow-lg sm:h-[100%]"
          src={img}
          alt="Medical Care"
        />
      </div>

      {/* Text Section */}
      <div className=" text-black bg-white/30 rounded-2xl w-full sm:w-[100%] flex flex-col items-center justify-center gap-8 p-6 shadow-2xl h-[40vh]  ">
        <h1 className="text-4xl font-bold text-blue-500 transition-transform duration-300 ease-in-out hover:-translate-y-4 gradient-text">We Care</h1>
        <p className="text-center text-lg leading-relaxed px-4">
        {`Your health is our priority. We provide hassle-free home check-up services, ensuring expert medical assistance at your doorstep. Our mission is to make healthcare accessible, convenient, and personalized for you and your loved ones.`.split(" ").map((word, index) => (
            <span key={index} className="inline-block transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:text-blue-500 cursor-pointer  ">
               {word}&nbsp;
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

export default Ban2;
