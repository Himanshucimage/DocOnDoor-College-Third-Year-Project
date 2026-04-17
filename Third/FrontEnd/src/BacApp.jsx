
import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Navbar from './Components/Navbar'
import Ban1 from './Components/Ban1'
import Ban2 from './Components/Ban2'
import Ban3 from './Components/Ban3'
import Ban4 from './Components/Ban4'
import Ban5 from './Components/Ban5'
import Ban6 from './Components/Ban6'
import Land from './Components/Landingpage'
import Footer from './Components/Footer'
import FontPage from './FontPage';
import Work from './Sections/HowItWork/Work';


const router = createBrowserRouter([
  {
    path: "/",
    element: <FontPage /> 
  },
  {
    path: "/home",
    element: <FontPage /> 
  },

  {
path:"/work",
element: <Work/>
  },



])



function App() {
  
  return (
    <>
     {/* <Navbar/>
     <Land/>
     <Ban2/>
     <Ban3/>
     <Ban4/>
     <Ban5/>
     <Ban6/>
    <Footer/> */}
    <RouterProvider router={router} />
    
    
    </>
  )
}

export default App
