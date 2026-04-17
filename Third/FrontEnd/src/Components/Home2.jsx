import React from "react";
import './Home2.css'


const Home2 = (prop)=>{
    return(
        <>
        <div className="home2-div1">
         <div className="home2-div2">
            
                <div className="home2-div2-1"> <img src={prop.img} alt="" /></div>
                <div className="home2-div2-2"> <h1>{prop.h1}</h1><p>{prop.p}</p></div>
       
         </div>

        </div>
        <div></div>
        </>
    )
}


export default Home2;