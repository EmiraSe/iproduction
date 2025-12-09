import { Link } from "react-router-dom";
import "./Services.css";
import React, { useState } from "react";
import { FaCamera, FaTools,FaUser } from "react-icons/fa";
import Footer from "../Footer/Footer";  


export default function BookingPage() {
    
  const cameraOptions = [
    { id: 1, label: "1 Camera", price: 200 },
    { id: 2, label: "2 Cameras", price: 400 },
    { id: 3, label: "3 Cameras", price: 600 },
  ];

  const equipmentOptions = [
    { id: "drone", label: "Drone", price: 200 },
    { id: "crane", label: "Crane", price: 200 },
    { id: "reels", label: "Reels", price: 200 },
    { id: "lowfilm", label: "Low Film", price: 200 },
    { id: "gimbal", label: "Gimbal", price: 200 },
    { id: "monitor", label: "External Monitor", price: 200 },
    { id: "reflectors", label: "Reflectors", price: 200 },
    { id: "lens", label: "Premium Lens", price: 200 },
  ];

  const [selectedCamera, setSelectedCamera] = useState(null);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [contact, setContact] = useState({ first: "", last: "", phone: "", email: "", notes: "" });

  const toggleEquipment = (id) => {
    setSelectedEquipment((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const cameraCost = selectedCamera ? cameraOptions.find(c => c.id === selectedCamera).price : 0;
  const equipmentCost = selectedEquipment.length * 200;
  const total = cameraCost + equipmentCost;

  const sendEmail = () => {
    const body = `Booking Details:\n\nCamera Package: ${selectedCamera}\nEquipment: ${selectedEquipment.join(', ')}\nTotal Cost: €${total}\n\nName: ${contact.first} ${contact.last}\nPhone: ${contact.phone}\nEmail: ${contact.email}\nNotes: ${contact.notes}`;

    window.location.href = `mailto:iproduction@gmail.com?subject=New Booking Request&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="Book">
        <div className="BookingTitle">
        <h1 className="text-2xl font-bold mb-4">Book Your Session</h1>
        <p>Choose your equipment and provide your details</p>
        </div>
       

      {/* Camera Selection */}
      <section>
        <div className="BookingCamera">
          <div className="BookingIcons"><FaCamera></FaCamera></div>
          <div><h2 >Camera Selection</h2></div>
        </div>

        
        
        <div className="CameraSelectionButtons">
            
          {cameraOptions.map((c) => (
            
            <button id="CameraSelectionButton"
              key={c.id}
              onClick={() => setSelectedCamera(c.id)}
              className={`CameraSelectionButton p-4 rounded-xl border ${selectedCamera === c.id ? 'bg-black text-white' : 'bg-white'} shadow` }
            >
              {c.label} — €{c.price}
            </button>
          ))}
        </div>
      </section>

      {/* Equipment */}
      <section className="mt-6">
        <div className="BookingCamera Marg">
        <div className="BookingIcons"><FaTools></FaTools></div>
            <h2>Additional Equipment</h2>
        </div>
        
        <div className="CameraSelectionButtons Equipment">
          {equipmentOptions.map((e) => (
            <button id="CameraSelectionButton"
              key={e.id}
              onClick={() => toggleEquipment(e.id)}
              className={`CameraSelectionButton  ${selectedEquipment.includes(e.id) ? 'bg-black text-white' : 'bg-white'} shadow`}
            >
              {e.label} — €{e.price}
            </button>
          ))}
        </div>
      </section>

      {/* Cost */}
      <section className="Total">
        <h2 >Total Cost:</h2>
        <p >€{total}</p>
      </section>

      {/* Contact */}
      <section className="BookContact">
        <div className="Contact">
            <div className="BookingIcons"><FaUser></FaUser></div>
            <h2 >Contact Information</h2>
        </div>
        
        <div className="BookInput">
          <input placeholder="First Name" value={contact.first} onChange={(e)=>setContact({...contact, first:e.target.value})} />
          <input placeholder="Last Name" value={contact.last} onChange={(e)=>setContact({...contact, last:e.target.value})} />
        </div>

        <div className="BookInput">
          <input  placeholder="Phone Number" value={contact.phone} onChange={(e)=>setContact({...contact, phone:e.target.value})} />
          <input  placeholder="Email Address" value={contact.email} onChange={(e)=>setContact({...contact, email:e.target.value})} />
        </div>

        <textarea className="BookTextarea" placeholder="Tell us about your event, date, location, and any special requestst..." value={contact.notes} onChange={(e)=>setContact({...contact, notes:e.target.value})}></textarea>

        <div className="BookingButton">
        <button >Cancel</button>
        <button onClick={sendEmail} >Book Request</button>
      </div>
      </section>
     <div>
        <br></br>
     </div>
     <Footer></Footer>
      
    </div>
  );
}

export { BookingPage };
