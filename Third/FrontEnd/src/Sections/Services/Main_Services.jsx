import React from 'react'
import BackupNav from '../../Sections/Nav/BackupNav'
import Services1 from './Services1';
import Services2 from './Services2';
import Text_move  from './Move_text';
import Sev3 from './Sev3';
import Faq from './Faq';
import Footer from "../Footer/Footer"

const Main_Services = () => {
  return (<>
    <BackupNav/>
   {/* <Text_move/> */}
   <Services1/>
   <Services2/>
   <Sev3/>
   <Faq/>
   <Footer/>
   
   </>
  )
}

export default Main_Services;
