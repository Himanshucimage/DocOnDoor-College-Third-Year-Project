

import Button from './Menu'
import Button1 from './Button'
import { useSelector } from 'react-redux';

export default function Pgateway() {
     const user = useSelector((state) => state.user); // Get from Redux
    return (
        <> 

            <div className="bg-blue-500 h-[100vh] w-full ">
                <div><h1 className="text-white " style={{ color: "white", fontWeight: "200", textAlign: "center" }}>DocOnDoor</h1></div>
                <div className="w-[95%]    mx-auto flex justify-evenly items-center mt-[50px] mobile-stack ">
                    <div className=" w-[40%] wfull ">
                        <div className="flex items-start justify-items-start sm:justify-center w-full gap-7">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" height={25} width={25}>
                                <title>Artboard-35</title>
                                <g id="Left-2" data-name="Left">
                                    <polygon
                                        points="24 12.001 2.914 12.001 8.208 6.706 7.501 5.999 1 12.501 7.5 19.001 8.207 18.294 2.914 13.001 24 13.001 24 12.001"
                                        fill="#fff"
                                    />
                                </g>
                            </svg>
                            <div className=" border-2 border-white USERICON" style={{borderRadius:"100%", height:"25px" , width:"25px"}}></div>
                            <div>
                                <p style={{color:"white" , fontWeight:"200", fontSize:"23px"}}>{user?.name || 'UserName'}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full gap-2 flex-col">
                            <p style={{color:"white"}}>Your Charges</p>
                            <p style={{ color: "white",fontWeight:"500",fontSize:"25px",fontFamily:"cursive" }}>₹ 1000</p>
                        </div>
                        <div className="flex justify-around items-center mt-5 border-t border-white">
                            <p style={{ color: "white", fontWeight: "200", marginTop:"10px"  }}>Platfrom fee</p>
                            <p style={{ color: "white", fontWeight: "200",   }}>₹ 100</p>
                        </div>
                        <div className="flex justify-around items-center mt-5 border-t border-white">
                            <p style={{ color: "white", fontWeight: "200", marginTop:"10px"  }}>Doctor fee</p>
                            <p style={{ color: "white", fontWeight: "200",   }}>₹ 700</p>
                        </div>
                        <div className="flex justify-around items-center mt-5 border-t border-white">
                            <p style={{ color: "white", fontWeight: "200", marginTop:"10px"  }}>Travel fee</p>
                            <p style={{ color: "white", fontWeight: "200",   }}>₹ 180</p>
                        </div>
                        <div className="flex justify-around items-center mt-5 border-t border-white">
                            <p style={{ color: "white", fontWeight: "200", marginTop:"10px"  }}>Taxes &reg;</p>
                            <p style={{ color: "white", fontWeight: "200",   }}>₹ 20</p>
                        </div>
                        <div className="flex justify-around items-center mt-5 border-t border-white">
                            <p style={{ color: "white", fontWeight: "200", marginTop:"10px"  }}>Total &reg;</p>
                            <p style={{ color: "white", fontWeight: "700",   }}>₹ 1000</p>
                        </div>
                    </div>
                    <div className=" w-[50%] wfull">
                       <div>
                        <p style={{ color: "white", fontWeight: "200", textAlign: "center" }}>Contact Info</p>
                        <div className="flex justify-center items-center w-full gap-2 flex-col rounded-4xl bg-[#ffffffa8] h-[7vh] ">
                        <p style={{ color: "black", fontWeight: "300", textAlign: "center" }}>{user?.email || 'User Email'}</p>
                        </div>
                        <div className='w-full h-full'>
                        <Button/>
                        </div>
                        <div className='w-full h-full mt-5 flex justify-center items-center wfull'>
                            
                             <Button1/>
                        </div>
                       </div>
                        </div>
                </div>
            </div>
        </>
    )
}