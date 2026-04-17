import React from 'react'
import Home1 from '../FontPage/Home1'
import Home2 from '../../Components/Home2'
import Home3 from '../FontPage/Home3'
import img1 from '../../Images/Login.png'
import img2 from '../../Images/Checkup.png'
import img3 from '../../Images/Calendar.png'
import img4 from '../../Images/Doctor1.png'
import img5 from '../../Images/Report1.png'
import img6 from '../../Images/Payment.png'
import BackupNav from '../Nav/BackupNav'
import Text from '../../Components/Color_Text'
import Main3 from '../../Components/Main_Home3'
import Footer from '../Footer/Footer'
import Corl from '../../Components/Cor'
import Loader from '../../Components/Loder'

const Home = () => {
  return (
 <>
 <Home1/>
 <Home2 img={img1} h1="Login / Sign up" p={<>Firstly, you need to login. If an <span className="text-red-500">emergency case</span>, you can use it without login, but you need to verify your mobile number.</>}/>
 <Home2 img={img2} h1={<>Select Your Check-Up or <span className='text-red-500 font-bold'>Doctor</span></>} p="Select your medical check-up, view details, pricing, and available doctors. Choose from general check-ups, blood tests, ECGs, and more for a hassle-free experience."/>
 <Home2 img={img3} h1="Schedule Your Appointment" p="Schedule your home check-up effortlessly! Choose a convenient date and time, enter your address, and a qualified doctor will visit your doorstep for a hassle-free consultation."/>
 <Home2 img={img4} h1="Doctor Visits Your Home" p="A qualified doctor arrives at your doorstep, conducts the check-up, and provides necessary recommendations—ensuring expert medical care in the comfort of your home."/>
 <Home2 img={img5} h1="Receive Your Reports & Consultation" p="Get your medical reports online on your dashboard. Consult with a doctor for further advice, ensuring seamless healthcare from diagnosis to expert recommendations—all at your convenience. "/>
 <Home2 img={img6} h1="Secure Payment" p="Make secure payments online or opt for cash-on-delivery, ensuring a hassle-free and safe transaction for your home medical check-up."/>
 {/* <BackupNav/> */}
 <Text text={<>Some of our Satisfied <br /><span className='text-red-400'>Customer</span></>}/>
<Main3/>
{/* <Corl/> */}
{/* <Loader/> */}
<Footer/>

 </>
  )
}

export default Home
