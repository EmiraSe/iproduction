import React from "react"; 
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import "./Footer.css";

const Footer = () =>  {
    return (
        <div className="footer">
           
            <div className="FooterText">
            <p>Copyright © 2025 iPRODUCTION. All rights reserved.</p>
            </div>

            <div className="IconsFooter">
                <a href="https://www.instagram.com/_iproduction/" target="_blank"><FaInstagram className="iconFooter" /></a>
                <a href="https://www.facebook.com/iproductioservice" target="_blank"><FaFacebookF className="iconFooter" /></a>
                <a href="https://www.tiktok.com/@iproductionstudio" target="_blank"><FaTiktok className="iconFooter" /></a>
            </div>
        </div>
    );
}

export default Footer;