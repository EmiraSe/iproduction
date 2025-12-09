import React from "react";
import { Link } from "react-router-dom";
import "./Weddings.css";
import Footer from "../Footer/Footer";
import img1 from "../assets/images/slide3.jpg";
import img2 from "../assets/images/Wedding3.JPG";
import img3 from "../assets/images/Wedding7.jpg";
import img4 from "../assets/images/Wedding9.jpg";
import img5 from "../assets/images/Wedding2.JPG";
import img6 from "../assets/images/Wedding10.jpg";
import img7 from "../assets/images/Wedding11.jpg";
import img8 from "../assets/images/Wedding12.jpg";
import img9 from "../assets/images/Wedding13.jpg";
import img10 from "../assets/images/Wedding14.jpg";


const Weddings = () => { 
    return (
 <div className="WED">
        <div className="Container">

                <div className="Title">
                     <h1>Weddings</h1>
                </div>
    
                 <div className="RowImages"> 
                        <div className="ImgContainer" ><img src={img1} className="Image ImageLeft" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img2} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img3} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img4} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img5} className="Image ImageRight" alt="PhotoShoot"/></div>
                 </div>

                 <div className="RowImages"> 
                        <div className="ImgContainer" ><img src={img6} className="Image ImageLeft" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img7} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img8} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img9} className="Image" alt="PhotoShoot"/></div>
                        <div className="ImgContainer" ><img src={img10} className="Image ImageRight" alt="PhotoShoot"/></div>
                 </div>
         </div>
         <Footer></Footer>
 </div>
    );
}

export default Weddings;