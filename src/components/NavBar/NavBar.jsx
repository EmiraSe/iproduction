import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import logo from "../assets/images/logo.jpg";


const NavBar = () => {
    return (
        <>
           <div className="navBar">
               <div className="container">
                   <div className="Logo">
                   <Link to="/" class="nav__link " id="logoLink" ><img src={logo} className="img1" alt="logo"></img></Link>         
                   </div>

                   <div>
                    <input type="checkbox" class="menu__btn" id="menu__btn"></input>
                    <label for="menu__btn" class="menu__toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                    </label>
                        <ul className="NavItem header__nav">
                            <li class="nav__element"><Link to="/" class="nav__link" >HOME</Link></li>
                            <li class="nav__element"><Link to="/Gallery" class="nav__link">GALLERY</Link></li>
                            <li class="nav__element"><Link to="/Services" class="nav__link">SERVICES</Link></li>
                            <li class="nav__element"><Link to="/Contact" class="nav__link">CONTACT</Link></li>
                        </ul>
                    </div>

                   
               </div>

           </div>
        </>
    )
}


export default NavBar;