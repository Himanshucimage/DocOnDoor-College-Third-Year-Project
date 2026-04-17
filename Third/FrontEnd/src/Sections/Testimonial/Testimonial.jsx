import Testm1 from "./Testm1";
import './Testm1.css'
import BackupNav from'../../Sections/Nav/BackupNav'


 const Testimonial = ()=>{
    return(
 <>
     <BackupNav/>
 <div className="flex justify-evenly items-center h-screen bg-gray-100  testm-main-mobile">


 <Testm1 comm="DocOnDoor made booking a home check-up so easy! The doctor arrived on time and was very professional. Highly recommended!" authn='Ritika Sharma'/>
 <Testm1 comm='Excellent service! I didn’t need to step out for a routine check-up. Super convenient and smooth experience.' authn='Amit Verma '/>
 <Testm1 comm='I booked a health test for my parents. The service was quick and hassle-free. Really thankful!' authn='Sneha Reddy'/>
 <Testm1 comm='Great experience. The medical team was polite and well-equipped. Booking was simple and fast!' authn='Rahul Mehta'/>
 

 </div>
 <div className="flex justify-evenly items-center h-screen bg-gray-100 testm-main-mobile">
 <Testm1 comm="DocOnDoor made booking a home check-up so easy! The doctor arrived on time and was very professional. Highly recommended!" authn='Ritika Sharma'/>
 <Testm1 comm='Excellent service! I didn’t need to step out for a routine check-up. Super convenient and smooth experience.' authn='Amit Verma '/>
 <Testm1 comm='I booked a health test for my parents. The service was quick and hassle-free. Really thankful!' authn='Sneha Reddy'/>
 <Testm1 comm='Great experience. The medical team was polite and well-equipped. Booking was simple and fast!' authn='Rahul Mehta'/>
 
 </div>
 </>
    )
}
export default Testimonial;