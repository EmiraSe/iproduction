import React from "react";
import { Link } from "react-router-dom";
import "./Events.css";
import Footer from "../Footer/Footer";
import img11 from "../assets/images/Event.jpg";
import img12 from "../assets/images/Event2.jpg";
import img13 from "../assets/images/Event3.jpg";
import img14 from "../assets/images/Event4.jpg";
import img15 from "../assets/images/Event5.jpg";
import img16 from "../assets/images/Event6.jpg";
import img17 from "../assets/images/Event7.jpg";
import img18 from "../assets/images/Event8.jpg";
import img19 from "../assets/images/Event9.jpg";
import img20 from "../assets/images/Event10.jpg";

const Events = () => { 
    return (
<div className="Eve">
        <div className="Container">

                <div className="Title">
                    <h1>Events</h1>
   
                </div>
    
                   <div className="RowImages"> 
                       <div className="ImgContainer" ><img src={img12} className="Image ImageLeft" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img13} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img11} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img14} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img15} className="Image ImageRight" alt="EventGallery"/></div>
                   </div>

                   <div className="RowImages"> 
                       <div className="ImgContainer" ><img src={img16} className="Image ImageLeft" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img17} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img18} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img19} className="Image" alt="EventGallery"/></div>
                       <div className="ImgContainer" ><img src={img20} className="Image ImageRight" alt="EventGallery"/></div>
                   </div>

                   <div className="DIV"></div>
        </div>

        <Footer></Footer>
</div>
    );
}

export default Events;