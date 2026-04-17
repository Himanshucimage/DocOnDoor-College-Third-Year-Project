import React, { use } from "react";
import "./Services2.css";
import sugar from "./sugar.png";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const services = [
  {
    img: sugar,
    title: "Sugar Test",
    desc: "Book your sugar check up now",
  },
  {
    img: "https://www.svgrepo.com/show/385141/blood-healthcare-laboratory-medical-science-test.svg",
    title: "Blood Test",
    desc: "Book Your blood test now",
  },
  {
    img: "https://www.svgrepo.com/show/33961/stomach-ache.svg",
    title: "Stomach Pain",
    desc: "Stomach pain?",
  },
  {
    img: "https://www.svgrepo.com/show/493281/fever-female.svg",
    title: "Check up Fever?",
    desc: "Check up Your fever now",
  },
];

const Services2 = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  const handelmove = (service) => {
    console.log("user data in servies", user)
    console.log("user data in servies", service)
    if (!user || !user.email) {
      toast.error("Please login to book an appointment"); // You can use a modal or redirect instead of alert
    } else {
      // Navigate to the booking page with the selected service
      setTimeout(() => {
        toast.success("Moving you to Apointment page")
        navigate("/how"); // Passing service data to the next page
      }, 500);
    }

  }

  return (
    <div className="serv2-div1">
      <div className="serv2-div1-2">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="serv2-div1-2-1">
            {services.map((service, i) => (
            <div key={i} className="serv2-div1-2-1-1"  onClick={()=>{handelmove(service)}}>
                <div className="serv2-div1-2-1-1-img">
                  <img src={service.img} alt={service.title} />
                </div>
                <div className="serv2-div1-2-1-1-content">
                  <h2>{service.title}</h2>
                  <p>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services2;
