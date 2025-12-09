import React from "react";
import { Link } from "react-router-dom";
import "./Fashion.css";
import Footer from "../Footer/Footer";
import img6 from "../assets/images/Fashion.jpg";
import img7 from "../assets/images/Fashion2.jpg";
import img8 from "../assets/images/Fashion5.jpg";
import img9 from "../assets/images/Fashion3.jpg";
import img10 from "../assets/images/Fashion4.jpg";

const Fashion = () => { 
    return (
 <div className="Fash">
        <div className="Container">

                 <div className="Title">
                       <h1>Fashion</h1>
                 </div>
    
                            <div className="RowImages"> 
                                 <div className="ImgContainer" ><img src={img6} className="Image ImageLeft" alt="FashionPhotography"/></div>
                                 <div className="ImgContainer" ><img src={img7} className="Image" alt="FashionPhotography"/></div>
                                 <div className="ImgContainer" ><img src={img8} className="Image" alt="FashionPhotography"/></div>
                                 <div className="ImgContainer" ><img src={img9} className="Image" alt="FashionPhotography"/></div>
                                 <div className="ImgContainer" ><img src={img10} className="Image ImageRight" alt="FashionPhotography"/></div>
                            </div>
                            <div className="Div"></div>
        </div>
        
        <Footer></Footer>
</div>
    );
}

export default Fashion;