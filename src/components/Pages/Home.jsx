import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ImageSlider from "../ImageSlider/ImageSlider";
import slide1 from "../assets/images/Event6.jpg";
import slide2 from "../assets/images/Wedding11.jpg";
import slide3 from "../assets/images/slide3.jpg";
import slide4 from "../assets/images/slide4.jpg";
import AboutImg from "../assets/images/AboutUs.jpg";
import StatsSection from "../StatsSection/StatsSection";
import ContactForm from "./Contact";
import Footer from "../Footer/Footer";

function HomePage ()  {
    
        const images = [ slide2,slide1, slide3, slide4];
    return (
        <div>
        <div className="HomePage">
            <div className="HomeContainer">
                
                <div className="Headline">
                    <h1>Emotion, Style & Creativity <br></br>in Every Shot</h1>
                    <p>Timeless wedding stories, expressive portraits, bold fashion visuals,<br></br> and commercial imagery crafted with precision and passion.</p>
                   
                        <Link to="/Gallery"><button  className="BookButton"> See Gallery</button></Link>
                </div>


              <ImageSlider images={images} />
      
            </div>
        </div>

        <div className="AboutUs">

             <section className="AboutText">
                <h1>Spark your event.<br></br>
                Dreams to reality.</h1>
                <div className="P">
                <p>At iProduction, we believe every moment tells a story worth remembering.
                From weddings to special events, our passion is capturing the joy, love, and laughter
                in every frame. With creativity and care, we turn fleeting moments into
                 timeless memories. We're more than photographers and videographers, we're your storytellers,
                 preserving the magic of your day. Let iProduction help you relive every smile, 
                 every cheer, and every unforgettable detail for years to come.</p></div>
                 <Link to="/Services"><button  className="BookButton"> Book Now</button></Link>
             </section>

             <img src={AboutImg} alt="About Us" className="AboutImg"/>
 </div>

    <div className="Reviews">

        <div className="ReviewTitle">
        <h1>Real stories, happy clients</h1>
        <p>What our clients say about their experience</p>
        </div>

        <section class="testimonials">
             <div class="testimonial-card">
                 <p class="testimonial-text">"Punimi me iProduction ishte i mrekullueshëm. Ata kapën çdo moment të veçantë në ditën tonë të dasmës."</p>
                 <h3 class="testimonial-name">Diana & Erion</h3>
                 <p class="testimonial-type">Dasmë</p>
             </div>

             <div class="testimonial-card">
                 <p class="testimonial-text">"Sesionit me iProduction ishte shumë profesional dhe kreativ. Çdo detaj është dokumentuar në mënyrë të përsosur."</p>
                 <h3 class="testimonial-name">Arta & Arben</h3>
                 <p class="testimonial-type">Dasmë</p>
             </div>

             <div class="testimonial-card">
                 <p class="testimonial-text">"Професионална и креативна екипа што гo документираше нашиот корпоративен настан на најдобар можен начин."</p>
                 <h3 class="testimonial-name">Димитар & Кристина</h3>
                 <p class="testimonial-type">Корпоративен Настан</p>
             </div>
        </section>

    </div>

        <StatsSection />
        
        <ContactForm></ContactForm>

      

        </div>
    )

}

export default HomePage;