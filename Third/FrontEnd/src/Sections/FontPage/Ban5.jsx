import React, { useState, useEffect } from "react";
import './Ban3.css';

const Ban5 = () => {
    const [fontSize, setFontSize] = useState("2rem"); // Default font size

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setFontSize("1.5rem"); // Smaller font size on mobile
            } else {
                setFontSize("1rem"); // Default size for larger screens
            }
        };

        handleResize(); // Call once to set initial size
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="outer1 ban5">
            <div className="outer2 out2mob">
                <div className="mob1">
                    <div className="imagewala">
                        <img src="https://cdn.prod.website-files.com/61d565f8e34ebb4e5dae2da8/625fbe30bc19ad034b698cf5_Doctor_Icons-12.svg" alt="" />
                    </div>
                    <div className="content">
                        <h1 style={{ fontSize:"22px" }}>Checking</h1>
                        {/* <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p> */}
                    </div>
                </div>
                <div className="mob1">
                    <div className="imagewala">
                        <img src="https://cdn.prod.website-files.com/61d565f8e34ebb4e5dae2da8/625fbe4b675427b70f954211_Doctor_Icons-13.svg" alt="" />
                    </div>
                    <div className="content">
                        <h1 style={{fontSize:"22px" }}>Happy Patients</h1>
                    </div>
                </div>
                <div className="mob1">
                    <div className="imagewala">
                        <img src="https://cdn.prod.website-files.com/61d565f8e34ebb4e5dae2da8/625fbe597e9981fe79e248d7_Doctor_Icons-14.svg" alt="" />
                    </div>
                    <div className="content">
                        <h1 style={{ fontSize:"22px" }}>Digital Prescriptions</h1>
                        {/* <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p> */}
                    </div>
                </div>
                <div className="mob1">
                    <div className="imagewala">
                        <img src="https://cdn.prod.website-files.com/61d565f8e34ebb4e5dae2da8/625fbe6e6754277981954267_Doctor_Icons-15.svg" alt="" />
                    </div>
                    <div className="content">
                        <h1 style={{ fontSize:"22px" }}>Cities Served</h1>
                        {/* <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p> */}
                    </div>
                </div>
                <div className="mob1">
                    <div className="imagewala">
                        <img src="https://cdn.prod.website-files.com/61d565f8e34ebb4e5dae2da8/625fbe7b7e151a030436f6ff_Doctor_Icons-16.svg" alt="" />
                    </div>
                    <div className="content">
                        <h1 style={{ fontSize:"22px" }}>Specialities</h1>
                        {/* <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Ban5;
