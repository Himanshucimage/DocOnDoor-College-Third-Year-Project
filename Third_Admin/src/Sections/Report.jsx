import DoctorRegister from "../Components/DoctorRegister";
import Sidebar from "../Components/Sidebar/Sidebar";

export default  function Report(){
    const reports = [
        {
            id: "#R101",
            type: "Appointment Summary",
            date: "06 Jun, 2024",
            totalAppointments: 27,
            completed: 22,
            cancelled: 5,
        },
        {
            id: "#R102",
            type: "Payment Report",
            date: "06 Jun, 2024",
            revenue: "₹13,500",
            pending: "₹1,250",
            refunds: "₹500",
        },
        {
            id: "#R103",
            type: "Doctor Activity",
            date: "06 Jun, 2024",
            activeDoctors: 14,
            inactiveDoctors: 3,
            leaves: 2,
        },
    ];
    return(
        <>
         <div className="flex">
            <Sidebar/>
            <div className="w-full  bg-gray-100 min-h-screen">
                {/* <h1 className="text-2xl font-semibold mb-6">Reports Overview</h1> */}

               <DoctorRegister/>
            </div>
        </div>
        </>
    )
}