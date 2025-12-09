import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";
import emailjs from "emailjs-com";
import Footer from "../Footer/Footer";



function ContactForm() {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  
    const [status, setStatus] = useState("");
  
    const handleChange = (e) =>
      setFormData({ ...formData, [e.target.name]: e.target.value });
  
    const sendEmail = (e) => {
      e.preventDefault();
  
      if (!formData.name || !formData.email || !formData.message) {
        setStatus("Please fill out all required fields.");
        return;
      }
  
      emailjs
        .send(
          "service_v2y6fxh",   
          "template_lrfhvh9", 
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: "emirasejfulla9@gmail.com",
          },
          "wJPoE2ym5zpTXLTKP"   
        )
        .then(
          () => {
            setStatus("Message sent successfully!");
            setFormData({
              name: "",
              email: "",
              subject: "",
              message: "",
            });
          },
          () => {
            setStatus("Failed to send message. Try again.");
          }
        );
    };
  
    return (
        <div className="test">
      <div className="contact-wrapper">
        <div className="contact-info">
            <h1>Ready to create your story?</h1>
            <p className="CP">Let's discuss your vision and create something extraordinary together.</p>

            <div className="info-row">
        <div className="icon"><FaEnvelope /></div>
        <div>
          <h3>Email</h3>
          <p><a href="mailto:iproductionmk@gmail.com" className="Mail">iproductionmk@gmail.com</a></p>
        </div>
      </div>

      <div className="info-row">
        <div className="icon"><FaPhone /></div>
        <div>
          <h3>Phone</h3>
          <p><a  className="Tel" href="tel:+389071915514">+389 71 915 514</a></p>
        </div>
      </div>

      <div className="info-row">
        <div className="icon"><FaMapMarkerAlt /></div>
        <div>
          <h3>Location</h3>
          <p><a href="https://maps.app.goo.gl/RnfgJm7y7WqqJsb1A" target="_blank" className="Add">19 Gvadalajara, Skopje, North Macedonia</a></p>
        </div>
      </div>

        </div>
        <form className="contact-form" onSubmit={sendEmail}>
          <div className="row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
  
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
  
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
  
          <button type="submit" className="ContactButton">Send Message</button>
  
          {status && <p className="status">{status}</p>}
        </form>

       
      </div>

      <div className="ContactFooter"><Footer></Footer></div>
      
      </div>
      
    );
  }
  
  export default ContactForm;