import React from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";
import { FaArrowRight } from "react-icons/fa";
import Weddings from "../Weddings/Weddings";
import Fashion from "../Fashion/Fashion";
import Footer from "../Footer/Footer";
import img1 from "../assets/images/slide3.jpg";
import img2 from "../assets/images/Wedding3.JPG";
import img3 from "../assets/images/Wedding7.jpg";
import img4 from "../assets/images/Wedding9.jpg";
import img5 from "../assets/images/Wedding2.JPG";
import img6 from "../assets/images/Fashion.jpg";
import img7 from "../assets/images/Fashion2.jpg";
import img8 from "../assets/images/Fashion5.jpg";
import img9 from "../assets/images/Fashion3.jpg";
import img10 from "../assets/images/Fashion4.jpg";
import img11 from "../assets/images/Event.jpg";
import img12 from "../assets/images/Event2.jpg";
import img13 from "../assets/images/Event3.jpg";
import img14 from "../assets/images/Event4.jpg";
import img15 from "../assets/images/Event5.jpg";

const Gallery = () => { 
  return (
    <div className="Gallery1">
      <div className="Gallery">
        <div className="Container">

          <div className="Title">
             <h1>Weddings</h1>
             <Link to="/Weddings" className="Link"><p>See all <FaArrowRight></FaArrowRight></p></Link> 
          </div>
              
          <div className="RowImages"> 
              <div className="ImgContainer" ><img src={img1} className="Image ImageLeft" alt="PhotoShoot"/></div>
              <div className="ImgContainer" ><img src={img2} className="Image" alt="PhotoShoot"/></div>
              <div className="ImgContainer" ><img src={img3} className="Image" alt="PhotoShoot"/></div>
              <div className="ImgContainer" ><img src={img4} className="Image" alt="PhotoShoot"/></div>
              <div className="ImgContainer" ><img src={img5} className="Image ImageRight" alt="PhotoShoot"/></div>
          </div>
        </div>

        <div className="Container">

          <div className="Title">
             <h1>Fashion</h1>
             <Link to="/Fashion" className="Link"><p>See all <FaArrowRight></FaArrowRight></p></Link> 
          </div>
              
          <div className="RowImages"> 
              <div className="ImgContainer" ><img src={img6} className="Image ImageLeft" alt="FashionPhotography"/></div>
              <div className="ImgContainer" ><img src={img7} className="Image" alt="FashionPhotography"/></div>
              <div className="ImgContainer" ><img src={img8} className="Image" alt="FashionPhotography"/></div>
              <div className="ImgContainer" ><img src={img9} className="Image" alt="FashionPhotography"/></div>
              <div className="ImgContainer" ><img src={img10} className="Image ImageRight" alt="FashionPhotography"/></div>
          </div>
        </div>

        <div className="Container">

          <div className="Title">
             <h1>Events</h1>
             <Link to="/Events" className="Link"><p>See all <FaArrowRight></FaArrowRight></p></Link> 
          </div>
              
          <div className="RowImages"> 
              <div className="ImgContainer" ><img src={img12} className="Image ImageLeft" alt="EventGallery"/></div>
              <div className="ImgContainer" ><img src={img13} className="Image" alt="EventGallery"/></div>
              <div className="ImgContainer" ><img src={img11} className="Image" alt="EventGallery"/></div>
              <div className="ImgContainer" ><img src={img14} className="Image" alt="EventGallery"/></div>
              <div className="ImgContainer" ><img src={img15} className="Image ImageRight" alt="EventGallery"/></div>
          </div>
        </div>
         
      </div>

      <Footer></Footer>
    </div>
  );
}

export default Gallery;